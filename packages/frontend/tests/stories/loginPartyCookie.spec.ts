import { expect, type Page, test } from '@playwright/test';
import { PageRoutes } from '../../src/pages/routes';
import { baseURL } from '../';
import { getSidebarMenuItem } from './common';

/**
 * The app can only write party cookies on app.localhost. On plain localhost the browser rejects them, which hides
 * how the cookie from the login and the cookie from the app replace each other in the deployed environments.
 */
const appHost = 'app.localhost';
const appOrigin = baseURL.replace('//localhost', `//${appHost}`);
const mockParams = 'mock=true&playwrightId=login-party-context';
const inboxURL = `${appOrigin}/?${mockParams}`;

const person = {
  name: 'Test Testesen',
  partyId: '1',
  partyUuid: 'urn:altinn:person:uuid:test-testesen',
  partyInURL: null,
  dialog: 'Skatten din for 2022',
};
const favorite = {
  name: 'Firma AS',
  partyId: '2',
  partyUuid: 'urn:altinn:organization:uuid:firma-as',
  partyInURL: 'urn:altinn:organization:identifier-no:320000001',
  dialog: 'This is a message 1 for Firma AS',
};
const otherCompany = {
  name: 'Testbedrift AS',
  partyUuid: 'urn:altinn:organization:uuid:testbedrift-main',
  partyInURL: 'urn:altinn:organization:identifier-no:320000002',
  dialog: 'This is a message 1 for Testbedrift AS',
};

type Actor = Pick<typeof person, 'name' | 'partyUuid' | 'dialog'> & { partyInURL: string | null };

/** Altinn's login writes the preselected (favorite) party to cookies shared by the whole environment. */
const logIn = (page: Page, { partyId, partyUuid }: { partyId: string; partyUuid: string }) =>
  page.context().addCookies(
    Object.entries({ AltinnPartyId: partyId, AltinnPartyUuid: partyUuid }).map(([name, value]) => ({
      name,
      value,
      domain: `.${appHost}`,
      path: '/',
      sameSite: 'Lax' as const,
    })),
  );

const getPartyUuidCookies = async (page: Page) =>
  (await page.context().cookies()).filter(({ name }) => name === 'AltinnPartyUuid').map(({ value }) => value);

const expectActor = async (page: Page, actor: Actor) => {
  await expect(page.getByRole('button', { name: new RegExp(`^Bytt aktør: ${actor.name}(,|$)`) })).toBeVisible();
  await expect.poll(() => new URL(page.url()).searchParams.get('party')).toBe(actor.partyInURL);
  await expect.poll(() => getPartyUuidCookies(page)).toEqual([actor.partyUuid]);
};

const expectInboxFor = async (page: Page, actor: Actor) => {
  await expect(page.getByRole('link', { name: actor.dialog, exact: true })).toBeVisible();
  await expectActor(page, actor);
};

test.describe('Party cookie set by the login', () => {
  test('selects the favorite party when the login replaces the previously used party', async ({ page }) => {
    await logIn(page, person);
    await page.goto(inboxURL);
    await expectInboxFor(page, person);

    await logIn(page, favorite);
    await page.goto(inboxURL);
    await expectInboxFor(page, favorite);
  });

  for (const actor of [person, otherCompany]) {
    test(`keeps ${actor.name} when the user switches away from the favorite party`, async ({ page }) => {
      await logIn(page, favorite);
      await page.goto(inboxURL);
      await expectInboxFor(page, favorite);

      await page.locator('#toolbar-menu-root > button').click();
      await page.getByRole('option', { name: actor.name, exact: true }).first().click();
      await expectInboxFor(page, actor);

      for (const route of [PageRoutes.drafts, PageRoutes.sent, PageRoutes.inbox]) {
        await getSidebarMenuItem(page, route).click();
        await expect.poll(() => new URL(page.url()).pathname).toBe(route);
        await expectActor(page, actor);
      }

      await page.getByRole('link', { name: actor.dialog, exact: true }).click();
      await expect(page.getByRole('heading', { name: actor.dialog })).toBeVisible();
      await expectActor(page, actor);
      await page.getByRole('link', { name: 'Tilbake' }).click();
      await expectInboxFor(page, actor);

      await page.goto(inboxURL);
      await expectInboxFor(page, actor);
    });
  }
});
