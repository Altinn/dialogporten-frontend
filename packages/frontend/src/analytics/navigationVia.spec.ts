import { NavigationType } from 'react-router';
import { describe, expect, it } from 'vitest';
import { getNavigationVia, navigationViaState, type StateNavigationVia } from './navigationVia.ts';

describe('getNavigationVia', () => {
  it('is entry for the first page, also after a redirect', () => {
    expect(getNavigationVia({ navigationType: NavigationType.Pop, state: null, isEntry: true })).toBe('entry');
    expect(getNavigationVia({ navigationType: NavigationType.Replace, state: null, isEntry: true })).toBe('entry');
  });

  it('is entry when the first page is reloaded, whatever the history entry state says', () => {
    expect(
      getNavigationVia({ navigationType: NavigationType.Pop, state: navigationViaState('menu'), isEntry: true }),
    ).toBe('entry');
  });

  it('is browser_back for back/forward, also to an entry first reached from the menu', () => {
    expect(getNavigationVia({ navigationType: NavigationType.Pop, state: null, isEntry: false })).toBe('browser_back');
    expect(
      getNavigationVia({ navigationType: NavigationType.Pop, state: navigationViaState('menu'), isEntry: false }),
    ).toBe('browser_back');
  });

  it.each<StateNavigationVia>(['back_button', 'breadcrumb', 'menu'])('reads %s from the router state', (via) => {
    expect(
      getNavigationVia({
        navigationType: NavigationType.Push,
        state: { scrollToId: 'dialog-id', ...navigationViaState(via) },
        isEntry: false,
      }),
    ).toBe(via);
  });

  it('is link for other navigations and unknown state values', () => {
    expect(getNavigationVia({ navigationType: NavigationType.Push, state: null, isEntry: false })).toBe('link');
    expect(getNavigationVia({ navigationType: NavigationType.Push, state: { fromView: '/' }, isEntry: false })).toBe(
      'link',
    );
    expect(
      getNavigationVia({ navigationType: NavigationType.Push, state: { navigationVia: 'entry' }, isEntry: false }),
    ).toBe('link');
    expect(getNavigationVia({ navigationType: NavigationType.Replace, state: 'text', isEntry: false })).toBe('link');
  });

  it('uses the router state when consent is given on a page reached from the menu', () => {
    expect(
      getNavigationVia({ navigationType: NavigationType.Push, state: navigationViaState('menu'), isEntry: true }),
    ).toBe('menu');
  });
});
