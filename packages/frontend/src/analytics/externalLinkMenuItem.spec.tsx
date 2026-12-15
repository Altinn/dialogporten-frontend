import { MenuItem } from '@altinn/altinn-components';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { trackExternalLinkClick } from './externalLinkClick.ts';
import { getExternalLinkMenuItem } from './externalLinkMenuItem.tsx';

vi.mock('./externalLinkClick.ts', () => ({ trackExternalLinkClick: vi.fn() }));

describe('getExternalLinkMenuItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('tracks the link once when it is opened with Enter, and still calls the menu click handler', () => {
    const onClick = vi.fn();
    render(
      <MenuItem
        title="Hjelpesider"
        href="https://info.example/hjelp/"
        onClick={onClick}
        as={getExternalLinkMenuItem('help', 'sidebar')}
      />,
    );
    const link = screen.getByRole('menuitem', { name: 'Hjelpesider' });
    link.addEventListener('click', (event) => event.preventDefault());

    fireEvent.keyPress(link, { key: 'Enter', code: 'Enter', charCode: 13 });
    fireEvent.click(link);

    expect(link.getAttribute('href')).toBe('https://info.example/hjelp/');
    expect(trackExternalLinkClick).toHaveBeenCalledTimes(1);
    expect(trackExternalLinkClick).toHaveBeenCalledWith('help', 'sidebar');
    expect(onClick).toHaveBeenCalled();
  });

  it('returns the same component for the same target and source, so menu items keep focus when the menu is rebuilt', () => {
    expect(getExternalLinkMenuItem('help', 'sidebar')).toBe(getExternalLinkMenuItem('help', 'sidebar'));
    expect(getExternalLinkMenuItem('help', 'sidebar')).not.toBe(getExternalLinkMenuItem('help', 'global_menu'));
  });
});
