import type { PartyFieldsFragment, SubPartyFieldsFragment } from 'bff-types-generated';
import { describe, expect, it } from 'vitest';
import { getUserContext } from './userContext.ts';

const party = (overrides: Partial<PartyFieldsFragment>): PartyFieldsFragment => ({
  party: 'urn:altinn:person:identifier-no:1',
  partyType: 'Person',
  subParties: [],
  name: 'Test Testesen',
  isCurrentEndUser: false,
  isDeleted: false,
  partyUuid: 'same-uuid',
  partyId: 1,
  dateOfBirth: null,
  hasOnlyAccessToSubParties: false,
  ...overrides,
});

const subParty = (urn: string): SubPartyFieldsFragment => ({
  party: urn,
  partyType: 'Organization',
  name: 'Avdeling',
  isCurrentEndUser: false,
  isDeleted: false,
  partyUuid: 'same-uuid',
  partyId: 2,
  dateOfBirth: null,
});

describe('getUserContext', () => {
  it('counts every party once by URN, as the flattened party list repeats sub-units and fixtures repeat UUIDs', () => {
    const subUnits = [
      subParty('urn:altinn:organization:identifier-no:2'),
      subParty('urn:altinn:organization:identifier-no:3'),
    ];
    const hiddenParentSubUnit = subParty('urn:altinn:organization:identifier-no:6');
    const parties = [
      party({ isCurrentEndUser: true }),
      party({ party: 'urn:altinn:person:legacy-selfidentified:user', partyType: 'SelfIdentified' }),
      party({ party: 'urn:altinn:organization:identifier-no:1', partyType: 'Organization', subParties: subUnits }),
      ...subUnits.map((subUnit) => party(subUnit)),
      party({ party: 'urn:altinn:organization:identifier-no:4', partyType: 'Organization', isDeleted: true }),
      party({
        party: 'urn:altinn:organization:identifier-no:5',
        partyType: 'Organization',
        hasOnlyAccessToSubParties: true,
        subParties: [hiddenParentSubUnit],
      }),
      party(hiddenParentSubUnit),
    ];

    expect(getUserContext(parties)).toEqual({
      'user.partyCountBucket': '6–20',
      'user.organizationCountBucket': '2–5',
      'user.personCountBucket': '2–5',
    });
  });

  it('uses the 0 bucket for a category the user has no parties in', () => {
    expect(getUserContext([party({ isCurrentEndUser: true })])).toEqual({
      'user.partyCountBucket': '1',
      'user.organizationCountBucket': '0',
      'user.personCountBucket': '1',
    });
  });
});
