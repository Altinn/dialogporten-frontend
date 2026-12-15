import { load } from '@azure/app-configuration-provider';
import { DefaultAzureCredential } from '@azure/identity';

export interface AppConfigSettings {
  appConfigEndpoint?: string;
  appConfigConnectionString?: string;
}

type AppConfigOptions = Parameters<typeof load>[2];

export const isAppConfigConfigured = ({ appConfigEndpoint, appConfigConnectionString }: AppConfigSettings): boolean =>
  Boolean(appConfigEndpoint || appConfigConnectionString);

export const loadAppConfig = (
  { appConfigEndpoint, appConfigConnectionString }: AppConfigSettings,
  options: AppConfigOptions,
): ReturnType<typeof load> => {
  if (appConfigEndpoint) {
    return load(appConfigEndpoint, new DefaultAzureCredential(), options);
  }
  if (appConfigConnectionString) {
    return load(appConfigConnectionString, options);
  }
  throw new Error('Azure App Configuration is not configured');
};
