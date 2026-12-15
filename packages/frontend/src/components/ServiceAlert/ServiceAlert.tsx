import { Alert, Typography } from '@altinn/altinn-components';
import { useTranslation } from 'react-i18next';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import { useFeatureFlag } from '../../featureFlags';

const ROLES_OFF_START = new Date('2026-12-08T00:00:00+01:00');
const ROLES_OFF_END = new Date('2026-12-09T00:00:00+01:00');

export const isRolesOffAnnouncementDay = (now: Date = new Date()): boolean =>
  now >= ROLES_OFF_START && now < ROLES_OFF_END;

export const ServiceAlert = () => {
  const { t } = useTranslation();
  const isUpcomingServiceAlertEnabled = useFeatureFlag<boolean>('inbox.enableUpcomingServiceAlert');
  const isServiceAlertEnforced = useFeatureFlag<boolean>('inbox.enforceServiceAlert');

  if (!isServiceAlertEnforced && !(isUpcomingServiceAlertEnabled && isRolesOffAnnouncementDay())) {
    return null;
  }

  return (
    <Alert variant="warning" heading={t('serviceAlert.roles_off.title')}>
      <Typography>
        <p>
          {t('serviceAlert.roles_off.description')}{' '}
          <a
            href={t('serviceAlert.roles_off.link.href')}
            onClick={() => trackExternalLinkClick('help', 'service_alert')}
          >
            {t('serviceAlert.roles_off.link.title')}
          </a>
        </p>
      </Typography>
    </Alert>
  );
};
