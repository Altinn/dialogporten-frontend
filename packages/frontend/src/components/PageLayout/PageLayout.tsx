import {
  type Color,
  type FooterProps,
  Layout,
  type LayoutColor,
  type LayoutProps,
  type LayoutTheme,
  type Size,
  SkyraSurvey,
  Snackbar,
  useConsent,
  useSkyraReload,
} from '@altinn/altinn-components';
import { useQueryClient } from '@tanstack/react-query';
import type { PartyFieldsFragment } from 'bff-types-generated';
import i18n from 'i18next';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, type LinkProps, Outlet, useLocation, useSearchParams } from 'react-router';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import { navigationViaState } from '../../analytics/navigationVia.ts';
import { useCurrentEndUser, useSelectedProfile } from '../../api/hooks/usePartiesSelectors.ts';
import { useDialogportenOutageMonitor } from '../../api/outage/useDialogportenOutage.ts';
import { getFrontPageLink } from '../../auth/url.ts';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { useFeatureFlag } from '../../featureFlags';
import { getSearchStringFromQueryParams, type PartyGroup } from '../../pages/Inbox/queryParams.ts';
import { useProfile } from '../../pages/Profile/useProfile.tsx';
import { PageRoutes } from '../../pages/routes.ts';
import { useGlobalState } from '../../useGlobalState.ts';
import { DialogportenOutageFallback } from '../DialogportenOutage/DialogportenOutageFallback.tsx';
import { useAuth } from '../Login/AuthContext.tsx';
import { isRolesOffAnnouncementPeriod } from '../ServiceAlert/ServiceAlert.tsx';
import { useFooter } from './Footer/useFooter.ts';
import { getPageRouteTitle } from './pageRouteToTitle.ts';
import { useHeaderConfig } from './useHeaderConfig.tsx';

export const ProtectedPageLayout = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return null;
  }
  return <PageLayout />;
};

export const PageLayout: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [docTitle] = useGlobalState<string>(QUERY_KEYS.CURRENT_DIALOG_TITLE, '');
  const [bulkMode, setBulkMode] = useGlobalState<boolean>(QUERY_KEYS.BULK_MODE, false);
  const selectedProfile = useSelectedProfile();
  const currentEndUser = useCurrentEndUser();
  const [selectedGroup] = useGlobalState<PartyGroup | null>(QUERY_KEYS.SELECTED_GROUP, null);
  const [selectedParties] = useGlobalState<PartyFieldsFragment[]>(QUERY_KEYS.SELECTED_PARTIES, []);
  const [isErrorState] = useGlobalState<boolean>(QUERY_KEYS.ERROR_STATE, false);
  const isOutageFallbackEnabled = useFeatureFlag<boolean>('global.enableOutageFallback');
  const outage = useDialogportenOutageMonitor(isOutageFallbackEnabled);
  const { headerProps, sidebarMenu } = useHeaderConfig();
  const footer: FooterProps = useFooter();
  const { state, pathname } = useLocation();
  const fromView = (state as { fromView?: string })?.fromView;
  const { consent, rejectAll, acceptAll, isAnswered } = useConsent();
  const isCookieBannerEnabled = useFeatureFlag<boolean>('global.enableCookieBanner');
  const isSkyraEnabled = useFeatureFlag<boolean>('global.enableSkyra') && isCookieBannerEnabled;
  useSkyraReload(pathname);

  useProfile();

  const location = useLocation();
  const isInitialRender = useRef(true);

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs synchronously after DOM mutations but before the browser paints.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (bulkMode) {
      setBulkMode(false);
    }

    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    document.body.setAttribute('tabindex', '-1');
    document.body.focus({ preventScroll: true });
    document.body.removeAttribute('tabindex');
  }, [location.pathname]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Full control of what triggers this code is needed
  useEffect(() => {
    const searchString = getSearchStringFromQueryParams(searchParams);
    queryClient.setQueryData(['search'], () => searchString || '');
  }, [searchParams]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: rebuild breadcrumbs only when the route or language changes
  const breadcrumbItems = useMemo(() => {
    const isProfile = location.pathname.includes(PageRoutes.profile);
    const steps = [
      {
        label: t('route.titles.start'),
        as: ({ onClick, ...props }: LinkProps) => {
          return (
            <Link
              {...props}
              to={getFrontPageLink(i18n.language)}
              onClick={(event) => {
                trackExternalLinkClick('front_page', 'breadcrumb');
                onClick?.(event);
              }}
            />
          );
        },
      },
    ];

    if (isProfile) {
      steps.push({
        label: t('sidebar.profile'),
        as: (props) => (
          <Link {...props} to="/profile" state={navigationViaState('breadcrumb')}>
            {t('sidebar.profile')}
          </Link>
        ),
      });

      const initialPath = (fromView || location.pathname) as PageRoutes;
      const pageRouteTitle = getPageRouteTitle(initialPath);

      if (location.pathname !== PageRoutes.profile) {
        steps.push({
          label: pageRouteTitle,
          as: (props) => (
            <Link {...props} to={initialPath} state={navigationViaState('breadcrumb')}>
              {pageRouteTitle}
            </Link>
          ),
        });
      }
    } else {
      const initialPath = (fromView || location.pathname) as PageRoutes;
      const pageRouteTitle = getPageRouteTitle(initialPath);
      const isDialogDetails = location.pathname.includes('/inbox/');

      steps.push({
        label: t('sidebar.inbox'),
        as: (props) => (
          <Link {...props} to={'/'} state={navigationViaState('breadcrumb')}>
            {t('sidebar.inbox')}
          </Link>
        ),
      });

      if (location.pathname !== PageRoutes.inbox) {
        const shouldSkip = isDialogDetails && fromView === PageRoutes.inbox;

        if (!shouldSkip && pageRouteTitle) {
          steps.push({
            label: pageRouteTitle,
            as: (props) => (
              <Link {...props} to={initialPath} state={navigationViaState('breadcrumb')}>
                {pageRouteTitle}
              </Link>
            ),
          });
        }
      }

      if (isDialogDetails && docTitle) {
        steps.push({
          label: docTitle,
          as: (props) => (
            <Link {...props} to={location.pathname} state={{ fromView, ...navigationViaState('breadcrumb') }}>
              {docTitle}
            </Link>
          ),
        });
      }
    }

    return steps;
  }, [location.pathname, fromView, docTitle]);

  let color: LayoutColor = 'neutral';
  let theme: LayoutTheme = 'default';

  const isSinglePartyMatchingCurrentUser =
    selectedProfile === 'person' && selectedParties.length === 1 && selectedParties[0].party === currentEndUser?.party;

  if (isSinglePartyMatchingCurrentUser) {
    color = 'person';
    theme = 'subtle';
  } else if (selectedGroup) {
    color = 'person';
    theme = 'neutral';
  } else {
    color = selectedProfile === 'company' ? 'company' : 'person';
    theme = 'subtle';
  }

  const layoutProps: LayoutProps = {
    theme,
    color,
    banner: isRolesOffAnnouncementPeriod()
      ? undefined
      : {
          title: t('altinn_roles_phaseout_banner.title'),
          link: { label: t('altinn_roles_phaseout_banner.link'), href: t('altinn_roles_phaseout_banner.href') },
          color: 'warning',
        },
    skipLink: {
      href: '#main-content',
      color: 'inherit' as Color,
      size: 'xs' as Size,
      children: t('skip_link.jumpto'),
    },
    header: headerProps,
    footer,
    sidebar: {
      sticky: true,
      menu: sidebarMenu,
      hidden: isErrorState || bulkMode || outage !== null,
    },
    breadcrumbs: {
      ariaLabel: t('breadcrumbs.aria_label'),
      items: breadcrumbItems,
    },
    cookieBanner:
      !isCookieBannerEnabled || isAnswered
        ? undefined
        : {
            onAccept: acceptAll,
            onReject: rejectAll,
          },
  };

  return (
    <Layout {...layoutProps}>
      {isSkyraEnabled && <SkyraSurvey consent={consent.statistics} />}
      {outage ? <DialogportenOutageFallback kind={outage.kind} /> : <Outlet />}
      <Snackbar />
    </Layout>
  );
};
