import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { parties } from '../../mocks/data/base/parties.ts';
import { PageRoutes } from '../../pages/routes.ts';
import { useParties } from './useParties.ts';

vi.mock('../../cookie.ts', () => ({ updatePartyCookies: vi.fn() }));
vi.mock('../../pages/Profile/useProfile.tsx', () => ({
  useProfile: () => ({ shouldShowDeletedEntities: false }),
}));

const [person, company] = parties;
const destinationPath = '/inbox/example';

function NavigateToCompany() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (pathname === PageRoutes.redirect) {
      const search = new URLSearchParams({ party: company.party });
      navigate({ pathname: destinationPath, search: search.toString() }, { replace: true });
    }
  }, [navigate, pathname]);

  return null;
}

describe('useParties', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('preserves a company selected in the destination URL when navigation and initialization overlap', async () => {
    window.history.replaceState(null, '', PageRoutes.redirect);
    const queryClient = new QueryClient();
    queryClient.setQueryData([QUERY_KEYS.PARTIES], parties);
    queryClient.setQueryData([QUERY_KEYS.ALTINN_COOKIE], person.partyUuid);

    const { result } = renderHook(useParties, {
      wrapper: ({ children }) => (
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            {/* This effect moves the browser before the hook initializes in the same commit. */}
            <NavigateToCompany />
            {children}
          </BrowserRouter>
        </QueryClientProvider>
      ),
    });

    await waitFor(() => expect(result.current.selectedPartyIds).toEqual([company.party]));
    expect(window.location.pathname).toBe(destinationPath);
    expect(new URLSearchParams(window.location.search).get('party')).toBe(company.party);
  });
});
