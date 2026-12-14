import type { Query, QueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import {
  type DialogportenOutage,
  getDialogportenOutage,
  getPartiesOutage,
  getRecoveryCheckDelay,
  isSameOutage,
} from './dialogportenOutage.ts';

export const OUTAGE_QUERY_KEY = [QUERY_KEYS.DIALOGPORTEN_OUTAGE];
const PARTIES_QUERY_KEY = [QUERY_KEYS.PARTIES];

interface DialogportenOutageMonitorOptions {
  checkRecovery: () => Promise<unknown>;
  random?: () => number;
}

export const getCurrentOutage = (queryClient: QueryClient): DialogportenOutage | null =>
  queryClient.getQueryData<DialogportenOutage | null>(OUTAGE_QUERY_KEY) ?? null;

const isPartiesQuery = (query: Query) => query.queryKey.length === 1 && query.queryKey[0] === QUERY_KEYS.PARTIES;

const isPausedDuringOutage = (query: Query) => !isPartiesQuery(query) && query.meta?.pauseDuringOutage === true;

export const startDialogportenOutageMonitor = (
  queryClient: QueryClient,
  { checkRecovery, random = Math.random }: DialogportenOutageMonitorOptions,
): (() => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let attempt = 0;

  const setOutage = (outage: DialogportenOutage | null) => {
    if (!isSameOutage(getCurrentOutage(queryClient), outage)) {
      queryClient.setQueryData(OUTAGE_QUERY_KEY, outage);
    }
  };

  const scheduleCheck = (outage: DialogportenOutage) => {
    clearTimeout(timer);
    timer = setTimeout(
      () => {
        timer = undefined;
        checkRecovery().catch(() => undefined);
      },
      getRecoveryCheckDelay(outage, attempt, random),
    );
    attempt += 1;
  };

  const enterOutage = (outage: DialogportenOutage, reschedule: boolean) => {
    const isNewOutage = getCurrentOutage(queryClient) === null;
    setOutage(outage);
    if (isNewOutage) {
      void queryClient.cancelQueries({ predicate: isPausedDuringOutage });
    }
    if (reschedule || timer === undefined) {
      scheduleCheck(outage);
    }
  };

  const recover = () => {
    clearTimeout(timer);
    timer = undefined;
    attempt = 0;
    if (getCurrentOutage(queryClient) === null) {
      return;
    }
    setOutage(null);
    void queryClient.invalidateQueries({ predicate: isPausedDuringOutage });
  };

  const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated') {
      return;
    }
    const { action, query } = event;
    if (isPartiesQuery(query)) {
      if (action.type === 'success' && !action.manual) {
        recover();
      } else if (action.type === 'error') {
        enterOutage(getPartiesOutage(action.error), true);
      }
      return;
    }
    if (action.type === 'error' || action.type === 'failed') {
      const outage = getDialogportenOutage(action.error);
      if (outage && (action.type === 'error' || outage.kind === 'maintenance')) {
        enterOutage(outage, false);
      }
    }
  });

  const partiesState = queryClient.getQueryState(PARTIES_QUERY_KEY);
  const currentOutage = getCurrentOutage(queryClient);
  if (partiesState?.status === 'error') {
    enterOutage(getPartiesOutage(partiesState.error), true);
  } else if (currentOutage) {
    scheduleCheck(currentOutage);
  }

  return () => {
    unsubscribe();
    clearTimeout(timer);
    timer = undefined;
  };
};
