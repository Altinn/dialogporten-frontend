import { hashKey, type QueryClient, type QueryKey, skipToken, useQuery, useQueryClient } from '@tanstack/react-query';
import type { SearchDialogFieldsFragment } from 'bff-types-generated';
import { useEffect, useMemo } from 'react';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';

export interface InboxFilterSuggestions {
  orgs: string[];
}

const emptySuggestions: InboxFilterSuggestions = { orgs: [] };

export const clearInboxFilterSuggestions = (queryClient: QueryClient, keepKey?: QueryKey) => {
  const keepHash = keepKey && hashKey(keepKey);
  queryClient.removeQueries({
    queryKey: [QUERY_KEYS.INBOX_FILTER_SUGGESTIONS],
    predicate: (query) => query.queryHash !== keepHash,
  });
};

export const useInboxFilterSuggestions = (partyIds: string[], dialogs: SearchDialogFieldsFragment[] | undefined) => {
  const queryClient = useQueryClient();
  const queryKey = useMemo(
    () => [QUERY_KEYS.INBOX_FILTER_SUGGESTIONS, [...partyIds].sort((a, b) => a.localeCompare(b))],
    [partyIds],
  );
  const { data = emptySuggestions } = useQuery<InboxFilterSuggestions>({
    queryKey,
    queryFn: skipToken,
    gcTime: Number.POSITIVE_INFINITY,
  });

  useEffect(() => {
    clearInboxFilterSuggestions(queryClient, queryKey);
  }, [queryClient, queryKey]);

  useEffect(() => {
    if (!dialogs?.length) return;

    queryClient.setQueryData<InboxFilterSuggestions>(queryKey, (previous = emptySuggestions) => {
      const orgs = new Set(previous.orgs);
      for (const { org } of dialogs) {
        if (org) orgs.add(org);
      }
      if (orgs.size === previous.orgs.length) return undefined;
      return { ...previous, orgs: [...orgs] };
    });
  }, [dialogs, queryClient, queryKey]);

  return data;
};
