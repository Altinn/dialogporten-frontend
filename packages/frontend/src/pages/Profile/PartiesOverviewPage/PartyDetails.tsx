import {
  type AccountListItemType,
  AccountOrganization,
  type AccountOrganizationItemProps,
  Button,
  Heading,
  Section,
  type SettingsItemProps,
  SettingsList,
  type SettingsListProps,
  Typography,
} from '@altinn/altinn-components';
import type { PartyFieldsFragment } from 'bff-types-generated';
import { t } from 'i18next';
import { type ReactNode, useMemo } from 'react';
import { trackExternalLinkClick } from '../../../analytics/externalLinkClick.ts';
import { useNotificationAddressByOrgNumber } from '../../../api/hooks/useNotificationAddressByOrgNumber.ts';
import { createChangePartyAndRedirect, getAccessAMUILink } from '../../../auth';
import { getOrgNo } from '../../../components/PageLayout/Accounts/useAccounts.tsx';
import { SettingsType } from '../useSettings.tsx';

export interface PartyDetailsProps {
  type: AccountListItemType;
  currentParty: PartyFieldsFragment;
  settings: SettingsItemProps[];
  getGoToInboxButton: (party: { party: string; isCurrentEndUser: boolean }) => {
    label: string;
    [key: string]: unknown;
  };
  getCompanySettings: (id: string) => SettingsListProps['items'];
  getPersonSettings: (party: PartyFieldsFragment) => SettingsItemProps[];
  getOrganizationAccounts: (
    currentParty: { party: string } | undefined,
    parentParty: PartyFieldsFragment | undefined,
  ) => AccountOrganizationItemProps[];
  parentParty: PartyFieldsFragment | undefined;
}

type InboxButton = ReturnType<PartyDetailsProps['getGoToInboxButton']>;

const GoToInboxButton = ({ button: { label, ...buttonProps } }: { button: InboxButton }) => (
  <Button {...buttonProps} size="sm" variant="outline">
    {label}
  </Button>
);

const NotificationSettingsSection = ({ children }: { children: ReactNode }) => (
  <Section spacing={2}>
    <Heading as="h3" size="xs" weight="medium">
      {t('parties.details.notifications_title')}
    </Heading>
    {children}
  </Section>
);

export const PartyDetails = ({
  type,
  currentParty,
  settings,
  getGoToInboxButton,
  getCompanySettings,
  getPersonSettings,
  getOrganizationAccounts,
  parentParty,
}: PartyDetailsProps) => {
  const organizationAccounts = useMemo((): AccountOrganizationItemProps[] => {
    if (type !== 'company') return [];
    return getOrganizationAccounts(currentParty, parentParty);
  }, [type, currentParty, parentParty, getOrganizationAccounts]);
  const inboxButton = getGoToInboxButton(currentParty);

  const orgNo = getOrgNo(currentParty.party);
  const { hasAccess: hasOrganizationSettingsAccess, isLoading: isOrganizationSettingsAccessLoading } =
    useNotificationAddressByOrgNumber(orgNo);
  const showOrganizationSettingsLink = !isOrganizationSettingsAccessLoading && hasOrganizationSettingsAccess;

  if (currentParty.isCurrentEndUser) {
    const contactSettings = settings.filter((s) => s.groupId === SettingsType.contact);
    return (
      <Section spacing={3} color="person">
        <GoToInboxButton button={inboxButton} />
        {contactSettings?.length > 0 && <SettingsList items={contactSettings} variant="menu" />}
      </Section>
    );
  }

  if (type === 'company') {
    const companySettings = getCompanySettings(currentParty.party);
    return (
      <Section spacing={6} color="company">
        {showOrganizationSettingsLink && (
          <Typography as="p" size="xs" data-variant="subtle">
            <a
              href={createChangePartyAndRedirect(currentParty.partyUuid, `${getAccessAMUILink()}/settings`)}
              onClick={() => trackExternalLinkClick('access_management', 'notification_settings')}
            >
              {t('parties.details.organization_settings_link')}
            </a>
          </Typography>
        )}
        <GoToInboxButton button={inboxButton} />
        <NotificationSettingsSection>
          {companySettings && (
            <SettingsList
              items={companySettings}
              groups={{
                orgNr: {
                  title: t('profile.settings.organization_information'),
                },
              }}
              variant="menu"
            />
          )}
        </NotificationSettingsSection>
        {(organizationAccounts?.length ?? 0) > 0 && <AccountOrganization items={organizationAccounts} />}
      </Section>
    );
  }

  if (type === 'person') {
    const settings = getPersonSettings(currentParty);
    return (
      <Section spacing={6} color="person">
        <GoToInboxButton button={inboxButton} />
        <NotificationSettingsSection>
          {settings?.length > 0 && <SettingsList items={settings} variant="menu" />}
        </NotificationSettingsSection>
      </Section>
    );
  }

  return null;
};
