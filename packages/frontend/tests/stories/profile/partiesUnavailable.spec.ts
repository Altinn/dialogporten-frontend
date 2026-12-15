import { expect, type Page, test } from '@playwright/test';
import type { Profile } from 'bff-types-generated';
import { features } from '../../../src/mocks/data/base/features';
import { parties } from '../../../src/mocks/data/base/parties';
import { profile } from '../../../src/mocks/data/base/profile';
import { profile as emailProfile } from '../../../src/mocks/data/stories/self-identified-email/profile';

async function mockPartiesOutage(page: Page, userProfile: Profile | null) {
  let partiesAvailable = false;
  let partiesRequests = 0;
  let profileRequests = 0;
  const unavailable = { errors: [{ message: 'Service unavailable' }] };

  await page.route('**/api/features', (route) =>
    route.fulfill({ json: { ...features, 'dialogporten.disableSubscriptions': true } }),
  );
  await page.route('**/api/isAuthenticated', (route) => route.fulfill({ json: { authenticated: true } }));
  await page.route('**/api/graphql', async (route) => {
    const { operationName } = route.request().postDataJSON();
    switch (operationName) {
      case 'parties':
        partiesRequests++;
        return route.fulfill({ json: partiesAvailable ? { data: { parties } } : unavailable });
      case 'profile':
        profileRequests++;
        return route.fulfill({ json: userProfile ? { data: { profile: userProfile } } : unavailable });
      case 'savedSearches':
        return route.fulfill({ json: { data: { savedSearches: [] } } });
      case 'getAllDialogsForParties':
        return route.fulfill({ json: { data: { searchDialogs: { items: [], hasNextPage: false } } } });
      case 'getFilterServiceResources':
        return route.fulfill({ json: { data: { serviceResources: [] } } });
      case 'UpdateLanguage':
        return route.fulfill({ json: { data: { updateLanguage: { success: true } } } });
      default:
        return route.fallback();
    }
  });

  return {
    getPartiesRequests: () => partiesRequests,
    getProfileRequests: () => profileRequests,
    recover: async () => {
      partiesAvailable = true;
      await page.evaluate(() => window.dispatchEvent(new Event('visibilitychange')));
    },
  };
}

test('shows the signed-in user after parties retries and restores account switching when parties recover', async ({
  page,
}) => {
  const outage = await mockPartiesOutage(page, profile);
  await page.goto('/');

  const header = page.getByRole('banner');
  const accountButton = header.getByRole('button', { name: 'Bytt aktør: Test Testesen', exact: true });
  await expect(accountButton).toBeVisible();
  expect(outage.getPartiesRequests()).toBe(3);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('Innboksen er ikke tilgjengelig akkurat nå');
  await expect(main.getByRole('link', { name: 'Se driftsmeldinger' })).toBeVisible();
  await expect(page.getByTestId('inbox-toolbar')).toHaveCount(0);

  await accountButton.click();
  const accountMenu = page.getByRole('dialog', { name: 'Hvem vil du bruke Altinn på vegne av?' });
  await expect(accountMenu.getByText('Test Testesen', { exact: true })).toBeVisible();
  await expect(accountMenu.getByText('Deg', { exact: true })).toBeVisible();
  await expect(accountMenu.getByRole('listitem')).toHaveCount(1);
  await expect(accountMenu.getByText('Favoritter', { exact: true })).toHaveCount(0);
  await expect(accountMenu.getByRole('switch', { name: 'Vis slettede' })).toHaveCount(0);
  await page.keyboard.press('Escape');

  await header.getByRole('button', { name: 'Meny', exact: true }).click();
  const globalMenu = header.getByRole('navigation', { name: 'Meny', exact: true });
  const signedInName = globalMenu.getByText('Logget inn som Test Testesen');
  await expect(signedInName).toBeVisible();
  await expect(globalMenu.getByRole('link', { name: 'Aktører og favoritter' })).toHaveCount(0);
  await expect(globalMenu.getByRole('link', { name: 'Varslingsadresser' })).toHaveCount(0);
  await expect(globalMenu.getByRole('button', { name: 'Logg ut' })).toBeVisible();
  await page.keyboard.press('Escape');

  await outage.recover();
  await expect(page.getByTestId('inbox-toolbar')).toBeVisible();
  await expect(main.getByText('Innboksen er ikke tilgjengelig akkurat nå')).toHaveCount(0);
  await expect(accountButton).toBeVisible();
  await accountButton.click();
  await expect(accountMenu.getByText('Firma AS', { exact: true })).toBeVisible();
  await expect(accountMenu.getByRole('switch', { name: 'Vis slettede' })).toBeVisible();
  await page.keyboard.press('Escape');

  await header.getByRole('button', { name: 'Meny', exact: true }).click();
  await expect(signedInName).toBeVisible();
});

test('shows the ID-porten login email during a parties outage and allows switching language', async ({ page }) => {
  await mockPartiesOutage(page, emailProfile);
  await page.goto('/');

  const header = page.getByRole('banner');
  await expect(header.getByRole('button', { name: /^Bytt aktør: test\.testesen@digdir\.no$/i })).toBeVisible();
  await header.getByRole('button', { name: 'Meny', exact: true }).click();
  const globalMenu = header.getByRole('navigation', { name: 'Meny', exact: true });
  await expect(globalMenu.getByText('Logget inn som test.testesen@digdir.no')).toBeVisible();
  await globalMenu.getByLabel('Språk/language').click();
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText(
    'The inbox is not available right now',
  );
  await expect(header.getByRole('button', { name: /^Change account: test\.testesen@digdir\.no$/i })).toBeVisible();
});

test('uses the register party name for a legacy self-identified user', async ({ page }) => {
  await mockPartiesOutage(page, {
    ...profile,
    user: {
      ...profile.user,
      externalIdentity: null,
      userName: 'testyman',
      party: { ...profile.user?.party, partyId: null, partyTypeName: 3, name: 'TESTYMAN' },
    },
  });
  await page.goto('/');

  await expect(page.getByRole('banner').getByRole('button', { name: 'Bytt aktør: Testyman' })).toBeVisible();
});

test('keeps the signed-in indicator and logout when both parties and profile fail', async ({ page }) => {
  const outage = await mockPartiesOutage(page, null);
  await page.goto('/');

  const header = page.getByRole('banner');
  await expect.poll(outage.getProfileRequests, { timeout: 10000 }).toBe(4);
  await expect(header.getByText('Logget inn', { exact: true }).filter({ visible: true })).toBeVisible();
  await expect(header.getByRole('button', { name: 'Logg inn', exact: true })).toHaveCount(0);

  await page.route('**/api/logout', (route) => route.fulfill({ body: 'Logged out' }));
  await header.getByRole('button', { name: 'Meny', exact: true }).click();
  await header.getByRole('button', { name: 'Logg ut' }).click();
  await expect(page).toHaveURL(/\/api\/logout$/);
});
