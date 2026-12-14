import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { parties } from '../../mocks/data/base/parties.ts';
import { graphQLSDK } from '../queries.ts';
import { getCurrentOutage, OUTAGE_QUERY_KEY } from './dialogportenOutageMonitor.ts';
import { checkDialogportenAvailability, useDialogportenOutageMonitor } from './useDialogportenOutage.ts';

vi.mock('../queries.ts', () => ({ graphQLSDK: { parties: vi.fn() } }));

const setup = () => {
  const fetchParties = vi.mocked(graphQLSDK.parties);
  fetchParties.mockReset();
  const queryClient = new QueryClient({ defaultOptions: { queries: { retryDelay: 0 } } });
  return { queryClient, fetchParties };
};

describe('checkDialogportenAvailability', () => {
  it('shares one fresh parties request between concurrent checks', async () => {
    const { queryClient, fetchParties } = setup();
    fetchParties.mockResolvedValue({ parties } as never);

    const results = await Promise.all([
      checkDialogportenAvailability(queryClient),
      checkDialogportenAvailability(queryClient),
    ]);

    expect(results).toEqual([true, true]);
    expect(fetchParties).toHaveBeenCalledTimes(1);
  });

  it('reports Dialogporten as unavailable when parties still fails after its retries', async () => {
    const { queryClient, fetchParties } = setup();
    fetchParties.mockRejectedValue(new TypeError('Failed to fetch'));

    expect(await checkDialogportenAvailability(queryClient)).toBe(false);
    expect(fetchParties).toHaveBeenCalledTimes(3);
  });

  it('leaves the check to the scheduled recovery check during an outage', async () => {
    const { queryClient, fetchParties } = setup();
    queryClient.setQueryData(OUTAGE_QUERY_KEY, { kind: 'maintenance', retryAfter: '300' });

    expect(await checkDialogportenAvailability(queryClient)).toBe(false);
    expect(fetchParties).not.toHaveBeenCalled();
  });
});

describe('useDialogportenOutageMonitor', () => {
  it('clears a stored outage when outage handling is switched off, so queries are not left paused', () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(OUTAGE_QUERY_KEY, { kind: 'maintenance', retryAfter: '300' });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useDialogportenOutageMonitor(false), { wrapper });

    expect(result.current).toBeNull();
    expect(getCurrentOutage(queryClient)).toBeNull();
  });
});
