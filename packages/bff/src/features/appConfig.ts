import { load } from '@azure/app-configuration-provider';
import { DefaultAzureCredential } from '@azure/identity';

export interface AppConfigSettings {
  appConfigEndpoint?: string;
  appConfigConnectionString?: string;
}

type AppConfigOptions = Parameters<typeof load>[2];

// Fails the initial load well inside Fastify's 10 s pluginTimeout, so the plugins can fall back to defaults
// instead of failing startup. The provider otherwise retries for up to 100 s.
const startupTimeoutInMs = 5_000;

export const isAppConfigConfigured = ({ appConfigEndpoint, appConfigConnectionString }: AppConfigSettings): boolean =>
  Boolean(appConfigEndpoint || appConfigConnectionString);

export const loadAppConfig = (
  { appConfigEndpoint, appConfigConnectionString }: AppConfigSettings,
  options: AppConfigOptions,
): ReturnType<typeof load> => {
  const loadOptions = { ...options, startupOptions: { timeoutInMs: startupTimeoutInMs } };
  if (appConfigEndpoint) {
    return load(appConfigEndpoint, new DefaultAzureCredential(), loadOptions);
  }
  if (appConfigConnectionString) {
    return load(appConfigConnectionString, loadOptions);
  }
  throw new Error('Azure App Configuration is not configured');
};
