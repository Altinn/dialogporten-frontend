import { act, renderHook } from '@testing-library/react';
import type { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { afterEach, beforeEach, describe, expect, it, type Mock, type MockInstance, vi } from 'vitest';
import { createCustomWrapper } from '../../../tests/test-utils.tsx';
import { Analytics } from '../../analytics/analytics.ts';
import type { PartyItemProp } from '../../components/PageLayout/Accounts/useAccounts.tsx';
import { type PartyGroup, PartyGroups } from './queryParams.ts';
import { useSubAccounts } from './useSubAccounts.tsx';

vi.mock('react-i18next', () => ({
  useTranslation: vi.fn(),
}));

const account = (id: string, type: PartyItemProp['type']): PartyItemProp => ({
  id,
  type,
  name: id,
  title: id,
  groupId: type,
  uuid: id,
  altinnId: 1,
});

const companies = ['urn:altinn:organization:identifier-no:1', 'urn:altinn:organization:identifier-no:2'];
const persons = ['urn:altinn:person:identifier-no:1', 'urn:altinn:person:identifier-no:2'];
const accounts = [...companies.map((id) => account(id, 'company')), ...persons.map((id) => account(id, 'person'))];

const renderSubAccounts = (selectedGroup: PartyGroup) =>
  renderHook(() => useSubAccounts({ accounts, selectedParties: [], selectedGroup, selectedServicesCount: 0 }), {
    wrapper: createCustomWrapper(undefined, { initialEntries: [`/inbox?group=${selectedGroup}`] }),
  });

const switchEvent = (toType: string, usedSearch: boolean) => [
  'Party.Switch',
  {
    'switch.source': 'sub_accounts',
    'switch.toType': toType,
    'switch.usedSearch': String(usedSearch),
    'viewport.width': String(window.innerWidth),
  },
];

describe('useSubAccounts party switch telemetry', () => {
  let trackEvent: MockInstance<typeof Analytics.trackEvent>;

  beforeEach(() => {
    (useTranslation as Mock).mockReturnValue({ t: (key: string) => key });
    trackEvent = vi.spyOn(Analytics, 'trackEvent').mockImplementation(() => undefined);
  });

  afterEach(() => {
    trackEvent.mockRestore();
  });

  it('reports the selection the user ends up with', () => {
    const { result } = renderSubAccounts(PartyGroups.ALL_COMPANIES);

    act(() => result.current.onSelectSubAccount(companies[0]));
    expect(trackEvent).toHaveBeenLastCalledWith(...switchEvent('organization', false));

    act(() => result.current.onSelectSubAccount(companies[0]));
    expect(trackEvent).toHaveBeenLastCalledWith(...switchEvent('all_organizations', false));
    expect(trackEvent).toHaveBeenCalledTimes(2);
  });

  it('reports persons picked from the all persons group', () => {
    const { result } = renderSubAccounts(PartyGroups.ALL_PERSONS);

    act(() => result.current.onSelectSubAccount(persons[1]));

    expect(trackEvent).toHaveBeenCalledWith(...switchEvent('person', false));
  });

  it('does not track picking all when all is already selected', () => {
    const { result } = renderSubAccounts(PartyGroups.ALL_COMPANIES);

    act(() => result.current.onSelectSubAccount('ALL_SUB_ACCOUNTS'));

    expect(trackEvent).not.toHaveBeenCalled();
  });

  it('reports a search typed while the menu was open, and forgets it when the menu opens again', () => {
    const { result } = renderSubAccounts(PartyGroups.ALL_COMPANIES);

    act(() => result.current.onSubAccountMenuOpenChange(true));
    act(() => result.current.subAccountSearch?.onChange?.({ target: { value: '2' } } as ChangeEvent<HTMLInputElement>));
    act(() => result.current.onSelectSubAccount(companies[1]));
    expect(trackEvent).toHaveBeenLastCalledWith(...switchEvent('organization', true));

    act(() => result.current.onSubAccountMenuOpenChange(true));
    act(() => result.current.onSelectSubAccount('ALL_SUB_ACCOUNTS'));
    expect(trackEvent).toHaveBeenLastCalledWith(...switchEvent('all_organizations', false));
  });
});
