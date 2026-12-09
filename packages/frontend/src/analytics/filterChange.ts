import type { FilterState } from '@altinn/altinn-components';
import { FilterCategory } from '../pages/Inbox/filters.tsx';
import { Analytics } from './analytics.ts';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';

export type FilterChangeSource = 'toolbar' | 'scope_shortcut';
type FilterChangeAction = 'add' | 'remove' | 'clear';

interface FilterChange {
  category: string;
  action: FilterChangeAction;
  value?: string;
  selectedCount: number;
}

const DATE_RANGE = 'dateRange';
const FROM_AND_TO_DATE = 'fromAndToDate';

const CATEGORIES_WITH_VALUES = new Set<string>([
  FilterCategory.STATUS,
  FilterCategory.SYSTEM_LABEL,
  FilterCategory.IS_CONTENT_SEEN,
  FilterCategory.UPDATED,
]);

/* org and service values can reveal something about the user, so only their count is sent. */
const TRACKED_CATEGORIES = [FilterCategory.ORG, ...CATEGORIES_WITH_VALUES, FilterCategory.SERVICE];

const getSelectedValues = (state: FilterState): Record<string, string[]> => {
  const selected: Record<string, string[]> = {};

  for (const category of TRACKED_CATEGORIES) {
    const values = (state[category] ?? []).map(String).filter((value) => value !== FROM_AND_TO_DATE);
    if (values.length > 0) selected[category] = values;
  }

  const fromDate = state[FilterCategory.FROM_DATE]?.[0];
  const toDate = state[FilterCategory.TO_DATE]?.[0];
  if (fromDate || toDate) selected[DATE_RANGE] = [`${fromDate ?? ''}|${toDate ?? ''}`];

  return selected;
};

const ALL_CATEGORIES = [...TRACKED_CATEGORIES, DATE_RANGE];

export const getFilterChanges = (previous: FilterState, next: FilterState): FilterChange[] => {
  const previousValues = getSelectedValues(previous);
  const nextValues = getSelectedValues(next);

  return ALL_CATEGORIES.flatMap((category): FilterChange[] => {
    const before = previousValues[category] ?? [];
    const after = nextValues[category] ?? [];
    const added = after.filter((value) => !before.includes(value));
    const removed = before.filter((value) => !after.includes(value));
    if (added.length === 0 && removed.length === 0) return [];

    const action = added.length > 0 ? 'add' : 'remove';
    const value = CATEGORIES_WITH_VALUES.has(category) ? (added[0] ?? removed[0]) : undefined;

    return [{ category, action, value, selectedCount: after.length }];
  });
};

const getClearChanges = (previous: FilterState): FilterChange[] =>
  Object.keys(getSelectedValues(previous)).map((category) => ({ category, action: 'clear', selectedCount: 0 }));

export const trackFilterChange = ({
  previous,
  next,
  source,
  isReset = false,
  hasSearchText,
}: {
  previous: FilterState;
  next: FilterState;
  source: FilterChangeSource;
  isReset?: boolean;
  hasSearchText: boolean;
}) => {
  const changes = isReset ? getClearChanges(previous) : getFilterChanges(previous, next);
  if (changes.length === 0) return;

  const activeCategories = Object.keys(getSelectedValues(next)).join(',');
  for (const { category, action, value, selectedCount } of changes) {
    const properties: Record<string, string | number | boolean> = {
      'filter.category': category,
      'filter.action': action,
      'filter.selectedCount': selectedCount,
      'filter.activeCategories': activeCategories,
      'filter.source': source,
      hasSearchText,
    };
    if (value) properties['filter.value'] = value;

    Analytics.trackEvent(ANALYTICS_EVENTS.INBOX_FILTER_CHANGE, properties);
  }
};
