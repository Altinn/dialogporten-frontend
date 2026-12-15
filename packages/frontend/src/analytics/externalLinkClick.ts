import { Analytics } from './analytics.ts';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';

export type ExternalLinkTarget =
  | 'access_management'
  | 'help'
  | 'info_portal'
  | 'forms_overview'
  | 'altinn_search'
  | 'start_business'
  | 'front_page'
  | 'other';

export type ExternalLinkSource =
  | 'sidebar'
  | 'global_menu'
  | 'header'
  | 'breadcrumb'
  | 'footer'
  | 'dialog'
  | 'access_info_modal'
  | 'party_limit_modal'
  | 'si_notice'
  | 'profile_settings'
  | 'notification_settings'
  | 'error_page'
  | 'alert_banner'
  | 'service_alert';

export const trackExternalLinkClick = (target: ExternalLinkTarget, source: ExternalLinkSource) => {
  Analytics.trackEvent(ANALYTICS_EVENTS.NAVIGATION_EXTERNAL_LINK_CLICK, {
    'link.target': target,
    'link.source': source,
  });
  Analytics.flush();
};
