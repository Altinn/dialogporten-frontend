import { type PartyGroup, PartyGroups } from '../pages/Inbox/queryParams.ts';
import { Analytics } from './analytics.ts';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';

export type PartySwitchSource = 'header' | 'inbox_toolbar' | 'sub_accounts';
export type PartySwitchTarget = 'person' | 'organization' | 'all_organizations' | 'all_persons';

interface PartySwitch {
  source: PartySwitchSource;
  toType: PartySwitchTarget;
  usedSearch?: boolean;
  wasFavorite?: boolean;
}

export const getPartySwitchTarget = (partyType: string): PartySwitchTarget =>
  partyType === 'Organization' ? 'organization' : 'person';

export const getGroupSwitchTarget = (group: PartyGroup): PartySwitchTarget =>
  group === PartyGroups.ALL_PERSONS ? 'all_persons' : 'all_organizations';

export const trackPartySwitch = ({ source, toType, usedSearch, wasFavorite }: PartySwitch) => {
  Analytics.trackEvent(ANALYTICS_EVENTS.PARTY_SWITCH, {
    'switch.source': source,
    'switch.toType': toType,
    ...(usedSearch !== undefined && { 'switch.usedSearch': String(usedSearch) }),
    ...(wasFavorite !== undefined && { 'switch.wasFavorite': String(wasFavorite) }),
    'viewport.width': String(window.innerWidth),
  });
};
