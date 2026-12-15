import { ReactPlugin } from '@microsoft/applicationinsights-react-js';
import type { ITelemetryItem, ITelemetryPlugin } from '@microsoft/applicationinsights-web';
import { ApplicationInsights } from '@microsoft/applicationinsights-web';
import { config } from '../config.ts';
import { PageRoutes } from '../pages/routes.ts';
import type { AnalyticsEventName } from './analyticsEvents.ts';
import type { NavigationVia } from './navigationVia.ts';
import { takePageViewProperties } from './pageViewProperties.ts';
import { getPageViewTitle } from './pageViewTitle.ts';
import type { UserContext } from './userContext.ts';

let applicationInsights: ApplicationInsights | null = null;
let userContext: UserContext | null = null;

export const setUserContext = (context: UserContext | null) => {
  userContext = context;
};

// Defined by the telemetry mock plugin (vite/telemetryMock.ts) when served by the Vite dev server
const telemetryMockEndpoint = import.meta.env.TELEMETRY_MOCK_ENDPOINT;

const applicationInsightsConfigured =
  telemetryMockEndpoint || (config.applicationInsightsInstrumentationKey && import.meta.env.PROD);

const appVersion = typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : '';

const pageMapping: Record<string, string> = {
  [PageRoutes.inbox]: 'Inbox',
  [PageRoutes.sent]: 'Sent Items',
  [PageRoutes.drafts]: 'Drafts',
  [PageRoutes.archive]: 'Archive',
  [PageRoutes.bin]: 'Bin',
  [PageRoutes.savedSearches]: 'Saved Searches',
  [PageRoutes.profile]: 'Profile Overview',
  [PageRoutes.partiesOverview]: 'Parties Management',
  [PageRoutes.notifications]: 'Notification Settings',
  [PageRoutes.error]: 'Error Page',
};

const dynamicRoutePatterns = [
  {
    pattern: /^\/inbox\/[^/]+\/?$/,
    pageName: 'Dialog Details',
  },
  // Add more dynamic route patterns here as needed
  // {
  //   pattern: /^\/profile\/[^/]+\/?$/,
  //   pageName: 'Profile Item'
  // },
];

/**
 * Check if the given pathname is a valid trackable page
 */
const isValidTrackablePage = (pathname: string): boolean => {
  const cleanPath = pathname.split('?')[0].split('#')[0];

  // Check static routes
  if (pageMapping[cleanPath]) {
    return true;
  }

  // Check dynamic routes
  for (const { pattern } of dynamicRoutePatterns) {
    if (pattern.test(cleanPath)) {
      return true;
    }
  }

  return false;
};

const getPageNameFromPath = (pathname: string): string => {
  const cleanPath = pathname.split('?')[0].split('#')[0];

  if (pageMapping[cleanPath]) {
    return pageMapping[cleanPath];
  }

  for (const { pattern, pageName } of dynamicRoutePatterns) {
    if (pattern.test(cleanPath)) {
      return pageName;
    }
  }

  return cleanPath.replace(/^\//, '').replace(/\//g, ' > ') || 'Unknown Page';
};

export interface PageInfo {
  pathname: string;
  search: string;
  hash: string;
  state: string;
  url: string;
  navigationVia: NavigationVia;
}

const startPageTracking = (pageInfo: PageInfo) => {
  if (!applicationInsights) return;

  const currentPath = pageInfo.pathname;

  const enhancedPageName = getPageNameFromPath(currentPath);

  try {
    applicationInsights.startTrackPage(enhancedPageName);
  } catch (error) {
    console.error('Failed to start page tracking:', error, { pageInfo });
  }
};

const stopPageTracking = (pageInfo: PageInfo) => {
  if (!applicationInsights) return;

  const currentPath = pageInfo.pathname;

  const currentUrl = pageInfo.url;
  const enhancedPageName = getPageNameFromPath(currentPath);

  const enhancedProperties = {
    'page.title': getPageViewTitle(enhancedPageName, currentPath),
    'page.path': currentPath,
    'page.url': currentUrl,
    'user.agent': navigator.userAgent,
    'route.pathname': pageInfo.pathname,
    'route.search': pageInfo.search,
    'route.hash': pageInfo.hash,
    'route.state': pageInfo.state ? JSON.stringify(pageInfo.state) : '',
    'navigation.via': pageInfo.navigationVia,
    'viewport.width': String(window.innerWidth),
    'viewport.height': String(window.innerHeight),
    ...takePageViewProperties(currentPath),
  };

  try {
    applicationInsights.stopTrackPage(enhancedPageName, currentUrl, enhancedProperties);
  } catch (error) {
    console.error('Failed to stop page tracking:', error, { pageInfo });
  }
};

/**
 * Track custom events with Application Insights
 * @param eventName - The name of the event to track (use ANALYTICS_EVENTS constants)
 * @param properties - Additional properties to include with the event
 */
const trackEvent = (eventName: AnalyticsEventName, properties?: Record<string, string | number | boolean>) => {
  if (!applicationInsights) return;

  applicationInsights.trackEvent({
    name: eventName,
    properties: properties || {},
  });
};

const scriptFilePattern = /\.(?:[cm]?js|jsx|tsx?)$/i;

const isOwnScriptFile = (fileName?: string) => {
  if (!fileName) return false;
  try {
    const url = new URL(fileName);
    return url.origin === window.location.origin && scriptFilePattern.test(url.pathname);
  } catch {
    return false;
  }
};

const initApplicationInsights = () => {
  const reactPlugin = new ReactPlugin();
  try {
    applicationInsights = new ApplicationInsights({
      config: {
        instrumentationKey: config.applicationInsightsInstrumentationKey,
        extensions: [reactPlugin as unknown as ITelemetryPlugin],
        enableAutoRouteTracking: false, // Disable auto tracking, we'll handle it manually
        autoTrackPageVisitTime: false,
        enableCorsCorrelation: true,
        enableUnhandledPromiseRejectionTracking: false,
        disableExceptionTracking: true, // Uncaught errors are tracked by LoggerContext
        enableAjaxErrorStatusText: true,
        disableAjaxTracking: true,
        disableFetchTracking: true,
        enableRequestHeaderTracking: false,
        enableResponseHeaderTracking: false,
        enableAjaxPerfTracking: false,
        enablePerfMgr: false,
        disableCookiesUsage: false,
        // To avoid issue where AI tries to calculate duration of page view, and throws an error
        overridePageViewDuration: false,
        samplingPercentage: 100,
        appId: 'arbeidsflate-frontend',
        maxAjaxCallsPerView: 2000,
        onunloadDisableFetch: true,
        ...(telemetryMockEndpoint && {
          instrumentationKey: '00000000-0000-0000-0000-000000000000',
          endpointUrl: telemetryMockEndpoint,
          // Send batches every second instead of every 15 seconds, so telemetry shows up while you work
          maxBatchInterval: 1000,
        }),
      },
    });

    applicationInsights.addTelemetryInitializer((envelope: ITelemetryItem) => {
      envelope.tags = envelope.tags || {};
      envelope.tags['ai.cloud.role'] = 'frontend';
      envelope.tags['ai.cloud.roleInstance'] = 'frontend';
      if (appVersion) {
        envelope.tags['ai.application.ver'] = appVersion;
      }

      if (userContext && (envelope.baseType === 'PageviewData' || envelope.baseType === 'EventData')) {
        envelope.data = { ...envelope.data, ...userContext };
      }

      switch (envelope.baseType) {
        case 'PageviewData':
        case 'PageviewPerformanceData': {
          const baseData = envelope.baseData;
          if (baseData) {
            baseData.refUri = '';
          }
          break;
        }
        case 'RemoteDependencyData': {
          if (config.applicationInsightsDisableDependencyTracking) {
            return false;
          }

          const dependencyData = envelope.baseData;
          const backendTraceId = dependencyData?.properties?.['backend.traceId'];

          if (backendTraceId) {
            // This only affects THIS specific telemetry item
            envelope.tags['ai.operation.id'] = backendTraceId;
            envelope.tags['ai.operation.parentId'] = `|${backendTraceId}.${Date.now()}`;
          }
          break;
        }
        // Only filter exceptions

        case 'ExceptionData': {
          const baseData = envelope.baseData;
          const baseDataMessage = (baseData?.message || '').toLowerCase();
          const propertyMessage = (baseData?.properties?.message || '').toLowerCase();
          const exceptions = baseData?.exceptions || [];

          const extensionUrlPattern = /^(chrome|moz|safari|edge|ms-browser)-extension:\/\//i;
          // Catch all browser extensions
          if (extensionUrlPattern.test(propertyMessage) || extensionUrlPattern.test(baseDataMessage)) {
            return false;
          }

          const ignoreMessages = [
            'script error.',
            'script error',
            'errorevent: script error.',
            'eventsource connection error',
            "notfounderror: failed to execute 'removechild' on 'node': the node to be removed is not a child of this node.",
            'notfounderror: the object can not be found here',
          ];
          if (
            ignoreMessages.some(
              (text) => propertyMessage === text || baseDataMessage.includes(text) || propertyMessage.includes(text),
            )
          ) {
            return false;
          }

          // Check all exception details for extension URLs and ignored messages
          for (const exception of exceptions) {
            const exceptionMessage = (exception.message || '').toLowerCase();
            if (ignoreMessages.some((text) => exceptionMessage.includes(text))) {
              return false;
            }

            // Check parsed stack frames for extension URLs
            if (exception.parsedStack && Array.isArray(exception.parsedStack)) {
              for (const frame of exception.parsedStack) {
                if (frame.fileName && extensionUrlPattern.test(frame.fileName)) {
                  return false;
                }
              }
            }
          }

          // Errors from browser-injected scripts (e.g. Chrome and the Google app on iOS) have no frame in our script files
          const parsedFrames: { fileName?: string }[] = exceptions.flatMap(
            (exception: { parsedStack?: { fileName?: string }[] }) =>
              Array.isArray(exception.parsedStack) ? exception.parsedStack : [],
          );
          if (parsedFrames.length > 0 && !parsedFrames.some((frame) => isOwnScriptFile(frame.fileName))) {
            return false;
          }
          break;
        }
      }

      return true;
    });

    applicationInsights.loadAppInsights();
    console.info('Application Insights initialized successfully');
  } catch (error) {
    console.error('Failed to initialize Application Insights:', error);
    applicationInsights = null;
  }
};

const removeApplicationInsightsStorage = () => {
  try {
    for (const cookieName of ['ai_user', 'ai_session']) {
      // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not supported in all target browsers
      document.cookie = `${cookieName}=; Path=/; Max-Age=0`;
    }
    localStorage.removeItem('ai_session');
  } catch (error) {
    console.warn('Failed to remove Application Insights cookies and storage:', error);
  }
};

export const setAnalyticsEnabled = (enabled: boolean) => {
  if (!applicationInsightsConfigured) {
    return;
  }

  if (enabled) {
    if (!applicationInsights) {
      initApplicationInsights();
    }
    return;
  }

  try {
    applicationInsights?.unload(false);
  } catch (error) {
    console.error('Failed to unload Application Insights:', error);
  }
  applicationInsights = null;
  removeApplicationInsightsStorage();
};

if (!applicationInsightsConfigured) {
  console.warn('ApplicationInsightsInstrumentationKey is undefined. Tracking is disabled.');
}

// Enhanced helper function to track fetch requests with same operation ID
const trackFetchDependency = async (
  name: string,
  fetchPromise: Promise<Response>,
  startTime: number = Date.now(),
): Promise<Response> => {
  if (!applicationInsights) {
    return fetchPromise;
  }

  let success = true;
  let responseStatus = 200;
  let response: Response | undefined;
  let targetUrl = 'unknown';
  let backendTraceId = `${name}-${startTime}`;

  try {
    response = await fetchPromise;
    responseStatus = response.status;
    success = response.ok;
    targetUrl = response.url ? new URL(response.url).origin : 'unknown';

    // Extract correlation headers from response
    backendTraceId = response.headers.get('X-Trace-Id') || backendTraceId;

    return response;
  } catch (error) {
    success = false;
    const err = error as Error;
    responseStatus =
      err.message?.toLowerCase().includes('network') || err.message?.toLowerCase().includes('fetch') ? 500 : 400;
    throw error;
  } finally {
    const duration = Date.now() - startTime;
    Analytics.trackDependency({
      id: backendTraceId,
      target: targetUrl,
      name: name,
      duration: duration,
      success: success,
      responseCode: responseStatus,
      properties: {
        'backend.traceId': backendTraceId,
        'correlation.source': 'backend-response',
        'request.type': name.includes('GraphQL') ? 'graphql' : 'http',
      },
      type: 'HTTP',
    });
  }
};

export const Analytics = {
  get isEnabled() {
    return applicationInsights !== null;
  },
  startPageTracking,
  stopPageTracking,
  trackEvent,
  trackException: (...args: Parameters<ApplicationInsights['trackException']>) =>
    applicationInsights?.trackException(...args),
  trackDependency: (...args: Parameters<ApplicationInsights['trackDependencyData']>) =>
    applicationInsights?.trackDependencyData(...args),
  trackFetchDependency,
  isValidTrackablePage,
  flush: () => {
    try {
      applicationInsights?.onunloadFlush(false);
    } catch (error) {
      console.error('Failed to flush Application Insights:', error);
    }
  },
};
