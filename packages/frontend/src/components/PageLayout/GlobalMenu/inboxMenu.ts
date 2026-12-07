import type { MenuItemProps, MenuItemSize, MenuProps, Theme } from '@altinn/altinn-components';
import {
  ArchiveIcon,
  BellIcon,
  BookmarkIcon,
  Buildings2Icon,
  ChatExclamationmarkIcon,
  DocPencilIcon,
  FileCheckmarkIcon,
  HeartIcon,
  InboxFillIcon,
  MagnifyingGlassIcon,
  MenuGridIcon,
  PadlockLockedFillIcon,
  PersonCircleIcon,
  PlusIcon,
  TrashIcon,
} from '@navikt/aksel-icons';
import { getAccessAMUILink, getInfoPortalLink } from '../../../auth';
import { i18n } from '../../../i18n/config.ts';
import { pruneSearchQueryParams } from '../../../pages/Inbox/queryParams.ts';
import { PageRoutes } from '../../../pages/routes.ts';
import { createMenuItemComponent, isRouteSelected } from './shared.tsx';
import type { UseGlobalMenuProps } from './useGlobalMenu.ts';

export function buildInboxMenu({
  t,
  currentEndUserName,
  pathname,
  currentSearchQuery,
  fromView,
  hasOnlySelfParty,
}: {
  t: (key: string, vars?: Record<string, string>) => string;
  currentEndUserName?: string;
  pathname: string;
  currentSearchQuery: string;
  fromView?: string;
  hasOnlySelfParty: boolean;
}): UseGlobalMenuProps {
  const menuGroups = {
    shortcuts: {
      divider: true,
      defaultIconTheme: 'transparent' as Theme,
      defaultItemSize: 'sm' as MenuItemSize,
      title: t('word.shortcuts'),
    },
    global: {
      divider: false,
    },
    help: {
      divider: true,
      defaultIconTheme: 'transparent' as Theme,
      defaultItemSize: 'sm' as MenuItemSize,
    },
    'inbox-folders': {
      divider: false,
    },
    'profile-shortcut': {
      divider: false,
      title: t('parties.current_end_user', { name: currentEndUserName ?? 'n/a' }),
    },
  };

  const shortcuts: MenuItemProps[] = [
    {
      id: 'new-schema',
      'data-testid': 'sidebar-new-schema',
      groupId: 'shortcuts',
      icon: PlusIcon,
      title: t('altinn.new_schema'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('formsOverview', i18n.language),
      }),
    },
    {
      id: 'profile',
      'data-testid': 'sidebar-profile',
      groupId: 'shortcuts-profile',
      icon: PersonCircleIcon,
      title: t('sidebar.profile'),
      selected: isRouteSelected(pathname, PageRoutes.profile, fromView),
      as: createMenuItemComponent({
        to: PageRoutes.profile + pruneSearchQueryParams(currentSearchQuery),
      }),
    },
    {
      id: 'saved-searches',
      'data-testid': 'sidebar-saved-searches',
      groupId: 'shortcuts-profile',
      icon: MagnifyingGlassIcon,
      title: t('sidebar.saved_searches'),
      selected: isRouteSelected(pathname, PageRoutes.savedSearches, fromView),
      as: createMenuItemComponent({
        to: PageRoutes.savedSearches + pruneSearchQueryParams(currentSearchQuery),
      }),
    },
  ];

  const helpItems: MenuItemProps[] = [
    {
      id: 'start-business',
      'data-testid': 'start-business',
      groupId: 'help',
      icon: Buildings2Icon,
      title: t('global_menu.start_business'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('startNewBusiness', i18n.language),
      }),
    },
    {
      id: 'need-help',
      'data-testid': 'need-help',
      groupId: 'help',
      icon: ChatExclamationmarkIcon,
      title: t('global_menu.need_help'),
      as: createMenuItemComponent({
        to: getInfoPortalLink('help', i18n.language),
      }),
    },
  ];

  const inboxItems: MenuItemProps[] = [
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
      items: [
        {
          id: '2',
          size: 'md',
          'data-testid': 'sidebar-drafts',
          groupId: '2',
          icon: DocPencilIcon,
          title: t('sidebar.drafts'),
          selected: isRouteSelected(pathname, PageRoutes.drafts, fromView),
          as: createMenuItemComponent({
            to: PageRoutes.drafts + pruneSearchQueryParams(currentSearchQuery),
          }),
        },
        {
          id: '3',
          size: 'md',
          'data-testid': 'sidebar-sent',
          groupId: '2',
          icon: FileCheckmarkIcon,
          title: t('sidebar.sent'),
          selected: isRouteSelected(pathname, PageRoutes.sent, fromView),
          as: createMenuItemComponent({
            to: PageRoutes.sent + pruneSearchQueryParams(currentSearchQuery),
          }),
        },
        {
          id: '5',
          size: 'md',
          'data-testid': 'sidebar-archive',
          groupId: '4',
          icon: ArchiveIcon,
          title: t('sidebar.archived'),
          selected: isRouteSelected(pathname, PageRoutes.archive, fromView),
          as: createMenuItemComponent({
            to: PageRoutes.archive + pruneSearchQueryParams(currentSearchQuery),
          }),
        },
        {
          id: '6',
          size: 'md',
          'data-testid': 'sidebar-bin',
          groupId: '4',
          icon: TrashIcon,
          title: t('sidebar.deleted'),
          selected: isRouteSelected(pathname, PageRoutes.bin, fromView),
          as: createMenuItemComponent({
            to: PageRoutes.bin + pruneSearchQueryParams(currentSearchQuery),
          }),
        },
      ],
    },
  ];

  const sidebarMenu: MenuProps = {
    variant: 'tinted',
    groups: {
      ...menuGroups,
      shortcuts: menuGroups.shortcuts,
    },
    items: [
      ...inboxItems,
      ...shortcuts,
      {
        id: 'help-pages',
        'data-testid': 'help-pages',
        groupId: 'help',
        icon: ChatExclamationmarkIcon,
        title: t('floating_dropdown.help_pages'),
        as: createMenuItemComponent({
          to: getInfoPortalLink('inboxHelp', i18n.language),
        }),
      },
    ],
  };

  const profileShortcutItems: MenuItemProps[] = [
    ...(hasOnlySelfParty
      ? []
      : [
          {
            id: '1',
            groupId: 'profile-shortcut',
            icon: HeartIcon,
            size: 'sm' as MenuItemSize,
            title: t('sidebar.profile.parties'),
            selected: isRouteSelected(pathname, PageRoutes.partiesOverview, fromView),
            as: createMenuItemComponent({
              to: PageRoutes.partiesOverview + pruneSearchQueryParams(currentSearchQuery),
            }),
          },
          {
            id: '2',
            groupId: 'profile-shortcut',
            icon: BellIcon,
            size: 'sm' as MenuItemSize,
            title: t('sidebar.profile.notifications'),
            selected: isRouteSelected(pathname, PageRoutes.notifications, fromView),
            as: createMenuItemComponent({
              to: PageRoutes.notifications + pruneSearchQueryParams(currentSearchQuery),
            }),
          },
        ]),
    {
      id: '3',
      groupId: 'profile-shortcut',
      icon: BookmarkIcon,
      size: 'sm',
      title: t('sidebar.saved_searches'),
      selected: isRouteSelected(pathname, PageRoutes.savedSearches, fromView),
      as: createMenuItemComponent({
        to: PageRoutes.savedSearches + pruneSearchQueryParams(currentSearchQuery),
      }),
    },
  ];

  const mobileMenu: MenuProps = {
    groups: menuGroups,
    items: [
      ...inboxItems.map((item, idx) => ({
        ...item,
        items: (item.items ?? []).map((it) => ({
          ...it,
          groupId: 'inbox-folders',
          dataTestId: (it['data-testid'] ?? '') + '-mobile-menu' + (it['data-testid'] ? '' : '-' + idx),
        })),
        dataTestId: (item['data-testid'] ?? '') + '-mobile-menu' + (item['data-testid'] ? '' : '-' + idx),
      })),
      {
        id: 'am',
        groupId: 'global',
        size: 'lg',
        icon: PadlockLockedFillIcon,
        as: 'a',
        href: getAccessAMUILink(),
        title: t('altinn.access_management'),
        selected: false,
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
      {
        groupId: 'profile-shortcut',
        id: 'profile',
        size: 'sm',
        as: createMenuItemComponent({
          to: PageRoutes.profile + pruneSearchQueryParams(currentSearchQuery),
        }),
        icon: PersonCircleIcon,
        title: t('sidebar.profile'),
        selected: false,
      },
      ...profileShortcutItems,
      ...helpItems,
    ],
  };
  const desktopMenu: MenuProps = {
    ...mobileMenu,
    items: [{ ...mobileMenu.items[0], expanded: false, items: [], selected: true }, ...mobileMenu.items.slice(1)],
    groups: {
      ...mobileMenu.groups,
    },
  };

  return { sidebarMenu, mobileMenu, desktopMenu };
}
