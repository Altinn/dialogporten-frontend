import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';
import { getSearchKind, trackSearchSubmit } from './searchSubmit.ts';

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock('./analytics.ts', () => ({ Analytics: { trackEvent } }));

describe('getSearchKind', () => {
  it('classifies the search by letters and digits', () => {
    expect(getSearchKind('skattemelding')).toBe('text');
    expect(getSearchKind('12345678901')).toBe('number');
    expect(getSearchKind('faktura 2024')).toBe('mixed');
    expect(getSearchKind('---')).toBeNull();
  });
});

describe('trackSearchSubmit', () => {
  beforeEach(() => {
    trackEvent.mockClear();
  });

  it('tracks a text-only search without the active filters', () => {
    trackSearchSubmit('text_only', 'faktura 2024', ['status', 'service']);

    expect(trackEvent).toHaveBeenCalledWith(ANALYTICS_EVENTS.INBOX_SEARCH_SUBMIT, {
      'search.option': 'text_only',
      'search.kind': 'mixed',
      'search.wordCount': '2',
      'search.activeFilters': '',
    });
  });

  it('tracks a search with filters including the active filter categories', () => {
    trackSearchSubmit('text_with_filters', '"melding om vedtak"', ['status', 'service']);

    expect(trackEvent).toHaveBeenCalledWith(ANALYTICS_EVENTS.INBOX_SEARCH_SUBMIT, {
      'search.option': 'text_with_filters',
      'search.kind': 'text',
      'search.wordCount': '3+',
      'search.activeFilters': 'status,service',
    });
  });

  it('does not track a search without letters or digits, to reduce noise', () => {
    trackSearchSubmit('text_only', '"""', []);

    expect(trackEvent).not.toHaveBeenCalled();
  });
});
