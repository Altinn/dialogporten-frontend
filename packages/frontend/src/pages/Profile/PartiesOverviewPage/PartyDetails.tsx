import {
  type AccountListItemType,
  AccountOrganization,
  type AccountOrganizationItemProps,
  Button,
  ButtonGroup,
  Heading,
  Section,
  type SettingsItemProps,
  SettingsList,
  type SettingsListProps,
  Typography,
} from '@altinn/altinn-components';
import type { PartyFieldsFragment } from 'bff-types-generated';
import { t } from 'i18next';
import { useMemo } from 'react';
import { trackExternalLinkClick } from '../../../analytics/externalLinkClick.ts';
import { createChangePartyAndRedirect, getAccessAMUILink } from '../../../auth';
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
  const buttons = [getGoToInboxButton(currentParty)];

  if (currentParty.isCurrentEndUser) {
    const contactSettings = settings.filter((s) => s.groupId === SettingsType.contact);
    return (
      <Section spacing={3} color="person">
        {buttons && (
          <ButtonGroup size="sm">
            {buttons.map((button) => {
              const { variant, label, ...buttonProps } = button;
              return (
                <Button {...buttonProps} variant="outline" key={button.label}>
                  {label}
                </Button>
              );
            })}
          </ButtonGroup>
        )}
        {contactSettings?.length > 0 && <SettingsList items={contactSettings} variant="menu" />}
      </Section>
    );
  }

  if (type === 'company') {
    const companySettings = getCompanySettings(currentParty.party);
    return (
      <Section spacing={6} color="company">
        <Typography as="p" size="xs" data-variant="subtle">
          <a
            href={createChangePartyAndRedirect(currentParty.partyUuid, `${getAccessAMUILink()}/settings`)}
            onClick={() => trackExternalLinkClick('access_management', 'notification_settings')}
          >
            {t('parties.details.organization_settings_link')}
          </a>
        </Typography>
        {buttons && (
          <ButtonGroup size="sm">
            {buttons.map((button) => {
              const { variant, label, ...buttonProps } = button;
              return (
                <Button {...buttonProps} variant="outline" key={button.label}>
                  {label}
                </Button>
              );
            })}
          </ButtonGroup>
        )}
        <Section spacing={2}>
          <Heading as="h3" size="xs" weight="medium">
            {t('parties.details.notifications_title')}
          </Heading>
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
        </Section>
        {(organizationAccounts?.length ?? 0) > 0 && <AccountOrganization items={organizationAccounts} />}
      </Section>
    );
  }

  if (type === 'person') {
    const settings = getPersonSettings(currentParty);
    return (
      <Section spacing={6} color="person">
        {buttons && (
          <ButtonGroup size="sm">
            {buttons.map((button) => {
              const { variant, label, ...buttonProps } = button;
              return (
                <Button {...buttonProps} variant="outline" key={button.label}>
                  {label}
                </Button>
              );
            })}
          </ButtonGroup>
        )}
        <Section spacing={2}>
          <Heading as="h3" size="xs" weight="medium">
            {t('parties.details.notifications_title')}
          </Heading>
          {settings?.length > 0 && <SettingsList items={settings} variant="menu" />}
        </Section>
      </Section>
    );
  }

  return null;
};
