import type { MenuItemProps, MenuItemSize, MenuProps, Theme } from '@altinn/altinn-components';
import { formatDisplayName } from '@altinn/altinn-components';
import {
  Buildings2Icon,
  ChatExclamationmarkIcon,
  InboxFillIcon,
  InboxIcon,
  MagnifyingGlassIcon,
  MenuGridIcon,
  PadlockLockedFillIcon,
  PersonCircleIcon,
} from '@navikt/aksel-icons';
import { getAccessAMUILink, getInfoPortalLink } from '../../../auth';
import { i18n } from '../../../i18n/config.ts';
import { pruneSearchQueryParams } from '../../../pages/Inbox/queryParams.ts';
import { PageRoutes } from '../../../pages/routes.ts';
import {
  buildProfileShortcutItems,
  createMenuItemComponent,
  isRouteSelected,
  type MenuBuilderArgs,
} from './shared.tsx';
import type { UseGlobalMenuProps } from './useGlobalMenu.ts';

export function buildProfileMenu(args: MenuBuilderArgs): UseGlobalMenuProps {
  const { t, currentEndUserName, pathname, currentSearchQuery, fromView } = args;
  const menuGroups = {
    shortcuts: {
      title: t('word.shortcuts'),
      defaultIconTheme: 'transparent' as Theme,
      defaultItemSize: 'sm' as MenuItemSize,
    },
    global: {
      divider: false,
    },
    help: {
      divider: true,
      defaultIconTheme: 'transparent' as Theme,
      defaultItemSize: 'sm' as MenuItemSize,
    },
    'profile-shortcut': {
      divider: false,
      title: currentEndUserName ? t('parties.current_end_user', { name: currentEndUserName }) : t('word.logged_in'),
    },
  };

  const profileItems: MenuItemProps[] = [
    {
      id: '1',
      groupId: 'global',
      size: 'lg',
      icon: {
        name: formatDisplayName({
          fullName: currentEndUserName ?? '',
          type: 'person',
        }),
      },
      title: t('sidebar.profile'),
      selected: isRouteSelected(pathname, PageRoutes.profile, fromView),
      expanded: true,
      as: createMenuItemComponent({
        to: PageRoutes.profile + pruneSearchQueryParams(currentSearchQuery),
      }),
      items: buildProfileShortcutItems(args, 'sidebar'),
    },
  ];

  const helpItems: MenuItemProps[] = [
    {
      id: 'start-business',
      'data-testid': 'sidebar-start-business',
      groupId: 'help',
      icon: Buildings2Icon,
      size: 'sm',
      title: t('global_menu.start_business'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('startNewBusiness', i18n.language),
      }),
    },
    {
      id: 'need-help',
      'data-testid': 'sidebar-need-help',
      groupId: 'help',
      icon: ChatExclamationmarkIcon,
      size: 'sm',
      title: t('global_menu.need_help'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('help', i18n.language),
      }),
    },
  ];

  const inboxShortcut: MenuItemProps = {
    id: 'profile-inbox-shortcut',
    groupId: 'shortcuts',
    icon: InboxIcon,
    title: t('sidebar.inbox'),
    selected: isRouteSelected(pathname, PageRoutes.inbox, fromView),
    as: createMenuItemComponent({
      to: PageRoutes.inbox + pruneSearchQueryParams(currentSearchQuery),
    }),
  };

  const shortcuts: MenuItemProps[] = [inboxShortcut];

  const sidebarMenu: MenuProps = {
    variant: 'tinted',
    groups: menuGroups,
    items: [
      ...profileItems.map((item, idx) => ({
        ...item,
        iconTheme: idx === 0 ? 'base' : 'tinted',
      })),
      ...shortcuts,
      {
        id: 'help-pages',
        'data-testid': 'sidebar-help-pages',
        groupId: 'help',
        icon: ChatExclamationmarkIcon,
        title: t('floating_dropdown.help_pages'),
        as: createMenuItemComponent({
          to: getInfoPortalLink('profileHelp', i18n.language),
        }),
      },
    ],
  };

  const globalMenuItems: MenuItemProps[] = [
    {
      id: '1',
      'data-testid': 'sidebar-inbox',
      groupId: 'global',
      size: 'lg',
      icon: InboxFillIcon,
      title: t('sidebar.inbox'),
      selected: isRouteSelected(pathname, PageRoutes.inbox, fromView),
      expanded: true,
      as: createMenuItemComponent({
        to: PageRoutes.inbox + pruneSearchQueryParams(currentSearchQuery),
      }),
    },
    {
      id: 'am',
      groupId: 'global',
      size: 'lg',
      selected: false,
      icon: PadlockLockedFillIcon,
      as: 'a',
      href: getAccessAMUILink(),
      title: t('altinn.access_management'),
    },
    {
      id: 'all-forms',
      groupId: 'global',
      size: 'lg',
      icon: MenuGridIcon,
      title: t('global_menu.all_forms_services'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('formsOverview', i18n.language),
      }),
      selected: false,
    },
    {
      id: 'altinn-search',
      groupId: 'global',
      size: 'lg',
      icon: MagnifyingGlassIcon,
      title: t('global_menu.altinn_search'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('search', i18n.language),
      }),
      selected: false,
    },
  ];

  const desktopMenu: MenuProps = {
    groups: menuGroups,
    items: [
      ...globalMenuItems,
      {
        groupId: 'profile-shortcut',
        id: 'profile',
        size: 'sm',
        as: createMenuItemComponent({
          to: PageRoutes.profile + pruneSearchQueryParams(currentSearchQuery),
        }),
        icon: PersonCircleIcon,
        title: t('sidebar.profile'),
        selected: isRouteSelected(pathname, PageRoutes.profile, fromView),
      },
      ...buildProfileShortcutItems(args, 'globalMenu'),
      ...helpItems,
    ],
  };

  return {
    sidebarMenu,
    desktopMenu,
  };
}
