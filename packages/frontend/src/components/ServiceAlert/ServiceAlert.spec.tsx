import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ProfileType } from '../../api/hooks/useParties.ts';
import { FeatureFlagContext } from '../../featureFlags';
import { type PartyGroup, PartyGroups } from '../../pages/Inbox/queryParams.ts';
import { getServiceAlertAudience, isRolesOffAnnouncementPeriod, ServiceAlert } from './ServiceAlert.tsx';

const PERSON_TITLE = 'Savner du noe i innboksen?';
const COMPANY_TITLE = 'Nå er Altinn-rollene faset ut';

describe('isRolesOffAnnouncementPeriod', () => {
  it.each([
    ['the day before in Oslo', '2027-01-05T22:59:59.999Z', false],
    ['midnight 6 January in Oslo', '2027-01-05T23:00:00.000Z', true],
    ['midday in the middle of the period', '2027-01-12T11:00:00.000Z', true],
    ['the last millisecond in Oslo', '2027-01-19T22:59:59.999Z', true],
    ['midnight 20 January in Oslo', '2027-01-19T23:00:00.000Z', false],
    ['the test day in December', '2026-12-08T11:00:00.000Z', false],
    ['the same period a year later', '2028-01-12T11:00:00.000Z', false],
  ])('returns %s → %s', (_, isoTime, expected) => {
    expect(isRolesOffAnnouncementPeriod(new Date(isoTime))).toBe(expected);
  });
});

describe('getServiceAlertAudience', () => {
  it.each<[ProfileType, PartyGroup | null, 'person' | 'company']>([
    ['person', null, 'person'],
    ['company', null, 'company'],
    ['neutral', PartyGroups.ALL_PERSONS, 'person'],
    ['neutral', PartyGroups.ALL_COMPANIES, 'company'],
  ])('profile %s with group %s → %s', (profile, group, expected) => {
    expect(getServiceAlertAudience(profile, group)).toBe(expected);
  });
});

describe('ServiceAlert', () => {
  const IN_PERIOD = '2027-01-12T11:00:00.000Z';
  const OUTSIDE_PERIOD = '2027-01-21T11:00:00.000Z';

  afterEach(() => {
    vi.useRealTimers();
  });

  const renderServiceAlert = ({
    enabled = true,
    enforced = false,
    now = IN_PERIOD,
    profile = 'person',
    group = null,
  }: {
    enabled?: boolean;
    enforced?: boolean;
    now?: string;
    profile?: ProfileType;
    group?: PartyGroup | null;
  }) => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(now) });

    render(
      <FeatureFlagContext.Provider
        value={{ 'inbox.enableUpcomingServiceAlert': enabled, 'inbox.enforceServiceAlert': enforced }}
      >
        <ServiceAlert selectedProfile={profile} selectedGroup={group} />
      </FeatureFlagContext.Provider>,
    );
  };

  it.each([
    ['upcoming alert enabled, in the period', { enabled: true, enforced: false, now: IN_PERIOD }, true],
    ['upcoming alert disabled, in the period', { enabled: false, enforced: false, now: IN_PERIOD }, false],
    ['upcoming alert enabled, outside the period', { enabled: true, enforced: false, now: OUTSIDE_PERIOD }, false],
    ['enforced, outside the period', { enabled: false, enforced: true, now: OUTSIDE_PERIOD }, true],
  ])('%s → shown: %s', (_, options, shown) => {
    renderServiceAlert(options);

    expect(screen.queryByText(PERSON_TITLE) !== null).toBe(shown);
  });

  it('shows the person message and link when a person is selected', () => {
    renderServiceAlert({ profile: 'person' });

    expect(screen.queryByText(PERSON_TITLE)).not.toBeNull();
    expect(screen.queryByText(COMPANY_TITLE)).toBeNull();
    expect(screen.getByRole('link', { name: 'Les mer om hva du må gjøre' }).getAttribute('href')).toBe(
      'https://info.altinn.no/nyheter/har-du-gitt-noen-tilgang-til-aa-hjelpe-deg-i-altinn-eller-faatt-tilgang-til-aa-hjelpe-andre/',
    );
  });

  it('shows the company message and link when a company is selected', () => {
    renderServiceAlert({ profile: 'company' });

    expect(screen.queryByText(COMPANY_TITLE)).not.toBeNull();
    expect(screen.queryByText(PERSON_TITLE)).toBeNull();
    expect(
      screen
        .getByRole('link', { name: 'Les om fullmakt til tilgangspakker eller enkelttjenester' })
        .getAttribute('href'),
    ).toBe(
      'https://info.altinn.no/nyheter/altinn-rollene-fases-ut-innen-nyttaar-soerg-for-at-relevante-fullmakter-blir-med-videre/',
    );
  });

  it.each([
    ['all persons', PartyGroups.ALL_PERSONS, PERSON_TITLE],
    ['all companies', PartyGroups.ALL_COMPANIES, COMPANY_TITLE],
  ])('shows the matching message when %s is selected', (_, group, title) => {
    renderServiceAlert({ profile: 'neutral', group });

    expect(screen.queryByText(title)).not.toBeNull();
  });
});
