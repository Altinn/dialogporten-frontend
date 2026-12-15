import { type UseQueryOptions, type UseQueryResult, useQuery } from '@tanstack/react-query';
import { useDialogportenOutage } from '../api/outage/useDialogportenOutage.ts';
import { useAuth } from '../components/Login/AuthContext.tsx';

export function useAuthenticatedQuery<
  TQueryFnData = unknown,
  TError = unknown,
  TData = TQueryFnData,
  TQueryKey extends readonly unknown[] = unknown[],
>(options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>): UseQueryResult<TData, TError> {
  const { isAuthenticated } = useAuth();
  const outage = useDialogportenOutage();
  const pauseDuringOutage = options.meta?.pauseDuringOutage !== false;

  return useQuery({
    ...options,
    meta: { ...options.meta, pauseDuringOutage },
    enabled: isAuthenticated && !(pauseDuringOutage && outage) && (options.enabled ?? true),
  });
}
