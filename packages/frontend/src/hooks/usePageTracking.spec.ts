import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { createElement } from 'react';
import { MemoryRouter, useNavigate } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Analytics } from '../analytics/analytics.ts';
import { navigationViaState } from '../analytics/navigationVia.ts';
import { usePageTracking } from './usePageTracking.ts';

vi.mock('../analytics/analytics.ts', () => ({
  Analytics: {
    startPageTracking: vi.fn(),
    stopPageTracking: vi.fn(),
    flush: vi.fn(),
    isValidTrackablePage: vi.fn(() => true),
  },
}));

const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(MemoryRouter, { initialEntries: ['/inbox'] }, children);

const renderTrackingWithNavigate = (options: { reactStrictMode?: boolean } = {}) =>
  renderHook(
    () => {
      usePageTracking(true);
      return useNavigate();
    },
    { wrapper, ...options },
  );

const stoppedPageViews = () =>
  vi
    .mocked(Analytics.stopPageTracking)
    .mock.calls.map(([{ pathname, navigationVia }]) => ({ pathname, navigationVia }));

const firePageShow = (persisted: boolean) => {
  const event = new Event('pageshow') as PageTransitionEvent;
  Object.defineProperty(event, 'persisted', { value: persisted });
  window.dispatchEvent(event);
};

describe('usePageTracking', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('stops the page view and flushes on pagehide', () => {
    renderHook(() => usePageTracking(true), { wrapper });

    window.dispatchEvent(new Event('pagehide'));

    expect(Analytics.stopPageTracking).toHaveBeenCalledTimes(1);
    expect(Analytics.stopPageTracking).toHaveBeenCalledWith(expect.objectContaining({ pathname: '/inbox' }));
    expect(Analytics.flush).toHaveBeenCalledTimes(1);
  });

  it('stops the page view in the cleanup when pagehide did not fire', () => {
    const { unmount } = renderHook(() => usePageTracking(true), { wrapper });

    unmount();

    expect(Analytics.stopPageTracking).toHaveBeenCalledTimes(1);
    expect(Analytics.flush).not.toHaveBeenCalled();
  });

  it('starts a new page view when the page is restored from the back/forward cache', () => {
    const { unmount } = renderHook(() => usePageTracking(true), { wrapper });
    expect(Analytics.startPageTracking).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event('pagehide'));
    expect(Analytics.stopPageTracking).toHaveBeenCalledTimes(1);

    firePageShow(true);

    expect(Analytics.startPageTracking).toHaveBeenCalledTimes(2);

    unmount();

    expect(Analytics.stopPageTracking).toHaveBeenCalledTimes(2);
  });

  it('ignores pageshow when the page is not restored from the back/forward cache', () => {
    renderHook(() => usePageTracking(true), { wrapper });

    firePageShow(false);

    expect(Analytics.startPageTracking).toHaveBeenCalledTimes(1);
  });

  it('records how the user navigated to each page', async () => {
    const { result, unmount } = renderTrackingWithNavigate();

    await act(() => result.current('/inbox/dialog-id', { state: { fromView: '/inbox' } }));
    await act(() =>
      result.current('/inbox', { state: { scrollToId: 'dialog-id', ...navigationViaState('back_button') } }),
    );
    await act(() => result.current('/archive', { state: navigationViaState('menu') }));
    await act(() => result.current('/inbox', { state: navigationViaState('breadcrumb') }));
    await act(() => result.current(-1));
    unmount();

    expect(stoppedPageViews()).toEqual([
      { pathname: '/inbox', navigationVia: 'entry' },
      { pathname: '/inbox/dialog-id', navigationVia: 'link' },
      { pathname: '/inbox', navigationVia: 'back_button' },
      { pathname: '/archive', navigationVia: 'menu' },
      { pathname: '/inbox', navigationVia: 'breadcrumb' },
      { pathname: '/archive', navigationVia: 'browser_back' },
    ]);
  });

  it('records browser_back when the user goes back to the page they entered on', async () => {
    const { result, unmount } = renderTrackingWithNavigate();

    await act(() => result.current('/archive', { state: navigationViaState('menu') }));
    await act(() => result.current(-1));
    unmount();

    expect(stoppedPageViews().map(({ navigationVia }) => navigationVia)).toEqual(['entry', 'menu', 'browser_back']);
  });

  it('keeps the entry page as entry when StrictMode runs the effect twice', () => {
    const { unmount } = renderTrackingWithNavigate({ reactStrictMode: true });
    unmount();

    expect(stoppedPageViews().map(({ navigationVia }) => navigationVia)).toEqual(['entry', 'entry']);
  });

  it('records browser_back for a page restored from the back/forward cache', () => {
    const { unmount } = renderHook(() => usePageTracking(true), { wrapper });

    window.dispatchEvent(new Event('pagehide'));
    firePageShow(true);
    unmount();

    expect(stoppedPageViews().map(({ navigationVia }) => navigationVia)).toEqual(['entry', 'browser_back']);
  });

  it('does nothing when analytics is not allowed', () => {
    const { unmount } = renderHook(() => usePageTracking(false), { wrapper });

    window.dispatchEvent(new Event('pagehide'));
    firePageShow(true);
    unmount();

    expect(Analytics.startPageTracking).not.toHaveBeenCalled();
    expect(Analytics.stopPageTracking).not.toHaveBeenCalled();
    expect(Analytics.flush).not.toHaveBeenCalled();
  });
});
