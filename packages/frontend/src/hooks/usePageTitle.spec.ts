import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePageTitle } from './usePageTitle.ts';

const { setPageViewContext } = vi.hoisted(() => ({ setPageViewContext: vi.fn() }));

vi.mock('../analytics/pageViewTitle.ts', () => ({ setPageViewContext }));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const getFilterLabel = (key: string, values: (string | number)[]) =>
  key === 'org' ? `Sender ${values.join(', ')}` : undefined;

describe('usePageTitle', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('sets the document title from search and filter labels', () => {
    renderHook(() =>
      usePageTitle({ baseTitle: 'inbox', searchValue: 'invoice', filterState: { org: ['abc'] }, getFilterLabel }),
    );

    expect(document.title).toBe('word.search: "invoice" + Sender abc - Altinn');
  });

  it('gives analytics only whether search was used and the active filter keys', () => {
    renderHook(() =>
      usePageTitle({
        baseTitle: 'inbox',
        searchValue: 'invoice',
        filterState: { org: ['abc'], fromDate: ['2025-01-01'] },
        getFilterLabel,
      }),
    );

    expect(setPageViewContext).toHaveBeenLastCalledWith({ hasSearch: true, filterKeys: ['org'] });
  });

  it('reports no search or filters on pages without them', () => {
    renderHook(() => usePageTitle({ baseTitle: 'Tax return 2025' }));

    expect(setPageViewContext).toHaveBeenLastCalledWith({ hasSearch: false, filterKeys: [] });
  });
});
