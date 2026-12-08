import { ToolbarMenu } from '@altinn/altinn-components';
import { fireEvent, render, screen } from '@testing-library/react';
import type { PartyFieldsFragment } from 'bff-types-generated';
import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { createCustomWrapper } from '../../../../tests/test-utils.tsx';
import { useProfile } from '../../../pages/Profile/useProfile.tsx';
import { buildPartyGraph } from '../../../utils/partyGraph.ts';
import { useAccounts } from './useAccounts.tsx';

vi.mock('../../../pages/Profile/useProfile.tsx', () => ({
  useProfile: vi.fn(),
}));

const person = (n: number, name: string, isCurrentEndUser = false): PartyFieldsFragment => ({
  party: `urn:altinn:person:identifier-no:${n}`,
  partyType: 'Person',
  subParties: [],
  name,
  isCurrentEndUser,
  isDeleted: false,
  partyUuid: `person-uuid-${n}`,
  partyId: n,
  dateOfBirth: null,
  hasOnlyAccessToSubParties: false,
});

const organization = (n: number, name: string): PartyFieldsFragment => ({
  party: `urn:altinn:organization:identifier-no:${n}`,
  partyType: 'Organization',
  subParties: [],
  name,
  isCurrentEndUser: false,
  isDeleted: false,
  partyUuid: `org-uuid-${n}`,
  partyId: n,
  dateOfBirth: null,
  hasOnlyAccessToSubParties: false,
});

const defaultParties: PartyFieldsFragment[] = [
  person(1, 'Test Testesen', true),
  person(2, 'Kari Nordmann'),
  person(3, 'Ola Nordmann'),
  organization(100000001, 'Heisann AS'),
  organization(100000002, 'Bakeriet AS'),
  organization(100000003, 'Snekker AS'),
];

const AccountToolbarMenu = ({ parties = defaultParties }: { parties?: PartyFieldsFragment[] }) => {
  const { accounts, accountSearch, accountGroups, onSelectAccount, searchable, virtualized, onAccountMenuOpenChange } =
    useAccounts({
      parties,
      selectedParties: [parties[0]],
      selectedGroup: null,
      partyGraph: buildPartyGraph(parties),
      setSelectedPartyIds: vi.fn(),
      options: { showGroups: true },
    });

  return (
    <ToolbarMenu
      items={accounts}
      search={accountSearch}
      groups={accountGroups}
      label="Test Testesen"
      title="Bytt aktør"
      searchable={searchable}
      virtualized={virtualized}
      onSelectId={(id: string) => onSelectAccount(id, '/' as never)}
      onOpenChange={onAccountMenuOpenChange}
    />
  );
};

const openMenu = () => fireEvent.click(screen.getByRole('button', { name: /Test Testesen/ }));
const search = (value: string) => fireEvent.change(screen.getByRole('combobox'), { target: { value } });

describe('account toolbar menu search', () => {
  beforeEach(() => {
    (useProfile as Mock).mockReturnValue({ favoritesGroup: { parties: ['org-uuid-100000001'] } });
  });

  it('counts a favourite organisation once even though it is listed under favourites and organisations', () => {
    render(<AccountToolbarMenu />, { wrapper: createCustomWrapper() });

    openMenu();
    search('hei');

    expect(screen.getByText('1 treff')).toBeTruthy();
    expect(screen.getAllByLabelText('Heisann AS')).toHaveLength(1);
  });

  it('shows the favourite in both groups again after the search is cleared or the menu is reopened', () => {
    render(<AccountToolbarMenu />, { wrapper: createCustomWrapper() });

    openMenu();
    search('hei');
    search('');
    expect(screen.getAllByLabelText('Heisann AS')).toHaveLength(2);

    search('hei');
    openMenu();
    openMenu();
    expect(screen.getAllByLabelText('Heisann AS')).toHaveLength(2);
  });

  it.each([
    ['without spaces', '974760673'],
    ['with spaces', '974 760 673'],
    ['with spaces in other places', '97 4760 673'],
    ['with thin spaces as displayed', '974\u2009760\u2009673'],
    ['with non-breaking spaces', '974\u00a0760\u00a0673'],
    ['partially with spaces', '974 76'],
  ])('finds an organisation by org number typed %s', (_, query) => {
    render(<AccountToolbarMenu parties={[...defaultParties, organization(974760673, 'Leverandør AS')]} />, {
      wrapper: createCustomWrapper(),
    });

    openMenu();
    search(query);

    expect(screen.getByText('1 treff')).toBeTruthy();
    expect(screen.getAllByLabelText('Leverandør AS')).toHaveLength(1);
  });

  it('keeps the search field when removing duplicates brings the list down to the virtualization threshold', () => {
    const parties = [
      person(1, 'Test Testesen', true),
      ...Array.from({ length: 18 }, (_, i) =>
        organization(100000001 + i, i === 0 ? 'Heisann AS' : `Virksomhet ${i} AS`),
      ),
    ];
    render(<AccountToolbarMenu parties={parties} />, { wrapper: createCustomWrapper() });

    openMenu();
    const searchField = screen.getByRole('combobox');
    search('hei');

    expect(screen.getByRole('combobox')).toBe(searchField);
  });
});
