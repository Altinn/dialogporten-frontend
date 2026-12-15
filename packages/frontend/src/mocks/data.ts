import type {
  OrganizationFieldsFragment,
  PartyFieldsFragment,
  Profile,
  SavedSearchesFieldsFragment,
  ServiceResource,
} from 'bff-types-generated';
import type { DialogportenErrorDetails } from '../api/outage/dialogportenOutage.ts';
import { dialogs as mockedDialogs } from './data/base/dialogs.ts';
import { features as mockedFeatures } from './data/base/features.ts';
import type { MockDialog } from './data/base/mockDialog.ts';
import { parties as mockedParties } from './data/base/parties.ts';
import { profile as mockedProfile } from './data/base/profile.ts';
import { searches as mockedSearches } from './data/base/searches.ts';
import { services as mockedServices } from './data/base/services.ts';

const findDataById = async <T>(
  url: string,
  type: 'profile' | 'parties' | 'dialogs' | 'features' | 'searches' | 'services' | 'outage',
  defaultData: T,
): Promise<T> => {
  const urlParams = new URLSearchParams(url);
  const playwrightId = urlParams.get('playwrightId');
  try {
    const data = await import(`./data/stories/${playwrightId}/${type}.ts`);
    return data[type];
  } catch {
    return defaultData;
  }
};

const findProfileById = (url: string) => findDataById<Profile>(url, 'profile', mockedProfile);
const findFeaturesById = (url: string) => findDataById<Record<string, boolean>>(url, 'features', mockedFeatures);
const findPartiesById = (url: string) => findDataById<PartyFieldsFragment[] | null>(url, 'parties', mockedParties);
const findDialogsById = (url: string) => findDataById<MockDialog[]>(url, 'dialogs', mockedDialogs);
const findSavedSearchesById = (url: string) =>
  findDataById<SavedSearchesFieldsFragment[]>(url, 'searches', mockedSearches);
const findServicesById = (url: string) => findDataById<ServiceResource[]>(url, 'services', mockedServices);
const findOutageById = (url: string) => findDataById<DialogportenErrorDetails | null>(url, 'outage', null);

export const getMockedData = async (
  url: string,
): Promise<{
  profile: Profile;
  dialogs: MockDialog[];
  parties: PartyFieldsFragment[] | null;
  savedSearches: SavedSearchesFieldsFragment[];
  organizations: OrganizationFieldsFragment[];
  features: Record<string, boolean>;
  services: ServiceResource[];
  outage: DialogportenErrorDetails | null;
}> => {
  const profile = await findProfileById(url);
  const features = await findFeaturesById(url);
  const parties = await findPartiesById(url);
  const dialogs = await findDialogsById(url);
  const savedSearches = await findSavedSearchesById(url);
  const services = await findServicesById(url);
  const outage = await findOutageById(url);
  const { organizations } = await import('./data/base/organizations.ts');

  return { profile, dialogs, parties, savedSearches, organizations, features, services, outage };
};
