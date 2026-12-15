import { clearInterval, setInterval } from 'node:timers';
import { logger } from '@altinn/dialogporten-node-logger';
import { type AzureAppConfiguration, load } from '@azure/app-configuration-provider';

export interface AppConfigSettings {
  appConfigConnectionString: string;
}

type AppConfigOptions = Parameters<typeof load>[2];

// Fails the initial load well inside Fastify's 10 s pluginTimeout, so the plugins can fall back to defaults
// instead of failing startup. The provider otherwise retries for up to 100 s.
const startupTimeoutInMs = 5_000;
const loadRetryIntervalInMs = 60_000;
const logEveryNthFailure = 10;

export const createFailureLog = (failureMessage: string, recoveryMessage: string) => {
  let failures = 0;
  return {
    failed: (err: unknown) => {
      failures += 1;
      if (failures === 1 || failures % logEveryNthFailure === 0) {
        logger.warn({ err, failures }, failureMessage);
      }
    },
    succeeded: () => {
      if (failures > 0) {
        logger.info({ failures }, recoveryMessage);
      }
      failures = 0;
    },
  };
};

export const startAppConfig = async (
  { appConfigConnectionString }: AppConfigSettings,
  options: AppConfigOptions,
  name: string,
  onLoaded: (appConfig: AzureAppConfiguration) => void,
): Promise<() => void> => {
  if (!appConfigConnectionString) {
    logger.info(`Azure App Configuration is not configured, serving default ${name}`);
    return () => {};
  }

  let stopped = false;
  let retryTimer: ReturnType<typeof setInterval> | undefined;
  const loadLog = createFailureLog(
    `Failed to load ${name} from Azure App Configuration, serving defaults and retrying every ${loadRetryIntervalInMs / 1000} s`,
    `Loaded ${name} from Azure App Configuration after failed attempts`,
  );

  const attempt = async (): Promise<boolean> => {
    let appConfig: AzureAppConfiguration;
    try {
      appConfig = await load(appConfigConnectionString, {
        ...options,
        startupOptions: { timeoutInMs: startupTimeoutInMs },
      });
    } catch (err) {
      loadLog.failed(err);
      return false;
    }
    if (stopped) {
      return true;
    }
    loadLog.succeeded();
    try {
      onLoaded(appConfig);
    } catch (err) {
      logger.error({ err }, `Failed to apply ${name} from Azure App Configuration`);
    }
    return true;
  };

  if (!(await attempt())) {
    retryTimer = setInterval(async () => {
      if (await attempt()) {
        clearInterval(retryTimer);
      }
    }, loadRetryIntervalInMs);
  }
  return () => {
    stopped = true;
    clearInterval(retryTimer);
  };
};
