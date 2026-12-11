import {
  type ActivityLogSegmentProps,
  activityLogQueryTerms,
  matchesActivityLogSegment,
} from '@altinn/altinn-components';
import { useEffect, useEffectEvent, useMemo, useRef } from 'react';
import { Analytics } from '../../analytics/analytics.ts';
import { ANALYTICS_EVENTS } from '../../analytics/analyticsEvents.ts';
import { activityLogEntryTypes } from '../../utils/activities.tsx';

export type ActivityLogOpenSource = 'page_menu' | 'dialog_body';

interface ActivityLogVisit {
  openedAt: number;
  context: Record<string, string>;
  searchUsed: boolean;
  searchNoResults: boolean;
  selectedKinds: Set<string>;
}

interface UseActivityLogTelemetryProps {
  openSource: ActivityLogOpenSource | null;
  items: ActivityLogSegmentProps[];
  filterAvailable: boolean;
  query: string;
  selectedKinds: string[];
}

const countItems = (items: ActivityLogSegmentProps[]): Record<string, string> => ({
  'items.totalCount': String(items.length),
  ...Object.fromEntries(
    activityLogEntryTypes.map((kind) => [
      `items.${kind}Count`,
      String(items.filter((item) => item.kind === kind).length),
    ]),
  ),
});

const summarizeVisit = (visit: ActivityLogVisit): Record<string, string> => ({
  ...visit.context,
  'duration.ms': String(Date.now() - visit.openedAt),
  'search.used': String(visit.searchUsed),
  'search.noResults': String(visit.searchNoResults),
  'filter.used': String(visit.selectedKinds.size > 0),
  'filter.kinds': activityLogEntryTypes.filter((kind) => visit.selectedKinds.has(kind)).join(','),
});

export const useActivityLogTelemetry = ({
  openSource,
  items,
  filterAvailable,
  query,
  selectedKinds,
}: UseActivityLogTelemetryProps) => {
  const visitRef = useRef<ActivityLogVisit | null>(null);

  const noResults = useMemo(() => {
    const terms = activityLogQueryTerms(query);
    if (items.length === 0 || (terms.length === 0 && selectedKinds.length === 0)) {
      return false;
    }
    return !items.some((item) => matchesActivityLogSegment(item, selectedKinds, terms));
  }, [items, query, selectedKinds]);

  const startVisit = useEffectEvent((source: ActivityLogOpenSource) => {
    const context = { 'open.source': source, 'filter.available': String(filterAvailable) };
    visitRef.current = {
      openedAt: Date.now(),
      context,
      searchUsed: false,
      searchNoResults: false,
      selectedKinds: new Set(),
    };
    Analytics.trackEvent(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_OPEN, { ...context, ...countItems(items) });
  });

  useEffect(() => {
    if (!openSource) {
      return;
    }
    startVisit(openSource);

    const endVisit = () => {
      const visit = visitRef.current;
      visitRef.current = null;
      if (visit) {
        Analytics.trackEvent(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE, summarizeVisit(visit));
      }
    };
    const onPageHide = () => {
      endVisit();
      Analytics.flush();
    };

    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      endVisit();
    };
  }, [openSource]);

  useEffect(() => {
    const visit = visitRef.current;
    if (!visit) {
      return;
    }
    visit.searchUsed ||= query !== '';
    visit.searchNoResults ||= noResults;
    for (const kind of selectedKinds) {
      visit.selectedKinds.add(kind);
    }
  }, [query, noResults, selectedKinds]);
};
