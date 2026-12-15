import { QueryClient } from '@tanstack/react-query';
import { ClientError } from 'graphql-request';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { MAINTENANCE_ERROR_MESSAGE } from './dialogportenOutage.ts';
import { getCurrentOutage, startDialogportenOutageMonitor } from './dialogportenOutageMonitor.ts';

const dialogportenError = (details: Record<string, unknown>) =>
  new ClientError(
    {
      status: 200,
      headers: new Headers(),
      errors: [{ message: 'Upstream GraphQL request failed', extensions: { dialogporten: details } }],
    } as unknown as ConstructorParameters<typeof ClientError>[0],
    { query: 'query' },
  );

const maintenance = (retryAfter: string) =>
  dialogportenError({ status: 503, retryAfter, error: MAINTENANCE_ERROR_MESSAGE });

const setup = ({ startMonitor = true } = {}) => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const parties = vi.fn<() => Promise<string[]>>();
  const fetchParties = () =>
    queryClient.fetchQuery({ queryKey: [QUERY_KEYS.PARTIES], queryFn: parties, staleTime: 0, retry: false });
  const failQuery = (key: string, error: unknown) =>
    queryClient.fetchQuery({ queryKey: [key], queryFn: () => Promise.reject(error) }).catch(() => undefined);
  const checkRecovery = vi.fn(fetchParties);
  const start = () => startDialogportenOutageMonitor(queryClient, { checkRecovery, random: () => 0 });
  const stop = startMonitor ? start() : () => undefined;

  return {
    queryClient,
    parties,
    checkRecovery,
    start,
    stop,
    failQuery,
    failParties: (error: unknown) => {
      parties.mockRejectedValueOnce(error);
      return fetchParties().catch(() => undefined);
    },
    outage: () => getCurrentOutage(queryClient),
  };
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('startDialogportenOutageMonitor', () => {
  it('shows a general outage when parties fails and recovers through capped, jittered checks', async () => {
    const { parties, checkRecovery, failParties, outage } = setup();

    await failParties(new TypeError('Failed to fetch'));
    expect(outage()).toEqual({ kind: 'error' });

    await vi.advanceTimersByTimeAsync(2499);
    expect(checkRecovery).not.toHaveBeenCalled();

    parties.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await vi.advanceTimersByTimeAsync(1);
    expect(checkRecovery).toHaveBeenCalledTimes(1);
    expect(outage()).toEqual({ kind: 'error' });

    parties.mockResolvedValueOnce(['urn:altinn:person:identifier-no:1']);
    await vi.advanceTimersByTimeAsync(4999);
    expect(checkRecovery).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(checkRecovery).toHaveBeenCalledTimes(2);
    expect(outage()).toBeNull();

    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(checkRecovery).toHaveBeenCalledTimes(2);
    expect(parties).toHaveBeenCalledTimes(3);
  });

  it('waits for Retry-After during maintenance and uses the latest response for the next check', async () => {
    const { parties, checkRecovery, failParties, outage } = setup();

    await failParties(maintenance('300'));
    expect(outage()).toEqual({ kind: 'maintenance', retryAfter: '300' });

    parties.mockRejectedValueOnce(maintenance('60'));
    await vi.advanceTimersByTimeAsync(299_999);
    expect(checkRecovery).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(checkRecovery).toHaveBeenCalledTimes(1);
    expect(outage()).toEqual({ kind: 'maintenance', retryAfter: '60' });

    parties.mockRejectedValueOnce(dialogportenError({ status: 503 }));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(checkRecovery).toHaveBeenCalledTimes(2);
    expect(outage()).toEqual({ kind: 'error', retryAfter: undefined });
  });

  it('starts an outage from a Dialogporten 503 on another query and keeps one scheduled check', async () => {
    const { queryClient, parties, checkRecovery, failQuery, outage } = setup();
    queryClient.setQueryData([QUERY_KEYS.PARTIES], ['urn:altinn:person:identifier-no:1']);

    await failQuery(QUERY_KEYS.SEARCH_DIALOGS, dialogportenError({ status: 503 }));
    expect(outage()).toEqual({ kind: 'error', retryAfter: undefined });

    await vi.advanceTimersByTimeAsync(1000);
    await failQuery(QUERY_KEYS.DIALOG_BY_ID, maintenance('300'));
    expect(outage()).toEqual({ kind: 'maintenance', retryAfter: '300' });

    parties.mockResolvedValueOnce(['urn:altinn:person:identifier-no:1']);
    await vi.advanceTimersByTimeAsync(1500);
    expect(checkRecovery).toHaveBeenCalledTimes(1);
    expect(outage()).toBeNull();
  });

  it('ignores errors that do not signal a Dialogporten outage', async () => {
    const { checkRecovery, failQuery, outage } = setup();

    await failQuery(QUERY_KEYS.SEARCH_DIALOGS, new TypeError('Failed to fetch'));
    await failQuery(QUERY_KEYS.DIALOG_BY_ID, dialogportenError({ status: 500 }));
    await vi.advanceTimersByTimeAsync(10 * 60_000);

    expect(outage()).toBeNull();
    expect(checkRecovery).not.toHaveBeenCalled();
  });

  it('picks up a parties error that happened before it started', async () => {
    const { start, checkRecovery, failParties, outage } = setup({ startMonitor: false });
    await failParties(maintenance('1'));

    start();
    expect(outage()).toEqual({ kind: 'maintenance', retryAfter: '1' });
    await vi.advanceTimersByTimeAsync(1000);
    expect(checkRecovery).toHaveBeenCalledTimes(1);
  });

  it('clears the outage and the pending check when parties succeeds from elsewhere', async () => {
    const { queryClient, parties, checkRecovery, failParties, outage } = setup();
    await failParties(new TypeError('Failed to fetch'));

    parties.mockResolvedValueOnce([]);
    await queryClient.refetchQueries({ queryKey: [QUERY_KEYS.PARTIES] });
    expect(outage()).toBeNull();

    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(checkRecovery).not.toHaveBeenCalled();
  });

  it('stops pending retries of paused queries when an outage starts', async () => {
    const { queryClient, failParties, outage } = setup();
    const dialogs = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    const profile = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    const fetchWithRetries = (key: string, queryFn: () => Promise<unknown>, pauseDuringOutage: boolean) =>
      queryClient
        .fetchQuery({ queryKey: [key], queryFn, retry: 3, retryDelay: 1000, meta: { pauseDuringOutage } })
        .catch(() => undefined);
    void fetchWithRetries(QUERY_KEYS.DIALOGS, dialogs, true);
    void fetchWithRetries(QUERY_KEYS.PROFILE, profile, false);
    await vi.advanceTimersByTimeAsync(0);

    await failParties(dialogportenError({ status: 503 }));
    expect(outage()).toEqual({ kind: 'error', retryAfter: undefined });
    await vi.advanceTimersByTimeAsync(2000);

    expect(dialogs).toHaveBeenCalledTimes(1);
    expect(queryClient.getQueryState([QUERY_KEYS.DIALOGS])?.fetchStatus).toBe('idle');
    expect(profile).toHaveBeenCalledTimes(3);
  });

  it('enters maintenance on the first failed attempt of a paused query instead of waiting for its retries', async () => {
    const { queryClient, outage } = setup();
    const dialog = vi.fn().mockRejectedValue(maintenance('300'));
    void queryClient
      .fetchQuery({
        queryKey: [QUERY_KEYS.DIALOG_BY_ID, 'dialog-1'],
        queryFn: dialog,
        retry: 3,
        retryDelay: 1000,
        meta: { pauseDuringOutage: true },
      })
      .catch(() => undefined);
    await vi.advanceTimersByTimeAsync(0);

    expect(outage()).toEqual({ kind: 'maintenance', retryAfter: '300' });
    await vi.advanceTimersByTimeAsync(10_000);
    expect(dialog).toHaveBeenCalledTimes(1);
  });

  it('refreshes paused queries, but not parties or queries that stay available, when it recovers', async () => {
    const { queryClient, parties, failParties, outage } = setup();
    await queryClient.fetchQuery({
      queryKey: [QUERY_KEYS.DIALOGS],
      queryFn: async () => [],
      meta: { pauseDuringOutage: true },
    });
    await queryClient.fetchQuery({
      queryKey: [QUERY_KEYS.PROFILE],
      queryFn: async () => ({}),
      meta: { pauseDuringOutage: false },
    });
    await failParties(maintenance('1'));

    parties.mockResolvedValueOnce([]);
    await vi.advanceTimersByTimeAsync(2000);

    expect(outage()).toBeNull();
    expect(queryClient.getQueryState([QUERY_KEYS.DIALOGS])?.isInvalidated).toBe(true);
    expect(queryClient.getQueryState([QUERY_KEYS.PROFILE])?.isInvalidated).toBe(false);
    expect(queryClient.getQueryState([QUERY_KEYS.PARTIES])?.isInvalidated).toBe(false);
  });

  it('leaves other queries alone when parties loads outside an outage', async () => {
    const { queryClient, parties } = setup();
    await queryClient.fetchQuery({
      queryKey: [QUERY_KEYS.DIALOGS],
      queryFn: async () => [],
      meta: { pauseDuringOutage: true },
    });

    parties.mockResolvedValueOnce([]);
    await queryClient.fetchQuery({ queryKey: [QUERY_KEYS.PARTIES], queryFn: parties, staleTime: 0 });

    expect(queryClient.getQueryState([QUERY_KEYS.DIALOGS])?.isInvalidated).toBe(false);
  });

  it('cancels the pending check when stopped', async () => {
    const { stop, checkRecovery, failParties } = setup();
    await failParties(new TypeError('Failed to fetch'));

    stop();
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(checkRecovery).not.toHaveBeenCalled();
  });
});
