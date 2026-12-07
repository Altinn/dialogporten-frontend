import { afterEach, describe, expect, it } from 'vitest';
import { getPageViewTitle, setPageViewContext } from './pageViewTitle.ts';

describe('getPageViewTitle', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('uses only the page name when no search or filters are used', () => {
    window.history.replaceState(null, '', '/inbox/dialog-id');
    setPageViewContext({ hasSearch: false, filterKeys: [] });

    expect(getPageViewTitle('Dialog Details', '/inbox/dialog-id')).toBe('Dialog Details');
  });

  it('adds whether search and which filter types were used', () => {
    setPageViewContext({ hasSearch: true, filterKeys: ['org', 'status'] });

    expect(getPageViewTitle('Inbox', '/')).toBe('Inbox + Search + Filters: org, status');
  });

  it('adds filter types without search', () => {
    setPageViewContext({ hasSearch: false, filterKeys: ['status'] });

    expect(getPageViewTitle('Inbox', '/')).toBe('Inbox + Filters: status');
  });

  it('ignores context set on another page', () => {
    setPageViewContext({ hasSearch: true, filterKeys: ['org'] });

    expect(getPageViewTitle('Archive', '/archive')).toBe('Archive');
  });
});
