import { expect, type Page, test } from '@playwright/test';
import { baseURL } from '../';
import { expectIsCompanyPage, expectIsPersonPage, setPartyCookie } from './common';

const DIALOG_ID = '019241f7-6f45-72fd-a574-f19d358aaf4e';
const DIALOG_TITLE = 'Melding om bortkjøring av snø';
const FIRMA_AS_UUID = 'urn:altinn:organization:uuid:firma-as';
const FIRMA_AS_URN = 'urn:altinn:organization:identifier-no:320000001';

const redirectURL = `${baseURL}/redirect?mock=true&instanceUrn=${encodeURIComponent(`urn:altinn:dialog-id:${DIALOG_ID}`)}`;

/** Holds back the parties response until the redirect page has changed the address to the dialog. */
const deliverPartiesDuringRedirect = (page: Page) =>
  page.addInitScript(() => {
    const originalFetch = window.fetch;
    const originalReplaceState = window.history.replaceState;
    let releaseParties = () => {};
    const redirected = new Promise<void>((resolve) => {
      releaseParties = resolve;
    });

    window.history.replaceState = function (...args) {
      originalReplaceState.apply(this, args);
      if (window.location.pathname.startsWith('/inbox/')) {
        releaseParties();
      }
    };

    window.fetch = async (...args) => {
      const response = await originalFetch(...args);
      if (String(args[1]?.body).includes('"operationName":"parties"')) {
        await redirected;
      }
      return response;
    };
  });

test.describe('Redirect to dialog', () => {
  test('opens the dialog when the parties arrive during the redirect', async ({ page }) => {
    await deliverPartiesDuringRedirect(page);
    await page.goto(redirectURL);

    await expect(page.getByRole('heading', { name: DIALOG_TITLE })).toBeVisible();
    await expectIsPersonPage(page);

    const url = new URL(page.url());
    expect(url.pathname).toBe(`/inbox/${DIALOG_ID}`);
    expect(url.searchParams.has('instanceUrn')).toBe(false);
  });

  test('opens the dialog when a company is preselected and the parties arrive during the redirect', async ({
    page,
  }) => {
    await setPartyCookie(page, FIRMA_AS_UUID);
    await deliverPartiesDuringRedirect(page);
    await page.goto(redirectURL);

    await expect(page.getByRole('heading', { name: DIALOG_TITLE })).toBeVisible();
    await expectIsCompanyPage(page);

    const url = new URL(page.url());
    expect(url.pathname).toBe(`/inbox/${DIALOG_ID}`);
    expect(url.searchParams.get('party')).toBe(FIRMA_AS_URN);
    expect(url.searchParams.has('instanceUrn')).toBe(false);
  });
});
