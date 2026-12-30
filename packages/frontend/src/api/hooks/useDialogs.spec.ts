import { QueryClient } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { GetAllDialogsForPartiesQuery, SearchDialogFieldsFragment } from 'bff-types-generated';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createCustomWrapper } from '../../../tests/test-utils.tsx';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { toSearchDialog } from '../../mocks/data/base/helper.ts';
import { mockDialog } from '../../mocks/data/base/mockDialog.ts';
import { parties } from '../../mocks/data/base/parties.ts';
import { graphQLSDK } from '../queries.ts';
import {
  isDialogQueryEnabled,
  MAX_DIALOG_PARTY_SIZE,
  MAX_SERVICE_OWNER_SIZE,
  MAX_SERVICE_RESOURCE_SIZE,
  useDialogs,
} from './useDialogs.tsx';
import { useParties } from './useParties.ts';

const createPartyIds = (count: number): string[] => Array.from({ length: count }, (_, i) => `urn:altinn:party:${i}`);
const createServiceResources = (count: number): string[] =>
  Array.from({ length: count }, (_, i) => `urn:altinn:resource:service-${i}`);
const createServiceOwners = (count: number): string[] => Array.from({ length: count }, (_, i) => `org-${i}`);

describe('useDialogs filter suggestions', () => {
  const [partyA, partyB] = parties;
  const dialog = (id: string, org: string, party = partyA.party) =>
    toSearchDialog(
      mockDialog({
        id,
        party,
        org,
        content: {
          title: { mediaType: 'text/plain', value: [] },
          summary: null,
          senderName: null,
          extendedStatus: null,
        },
      }),
    );

  const page = (items: SearchDialogFieldsFragment[], continuationToken: string | null = null) => ({
    searchDialogs: { items, continuationToken, hasNextPage: continuationToken !== null },
  });

  const setup = () => {
    const client = new QueryClient();
    client.setQueryData([QUERY_KEYS.PROFILE], { profile: null });
    client.setQueryData([QUERY_KEYS.ORGANIZATIONS], { organizations: [] });
    client.setQueryData([QUERY_KEYS.PARTIES], parties);
    client.setQueryData([QUERY_KEYS.HAS_INITIALIZED_PARTY_SELECTION], true);
    client.setQueryData([QUERY_KEYS.SELECTED_PARTIES], [partyA]);
    const hook = renderHook(useDialogs, {
      initialProps: { viewType: 'inbox' },
      wrapper: createCustomWrapper(client),
    });
    return { client, ...hook };
  };

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('caches only distinct sender IDs from all loaded pages', async () => {
    vi.spyOn(graphQLSDK, 'getAllDialogsForParties')
      .mockResolvedValueOnce(page([dialog('first', 'nav')], 'next-page'))
      .mockResolvedValueOnce(page([dialog('second', 'ssb'), dialog('third', 'ssb')]));

    const { client, result } = setup();
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['nav']));
    await act(async () => result.current.fetchNextPage());
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb']));
    expect(client.getQueryData([QUERY_KEYS.INBOX_FILTER_SUGGESTIONS, [partyA.party]])).toEqual({
      orgs: ['nav', 'ssb'],
    });
  });

  it('resets before the new party loads and starts fresh when switching back', async () => {
    let resolvePartyB!: (data: GetAllDialogsForPartiesQuery) => void;
    const pending = new Promise<GetAllDialogsForPartiesQuery>((resolve) => {
      resolvePartyB = resolve;
    });
    vi.spyOn(graphQLSDK, 'getAllDialogsForParties')
      .mockResolvedValueOnce(page([dialog('first', 'nav')]))
      .mockReturnValueOnce(pending)
      .mockResolvedValueOnce(page([dialog('third', 'skd')]));

    const { client, result } = setup();
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['nav']));
    act(() => {
      client.setQueryData([QUERY_KEYS.SELECTED_PARTIES], [partyB]);
    });
    await waitFor(() => expect(result.current.isLoading).toBe(true));
    expect(result.current.filterSuggestions.orgs).toEqual([]);
    expect(client.getQueryData([QUERY_KEYS.INBOX_FILTER_SUGGESTIONS, [partyA.party]])).toBeUndefined();
    expect(client.getQueryData([QUERY_KEYS.INBOX_FILTER_SUGGESTIONS, [partyB.party]])).toBeUndefined();

    resolvePartyB(page([dialog('second', 'ssb', partyB.party)]));
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['ssb']));

    act(() => {
      client.setQueryData([QUERY_KEYS.SELECTED_PARTIES], [partyA]);
    });
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['skd']));
  });

  it('starts fresh after switching parties and back while the inbox is unmounted', async () => {
    vi.spyOn(graphQLSDK, 'getAllDialogsForParties')
      .mockResolvedValueOnce(page([dialog('first', 'nav'), dialog('second', 'ssb')]))
      .mockResolvedValueOnce(page([dialog('second', 'ssb')]));

    const inbox = setup();
    await waitFor(() => expect(inbox.result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb']));
    inbox.unmount();

    const profile = renderHook(useParties, {
      wrapper: createCustomWrapper(inbox.client, { initialEntries: ['/profile'] }),
    });
    act(() => profile.result.current.setSelectedPartyIds([partyB.party], null));
    await waitFor(() => expect(profile.result.current.selectedPartyIds).toEqual([partyB.party]));
    act(() => profile.result.current.setSelectedPartyIds([partyA.party], null));
    await waitFor(() => expect(profile.result.current.selectedPartyIds).toEqual([partyA.party]));
    profile.unmount();

    const { result } = renderHook(() => useDialogs({ viewType: 'inbox', filterState: { org: ['ssb'] } }), {
      wrapper: createCustomWrapper(inbox.client),
    });
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['ssb']));
  });

  it('keeps known senders across filtering and empty searches and adds new ones', async () => {
    vi.spyOn(graphQLSDK, 'getAllDialogsForParties')
      .mockResolvedValueOnce(page([dialog('first', 'nav'), dialog('second', 'ssb')]))
      .mockResolvedValueOnce(page([dialog('second', 'ssb')]))
      .mockResolvedValueOnce(page([]))
      .mockResolvedValueOnce(page([dialog('third', 'skd')]));

    const { result, rerender } = setup();
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb']));
    rerender({ viewType: 'inbox', filterState: { org: ['ssb'] } });
    await waitFor(() => expect(result.current.dialogs).toHaveLength(1));
    expect(result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb']);
    rerender({ viewType: 'inbox', search: 'missing' });
    await waitFor(() => expect(result.current.dialogs).toHaveLength(0));
    expect(result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb']);
    rerender({ viewType: 'inbox', search: 'skatt' });
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb', 'skd']));
  });

  it('retains suggestions after more than five minutes outside the inbox with the same selection', async () => {
    vi.spyOn(graphQLSDK, 'getAllDialogsForParties')
      .mockResolvedValueOnce(page([dialog('first', 'nav')]))
      .mockResolvedValueOnce(page([dialog('second', 'ssb')]));

    const inbox = setup();
    await waitFor(() => expect(inbox.result.current.filterSuggestions.orgs).toEqual(['nav']));
    const profile = renderHook(useParties, { wrapper: createCustomWrapper(inbox.client) });
    vi.useFakeTimers();
    inbox.unmount();
    vi.advanceTimersByTime(6 * 60 * 1000);
    vi.useRealTimers();
    await act(async () => profile.result.current.setSelectedParties([partyA]));
    profile.unmount();

    const archive = renderHook(() => useDialogs({ viewType: 'archive' }), {
      wrapper: createCustomWrapper(inbox.client),
    });
    await waitFor(() => expect(archive.result.current.filterSuggestions.orgs).toEqual(['nav', 'ssb']));
  });

  it('resets for a different set of subaccounts but ignores selection order', async () => {
    vi.spyOn(graphQLSDK, 'getAllDialogsForParties')
      .mockResolvedValueOnce(page([dialog('first', 'nav')]))
      .mockResolvedValueOnce(page([dialog('second', 'ssb', partyB.party)]))
      .mockResolvedValueOnce(page([dialog('third', 'skd')]));

    const { result, rerender } = setup();
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['nav']));
    rerender({ viewType: 'inbox', partyIdsOverride: [partyA.party, partyB.party] });
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['ssb']));
    rerender({ viewType: 'inbox', partyIdsOverride: [partyB.party, partyA.party] });
    await waitFor(() => expect(result.current.filterSuggestions.orgs).toEqual(['ssb', 'skd']));
  });
});

describe('isDialogQueryEnabled', () => {
  it('should be enabled when partyIds and queryPartyURIs are within limit', () => {
    const partyIds = createPartyIds(5);
    expect(isDialogQueryEnabled({ queryPartyURIs: partyIds, serviceResources: [], serviceOwners: [] })).toBe(true);
  });

  it('should be disabled when partyIds is empty', () => {
    expect(isDialogQueryEnabled({ queryPartyURIs: [], serviceResources: [], serviceOwners: [] })).toBe(false);
  });

  it('should be enabled when partyIds length equals MAX_DIALOG_PARTY_SIZE', () => {
    const partyIds = createPartyIds(MAX_DIALOG_PARTY_SIZE);
    expect(isDialogQueryEnabled({ queryPartyURIs: partyIds, serviceResources: [], serviceOwners: [] })).toBe(true);
  });

  it('should be disabled when partyIds exceed MAX_DIALOG_PARTY_SIZE', () => {
    const partyIds = createPartyIds(MAX_DIALOG_PARTY_SIZE + 1);
    expect(isDialogQueryEnabled({ queryPartyURIs: partyIds, serviceResources: [], serviceOwners: [] })).toBe(false);
  });

  it('should be disabled when queryPartyURIs exceed limit and serviceResources are present', () => {
    const queryPartyURIs = createPartyIds(MAX_DIALOG_PARTY_SIZE + 1);
    expect(
      isDialogQueryEnabled({
        queryPartyURIs,
        serviceResources: ['urn:altinn:resource:some-service'],
        serviceOwners: [],
      }),
    ).toBe(false);
  });

  it('should be enabled with empty queryPartyURIs when serviceResources are provided', () => {
    expect(
      isDialogQueryEnabled({
        queryPartyURIs: [],
        serviceResources: ['urn:altinn:resource:some-service'],
        serviceOwners: [],
      }),
    ).toBe(true);
  });

  it('should be enabled when serviceResources length equals MAX_SERVICE_RESOURCE_SIZE', () => {
    const serviceResources = createServiceResources(MAX_SERVICE_RESOURCE_SIZE);
    expect(isDialogQueryEnabled({ queryPartyURIs: createPartyIds(5), serviceResources, serviceOwners: [] })).toBe(true);
  });

  it('should be disabled when serviceResources exceed MAX_SERVICE_RESOURCE_SIZE', () => {
    const serviceResources = createServiceResources(MAX_SERVICE_RESOURCE_SIZE + 1);
    expect(isDialogQueryEnabled({ queryPartyURIs: createPartyIds(5), serviceResources, serviceOwners: [] })).toBe(
      false,
    );
  });

  it('should be disabled when serviceResources exceed limit even with empty queryPartyURIs', () => {
    const serviceResources = createServiceResources(MAX_SERVICE_RESOURCE_SIZE + 1);
    expect(isDialogQueryEnabled({ queryPartyURIs: [], serviceResources, serviceOwners: [] })).toBe(false);
  });

  it('should be enabled when serviceOwners length equals MAX_SERVICE_OWNER_SIZE', () => {
    const serviceOwners = createServiceOwners(MAX_SERVICE_OWNER_SIZE);
    expect(isDialogQueryEnabled({ queryPartyURIs: createPartyIds(5), serviceResources: [], serviceOwners })).toBe(true);
  });

  it('should be disabled when serviceOwners exceed MAX_SERVICE_OWNER_SIZE', () => {
    const serviceOwners = createServiceOwners(MAX_SERVICE_OWNER_SIZE + 1);
    expect(isDialogQueryEnabled({ queryPartyURIs: createPartyIds(5), serviceResources: [], serviceOwners })).toBe(
      false,
    );
  });

  it('should be disabled when serviceOwners exceed limit even with serviceResources present', () => {
    const serviceOwners = createServiceOwners(MAX_SERVICE_OWNER_SIZE + 1);
    expect(
      isDialogQueryEnabled({
        queryPartyURIs: createPartyIds(5),
        serviceResources: ['urn:altinn:resource:some-service'],
        serviceOwners,
      }),
    ).toBe(false);
  });
});
