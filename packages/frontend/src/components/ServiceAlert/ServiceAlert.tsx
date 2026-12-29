import { Alert, Typography } from '@altinn/altinn-components';
import { useTranslation } from 'react-i18next';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import type { ProfileType } from '../../api/hooks/useParties.ts';
import { useFeatureFlag } from '../../featureFlags';
import { type PartyGroup, PartyGroups } from '../../pages/Inbox/queryParams.ts';

const ROLES_OFF_START = new Date('2027-01-06T00:00:00+01:00');
const ROLES_OFF_END = new Date('2027-01-20T00:00:00+01:00');

export const isRolesOffAnnouncementPeriod = (now: Date = new Date()): boolean =>
  now >= ROLES_OFF_START && now < ROLES_OFF_END;

type ServiceAlertAudience = 'person' | 'company';

export const getServiceAlertAudience = (
  selectedProfile: ProfileType,
  selectedGroup: PartyGroup | null,
): ServiceAlertAudience => {
  if (selectedGroup) {
    return selectedGroup === PartyGroups.ALL_COMPANIES ? 'company' : 'person';
  }
  return selectedProfile === 'company' ? 'company' : 'person';
};

interface ServiceAlertProps {
  selectedProfile: ProfileType;
  selectedGroup: PartyGroup | null;
}

export const ServiceAlert = ({ selectedProfile, selectedGroup }: ServiceAlertProps) => {
  const { t } = useTranslation();
  const isUpcomingServiceAlertEnabled = useFeatureFlag<boolean>('inbox.enableUpcomingServiceAlert');
  const isServiceAlertEnforced = useFeatureFlag<boolean>('inbox.enforceServiceAlert');

  if (!isServiceAlertEnforced && !(isUpcomingServiceAlertEnabled && isRolesOffAnnouncementPeriod())) {
    return null;
  }

  const audience = getServiceAlertAudience(selectedProfile, selectedGroup);

  return (
    <Alert variant="warning" heading={t(`serviceAlert.roles_off.${audience}.title`)}>
      <Typography>
        <p>
          {t(`serviceAlert.roles_off.${audience}.description`)}
          <br />
          <a
            href={t(`serviceAlert.roles_off.${audience}.link.href`)}
            onClick={() => trackExternalLinkClick('info_portal', 'service_alert')}
          >
            {t(`serviceAlert.roles_off.${audience}.link.title`)}
          </a>
        </p>
      </Typography>
    </Alert>
  );
};
