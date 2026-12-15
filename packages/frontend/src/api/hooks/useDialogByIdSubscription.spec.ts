import { act, renderHook, waitFor } from '@testing-library/react';
import { DialogEventType } from 'bff-types-generated';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type SSEListener = (event: MessageEvent) => void;
const listeners = new Map<string, SSEListener>();

const mockClose = vi.fn();
const mockSSECtor = vi.fn();

vi.mock('sse.js', () => {
  class SSE {
    constructor(url: string, opts: unknown) {
      mockSSECtor(url, opts);
      listeners.clear();
    }
    addEventListener(name: string, cb: SSEListener) {
      listeners.set(name, cb);
    }
    close = mockClose;
  }
  return { SSE };
});

const invalidateQueries = vi.fn();
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-query')>('@tanstack/react-query');
  return { ...actual, useQueryClient: () => ({ invalidateQueries }) };
});

const navigate = vi.fn();
vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');
  return { ...actual, useNavigate: () => navigate };
});

const featureFlags: Record<string, boolean> = {};
vi.mock('../../featureFlags/useFeatureFlag.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../featureFlags/useFeatureFlag.ts')>();
  return {
    ...actual,
    useFeatureFlag: (key: string) => featureFlags[key] ?? false,
  };
});

const checkDialogportenAvailability = vi.fn<() => Promise<boolean>>();
vi.mock('../outage/useDialogportenOutage.ts', () => ({
  checkDialogportenAvailability: () => checkDialogportenAvailability(),
}));

import { createCustomWrapper } from '../../../tests/test-utils';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { useDialogByIdSubscription } from './useDialogByIdSubscription';

const mockRefreshDialogToken = vi.fn().mockResolvedValue('fresh-tok');

describe('useDialogByIdSubscription', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    listeners.clear();
    for (const key of Object.keys(featureFlags)) {
      delete featureFlags[key];
    }
  });

  const setHidden = (hidden: boolean) => {
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      get: () => hidden,
    });
    document.dispatchEvent(new Event('visibilitychange'));
  };

  it('closes connection when tab is hidden and reconnects when visible', async () => {
    const { rerender } = renderHook(({ id, token }) => useDialogByIdSubscription(id, token, mockRefreshDialogToken), {
      wrapper: createCustomWrapper(),
      initialProps: { id: undefined as string | undefined, token: undefined as string | undefined },
    });
    rerender({ id: 'dialog-1', token: 'tok' });

    // initial connect
    expect(mockSSECtor).toHaveBeenCalledTimes(1);
    expect(mockClose).not.toHaveBeenCalled();

    // tab hidden → closes
    act(() => setHidden(true));
    expect(mockClose).toHaveBeenCalledTimes(1);

    // tab visible → refreshes token then reconnects
    await act(async () => setHidden(false));
    expect(mockSSECtor).toHaveBeenCalledTimes(2);
  });

  it('invalidates queries on DialogUpdated', () => {
    const { rerender } = renderHook(({ id, token }) => useDialogByIdSubscription(id, token, mockRefreshDialogToken), {
      wrapper: createCustomWrapper(),
      initialProps: { id: undefined as string | undefined, token: undefined as string | undefined },
    });
    rerender({ id: 'dialog-1', token: 'tok' });

    expect(mockSSECtor).toHaveBeenCalledOnce();

    act(() => {
      listeners.get('next')?.({
        data: JSON.stringify({
          data: { dialogEvents: { type: DialogEventType.DialogUpdated } },
        }),
      } as MessageEvent);
    });

    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: [QUERY_KEYS.DIALOG_BY_ID] });
    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: [QUERY_KEYS.DIALOGS] });
    /* the activity log is assembled from queries of its own, and goes stale with the dialog */
    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: [QUERY_KEYS.NOTIFICATION_LOGS] });
    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: [QUERY_KEYS.LABEL_ASSIGNMENT_LOG] });
  });

  describe('after a stream network error', () => {
    const connectAndFailWithNetworkError = () => {
      const { rerender } = renderHook(({ id, token }) => useDialogByIdSubscription(id, token, mockRefreshDialogToken), {
        wrapper: createCustomWrapper(),
        initialProps: { id: undefined as string | undefined, token: undefined as string | undefined },
      });
      rerender({ id: 'dialog-1', token: 'tok' });
      expect(mockSSECtor).toHaveBeenCalledTimes(1);
      act(() => listeners.get('error')?.({ responseCode: 0 } as unknown as MessageEvent));
    };

    beforeEach(() => {
      vi.spyOn(Math, 'random').mockReturnValue(0);
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('reconnects with backoff when a GraphQL check finds Dialogporten available', async () => {
      featureFlags['global.enableOutageFallback'] = true;
      checkDialogportenAvailability.mockResolvedValue(true);

      connectAndFailWithNetworkError();

      expect(checkDialogportenAvailability).toHaveBeenCalledTimes(1);
      await waitFor(() => expect(mockSSECtor).toHaveBeenCalledTimes(2));
    });

    it('stays closed when the check finds Dialogporten unavailable', async () => {
      featureFlags['global.enableOutageFallback'] = true;
      checkDialogportenAvailability.mockResolvedValue(false);

      connectAndFailWithNetworkError();

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 20));
      });
      expect(checkDialogportenAvailability).toHaveBeenCalledTimes(1);
      expect(mockSSECtor).toHaveBeenCalledTimes(1);
    });

    it('stays closed without a check when outage handling is off', async () => {
      connectAndFailWithNetworkError();

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 20));
      });
      expect(checkDialogportenAvailability).not.toHaveBeenCalled();
      expect(mockSSECtor).toHaveBeenCalledTimes(1);
    });
  });

  it('does not connect when mock=true', () => {
    window.history.replaceState({}, '', '/?mock=true');
    renderHook(() => useDialogByIdSubscription('d', 't', mockRefreshDialogToken), { wrapper: createCustomWrapper() });
    expect(mockSSECtor).not.toHaveBeenCalled();
  });
});
