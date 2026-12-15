import { expect, type Page, test } from '@playwright/test';
import { appUrlWithPlaywrightId } from '../';
import { getSidebar, getTelemetry } from './common';

const getCookieBanner = (page: Page) =>
  page.getByRole('region', { name: 'Får vi samle informasjon om hvordan du bruker Altinn?' });

const openDialogAndLeaveApp = async (page: Page) => {
  await page.getByRole('link', { name: 'Skatten din for 2022' }).click();
  await expect(page.locator('h2').filter({ hasText: /^Grunnleggende konsepter fra markdown$/ })).toBeVisible();
  // Leaving the app fires pagehide, which ends the open page view and sends it with a beacon
  await page.goto('about:blank');
};

test.describe('Telemetry', () => {
  test('sends page views, including the last one before the user leaves', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('telemetry'));
    await getCookieBanner(page).getByRole('button', { name: 'Ja' }).click();
    await openDialogAndLeaveApp(page);

    await expect
      .poll(async () =>
        (await getTelemetry(page, { baseType: 'PageviewData' })).map((item) => item.data?.baseData?.name),
      )
      .toEqual(expect.arrayContaining(['Inbox', 'Dialog Details']));

    const [dialogDetails] = await getTelemetry(page, { baseType: 'PageviewData', name: 'Dialog Details' });
    expect(dialogDetails.tags?.['ai.cloud.role']).toBe('frontend');
    expect(dialogDetails.data?.baseData?.properties?.refUri).toBe('');
  });

  test('sends how the user reached each page, and one event per link out of the app with categories only', async ({
    page,
  }) => {
    await page.route('https://info.at23.altinn.cloud/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Hjelp</title>' }),
    );
    await page.goto(appUrlWithPlaywrightId('telemetry'));
    await getCookieBanner(page).getByRole('button', { name: 'Ja' }).click();

    const dialogLink = page.getByRole('link', { name: 'Skatten din for 2022' });
    const backButton = page.getByRole('link', { name: 'Tilbake', exact: true });
    const openDialog = async () => {
      await dialogLink.click();
      await expect(backButton).toBeVisible();
    };

    await openDialog();
    await backButton.click();
    await expect(backButton).toBeHidden();

    await openDialog();
    await page.goBack();
    await expect(backButton).toBeHidden();

    await openDialog();
    await page
      .getByRole('navigation', { name: 'Brødsmulesti' })
      .getByRole('link', { name: 'Innboks', exact: true })
      .click();
    await expect(backButton).toBeHidden();

    await getSidebar(page).getByRole('link', { name: 'Arkiv', exact: true }).click();
    await page.waitForURL(/\/archive/);
    await getSidebar(page).getByRole('link', { name: 'Innboks', exact: true }).click();
    await expect(dialogLink).toBeVisible();

    const getNavigationVia = async (name: string) =>
      (await getTelemetry(page, { baseType: 'PageviewData', name })).map(
        (item) => item.data?.baseData?.properties?.['navigation.via'],
      );
    await expect.poll(() => getNavigationVia('Inbox')).toEqual(['entry', 'back_button', 'browser_back', 'breadcrumb']);
    await expect.poll(() => getNavigationVia('Dialog Details')).toEqual(['link', 'link', 'link']);
    await expect.poll(() => getNavigationVia('Archive')).toEqual(['menu']);

    await getSidebar(page).getByRole('link', { name: 'Hjelpesider' }).focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(/info\.at23\.altinn\.cloud/);

    const getExternalLinkClicks = async () =>
      (await getTelemetry(page, { baseType: 'EventData', name: 'Navigation.ExternalLink.Click' })).map(
        (item) => item.data?.baseData?.properties ?? {},
      );
    await expect
      .poll(getExternalLinkClicks)
      .toEqual([expect.objectContaining({ 'link.target': 'help', 'link.source': 'sidebar' })]);
    expect(JSON.stringify(await getExternalLinkClicks())).not.toMatch(/https?:|altinn\.(cloud|no)/);
  });

  test('sends party count buckets, the Inbox dialog count and party switches without identifiers', async ({ page }) => {
    const userContext = {
      'user.partyCountBucket': '6–20',
      'user.organizationCountBucket': '2–5',
      'user.personCountBucket': '1',
    };

    await page.goto(appUrlWithPlaywrightId('telemetry'));
    await getCookieBanner(page).getByRole('button', { name: 'Ja' }).click();
    await expect(page.getByRole('link', { name: 'Skatten din for 2022' })).toBeVisible();

    await page.getByRole('banner').getByRole('button', { name: 'Test Testesen', exact: false }).click();
    await page.getByRole('button', { name: 'Firma AS', exact: true }).click();
    await expect(page).toHaveURL(/party=/);

    await page.locator('#toolbar-menu-root > button').click();
    await page.getByRole('option', { name: 'Alle virksomheter', exact: true }).click();

    const getPartySwitches = async () =>
      (await getTelemetry(page, { baseType: 'EventData', name: 'Party.Switch' })).map(
        (item) => item.data?.baseData?.properties ?? {},
      );
    await expect.poll(getPartySwitches).toEqual([
      expect.objectContaining({
        ...userContext,
        'switch.source': 'header',
        'switch.toType': 'organization',
        'switch.wasFavorite': 'false',
      }),
      expect.objectContaining({
        ...userContext,
        'switch.source': 'inbox_toolbar',
        'switch.toType': 'all_organizations',
        'switch.usedSearch': 'false',
      }),
    ]);
    const partySwitches = JSON.stringify(await getPartySwitches());
    for (const identifying of ['urn:', '320000001', 'Firma', 'Testesen']) {
      expect(partySwitches).not.toContain(identifying);
    }

    await page.getByRole('link', { name: 'Innkalling til sesjon' }).click();
    await expect
      .poll(async () =>
        (await getTelemetry(page, { baseType: 'PageviewData', name: 'Inbox' })).map(
          (item) => item.data?.baseData?.properties ?? {},
        ),
      )
      .toEqual([expect.objectContaining({ ...userContext, 'inbox.dialogCountBucket': '1' })]);
  });

  test('sends activity log visits, also when the user leaves with the log open, without search text or dialog id', async ({
    page,
  }) => {
    await page.goto(appUrlWithPlaywrightId('telemetry'));
    await getCookieBanner(page).getByRole('button', { name: 'Ja' }).click();
    await page.getByRole('link', { name: 'Skatten din for 2022' }).click();
    await page.waitForURL((url) => url.pathname.startsWith('/inbox/'));
    const dialogId = new URL(page.url()).pathname.split('/').filter(Boolean).pop() ?? '';
    const activityLog = page.getByRole('dialog');

    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();
    await activityLog.getByRole('searchbox').fill('finnesikke');
    await expect(activityLog.getByText('Ingen treff')).toBeVisible();
    await activityLog.getByRole('button', { name: 'Lukk' }).click();
    await expect(activityLog).toBeHidden();

    await page.locator('#dialog-context-menu-root').getByRole('button', { name: 'Åpne meny' }).click();
    await page.getByRole('menuitem', { name: 'Aktivitetslogg' }).click();
    await expect(activityLog).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('link', { name: 'Skatten din for 2022' })).toBeVisible();

    const getEvents = async (name: string) =>
      (await getTelemetry(page, { baseType: 'EventData', name })).map((item) => item.data?.baseData?.properties ?? {});

    await expect
      .poll(() => getEvents('Dialog.ActivityLog.Open'))
      .toEqual([
        expect.objectContaining({ 'open.source': 'dialog_body', 'filter.available': 'true' }),
        expect.objectContaining({ 'open.source': 'page_menu', 'filter.available': 'true' }),
      ]);
    await expect
      .poll(() => getEvents('Dialog.ActivityLog.Close'))
      .toEqual([
        expect.objectContaining({
          'open.source': 'dialog_body',
          'search.used': 'true',
          'search.noResults': 'true',
          'filter.used': 'false',
          'filter.kinds': '',
        }),
        expect.objectContaining({ 'open.source': 'page_menu', 'search.used': 'false', 'search.noResults': 'false' }),
      ]);

    const [open] = await getEvents('Dialog.ActivityLog.Open');
    expect(Number(open['items.totalCount'])).toBeGreaterThan(0);
    expect(Number(open['items.notificationCount'])).toBeGreaterThan(0);
    for (const close of await getEvents('Dialog.ActivityLog.Close')) {
      expect(Number(close['duration.ms'])).toBeGreaterThan(0);
    }

    const activityLogEvents = JSON.stringify([
      ...(await getEvents('Dialog.ActivityLog.Open')),
      ...(await getEvents('Dialog.ActivityLog.Close')),
    ]);
    expect(dialogId).not.toBe('');
    expect(activityLogEvents).not.toContain(dialogId);
    expect(activityLogEvents).not.toContain('finnesikke');
  });

  test('tracks an uncaught error once, also without an error object, and drops injected-script errors', async ({
    page,
  }) => {
    await page.goto(appUrlWithPlaywrightId('telemetry'));
    await getCookieBanner(page).getByRole('button', { name: 'Ja' }).click();
    // Application Insights sets ai_user when it starts, so errors thrown after that are tracked
    await expect
      .poll(async () => (await page.context().cookies()).some((cookie) => cookie.name === 'ai_user'))
      .toBe(true);

    await page.evaluate(() => {
      setTimeout(() => {
        throw new TypeError('Error from injected code');
      });
      // Some browser internals fire error events without an error object. ("Script error." is one, but it is filtered out)
      window.dispatchEvent(new ErrorEvent('error', { message: 'Error event without error object' }));
    });
    await page.addScriptTag({ url: '/tests/stories/fixtures/throwUncaughtError.ts', type: 'module' });

    const getExceptions = async () =>
      (await getTelemetry(page, { baseType: 'ExceptionData' })).map(
        (item) => item.data?.baseData?.exceptions?.[0] ?? {},
      );

    // Each error must arrive exactly once. A duplicate is tracked in the same tick, so it is sent in the same batch.
    // The SDK puts the type name in front of the message
    await expect
      .poll(async () => (await getExceptions()).map(({ message }) => message).sort())
      .toEqual(['ErrorEvent: Error event without error object', 'RangeError: Uncaught test error']);
  });

  test('sends nothing when the user rejects statistics cookies', async ({ page }) => {
    const telemetryRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('/__telemetry/')) {
        telemetryRequests.push(request.url());
      }
    });

    await page.goto(appUrlWithPlaywrightId('telemetry'));
    await getCookieBanner(page).getByRole('button', { name: 'Nei' }).click();
    await openDialogAndLeaveApp(page);

    expect(telemetryRequests).toEqual([]);
    // Application Insights sets ai_user as soon as it loads, so a missing cookie means it never started
    expect(await getTelemetry(page)).toEqual([]);
  });
});
