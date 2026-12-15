import { describe, expect, it, vi } from 'vitest';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';
import { trackExternalLinkClick } from './externalLinkClick.ts';

const { trackEvent, flush } = vi.hoisted(() => ({ trackEvent: vi.fn(), flush: vi.fn() }));
vi.mock('./analytics.ts', () => ({ Analytics: { trackEvent, flush } }));

describe('trackExternalLinkClick', () => {
  it('sends the target and source only, and flushes before the browser leaves the page', () => {
    trackExternalLinkClick('help', 'sidebar');

    expect(trackEvent).toHaveBeenCalledWith(ANALYTICS_EVENTS.NAVIGATION_EXTERNAL_LINK_CLICK, {
      'link.target': 'help',
      'link.source': 'sidebar',
    });
    expect(flush).toHaveBeenCalledAfter(trackEvent);
  });
});
