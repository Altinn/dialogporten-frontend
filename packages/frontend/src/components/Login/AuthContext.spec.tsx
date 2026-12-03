import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext.tsx';

const AuthState = () => {
  const { isAuthenticated } = useAuth();
  return <span>{String(isAuthenticated)}</span>;
};

const renderAuth = (isMocked?: boolean) => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider isMocked={isMocked}>
        <AuthState />
      </AuthProvider>
    </QueryClientProvider>,
  );
};

describe('AuthProvider', () => {
  const fetchMock = vi.fn();
  const assignMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    assignMock.mockReset();
    sessionStorage.clear();
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('location', { origin: 'https://app.localhost', pathname: '/', search: '', assign: assignMock });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('is authenticated without asking the BFF when the API is mocked', async () => {
    renderAuth(true);

    await act(async () => {});

    expect(screen.getByText('true')).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(assignMock).not.toHaveBeenCalled();
  });

  it('redirects to login when the BFF has no session', async () => {
    fetchMock.mockResolvedValue({ ok: false });

    renderAuth();

    await waitFor(() => expect(assignMock).toHaveBeenCalledWith('/api/login'));
    expect(fetchMock).toHaveBeenCalledWith('/api/isAuthenticated', expect.anything());
    expect(screen.getByText('false')).toBeTruthy();
  });
});
