import { setInterval } from 'node:timers';
import { logger } from '@altinn/dialogporten-node-logger';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createFailureLog, isAppConfigConfigured, loadAppConfig, startAppConfig } from '../src/features/appConfig.ts';

const { loadMock, credential } = vi.hoisted(() => ({
  loadMock: vi.fn(),
  credential: { getToken: () => Promise.resolve(null) },
}));

vi.mock('@azure/app-configuration-provider', () => ({ load: loadMock }));

vi.mock('node:timers', () => ({ setInterval: vi.fn(), clearInterval: vi.fn() }));

vi.mock('@altinn/dialogporten-node-logger', () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}));

vi.mock('@azure/identity', () => ({
  DefaultAzureCredential: vi.fn(function DefaultAzureCredential() {
    return credential;
  }),
}));

const endpoint = 'https://example.azconfig.io';
const connectionString = 'Endpoint=https://legacy.azconfig.io;Id=id;Secret=secret';
const options = { selectors: [{ keyFilter: 'alertBanner.content.*' }] };
const loadOptions = { ...options, startupOptions: { timeoutInMs: 5_000 } };

describe('appConfig', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it.each([
    [{}, false],
    [{ appConfigEndpoint: '', appConfigConnectionString: '' }, false],
    [{ appConfigEndpoint: endpoint }, true],
    [{ appConfigConnectionString: connectionString }, true],
  ])('isAppConfigConfigured(%o) is %s', (settings, expected) => {
    expect(isAppConfigConfigured(settings)).toBe(expected);
  });

  it('uses the endpoint with a workload identity credential when the endpoint is set', async () => {
    await loadAppConfig({ appConfigEndpoint: endpoint, appConfigConnectionString: '' }, options);

    expect(loadMock).toHaveBeenCalledWith(endpoint, credential, loadOptions);
  });

  it('prefers the endpoint over the connection string when both are set', async () => {
    await loadAppConfig({ appConfigEndpoint: endpoint, appConfigConnectionString: connectionString }, options);

    expect(loadMock).toHaveBeenCalledTimes(1);
    expect(loadMock).toHaveBeenCalledWith(endpoint, credential, loadOptions);
  });

  it('uses the connection string when no endpoint is set', async () => {
    await loadAppConfig({ appConfigEndpoint: '', appConfigConnectionString: connectionString }, options);

    expect(loadMock).toHaveBeenCalledWith(connectionString, loadOptions);
  });

  it('throws when neither is set', () => {
    expect(() => loadAppConfig({}, options)).toThrow('Azure App Configuration is not configured');
    expect(loadMock).not.toHaveBeenCalled();
  });

  it('does not retry the load when applying the loaded configuration throws', async () => {
    loadMock.mockResolvedValue({});
    const onLoaded = vi.fn(() => {
      throw new Error('bad value');
    });

    await startAppConfig({ appConfigEndpoint: endpoint }, options, 'test values', onLoaded);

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
