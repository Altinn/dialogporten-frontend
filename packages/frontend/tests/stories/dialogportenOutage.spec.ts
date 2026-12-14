import { errors, expect, type Page, test } from '@playwright/test';
import { MAINTENANCE_ERROR_MESSAGE } from '../../src/api/outage/dialogportenOutage';
import { dialogs } from '../../src/mocks/data/base/dialogs';
import { features } from '../../src/mocks/data/base/features';
import { toDialogById } from '../../src/mocks/data/base/helper';
import { parties } from '../../src/mocks/data/base/parties';
import { profile } from '../../src/mocks/data/base/profile';
import { appUrlWithPlaywrightId } from '../index';

const INFO_PORTAL = 'https://info.at23.altinn.cloud';

const copy = {
  maintenance: {
    nb: {
      title: 'Innboksen er stengt for vedlikehold',
      body: 'Du kan ikke se eller åpne meldingene dine mens vi utfører vedlikehold.',
    },
    nn: {
      title: 'Innboksen er stengd for vedlikehald',
      body: 'Du kan ikkje sjå eller opne meldingane dine medan vi utfører vedlikehald.',
    },
    en: {
      title: 'The inbox is down for maintenance',
      body: "You can't see or open your messages while we carry out maintenance.",
    },
  },
  error: {
    nb: {
      title: 'Innboksen er ikke tilgjengelig akkurat nå',
      body: 'Vi har tekniske problemer og får ikke hentet meldingene dine.',
    },
    nn: {
      title: 'Innboksen er ikkje tilgjengeleg akkurat no',
      body: 'Vi har tekniske problem og får ikkje henta meldingane dine.',
    },
    en: {
      title: 'The inbox is not available right now',
      body: "We're having technical problems and can't load your messages.",
    },
  },
};

const statusLinks = {
  nb: { name: 'Se driftsmeldinger', href: `${INFO_PORTAL}/om-altinn/driftsmeldinger/` },
  nn: { name: 'Sjå driftsmeldingar', href: `${INFO_PORTAL}/nn/om-altinn/driftsmeldingar/` },
  en: { name: 'See service announcements', href: `${INFO_PORTAL}/en/about-altinn/service-announcements/` },
};

type Language = keyof typeof statusLinks;
type OutageKind = keyof typeof copy;

const menuNames: Record<Language, string> = { nb: 'Meny', nn: 'Meny', en: 'Menu' };
const languageNames: Record<Language, string> = { nb: 'Bokmål', nn: 'Nynorsk', en: 'English' };

async function expectFallback(page: Page, kind: OutageKind, language: Language) {
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(copy[kind][language].title);
  await expect(main.getByText(copy[kind][language].body)).toBeVisible();
  await expect(main.getByRole('link', { name: statusLinks[language].name, exact: true })).toHaveAttribute(
    'href',
    statusLinks[language].href,
  );
  await expect(page).toHaveTitle(`${copy[kind][language].title} - Altinn`);
}

async function switchLanguage(page: Page, from: Language, to: Language) {
  const header = page.getByRole('banner');
  await header.getByRole('button', { name: menuNames[from], exact: true }).click();
  await header.getByRole('navigation', { name: menuNames[from], exact: true }).getByLabel('Språk/language').click();
  await page.getByRole('button', { name: languageNames[to] }).click();
  await page.keyboard.press('Escape');
}

for (const { kind, story } of [
  { kind: 'maintenance', story: 'dialogporten-maintenance' },
  { kind: 'error', story: 'dialogporten-unavailable' },
] as const) {
  test(`shows the ${kind} fallback with the status link in nb, nn and en`, async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId(story));

    await expectFallback(page, kind, 'nb');
    await expect(page.getByTestId('inbox-toolbar')).toHaveCount(0);
    await expect(page.locator('aside')).toBeHidden();

    await switchLanguage(page, 'nb', 'nn');
    await expectFallback(page, kind, 'nn');

    await switchLanguage(page, 'nn', 'en');
    await expectFallback(page, kind, 'en');
  });
}

const dialog = dialogs[0];
const dialogTitle = 'Melding om bortkjøring av snø';

async function mockDialogportenMaintenance(page: Page, { fallbackEnabled = true } = {}) {
  let available = false;
  const partiesRequests: number[] = [];
  const maintenance = {
    errors: [
      {
        message: 'Upstream GraphQL request failed: Request failed with status code 503',
        path: ['parties'],
        extensions: { dialogporten: { status: 503, retryAfter: '1', error: MAINTENANCE_ERROR_MESSAGE } },
      },
    ],
  };

  await page.route('**/api/features', (route) =>
    route.fulfill({
      json: {
        ...features,
        'dialogporten.disableSubscriptions': true,
        'global.enableOutageFallback': fallbackEnabled,
      },
    }),
  );
  await page.route('**/api/isAuthenticated', (route) => route.fulfill({ json: { authenticated: true } }));
  await page.route('https://dialogporten-serviceprovider.net/**', (route) =>
    route.fulfill({ contentType: 'text/markdown', body: '# Innhold' }),
  );
  await page.route('**/api/graphql', async (route) => {
    const { operationName } = route.request().postDataJSON();
    switch (operationName) {
      case 'parties':
        partiesRequests.push(Date.now());
        return route.fulfill({ json: available ? { data: { parties } } : maintenance });
      case 'profile':
        return route.fulfill({ json: { data: { profile } } });
      case 'getDialogById':
        return route.fulfill({ json: { data: { dialogById: { dialog: toDialogById(dialog) } } } });
      case 'savedSearches':
        return route.fulfill({ json: { data: { savedSearches: [] } } });
      case 'organizations':
        return route.fulfill({ json: { data: { organizations: [] } } });
      default:
        return route.fulfill({ json: { data: null } });
    }
  });

  return {
    getPartiesRequests: () => partiesRequests.length,
    recover: () => {
      available = true;
    },
  };
}

test('keeps a dialog URL during maintenance and brings the dialog back without a reload', async ({ page }) => {
  const outage = await mockDialogportenMaintenance(page);
  const dialogPath = `/inbox/${dialog.id}?search=sn%C3%B8&sortBy=updated`;
  await page.goto(dialogPath);
  const dialogUrl = page.url();

  await expectFallback(page, 'maintenance', 'nb');
  await expect(page.getByRole('heading', { name: dialogTitle })).toHaveCount(0);
  await expect(page.getByRole('banner').getByRole('button', { name: 'Bytt aktør: Test Testesen' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Brødsmulesti' }).getByRole('link')).toHaveText([
    'Start',
    'Innboks',
  ]);
  const historyLength = await page.evaluate(() => {
    (window as Window & { outageMarker?: boolean }).outageMarker = true;
    return window.history.length;
  });

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Hopp til hovedinnholdet' })).toBeFocused();
  const statusLink = page.getByRole('main').getByRole('link', { name: statusLinks.nb.name });
  for (let i = 0; i < 20 && !(await statusLink.evaluate((link) => link === document.activeElement)); i++) {
    await page.keyboard.press('Tab');
  }
  await expect(statusLink).toBeFocused();

  const requestsBeforeCheck = outage.getPartiesRequests();
  await expect.poll(outage.getPartiesRequests, { timeout: 5000 }).toBeGreaterThan(requestsBeforeCheck);
  await expectFallback(page, 'maintenance', 'nb');

  outage.recover();
  await expect(page.getByRole('heading', { name: dialogTitle })).toBeVisible({ timeout: 5000 });
  await expect(page.getByRole('main').getByText(copy.maintenance.nb.title)).toHaveCount(0);

  expect(page.url()).toBe(dialogUrl);
  expect(
    await page.evaluate(() => ({
      marker: (window as Window & { outageMarker?: boolean }).outageMarker,
      historyLength: window.history.length,
    })),
  ).toEqual({ marker: true, historyLength });
});

test('keeps the inbox and runs no recovery checks when the outage fallback flag is off', async ({ page }) => {
  const outage = await mockDialogportenMaintenance(page, { fallbackEnabled: false });
  await page.goto('/');

  await expect(page.getByText('Fant ingen aktører')).toBeVisible();
  await expect(page.getByRole('main').getByText(copy.maintenance.nb.title)).toHaveCount(0);
  await expect(page.getByRole('banner').getByRole('button', { name: 'Bytt aktør: Test Testesen' })).toBeVisible();
  expect(outage.getPartiesRequests()).toBe(3);

  const recoveryCheck = page.waitForRequest(
    (request) => request.url().endsWith('/api/graphql') && request.postDataJSON()?.operationName === 'parties',
    { timeout: 2500 },
  );
  await expect(recoveryCheck).rejects.toThrow(errors.TimeoutError);
  expect(outage.getPartiesRequests()).toBe(3);
});
