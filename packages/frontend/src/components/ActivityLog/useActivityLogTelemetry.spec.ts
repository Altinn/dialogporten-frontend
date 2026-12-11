import type { ActivityLogSegmentProps } from '@altinn/altinn-components';
import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Analytics } from '../../analytics/analytics.ts';
import { ANALYTICS_EVENTS } from '../../analytics/analyticsEvents.ts';
import { type ActivityLogOpenSource, useActivityLogTelemetry } from './useActivityLogTelemetry.ts';

vi.mock('../../analytics/analytics.ts', () => ({
  Analytics: {
    trackEvent: vi.fn(),
    flush: vi.fn(),
  },
}));

const items: ActivityLogSegmentProps[] = [
  { id: 'a1', kind: 'activity', summary: 'The message was sent' },
  { id: 'a2', kind: 'activity', summary: 'The message was opened' },
  { id: 't1', kind: 'transmission', searchText: 'Tax return receipt' },
  { id: 'n1', kind: 'notification', summary: 'Email notification delivered' },
];

interface Props {
  openSource: ActivityLogOpenSource | null;
  items: ActivityLogSegmentProps[];
  filterAvailable: boolean;
  query: string;
  selectedKinds: string[];
}

const closed: Props = { openSource: null, items, filterAvailable: true, query: '', selectedKinds: [] };

const renderTelemetry = (initialProps: Props = closed) =>
  renderHook((props: Props) => useActivityLogTelemetry(props), { initialProps });

const trackedEvents = (name: string) =>
  vi
    .mocked(Analytics.trackEvent)
    .mock.calls.filter(([eventName]) => eventName === name)
    .map(([, properties]) => properties);

describe('useActivityLogTelemetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('sends nothing while the log is closed', () => {
    const { rerender, unmount } = renderTelemetry();

    rerender({ ...closed, query: 'message' });
    unmount();

    expect(Analytics.trackEvent).not.toHaveBeenCalled();
  });

  it('sends the source, the number of entries of each kind and whether filters are shown when opened', () => {
    const { rerender } = renderTelemetry();

    rerender({ ...closed, openSource: 'page_menu' });

    expect(Analytics.trackEvent).toHaveBeenCalledTimes(1);
    expect(Analytics.trackEvent).toHaveBeenCalledWith(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_OPEN, {
      'open.source': 'page_menu',
      'filter.available': 'true',
      'items.totalCount': '4',
      'items.activityCount': '2',
      'items.transmissionCount': '1',
      'items.notificationCount': '1',
      'items.labelCount': '0',
    });
  });

  it('summarises a visit without search or filters when closed', () => {
    const { rerender } = renderTelemetry({ ...closed, filterAvailable: false });

    rerender({ ...closed, filterAvailable: false, openSource: 'dialog_body' });
    vi.advanceTimersByTime(4200);
    rerender({ ...closed, filterAvailable: false, openSource: null });

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toEqual([
      {
        'open.source': 'dialog_body',
        'filter.available': 'false',
        'duration.ms': '4200',
        'search.used': 'false',
        'search.noResults': 'false',
        'filter.used': 'false',
        'filter.kinds': '',
      },
    ]);
  });

  it('remembers searches, searches without results and every kind selected during the visit', () => {
    const open: Props = { ...closed, openSource: 'page_menu' };
    const { rerender } = renderTelemetry();

    rerender(open);
    rerender({ ...open, query: 'message' });
    rerender({ ...open, query: 'message nothing' });
    rerender({ ...open, query: '' });
    rerender({ ...open, selectedKinds: ['notification'] });
    rerender({ ...open, selectedKinds: ['notification', 'transmission'] });
    rerender({ ...open, selectedKinds: [] });
    rerender(closed);

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toEqual([
      expect.objectContaining({
        'search.used': 'true',
        'search.noResults': 'true',
        'filter.used': 'true',
        'filter.kinds': 'transmission,notification',
      }),
    ]);
  });

  it('does not count a search as without results while it has matches', () => {
    const open: Props = { ...closed, openSource: 'page_menu' };
    const { rerender } = renderTelemetry();

    rerender(open);
    rerender({ ...open, query: 'receipt' });
    rerender({ ...open, query: 'receipt', selectedKinds: ['transmission'] });
    rerender(closed);

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toEqual([
      expect.objectContaining({ 'search.used': 'true', 'search.noResults': 'false' }),
    ]);
  });

  it('never sends the search text', () => {
    const open: Props = { ...closed, openSource: 'page_menu' };
    const { rerender } = renderTelemetry();

    rerender(open);
    rerender({ ...open, query: 'secret search text' });
    rerender(closed);

    expect(JSON.stringify(vi.mocked(Analytics.trackEvent).mock.calls)).not.toContain('secret');
  });

  it('starts every visit afresh', () => {
    const open: Props = { ...closed, openSource: 'page_menu' };
    const { rerender } = renderTelemetry();

    rerender(open);
    rerender({ ...open, query: 'nothing' });
    rerender(closed);
    rerender({ ...open, openSource: 'dialog_body' });
    rerender(closed);

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_OPEN)).toHaveLength(2);
    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toEqual([
      expect.objectContaining({ 'open.source': 'page_menu', 'search.used': 'true', 'search.noResults': 'true' }),
      expect.objectContaining({ 'open.source': 'dialog_body', 'search.used': 'false', 'search.noResults': 'false' }),
    ]);
  });

  it('keeps the counts from when the log was opened when the entries change', () => {
    const open: Props = { ...closed, openSource: 'page_menu' };
    const { rerender } = renderTelemetry();

    rerender(open);
    rerender({ ...open, items: [...items, { id: 'l1', kind: 'label', summary: 'Moved to archive' }] });

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_OPEN)).toEqual([
      expect.objectContaining({ 'items.totalCount': '4', 'items.labelCount': '0' }),
    ]);
    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toEqual([]);
  });

  it('sends the close event when the page is left with the log open', () => {
    const { rerender, unmount } = renderTelemetry();

    rerender({ ...closed, openSource: 'page_menu' });
    vi.advanceTimersByTime(1000);
    unmount();

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toEqual([
      expect.objectContaining({ 'open.source': 'page_menu', 'duration.ms': '1000' }),
    ]);
  });

  it('sends the close event and flushes on pagehide, and only once', () => {
    const { rerender, unmount } = renderTelemetry();

    rerender({ ...closed, openSource: 'dialog_body' });
    window.dispatchEvent(new Event('pagehide'));

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toHaveLength(1);
    expect(Analytics.flush).toHaveBeenCalledAfter(vi.mocked(Analytics.trackEvent));

    unmount();
    window.dispatchEvent(new Event('pagehide'));

    expect(trackedEvents(ANALYTICS_EVENTS.DIALOG_ACTIVITY_LOG_CLOSE)).toHaveLength(1);
    expect(Analytics.flush).toHaveBeenCalledTimes(1);
  });
});
