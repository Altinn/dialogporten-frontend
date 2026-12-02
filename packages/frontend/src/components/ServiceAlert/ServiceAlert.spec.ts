import { describe, expect, it } from 'vitest';
import { isRolesOffAnnouncementDay } from './ServiceAlert.tsx';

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
