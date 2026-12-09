import type { FilterState } from '@altinn/altinn-components';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';
import { getFilterChanges, trackFilterChange } from './filterChange.ts';

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock('./analytics.ts', () => ({ Analytics: { trackEvent } }));

describe('getFilterChanges', () => {
  it('returns add and remove with the value for categories with fixed values', () => {
    expect(getFilterChanges({ status: ['InProgress'] }, { status: ['InProgress', 'Completed'] })).toEqual([
      { category: 'status', action: 'add', value: 'Completed', selectedCount: 2 },
    ]);
    expect(getFilterChanges({ status: ['InProgress'] }, { status: [] })).toEqual([
      { category: 'status', action: 'remove', value: 'InProgress', selectedCount: 0 },
    ]);
  });

  it('treats switching a date option as adding the new one', () => {
    expect(getFilterChanges({ updated: ['TODAY'] }, { updated: ['THIS_WEEK'] })).toEqual([
      { category: 'updated', action: 'add', value: 'THIS_WEEK', selectedCount: 1 },
    ]);
  });

  it('tracks a custom date range as dateRange, without the dates', () => {
    const withRange = { updated: ['fromAndToDate'], fromDate: ['2026-01-01'], toDate: ['2026-03-31'] };

    expect(getFilterChanges({ updated: ['fromAndToDate'] }, withRange)).toEqual([
      { category: 'dateRange', action: 'add', value: undefined, selectedCount: 1 },
    ]);
  });

  it('returns nothing when no value changed', () => {
    expect(getFilterChanges({ status: ['InProgress'] }, { status: ['InProgress'], org: [] })).toEqual([]);
    expect(getFilterChanges({}, { updated: ['fromAndToDate'] })).toEqual([]);
  });
});

describe('trackFilterChange', () => {
  const track = (previous: FilterState, next: FilterState, options: { isReset?: boolean } = {}) =>
    trackFilterChange({ previous, next, source: 'toolbar', hasSearchText: false, ...options });

  const sentEvents = () => trackEvent.mock.calls.map(([, properties]) => properties);

  beforeEach(() => {
    trackEvent.mockClear();
  });

  it('sends one event per change with the active categories', () => {
    track({ org: ['nav'] }, { org: ['nav'], status: ['Completed'] });

    expect(trackEvent).toHaveBeenCalledWith(ANALYTICS_EVENTS.INBOX_FILTER_CHANGE, {
      'filter.category': 'status',
      'filter.action': 'add',
      'filter.value': 'Completed',
      'filter.selectedCount': 1,
      'filter.activeCategories': 'org,status',
      'filter.source': 'toolbar',
      hasSearchText: false,
    });
  });

  it('never sends the value for service owners and services', () => {
    track({}, { org: ['nav'], service: ['urn:altinn:resource:a'] });

    expect(sentEvents()).toHaveLength(2);
    for (const properties of sentEvents()) {
      expect(properties).not.toHaveProperty(['filter.value']);
    }
  });

  it('sends clear for every active category on reset', () => {
    track({ status: ['Completed'], service: ['urn:altinn:resource:a'] }, {}, { isReset: true });

    expect(sentEvents()).toEqual([
      expect.objectContaining({ 'filter.category': 'status', 'filter.action': 'clear' }),
      expect.objectContaining({ 'filter.category': 'service', 'filter.action': 'clear' }),
    ]);
  });
});
