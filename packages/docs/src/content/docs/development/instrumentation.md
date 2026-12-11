---
title: "Observability and Instrumentation"
---
This document describes the observability setup for the Dialogporten Frontend application, covering both the Backend-for-Frontend (BFF) and Frontend instrumentation.

## Overview

The application uses a hybrid approach to observability:
- **BFF**: OpenTelemetry (OTEL) with OTLP exporter to Azure Container Apps OTEL Collector
- **Frontend**: Application Insights SDK directly

Both components are configured to work together, providing end-to-end tracing correlation through trace IDs.

## Backend-for-Frontend (BFF) Instrumentation

### Technology Stack
- **OpenTelemetry SDK**: Core instrumentation framework
- **OTLP Exporter**: Sends telemetry data to Azure Container Apps OTEL Collector
- **Pino OpenTelemetry Transport**: Automatic log instrumentation
- **Custom Instrumentations**: Additional OTEL instrumentations for specific libraries

### Configuration

The BFF uses OpenTelemetry with the OTLP exporter configured in `packages/bff/src/instrumentation.ts`:

```typescript
import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-grpc';
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-grpc';
```

#### Key Features:
1. **OTLP Integration**: Exports to Azure Container Apps OTEL Collector which forwards to Application Insights
2. **Resource Attribution**: Custom service name, instance ID and `service.version` (`BUILD_VERSION`). The log transport in `node-logger` sets `service.version` too, so traces, metrics, logs and exceptions all carry the release version
3. **Multi-Library Support**: HTTP, GraphQL, Redis, PostgreSQL, and Fastify instrumentation
4. **Trace ID Propagation**: Adds `X-Trace-Id` header to all responses
5. **Automatic Log Instrumentation**: All logs and exceptions are sent through OpenTelemetry

#### Enabled Instrumentations:
- **HTTP Instrumentation**: Tracks incoming/outgoing HTTP requests
- **GraphQL Instrumentation**: Monitors GraphQL operations with span merging
- **IORedis Instrumentation**: Tracks Redis operations
- **Fastify OTEL Instrumentation**: Framework-specific instrumentation
- **PostgreSQL Instrumentation**: Database query tracking

#### Filtering and Optimization:
- **Health Check Filtering**: Excludes `/api/liveness` and `/api/readiness` endpoints
- **OPTIONS Request Filtering**: Ignores CORS preflight requests
- **GraphQL Optimization**: Ignores trivial resolver spans and merges related spans
- **Query Redaction**: Incoming `url.query` goes through the logger's `scrubString` (OIDC `code`/`state`/`session_state`, token parameters, JWTs, 11-digit numbers). Outgoing `url.full` redacts the parameter names in `redactedQueryParams` (`instrumentationFilters.ts`)

### Logging Integration

The BFF uses Pino logger with OpenTelemetry transport for automatic log instrumentation:

#### Production Mode (with OTEL endpoint):
- All logs (trace, debug, info, warn, error, fatal) are sent through OpenTelemetry
- Logs are automatically correlated with traces using trace context
- No console output - all logs go through OTLP exporter

#### Local Development Mode (without OTEL endpoint):
- Logs are output to console with pretty formatting or json formatting
- No telemetry is sent to remote collectors

The logger automatically detects the presence of `OTEL_EXPORTER_OTLP_ENDPOINT` environment variable to determine which mode to use.

#### Crash Handling

`app.ts` registers `uncaughtException` and `unhandledRejection` handlers (`crashHandlers.ts`). They write one sanitized JSON line to stderr, log the error through `logger.fatal` and exit with code 1, the same exit code Node uses. Without them Node prints the raw error object, which for an `AxiosError` includes the request's `Authorization` header and body.

### Trace ID Propagation

The BFF automatically adds trace IDs to response headers:

```typescript
// In fastifyHeaders.ts
const currentSpan = trace.getActiveSpan();
if (currentSpan?.spanContext().traceId) {
  const traceId = currentSpan.spanContext().traceId;
  reply.header('X-Trace-Id', traceId);
}
```

This enables correlation with frontend telemetry.

## Frontend Instrumentation

### Technology Stack
- **Application Insights Web SDK**: Direct integration with Azure Application Insights
- **React Plugin**: React-specific instrumentation
- **Manual Dependency Tracking**: Custom fetch/XHR tracking

### Configuration

The frontend uses Application Insights SDK directly, configured in `packages/frontend/src/analytics/analytics.ts`:

```typescript
import { ApplicationInsights } from '@microsoft/applicationinsights-web';
import { ReactPlugin } from '@microsoft/applicationinsights-react-js';
```

#### Key Features:
1. **React Integration**: Automatic component lifecycle tracking
2. **Route Tracking**: Manual page view tracking via the `usePageTracking` hook (`enableAutoRouteTracking: false`), limited to an allowlist of routes
3. **Error Handling**: Manual `trackException` calls with noise filtering (`enableUnhandledPromiseRejectionTracking: false`)
4. **CORS Correlation**: Cross-origin request correlation
5. **Manual Dependency Tracking**: Custom fetch tracking with backend correlation

#### Configuration Highlights:
- **Disabled Automatic Tracking**: `disableAjaxTracking: true, disableFetchTracking: true`
- **Enhanced Correlation**: `enableCorsCorrelation: true`
- **Debug Mode**: Not enabled. Do not set `enableDebug` — it makes `_throwInternal` throw before `clearSent`, which wedges failed telemetry in sessionStorage until it trips the 48h limit
- **Sampling**: `samplingPercentage: 100` — no client-side sampling
- **Release Version**: The telemetry initializer sets the `ai.application.ver` tag to `BUILD_VERSION`, which `vite.config.ts` compiles in as `__APP_VERSION__`. It shows up as `application_Version` in Application Insights, so you can group frontend exceptions, page views and events by release. Local builds have no version, so the tag is left out

### Consent

`analytics.ts` does not load Application Insights at import time. `useAnalyticsConsent` (called from `App`) decides whether it may run and calls `setAnalyticsEnabled`.

Application Insights only runs when `global.enableCookieBanner` is on and the user has accepted statistics cookies in the cookie banner. With the flag off there is no way to give consent, so it stays off. Rejecting, or withdrawing consent through the footer's cookie link, unloads the SDK if it is running and removes its `ai_user` and `ai_session` cookies and the `ai_session` localStorage entry.

### Party and Dialog Statistics

The frontend reports how many parties and dialogs users have, and how they switch party. Counts are always sent as buckets, never as exact numbers, and no party identifiers, names, organisation numbers or search text are sent.

#### User context

Once the parties have loaded, the telemetry initializer adds these properties to every page view and custom event. Telemetry sent before that leaves them out. `useTelemetryUserContext`, called from `App`, keeps them up to date.

| Property | Counts |
| --- | --- |
| `user.partyCountBucket` | Every party the user can act for |
| `user.organizationCountBucket` | Organisations, including sub-units |
| `user.personCountBucket` | Persons, including the user and self-identified users |

The buckets are `0`, `1`, `2–5`, `6–20`, `21–100`, `101–1000` and `1001–10000`, then steps of 10,000 from `10001–20000` up to `90001–100000`, and finally `100000+`, which means more than 100,000. Each party is counted once by its URN. Deleted parties count whatever the "show deleted" setting is. A parent organisation the user can only reach the sub-units of does not count.

#### Dialog count

The `Inbox` page view has `inbox.dialogCountBucket`: the number of dialogs on the first result page of the view the user had open when they left the page. The buckets are `0`, `1`, `2–5`, `6–20`, `21–99` and `100+`, where `100+` means a full page or more. There is no total count from Dialogporten, so a larger number cannot be told apart.

The property is left out while the list loads, when loading fails, and when a party, service or service owner limit stops the query. A page view ends when the user leaves the page, and switching party inside the inbox does not start a new one, so the count describes the last party and filters the user looked at. `page.title` says whether search or filters were on.

#### Party switches

The `Party.Switch` event is sent when the user changes the selection in one of the account menus:

| Property | Value |
| --- | --- |
| `switch.source` | `header` (account selector in the global header), `inbox_toolbar` (account menu in the inbox toolbar) or `sub_accounts` (sub-unit menu in the inbox toolbar) |
| `switch.toType` | The selection the user ends up with: `person`, `organization`, `all_organizations` or `all_persons` |
| `switch.usedSearch` | `true` if the user typed a search in the menu while it was open. Not sent for `header`, because the account selector in altinn-components does not report searches |
| `switch.wasFavorite` | `header` only: whether the chosen party is one of the user's favourites |
| `viewport.width` | Window width at the time of the switch |

Picking the party or group that is already selected is not a switch, unless it clears a choice in the sub-unit menu. Every tick in the sub-unit menu is a switch, so report `sub_accounts` separately from the two account menus. Changes that come from the URL, such as links, saved searches, the back button or the party restored from the cookie, are not counted, and neither is paging in the account navigator.

Roles such as accountant or board chair are not available in the frontend. Segment users by behaviour (active days, working hours), device and party count instead. `user_Id` comes from the `ai_user` cookie, so it identifies a browser, not a person.

#### Example Queries

Users per device type and party count bucket, from the Logs blade in Application Insights:

```kusto
pageViews
| where timestamp > ago(30d) and isnotempty(customDimensions["user.partyCountBucket"])
| extend width = toint(customDimensions["viewport.width"])
| extend device = case(width < 768, "mobile", width < 1024, "tablet", "desktop")
| summarize users = dcount(user_Id) by device, partyCountBucket = tostring(customDimensions["user.partyCountBucket"])
```

Share of switches made in each account menu, and how often the user searched first:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts"
| summarize switches = count(), searched = countif(customDimensions["switch.usedSearch"] == "true") by source = tostring(customDimensions["switch.source"])
| extend share = round(100.0 * switches / toscalar(customEvents | where timestamp > ago(30d) and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts" | count), 1)
```

Party switches per active day, counting days without a switch:

```kusto
let activeDays = pageViews
| where timestamp > ago(30d)
| summarize by user_Id, day = startofday(timestamp);
let switchDays = customEvents
| where timestamp > ago(30d) and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts"
| summarize switches = count() by user_Id, day = startofday(timestamp);
activeDays
| join kind=leftouter switchDays on user_Id, day
| summarize switchesPerActiveDay = avg(coalesce(switches, long(0))), daysWithSwitch = countif(switches > 0), activeDays = count()
```

### Activity Log Usage

The activity log opens in a modal that does not change the URL, so it has no page view of its own, and time spent in it counts towards the `Dialog Details` page view. Two events describe each visit instead. `useActivityLogTelemetry` (`components/ActivityLog/`) sends them. Neither carries the search text, `dialog.id` or any other identifier.

`Dialog.ActivityLog.Open` is sent when the log opens:

| Property | Value |
| --- | --- |
| `open.source` | `page_menu` (the menu on the dialog page) or `dialog_body` (the link in the dialog body) |
| `filter.available` | `true` if search and filters are shown: `dialogDetails.enableActivityLogFilter` is on and the log is not empty |
| `items.totalCount` | Number of entries in the log |
| `items.activityCount`, `items.transmissionCount`, `items.notificationCount`, `items.labelCount` | Number of entries of each kind |

`Dialog.ActivityLog.Close` summarises the visit. It repeats `open.source` and `filter.available`, so it can be analysed on its own:

| Property | Value |
| --- | --- |
| `duration.ms` | Milliseconds from opening to closing |
| `search.used` | `true` if the search field had text at some point |
| `search.noResults` | `true` if the log showed "no results" at some point. This includes a search the user was still typing |
| `filter.used` | `true` if the user narrowed the kind filter |
| `filter.kinds` | Every kind that was selected at some point, in log order, for example `transmission,notification`. Empty if the filter was not used |

The close event is sent when the modal closes, when the dialog page unmounts with the log open (the back button, a link), and on `pagehide` (closing the tab, reloading, leaving the app), followed by a flush. If the page comes back from the back/forward cache with the log still open, the rest of that visit is not counted.

The search and filter properties only mean something where `filter.available` is `true`. Filter on it until the feature flag is on for everyone.

Share of visits that used search or filters, and how long they lasted:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Dialog.ActivityLog.Close" and customDimensions["filter.available"] == "true"
| extend durationMs = tolong(customDimensions["duration.ms"])
| summarize visits = count(), users = dcount(user_Id),
    searched = countif(customDimensions["search.used"] == "true"),
    searchedWithoutResults = countif(customDimensions["search.noResults"] == "true"),
    filtered = countif(customDimensions["filter.used"] == "true"),
    medianSeconds = percentile(durationMs, 50) / 1000.0
    by source = tostring(customDimensions["open.source"])
```

### Trace Correlation

The frontend correlates with backend traces through the `trackFetchDependency` function:

```typescript
const trackFetchDependency = async (
  name: string,
  fetchPromise: Promise<Response>,
  startTime: number = Date.now(),
): Promise<Response> => {
  // ... await the promise, record status and duration ...

  // Extract backend trace ID from response
  backendTraceId = response.headers.get('X-Trace-Id') || backendTraceId;

  // Track dependency with correlation
  Analytics.trackDependency({
    id: backendTraceId,
    target: targetUrl,
    name,
    duration,
    success,
    responseCode: responseStatus,
    properties: {
      'backend.traceId': backendTraceId,
      'correlation.source': 'backend-response',
      'request.type': name.includes('GraphQL') ? 'graphql' : 'http',
    },
    type: 'HTTP',
  });
};
```

**Note**: dependency telemetry is currently discarded before it leaves the browser. All
deployed environments set `applicationInsightsDisableDependencyTracking` to `'true'`, and the
telemetry initializer drops every `RemoteDependencyData` envelope when that flag is on. The
correlation described above works, but the resulting telemetry does not reach Application
Insights until that parameter is flipped in `.azure/applications/frontend/*.bicepparam`.

### Error Filtering

The frontend implements intelligent error filtering to reduce noise:

- **Browser Extension Errors**: Filters out errors from browser extensions
- **Cross-Origin Errors**: Excludes generic "Script error" messages
- **Stack Trace Analysis**: Examines parsed stack traces for extension URLs

### Local Telemetry Mock

The Vite dev server stands in for the Application Insights ingestion endpoint, so you can see and test what the frontend sends without access to a real Application Insights resource. The `telemetryMock` plugin (`packages/frontend/vite/telemetryMock.ts`) only runs with the dev server, and it is the only thing that switches the app to the mock. Production builds and Vitest are unaffected.

While served by `pnpm dev` (or `make dev`), `analytics.ts` uses a dummy instrumentation key, sends to the mock and batches every second instead of every 15. Consent still applies: telemetry only flows with `global.enableCookieBanner` on and statistics cookies accepted. With mock data, use `?mock=true&playwrightId=telemetry`, which turns the cookie banner on.

| Request | Purpose |
| --- | --- |
| `POST /__telemetry/v2/track` | Receives envelopes like the real endpoint, including `sendBeacon` on page leave. Each item is logged in the dev server terminal, exceptions with their message and first stack frame |
| `GET /__telemetry` | Lists received envelopes. Filter with `?baseType=PageviewData`, `?name=Dialog Details` or `?userId=<ai.user.id>` |
| `DELETE /__telemetry` | Clears the list |

Envelopes are stored after the telemetry initializers have run, so the list shows exactly what would reach Application Insights. Use it to check your filters. They are kept in memory and lost when the dev server restarts.

In Playwright, `getTelemetry(page, { baseType, name })` from `tests/stories/common.ts` returns the telemetry sent from the test's own browser context. See `tests/stories/telemetry.spec.ts` for examples.

## End-to-End Correlation Flow

```mermaid
sequenceDiagram
    participant Frontend
    participant BFF
    participant Backend API
    participant Application Insights

    Frontend->>BFF: GraphQL Request
    Note over BFF: OTEL creates span with trace ID
    BFF->>Backend API: Downstream request
    Backend API->>BFF: Response
    BFF->>Frontend: Response + X-Trace-Id header
    Note over Frontend: Extract trace ID from header
    Frontend->>Application Insights: Dependency telemetry with backend trace ID
    BFF->>Application Insights: Span telemetry via OTLP → OTEL Collector → App Insights
    Note over Application Insights: Correlated telemetry with matching trace IDs
```

## Environment Configuration

### BFF Environment Variables
```bash
# OpenTelemetry OTLP endpoint (automatically set by Azure Container Apps)
OTEL_EXPORTER_OTLP_ENDPOINT="http://localhost:4317"

# Trace sampling ratio, 0-1 (optional, defaults to 1 = sample everything)
OTEL_TRACES_SAMPLER_ARG="1"

# OpenTelemetry protocol (parsed but NOT honoured - see note below)
OTEL_EXPORTER_OTLP_PROTOCOL="grpc"  # Options: http/protobuf, http/json, grpc
```

**Note**: `OTEL_EXPORTER_OTLP_PROTOCOL` is validated and logged at startup, but the exporters
in `instrumentation.ts` are hardcoded to the gRPC variants, so changing it has no effect.

**Note**: When `OTEL_EXPORTER_OTLP_ENDPOINT` is not set, the BFF runs in local development mode with console output for logs and traces.

### Frontend Configuration
The frontend receives its instrumentation key through a global variable. For details on how to add new environment variables, see the [Environment Variables](../environmentvariables/) documentation.

## Monitoring and Debugging

### Key Metrics to Monitor
1. **Request Duration**: End-to-end request timing
2. **Error Rates**: Application and dependency errors
3. **Dependency Failures**: Backend API failures
4. **GraphQL Operations**: Query/mutation performance
5. **Database Performance**: PostgreSQL query timing
6. **Redis Performance**: Cache operation timing

### Debugging Tips
1. **Trace ID Correlation**: Use `X-Trace-Id` header to correlate frontend and backend logs
2. **Debug Mode**: Enable debug mode in development for detailed telemetry logs
3. **Sampling**: Adjust sampling percentage for development vs. production
