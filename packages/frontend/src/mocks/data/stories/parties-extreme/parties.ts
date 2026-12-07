import type { PartyFieldsFragment } from 'bff-types-generated';

const TOTAL_PARTIES = 15_000;
const PERSON_COUNT = 300;

const firstNames = [
  'OLA',
  'KARI',
  'PER',
  'INGRID',
  'BJØRN',
  'ASTRID',
  'LARS',
  'SIGRID',
  'ERIK',
  'HILDE',
  'MAGNUS',
  'SOLVEIG',
  'TORBJØRN',
  'MARIT',
  'HALVOR',
];

const middleNames = [
  'ALEKSANDER',
  'BIRGITTE',
  'CHRISTOFFER',
  'DOROTHEA',
  'EMANUEL',
  'FREDRIKKE',
  'GABRIEL',
  'HENRIETTE',
  'ISAK',
  'JOHANNE',
  'KORNELIUS',
  'LOVISE',
  'MIKKEL',
  'NANNA',
  'OSKAR',
];

const lastNames = [
  'HANSEN',
  'JOHANSEN',
  'OLSEN',
  'LARSEN',
  'ANDERSEN',
  'PEDERSEN',
  'NILSEN',
  'KRISTIANSEN',
  'JENSEN',
  'KARLSEN',
  'JOHNSEN',
  'ERIKSEN',
  'BERG',
  'HAUGEN',
  'BAKKEN',
];

const companyPrefixes = [
  'NORDLAND',
  'BERGEN',
  'OSLO',
  'TRONDHEIM',
  'STAVANGER',
  'TROMSØ',
  'BODØ',
  'KRISTIANSAND',
  'DRAMMEN',
  'FREDRIKSTAD',
  'HAUGESUND',
  'ÅLESUND',
  'SANDNES',
  'SARPSBORG',
  'SKIEN',
  'MOLDE',
  'HARSTAD',
  'NARVIK',
  'HALDEN',
  'KONGSBERG',
];

const companyTypes = [
  'TRANSPORT',
  'REGNSKAP',
  'TEKNOLOGI',
  'BYGG',
  'HANDEL',
  'EIENDOM',
  'KONSULT',
  'HELSE',
  'ELEKTRO',
  'MEKANISK',
  'FISK',
  'SHIPPING',
  'MEDIA',
  'ENERGI',
  'JURIDISK',
  'LOGISTIKK',
  'ARKITEKT',
  'MILJØ',
  'FINANS',
  'SIKKERHET',
];

const companySuffixes = ['AS', 'ASA', 'ANS', 'DA', 'SA'];

function generatePerson(index: number): PartyFieldsFragment {
  // Mixed-radix decomposition over the name pools so every (first, middle, last) combination is
  // unique. The numeric suffix only kicks in after all combinations are exhausted, keeping names
  // unique for any PERSON_COUNT.
  const f = firstNames.length;
  const m = middleNames.length;
  const l = lastNames.length;
  const firstName = firstNames[index % f];
  const middleName = middleNames[Math.floor(index / f) % m];
  const lastName = lastNames[Math.floor(index / (f * m)) % l];
  const cycle = Math.floor(index / (f * m * l));
  const cycleSuffix = cycle > 0 ? ` ${cycle + 1}` : '';

  return {
    party: `urn:altinn:person:identifier-no:${index + 1}`,
    partyType: 'Person',
    name: `${firstName} ${middleName} ${lastName}${cycleSuffix}`,
    isCurrentEndUser: index === 0,
    isDeleted: false,
    partyUuid: `urn:altinn:person:uuid:${(index + 1).toString().padStart(6, '0')}`,
    partyId: index + 1,
    dateOfBirth: null,
    hasOnlyAccessToSubParties: false,
    subParties: [],
  };
}

function generateOrganization(index: number, partyId: number): PartyFieldsFragment {
  const prefix = companyPrefixes[index % companyPrefixes.length];
  const type = companyTypes[Math.floor(index / companyPrefixes.length) % companyTypes.length];
  const suffix = companySuffixes[index % companySuffixes.length];
  const number = Math.floor(index / (companyPrefixes.length * companyTypes.length)) + 1;
  const nameSuffix = number > 1 ? ` ${number}` : '';

  return {
    party: `urn:altinn:organization:identifier-no:${320000000 + index + 1}`,
    partyType: 'Organization',
    name: `${prefix} ${type}${nameSuffix} ${suffix}`,
    isCurrentEndUser: false,
    isDeleted: false,
    partyUuid: `urn:altinn:organization:uuid:${(index + 1).toString().padStart(6, '0')}`,
    partyId,
    dateOfBirth: null,
    hasOnlyAccessToSubParties: false,
    subParties: [],
  };
}

export function generateParties(
  total: number = TOTAL_PARTIES,
  personCount: number = PERSON_COUNT,
): PartyFieldsFragment[] {
  const result: PartyFieldsFragment[] = [];

  for (let i = 0; i < personCount && i < total; i++) {
    result.push(generatePerson(i));
  }

  for (let i = 0; i < total - personCount; i++) {
    result.push(generateOrganization(i, personCount + i + 1));
  }

  return result;
}

export const parties: PartyFieldsFragment[] = generateParties();
