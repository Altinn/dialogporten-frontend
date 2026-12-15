import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import { SINotice } from './SINotice.tsx';

vi.mock('../../analytics/externalLinkClick.ts', () => ({ trackExternalLinkClick: vi.fn() }));
vi.mock('../../api/hooks/usePartiesSelectors.ts', () => ({ useSelfIdentifiedUserType: () => 'Email' }));

describe('SINotice', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  it('tracks the link to connect an Altinn 2 account once, also when it is opened with Enter', () => {
    render(<SINotice />);
    const link = screen.getByRole('link', { name: /Savner du meldinger i innboksen din/ });
    link.addEventListener('click', (event) => event.preventDefault());

    fireEvent.keyPress(link, { key: 'Enter', code: 'Enter', charCode: 13 });
    fireEvent.click(link);

    expect(link.getAttribute('href')).toMatch(/\/accessmanagement\/ui\/altinn2account$/);
    expect(trackExternalLinkClick).toHaveBeenCalledTimes(1);
    expect(trackExternalLinkClick).toHaveBeenCalledWith('access_management', 'si_notice');
  });
});
