import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createCustomWrapper } from '../../tests/test-utils';
import { OUTAGE_QUERY_KEY } from '../api/outage/dialogportenOutageMonitor.ts';
import { QUERY_KEYS } from '../constants/queryKeys.ts';
import { useAuthenticatedInfiniteQuery } from './useAuthenticatedInfiniteQuery.tsx';
import { useAuthenticatedQuery } from './useAuthenticatedQuery.ts';

const setup = () => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  queryClient.setQueryData(OUTAGE_QUERY_KEY, { kind: 'maintenance', retryAfter: '300' });
  return { queryClient, wrapper: createCustomWrapper(queryClient) };
};

const triggerRefetches = async (queryClient: QueryClient) => {
  await act(async () => {
    await queryClient.invalidateQueries();
    focusManager.setFocused(false);
    focusManager.setFocused(true);
    onlineManager.setOnline(false);
    onlineManager.setOnline(true);
  });
};

afterEach(() => {
  focusManager.setFocused(undefined);
  onlineManager.setOnline(true);
});

describe('authenticated queries during a Dialogporten outage', () => {
  it('do not fetch on mount, invalidation, focus or reconnect, and fetch once the outage clears', async () => {
    const { queryClient, wrapper } = setup();
    const queryFn = vi.fn().mockResolvedValue({ dialogById: null });

    renderHook(
      () =>
        useAuthenticatedQuery({
          queryKey: [QUERY_KEYS.DIALOG_BY_ID, 'dialog-1'],
          queryFn,
          staleTime: 0,
          refetchOnWindowFocus: 'always',
        }),
      { wrapper },
    );
    await triggerRefetches(queryClient);
    expect(queryFn).not.toHaveBeenCalled();

    act(() => queryClient.setQueryData(OUTAGE_QUERY_KEY, null));
    await waitFor(() => expect(queryFn).toHaveBeenCalledTimes(1));
  });

  it('pause infinite queries too', async () => {
    const { queryClient, wrapper } = setup();
    const queryFn = vi.fn().mockResolvedValue({ searchDialogs: { items: [] } });

    renderHook(
      () =>
        useAuthenticatedInfiniteQuery({
          queryKey: [QUERY_KEYS.DIALOGS],
          queryFn,
          initialPageParam: undefined,
          getNextPageParam: () => undefined,
        }),
      { wrapper },
    );
    await triggerRefetches(queryClient);
    expect(queryFn).not.toHaveBeenCalled();

    act(() => queryClient.setQueryData(OUTAGE_QUERY_KEY, null));
    await waitFor(() => expect(queryFn).toHaveBeenCalledTimes(1));
  });

  it('keep queries that opt out of the pause available', async () => {
    const { wrapper } = setup();
    const queryFn = vi.fn().mockResolvedValue({ profile: null });

    renderHook(
      () => useAuthenticatedQuery({ queryKey: [QUERY_KEYS.PROFILE], queryFn, meta: { pauseDuringOutage: false } }),
      { wrapper },
    );

    await waitFor(() => expect(queryFn).toHaveBeenCalledTimes(1));
  });
});
