import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MAX_SERVICE_RESOURCE_SIZE } from '../api/hooks/useDialogs.tsx';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';
import { markServiceSearchUsed, trackServiceFilterClose } from './serviceFilterClose.ts';

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock('./analytics.ts', () => ({ Analytics: { trackEvent } }));

describe('trackServiceFilterClose', () => {
  beforeEach(() => {
    trackEvent.mockClear();
  });

  it('sends the counts, whether the limit was reached and whether the list is the full catalogue', () => {
    trackServiceFilterClose(250, MAX_SERVICE_RESOURCE_SIZE + 1, 1001);

    expect(trackEvent).toHaveBeenCalledWith(ANALYTICS_EVENTS.INBOX_SERVICE_FILTER_CLOSE, {
      'service.availableCountBucket': '101–1000',
      'service.selectedCount': MAX_SERVICE_RESOURCE_SIZE + 1,
      'service.usedSearch': false,
      'service.limitReached': true,
      'service.isFullCatalogue': true,
    });
  });

  it('sends usedSearch only for the close after a search', () => {
    markServiceSearchUsed();
    trackServiceFilterClose(10, 1, 3);
    trackServiceFilterClose(10, 1, 3);

    expect(trackEvent.mock.calls[0][1]).toHaveProperty(['service.usedSearch'], true);
    expect(trackEvent.mock.calls[1][1]).toHaveProperty(['service.usedSearch'], false);
  });
});
