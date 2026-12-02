import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FeatureFlagContext } from '../../featureFlags';
import { isRolesOffAnnouncementDay, ServiceAlert } from './ServiceAlert.tsx';

describe('isRolesOffAnnouncementDay', () => {
  it.each([
    ['the day before in Oslo', '2026-12-07T22:59:59.999Z', false],
    ['midnight in Oslo', '2026-12-07T23:00:00.000Z', true],
    ['midday in Oslo', '2026-12-08T11:00:00.000Z', true],
    ['the last millisecond in Oslo', '2026-12-08T22:59:59.999Z', true],
    ['the next midnight in Oslo', '2026-12-08T23:00:00.000Z', false],
    ['8 December in a later year', '2027-12-08T11:00:00.000Z', false],
  ])('returns %s → %s', (_, isoTime, expected) => {
    expect(isRolesOffAnnouncementDay(new Date(isoTime))).toBe(expected);
  });
});

describe('ServiceAlert', () => {
  const ON_THE_DAY = '2026-12-08T11:00:00.000Z';
  const ANOTHER_DAY = '2026-12-10T11:00:00.000Z';

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ['upcoming alert enabled, on the day', { enabled: true, enforced: false, now: ON_THE_DAY }, true],
    ['upcoming alert disabled, on the day', { enabled: false, enforced: false, now: ON_THE_DAY }, false],
    ['upcoming alert enabled, another day', { enabled: true, enforced: false, now: ANOTHER_DAY }, false],
    ['enforced, another day', { enabled: false, enforced: true, now: ANOTHER_DAY }, true],
  ])('%s → shown: %s', (_, { enabled, enforced, now }, shown) => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(now) });

    render(
      <FeatureFlagContext.Provider
        value={{ 'inbox.enableUpcomingServiceAlert': enabled, 'inbox.enforceServiceAlert': enforced }}
      >
        <ServiceAlert />
      </FeatureFlagContext.Provider>,
    );

    expect(screen.queryByText('I dag tester vi deaktivering av Altinn-rollene') !== null).toBe(shown);
  });
});
