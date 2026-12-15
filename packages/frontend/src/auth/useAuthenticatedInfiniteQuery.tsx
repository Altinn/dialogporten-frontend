import {
  type DefaultError,
  type InfiniteData,
  type QueryKey,
  type UseInfiniteQueryOptions,
  type UseInfiniteQueryResult,
  useInfiniteQuery,
} from '@tanstack/react-query';
import { useDialogportenOutage } from '../api/outage/useDialogportenOutage.ts';
import { useAuth } from '../components/Login/AuthContext.tsx';

export function useAuthenticatedInfiniteQuery<
  TQueryFnData,
  TError = DefaultError,
  TData = InfiniteData<TQueryFnData>,
  TQueryKey extends QueryKey = QueryKey,
  TPageParam = unknown,
>(
  options: UseInfiniteQueryOptions<TQueryFnData, TError, TData, TQueryKey, TPageParam>,
): UseInfiniteQueryResult<TData, TError> {
  const { isAuthenticated } = useAuth();
  const outage = useDialogportenOutage();

  return useInfiniteQuery({
    ...options,
    meta: { ...options.meta, pauseDuringOutage: true },
    enabled: isAuthenticated && !outage && (options.enabled ?? true),
  });
}
