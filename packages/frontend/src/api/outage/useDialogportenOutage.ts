import { type QueryClient, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { useGlobalState } from '../../useGlobalState.ts';
import { partiesQueryOptions } from '../hooks/partiesQuery.ts';
import type { DialogportenOutage } from './dialogportenOutage.ts';
import { getCurrentOutage, OUTAGE_QUERY_KEY, startDialogportenOutageMonitor } from './dialogportenOutageMonitor.ts';

export const checkDialogportenAvailability = async (queryClient: QueryClient): Promise<boolean> => {
  if (getCurrentOutage(queryClient)) {
    return false;
  }
  try {
    await queryClient.fetchQuery({ ...partiesQueryOptions, staleTime: 0 });
  } catch {
    return false;
  }
  return getCurrentOutage(queryClient) === null;
};

export const useDialogportenOutage = (): DialogportenOutage | null => {
  const [outage] = useGlobalState<DialogportenOutage | null>(QUERY_KEYS.DIALOGPORTEN_OUTAGE, null);
  return outage;
};

export const useDialogportenOutageMonitor = (enabled: boolean): DialogportenOutage | null => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) {
      if (getCurrentOutage(queryClient)) {
        queryClient.setQueryData(OUTAGE_QUERY_KEY, null);
      }
      return;
    }
    return startDialogportenOutageMonitor(queryClient, {
      checkRecovery: () => queryClient.fetchQuery({ ...partiesQueryOptions, staleTime: 0, retry: false }),
    });
  }, [queryClient, enabled]);

  const outage = useDialogportenOutage();
  return enabled ? outage : null;
};
