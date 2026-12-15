import { NavigationType } from 'react-router';

export type NavigationVia = 'entry' | 'back_button' | 'breadcrumb' | 'browser_back' | 'menu' | 'link';

export type StateNavigationVia = Extract<NavigationVia, 'back_button' | 'breadcrumb' | 'menu'>;

const stateNavigationVias: ReadonlySet<string> = new Set<StateNavigationVia>(['back_button', 'breadcrumb', 'menu']);

export const navigationViaState = (navigationVia: StateNavigationVia) => ({ navigationVia });

const getStateNavigationVia = (state: unknown): StateNavigationVia | undefined => {
  const navigationVia = (state as { navigationVia?: unknown } | null)?.navigationVia;
  return typeof navigationVia === 'string' && stateNavigationVias.has(navigationVia)
    ? (navigationVia as StateNavigationVia)
    : undefined;
};

export const getNavigationVia = ({
  navigationType,
  state,
  isEntry,
}: {
  navigationType: NavigationType;
  state: unknown;
  isEntry: boolean;
}): NavigationVia => {
  if (navigationType === NavigationType.Pop) {
    return isEntry ? 'entry' : 'browser_back';
  }
  return getStateNavigationVia(state) ?? (isEntry ? 'entry' : 'link');
};
