import { MAX_SERVICE_RESOURCE_SIZE } from '../api/hooks/useDialogs.tsx';
import { Analytics } from './analytics.ts';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';
import { getCountBucket } from './countBucket.ts';

/* Above this many parties, Dialogporten returns every service. */
const FULL_CATALOGUE_PARTY_COUNT = 1000;

let usedSearch = false;

export const markServiceSearchUsed = () => {
  usedSearch = true;
};

export const trackServiceFilterClose = (availableCount: number, selectedCount: number, partyCount: number) => {
  Analytics.trackEvent(ANALYTICS_EVENTS.INBOX_SERVICE_FILTER_CLOSE, {
    'service.availableCountBucket': getCountBucket(availableCount),
    'service.selectedCount': selectedCount,
    'service.usedSearch': usedSearch,
    'service.limitReached': selectedCount > MAX_SERVICE_RESOURCE_SIZE,
    'service.isFullCatalogue': partyCount > FULL_CATALOGUE_PARTY_COUNT,
  });
  usedSearch = false;
};
