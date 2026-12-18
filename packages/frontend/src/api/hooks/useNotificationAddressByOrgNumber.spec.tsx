import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { graphQLSDK } from '../queries.ts';
import { useNotificationAddressByOrgNumber } from './useNotificationAddressByOrgNumber.ts';

vi.mock('../queries.ts', () => ({ graphQLSDK: { getNotificationAddressByOrgNumber: vi.fn() } }));
vi.mock('../../auth/useAuthenticatedQuery.ts', () => ({ useAuthenticatedQuery: useQuery }));

const fetchNotificationAddress = vi.mocked(graphQLSDK.getNotificationAddressByOrgNumber);

const respondWithStatus = (status: number | null) =>
  fetchNotificationAddress.mockResolvedValue({
    getNotificationAddressByOrgNumber: { organizationNumber: '123456789', status, notificationAddresses: [] },
  } as never);

const renderUseNotificationAddress = (orgnr: string | undefined) => {
  const queryClient = new QueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return renderHook(() => useNotificationAddressByOrgNumber(orgnr), { wrapper });
};

describe('useNotificationAddressByOrgNumber', () => {
  beforeEach(() => {
    fetchNotificationAddress.mockReset();
  });

  it('denies access when the response status is 403', async () => {
    respondWithStatus(403);
    const { result } = renderUseNotificationAddress('123456789');

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.hasAccess).toBe(false);
  });

  // 404 means no addresses are configured yet, which the user may still add.
  it.each([200, 404, null])('grants access when the response status is %s', async (status) => {
    respondWithStatus(status);
    const { result } = renderUseNotificationAddress('123456789');

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(fetchNotificationAddress).toHaveBeenCalledWith({ orgnr: '123456789' });
    expect(result.current.hasAccess).toBe(true);
  });

  it.each([[''], [undefined]])('does not send a request when the org number is %j', (orgnr) => {
    const { result } = renderUseNotificationAddress(orgnr);

    expect(fetchNotificationAddress).not.toHaveBeenCalled();
    expect(result.current).toEqual({ hasAccess: true, isLoading: false });
  });
});
