import { formatDisplayName } from '@altinn/altinn-components';
import type { ProfileQuery } from 'bff-types-generated';
import type { AccountParty } from './mapPartyToAuthorizedParty.ts';

const ID_PORTEN_EMAIL_PREFIX = 'urn:altinn:person:idporten-email:';
const LEGACY_SELF_IDENTIFIED_PREFIX = 'urn:altinn:person:legacy-selfidentified:';

export const getProfileParty = (
  user: NonNullable<ProfileQuery['profile']>['user'] | undefined,
): AccountParty | undefined => {
  const party = user?.party;
  if (!party?.partyUuid || (party.partyTypeName !== 1 && party.partyTypeName !== 3)) return;

  const selfIdentified = party.partyTypeName === 3;
  const externalIdentity = user?.externalIdentity ?? '';
  const isEmailIdentity = selfIdentified && externalIdentity.startsWith(ID_PORTEN_EMAIL_PREFIX);
  const isLegacyIdentity = selfIdentified && externalIdentity.startsWith(LEGACY_SELF_IDENTIFIED_PREFIX);
  const name = isEmailIdentity ? externalIdentity.slice(ID_PORTEN_EMAIL_PREFIX.length) : party.name;
  if (!name?.trim()) return;

  return {
    party: isEmailIdentity || isLegacyIdentity ? externalIdentity : '',
    partyUuid: party.partyUuid,
    partyType: selfIdentified ? 'SelfIdentified' : 'Person',
    name: selfIdentified ? name : formatDisplayName({ fullName: name, type: 'person', reverseNameOrder: true }),
    isCurrentEndUser: true,
    isDeleted: party.isDeleted ?? false,
    hasOnlyAccessToSubParties: false,
    dateOfBirth: null,
    subParties: [],
  };
};
