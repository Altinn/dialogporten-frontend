import type { PartyFieldsFragment } from 'bff-types-generated';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { normalizeFlattenParties } from '../../utils/normalizeFlattenParties.ts';
import { graphQLSDK } from '../queries.ts';

export const fetchParties = async (): Promise<PartyFieldsFragment[]> => {
  const response = await graphQLSDK.parties();
  return normalizeFlattenParties(response.parties);
};

export const partiesQueryOptions = {
  queryKey: [QUERY_KEYS.PARTIES],
  queryFn: fetchParties,
  staleTime: Number.POSITIVE_INFINITY,
  gcTime: Number.POSITIVE_INFINITY,
  retry: 2,
  retryDelay: 500,
};
