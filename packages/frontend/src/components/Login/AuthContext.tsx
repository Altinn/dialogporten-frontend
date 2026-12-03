import { useQuery } from '@tanstack/react-query';
import type React from 'react';
import { createContext, useContext, useEffect, useMemo } from 'react';
import { getIsAuthenticated } from '../../auth/api.ts';
import { getCurrentURL, getStoredURL, removeStoredURL, saveURL } from '../../auth/url.ts';

interface AuthContextProps {
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode; isMocked?: boolean }> = ({
  children,
  isMocked = false,
}) => {
  const { data, isFetchedAfterMount } = useQuery({
    queryKey: ['isAuthenticated'],
    queryFn: async () => getIsAuthenticated(),
    refetchInterval: 30 * 1000,
    retry: 3,
    enabled: !isMocked,
  });
  const isAuthenticated = isMocked || data;

  useEffect(() => {
    if (!isAuthenticated && isFetchedAfterMount) {
      // besides it's also an indicator of a deliberate logout
      saveURL();
      window.location.assign('/api/login');
    }

    const prevURL = getStoredURL();
    if (isFetchedAfterMount && isAuthenticated && prevURL) {
      removeStoredURL();
      const target = new URL(prevURL, window.location.origin);
      const safePath = target.pathname + target.search + target.hash;
      if (target.origin === window.location.origin && safePath !== getCurrentURL()) {
        window.location.assign(safePath);
      }
    }
  }, [isAuthenticated, isFetchedAfterMount]);

  const value = useMemo(() => ({ isAuthenticated: isAuthenticated ?? false }), [isAuthenticated]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    if (import.meta.env.MODE === 'test') {
      return { isAuthenticated: true };
    }
    throw new Error('useAuth can only be used within AuthProvider');
  }
  return context;
};
