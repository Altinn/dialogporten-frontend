import type { MenuProps } from '@altinn/altinn-components';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { PageRoutes } from '../../../pages/routes.ts';
import { buildInboxMenu } from './inboxMenu.ts';
import { buildProfileMenu } from './profileMenu.ts';
import type { MenuBuilderArgs } from './shared.tsx';

export interface UseGlobalMenuProps {
  sidebarMenu: MenuProps;
  desktopMenu: MenuProps;
  mobileMenu?: MenuProps;
}

export const useGlobalMenu = ({
  currentEndUserName,
  hasOnlySelfParty,
}: Pick<MenuBuilderArgs, 'currentEndUserName' | 'hasOnlySelfParty'>): UseGlobalMenuProps => {
  const { pathname, search: currentSearchQuery, state } = useLocation();
  const isProfile = pathname.includes(PageRoutes.profile);
  const fromView = (state as { fromView?: string })?.fromView;
  const { t } = useTranslation();
  const args: MenuBuilderArgs = {
    t,
    currentEndUserName,
    pathname,
    currentSearchQuery,
    fromView,
    hasOnlySelfParty,
  };

  return isProfile ? buildProfileMenu(args) : buildInboxMenu(args);
};
