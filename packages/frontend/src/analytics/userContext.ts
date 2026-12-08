import type { PartyFieldsFragment, SubPartyFieldsFragment } from 'bff-types-generated';
import { getCountBucket } from './countBucket.ts';

export interface UserContext {
  'user.partyCountBucket': string;
  'user.organizationCountBucket': string;
  'user.personCountBucket': string;
}

export const getUserContext = (parties: PartyFieldsFragment[]): UserContext => {
  const allParties = new Set<string>();
  const organizations = new Set<string>();
  const persons = new Set<string>();

  const addParty = (party: PartyFieldsFragment | SubPartyFieldsFragment) => {
    if ('hasOnlyAccessToSubParties' in party && party.hasOnlyAccessToSubParties) {
      return;
    }
    allParties.add(party.party);
    if (party.partyType === 'Organization') {
      organizations.add(party.party);
    } else if (party.partyType === 'Person' || party.partyType === 'SelfIdentified') {
      persons.add(party.party);
    }
  };

  for (const party of parties) {
    addParty(party);
    for (const subParty of party.subParties ?? []) {
      addParty(subParty);
    }
  }

  return {
    'user.partyCountBucket': getCountBucket(allParties.size),
    'user.organizationCountBucket': getCountBucket(organizations.size),
    'user.personCountBucket': getCountBucket(persons.size),
  };
};
