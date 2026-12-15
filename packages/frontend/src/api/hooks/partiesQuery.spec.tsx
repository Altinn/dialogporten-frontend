import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { parties } from '../../mocks/data/base/parties.ts';
import { graphQLSDK } from '../queries.ts';
import { partiesQueryOptions } from './partiesQuery.ts';
import { useCurrentEndUser } from './usePartiesSelectors.ts';

vi.mock('../queries.ts', () => ({ graphQLSDK: { parties: vi.fn() } }));

describe('partiesQueryOptions', () => {
  it('retries a failed parties request when a selector re-renders during the retry delay', async () => {
    const fetchParties = vi.mocked(graphQLSDK.parties);
    fetchParties.mockRejectedValueOnce(new Error('Service unavailable')).mockResolvedValue({ parties } as never);
    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result, rerender } = renderHook(
      () => ({ query: useQuery(partiesQueryOptions), currentEndUser: useCurrentEndUser() }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.query.failureCount).toBe(1));
    rerender();

    await waitFor(() => expect(result.current.query.isSuccess).toBe(true));
    expect(fetchParties).toHaveBeenCalledTimes(2);
    expect(result.current.query.data).not.toHaveLength(0);
    expect(result.current.currentEndUser?.isCurrentEndUser).toBe(true);
  });
});
