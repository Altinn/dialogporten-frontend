import type { MenuItemProps, MenuItemSize } from '@altinn/altinn-components';
import { BellIcon, BookmarkIcon, HeartIcon } from '@navikt/aksel-icons';
import { Link } from 'react-router';
import { navigationViaState } from '../../../analytics/navigationVia.ts';
import { pruneSearchQueryParams } from '../../../pages/Inbox/queryParams.ts';
import { PageRoutes } from '../../../pages/routes.ts';

export interface MenuBuilderArgs {
  t: (key: string, vars?: Record<string, string>) => string;
  currentEndUserName?: string;
  pathname: string;
  currentSearchQuery: string;
  fromView?: string;
  hasOnlySelfParty: boolean;
}

export const isRouteSelected = (currentRoute: string, targetRoute: PageRoutes, fromView?: string) => {
  if (currentRoute === targetRoute) {
    return true;
  }

  if (fromView && targetRoute === fromView) {
    return true;
  }

  /* default to inbox if no fromView and currentRoute is not a top level route, e.g. viewing a dialog entered the url */
  if (
    !fromView &&
    !Object.values(PageRoutes).includes(currentRoute as PageRoutes) &&
    targetRoute === PageRoutes.inbox
  ) {
    return true;
  }

  return false;
};

export const createMenuItemComponent =
  ({ to, isExternal = false }: { to: string; isExternal?: boolean }): React.FC<MenuItemProps> =>
  ({ onChange, ...props }) => {
    return (
      <Link
        {...props}
        to={to}
        state={navigationViaState('menu')}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      />
    );
  };

/** `sidebar`: under the profile item in the profile sidebar. `globalMenu`: flat list in the main menu. */
export const buildProfileShortcutItems = (
  { t, pathname, currentSearchQuery, fromView, hasOnlySelfParty }: MenuBuilderArgs,
  placement: 'sidebar' | 'globalMenu',
): MenuItemProps[] => {
  const isSidebar = placement === 'sidebar';
  const size: MenuItemSize = isSidebar ? 'md' : 'sm';
  const partyGroupId = isSidebar ? '2' : 'profile-shortcut';
  const savedSearchesGroupId = isSidebar ? 'saved-searches' : 'profile-shortcut';

  const routeItem = (
    id: string,
    groupId: string,
    route: PageRoutes,
    icon: MenuItemProps['icon'],
    titleKey: string,
  ): MenuItemProps => ({
    id,
    groupId,
    icon,
    size,
    title: t(titleKey),
    selected: isRouteSelected(pathname, route, fromView),
    as: createMenuItemComponent({ to: route + pruneSearchQueryParams(currentSearchQuery) }),
  });

  return [
    ...(hasOnlySelfParty
      ? []
      : [
          routeItem('parties', partyGroupId, PageRoutes.partiesOverview, HeartIcon, 'sidebar.profile.parties'),
          routeItem('notifications', partyGroupId, PageRoutes.notifications, BellIcon, 'sidebar.profile.notifications'),
        ]),
    routeItem('saved-searches', savedSearchesGroupId, PageRoutes.savedSearches, BookmarkIcon, 'sidebar.saved_searches'),
  ];
};
