import type { MenuItemProps, MenuItemSize, MenuProps, Theme } from '@altinn/altinn-components';
import {
  ArchiveIcon,
  BookmarkIcon,
  Buildings2Icon,
  ChatExclamationmarkIcon,
  DocPencilIcon,
  FileCheckmarkIcon,
  InboxFillIcon,
  MagnifyingGlassIcon,
  MenuGridIcon,
  PadlockLockedFillIcon,
  PersonCircleIcon,
  PlusIcon,
  TrashIcon,
} from '@navikt/aksel-icons';
import { getExternalLinkMenuItem } from '../../../analytics/externalLinkMenuItem.tsx';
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

export function buildInboxMenu(args: MenuBuilderArgs): UseGlobalMenuProps {
  const { t, currentEndUserName, pathname, currentSearchQuery, fromView } = args;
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
      title: currentEndUserName ? t('parties.current_end_user', { name: currentEndUserName }) : t('word.logged_in'),
    },
  };

  const shortcuts: MenuItemProps[] = [
    {
      id: 'new-schema',
      'data-testid': 'sidebar-new-schema',
      groupId: 'shortcuts',
      icon: PlusIcon,
      title: t('altinn.new_schema'),
      href: getInfoPortalLink('formsOverview', i18n.language),
      as: getExternalLinkMenuItem('forms_overview', 'sidebar'),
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
      icon: BookmarkIcon,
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
      href: getInfoPortalLink('startNewBusiness', i18n.language),
      as: getExternalLinkMenuItem('start_business', 'global_menu'),
    },
    {
      id: 'need-help',
      'data-testid': 'need-help',
      groupId: 'help',
      icon: ChatExclamationmarkIcon,
      title: t('global_menu.need_help'),
      href: getInfoPortalLink('help', i18n.language),
      as: getExternalLinkMenuItem('help', 'global_menu'),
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
        href: getInfoPortalLink('inboxHelp', i18n.language),
        as: getExternalLinkMenuItem('help', 'sidebar'),
      },
    ],
  };

  const profileShortcutItems = buildProfileShortcutItems(args, 'globalMenu');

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
        href: getAccessAMUILink(),
        as: getExternalLinkMenuItem('access_management', 'global_menu'),
        title: t('altinn.access_management'),
        selected: false,
      },
      {
        id: 'all-forms',
        groupId: 'global',
        size: 'lg',
        icon: MenuGridIcon,
        title: t('global_menu.all_forms_services'),
        href: getInfoPortalLink('formsOverview', i18n.language),
        as: getExternalLinkMenuItem('forms_overview', 'global_menu'),
        selected: false,
      },
      {
        id: 'altinn-search',
        groupId: 'global',
        size: 'lg',
        icon: MagnifyingGlassIcon,
        title: t('global_menu.altinn_search'),
        href: getInfoPortalLink('search', i18n.language),
        as: getExternalLinkMenuItem('altinn_search', 'global_menu'),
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
