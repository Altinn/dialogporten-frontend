import { errors, expect, type Page, type Request, type Route, test } from '@playwright/test';
import { MAINTENANCE_ERROR_MESSAGE } from '../../src/api/outage/dialogportenOutage';
import { dialogs } from '../../src/mocks/data/base/dialogs';
import { features } from '../../src/mocks/data/base/features';
import { toDialogById } from '../../src/mocks/data/base/helper';
import { parties } from '../../src/mocks/data/base/parties';
import { profile } from '../../src/mocks/data/base/profile';

const STREAM_URL = 'https://platform.at23.altinn.cloud/dialogporten/graphql/stream';
const OPERATIONS_WITHOUT_DIALOGPORTEN = ['profile', 'savedSearches', 'organizations'];
const dialog = dialogs[0];
const dialogTitle = 'Melding om bortkjøring av snø';
const maintenanceTitle = 'Innboksen er stengt for vedlikehold';

interface RecordedRequest {
  operationName: string;
  at: number;
}

interface RecordedStream {
  request: Request;
  authorization: string | undefined;
  at: number;
  closed: boolean;
}

const isStreamRequest = (request: Request) => request.url() === STREAM_URL && request.method() === 'POST';

async function mockDialogporten(page: Page) {
  let inMaintenance = false;
  let tokenCount = 0;
  let latestStreamRoute: Route | undefined;
  const requests: RecordedRequest[] = [];
  const streams: RecordedStream[] = [];

  await page.route('**/api/features', (route) =>
    route.fulfill({
      json: { ...features, 'dialogporten.disableSubscriptions': false, 'global.enableOutageFallback': true },
    }),
  );
  await page.route('**/api/isAuthenticated', (route) => route.fulfill({ json: { authenticated: true } }));
  await page.route('https://dialogporten-serviceprovider.net/**', (route) =>
    route.fulfill({ contentType: 'text/markdown', body: '# Innhold' }),
  );
  await page.route(STREAM_URL, (route) => {
    const request = route.request();
    if (request.method() === 'OPTIONS') {
      return route.fulfill({
        status: 204,
        headers: {
          'access-control-allow-origin': new URL(page.url()).origin,
          'access-control-allow-methods': 'POST',
          'access-control-allow-headers': 'authorization, content-type, accept',
        },
      });
    }
    streams.push({ request, authorization: request.headers().authorization, at: Date.now(), closed: false });
    latestStreamRoute = route;
  });
  page.on('requestfailed', (request) => {
    const stream = streams.find((recorded) => recorded.request === request);
    if (stream) {
      stream.closed = true;
    }
  });
  await page.route('**/api/graphql', (route) => {
    const { operationName } = route.request().postDataJSON();
    requests.push({ operationName, at: Date.now() });
    if (inMaintenance && !OPERATIONS_WITHOUT_DIALOGPORTEN.includes(operationName)) {
      return route.fulfill({
        json: {
          errors: [
            {
              message: 'Upstream GraphQL request failed: Request failed with status code 503',
              extensions: { dialogporten: { status: 503, retryAfter: '2', error: MAINTENANCE_ERROR_MESSAGE } },
            },
          ],
        },
      });
    }
    switch (operationName) {
      case 'parties':
        return route.fulfill({ json: { data: { parties } } });
      case 'profile':
        return route.fulfill({ json: { data: { profile } } });
      case 'getDialogById':
        tokenCount += 1;
        return route.fulfill({
          json: { data: { dialogById: { dialog: { ...toDialogById(dialog), dialogToken: `token-${tokenCount}` } } } },
        });
      case 'savedSearches':
        return route.fulfill({ json: { data: { savedSearches: [] } } });
      case 'organizations':
        return route.fulfill({ json: { data: { organizations: [] } } });
      default:
        return route.fulfill({ json: { data: null } });
    }
  });

  return {
    requests,
    streams,
    openStreams: () => streams.filter((stream) => !stream.closed).map((stream) => stream.authorization),
    latestToken: () => `Bearer token-${tokenCount}`,
    requestsSince: (since: number, operationName?: string) =>
      requests.filter((request) => request.at >= since && (!operationName || request.operationName === operationName)),
    setMaintenance: (value: boolean) => {
      inMaintenance = value;
    },
    failLatestStream: () => latestStreamRoute?.abort('failed'),
  };
}

const dispatchWindowEvents = (page: Page, ...types: string[]) =>
  page.evaluate((eventTypes) => {
    for (const type of eventTypes) {
      window.dispatchEvent(new Event(type));
    }
  }, types);

const expectNoNewStreamWithin = (page: Page, timeout: number) =>
  expect(page.waitForRequest(isStreamRequest, { timeout })).rejects.toThrow(errors.TimeoutError);

test('pauses Dialogporten traffic during maintenance and reconnects the open dialog once after recovery', async ({
  page,
}) => {
  const dialogporten = await mockDialogporten(page);
  await page.goto(`/inbox/${dialog.id}`);
  await expect(page.getByRole('heading', { name: dialogTitle })).toBeVisible();
  await expect.poll(dialogporten.openStreams).toEqual([dialogporten.latestToken()]);
  const streamsBefore = dialogporten.streams.length;
  const tokenBefore = dialogporten.latestToken();
  await page.evaluate(() => {
    (window as Window & { outageMarker?: boolean }).outageMarker = true;
  });

  dialogporten.setMaintenance(true);
  const maintenanceStart = Date.now();
  await dispatchWindowEvents(page, 'visibilitychange');

  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(maintenanceTitle);
  await expect.poll(dialogporten.openStreams).toEqual([]);
  const pauseStart = Date.now();
  await dispatchWindowEvents(page, 'visibilitychange', 'offline', 'online');

  await expect.poll(() => dialogporten.requestsSince(pauseStart, 'parties'), { timeout: 5000 }).toHaveLength(1);
  const [firstCheck] = dialogporten.requestsSince(pauseStart, 'parties');
  expect(firstCheck.at - maintenanceStart).toBeGreaterThanOrEqual(2000);
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(maintenanceTitle);

  dialogporten.setMaintenance(false);
  await expect(page.getByRole('heading', { name: dialogTitle })).toBeVisible({ timeout: 5000 });
  const [, recoveryCheck] = dialogporten.requestsSince(pauseStart, 'parties');
  const operationsDuringPause = dialogporten.requests
    .filter((request) => request.at >= pauseStart && request.at < recoveryCheck.at)
    .map((request) => request.operationName)
    .filter((operationName) => operationName !== 'profile');
  expect(operationsDuringPause).toEqual(['parties']);
  expect(dialogporten.streams.filter((stream) => stream.at >= pauseStart && stream.at < recoveryCheck.at)).toEqual([]);

  expect(dialogporten.requestsSince(recoveryCheck.at, 'getDialogById').length).toBeGreaterThanOrEqual(1);
  await expect.poll(dialogporten.openStreams).toEqual([dialogporten.latestToken()]);
  expect(dialogporten.latestToken()).not.toBe(tokenBefore);
  await expectNoNewStreamWithin(page, 1500);
  expect(dialogporten.streams).toHaveLength(streamsBefore + 1);
  expect(await page.evaluate(() => (window as Window & { outageMarker?: boolean }).outageMarker)).toBe(true);
});

test('reconnects the stream after a network error while GraphQL is healthy', async ({ page }) => {
  const dialogporten = await mockDialogporten(page);
  await page.goto(`/inbox/${dialog.id}`);
  await expect(page.getByRole('heading', { name: dialogTitle })).toBeVisible();
  await expect.poll(dialogporten.openStreams).toEqual([dialogporten.latestToken()]);
  const streamsBefore = dialogporten.streams.length;

  const failedAt = Date.now();
  await dialogporten.failLatestStream();

  await expect.poll(() => dialogporten.streams).toHaveLength(streamsBefore + 1);
  const [availabilityCheck] = dialogporten.requestsSince(failedAt, 'parties');
  expect(availabilityCheck.at).toBeLessThanOrEqual(dialogporten.streams[streamsBefore].at);
  await expect.poll(dialogporten.openStreams).toEqual([dialogporten.latestToken()]);
  await expectNoNewStreamWithin(page, 1500);
  expect(dialogporten.streams).toHaveLength(streamsBefore + 1);
  await expect(page.getByRole('heading', { name: dialogTitle })).toBeVisible();
  await expect(page.getByRole('main').getByText(maintenanceTitle)).toHaveCount(0);
  await expect(page.getByRole('main').getByText('Innboksen er ikke tilgjengelig akkurat nå')).toHaveCount(0);
});
