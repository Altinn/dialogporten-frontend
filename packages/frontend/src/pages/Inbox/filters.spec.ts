import type { OrganizationFieldsFragment } from 'bff-types-generated';
import { describe, expect, it } from 'vitest';
import { FilterCategory, getFilters, getServiceOwnerSearchWords } from './filters.tsx';

const makeOrg = (id: string, name: string): OrganizationFieldsFragment => ({
  id,
  logo: null,
  orgnr: null,
  homepage: null,
  environments: [],
  name: { nb: name, nn: name, en: name },
  contact: null,
});

const ssbOrg = makeOrg('ssb', 'Statistisk sentralbyrå');
const navOrg = makeOrg('nav', 'Arbeids- og velferdsetaten (NAV)');

const matchesQuery = (searchWords: string[], query: string): boolean =>
  searchWords.some((word) => word.toLowerCase().includes(query.trim().toLowerCase()));

describe('getServiceOwnerSearchWords', () => {
  it('includes the org code alongside the localized name', () => {
    expect(getServiceOwnerSearchWords(ssbOrg, 'Statistisk sentralbyrå')).toEqual(['Statistisk sentralbyrå', 'ssb']);
  });

  it('deduplicates when the name falls back to the org code', () => {
    expect(getServiceOwnerSearchWords(ssbOrg, 'ssb')).toEqual(['ssb']);
  });

  it('skips empty values', () => {
    expect(getServiceOwnerSearchWords(makeOrg('', ''), '')).toEqual([]);
  });
});

describe('service owner filter', () => {
  const getOrgItems = (orgs: string[] = []) => {
    const filters = getFilters({
      filterSuggestions: { orgs },
      allOrganizations: [navOrg, ssbOrg],
      viewType: 'inbox',
    });
    return filters.find((filter) => filter.name === FilterCategory.ORG)?.items ?? [];
  };

  it('lists senders from loaded dialogs first and keeps the remaining senders available', () => {
    expect(getOrgItems(['ssb'])).toMatchObject([
      { value: 'ssb', groupId: 'most-relevant' },
      { value: 'nav', groupId: 'service-owners' },
    ]);
  });

  it('keeps all senders in a single group when there are no suggestions', () => {
    expect(getOrgItems()).toMatchObject([
      { value: 'nav', groupId: 'service-owners' },
      { value: 'ssb', groupId: 'service-owners' },
    ]);
  });

  it('matches on org code when the name does not contain the query', () => {
    const ssb = getOrgItems().find((item) => item.value === 'ssb');
    expect(ssb?.title).toBe('Statistisk sentralbyrå');
    expect(matchesQuery(ssb?.searchWords ?? [], 'SSB')).toBe(true);
  });

  it('still matches on the service owner name', () => {
    const nav = getOrgItems().find((item) => item.value === 'nav');
    expect(matchesQuery(nav?.searchWords ?? [], 'velferd')).toBe(true);
  });
});
