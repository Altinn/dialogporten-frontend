import { setInterval } from 'node:timers';
import { logger } from '@altinn/dialogporten-node-logger';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createFailureLog, startAppConfig } from '../src/features/appConfig.ts';

const { loadMock } = vi.hoisted(() => ({ loadMock: vi.fn() }));

vi.mock('@azure/app-configuration-provider', () => ({ load: loadMock }));

vi.mock('node:timers', () => ({ setInterval: vi.fn(), clearInterval: vi.fn() }));

vi.mock('@altinn/dialogporten-node-logger', () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}));

const connectionString = 'Endpoint=https://example.azconfig.io;Id=id;Secret=secret';
const options = { selectors: [{ keyFilter: 'alertBanner.content.*' }] };

describe('appConfig', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('does not load without a connection string', async () => {
    const onLoaded = vi.fn();

    await startAppConfig({ appConfigConnectionString: '' }, options, 'test values', onLoaded);

    expect(loadMock).not.toHaveBeenCalled();
    expect(onLoaded).not.toHaveBeenCalled();
  });

  it('caps the first load at 5 seconds', async () => {
    loadMock.mockResolvedValue({});

    await startAppConfig({ appConfigConnectionString: connectionString }, options, 'test values', vi.fn());

    expect(loadMock).toHaveBeenCalledWith(connectionString, { ...options, startupOptions: { timeoutInMs: 5_000 } });
  });

  it('does not retry the load when applying the loaded configuration throws', async () => {
    loadMock.mockResolvedValue({});
    const onLoaded = vi.fn(() => {
      throw new Error('bad value');
    });

    await startAppConfig({ appConfigConnectionString: connectionString }, options, 'test values', onLoaded);

    expect(loadMock).toHaveBeenCalledTimes(1);
    expect(onLoaded).toHaveBeenCalledTimes(1);
    expect(setInterval).not.toHaveBeenCalled();
    expect(logger.error).toHaveBeenCalledTimes(1);
  });

  it('logs the first failure and every tenth after it, then the recovery', () => {
    const log = createFailureLog('failed', 'recovered');

    for (let i = 0; i < 20; i++) {
      log.failed(new Error('unreachable'));
    }
    log.succeeded();
    log.failed(new Error('unreachable'));

    const warnedAtFailures = vi
      .mocked(logger.warn)
      .mock.calls.map((call: unknown[]) => (call[0] as { failures: number }).failures);
    expect(warnedAtFailures).toEqual([1, 10, 20, 1]);
    expect(logger.info).toHaveBeenCalledWith({ failures: 20 }, 'recovered');
  });
});
