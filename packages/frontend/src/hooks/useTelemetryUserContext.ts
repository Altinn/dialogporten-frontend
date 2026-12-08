import { useEffect } from 'react';
import { setUserContext } from '../analytics/analytics.ts';
import { usePartyCountBuckets } from '../api/hooks/usePartiesSelectors.ts';

export const useTelemetryUserContext = () => {
  const userContext = usePartyCountBuckets();

  useEffect(() => {
    setUserContext(userContext ?? null);
    return () => setUserContext(null);
  }, [userContext]);
};
