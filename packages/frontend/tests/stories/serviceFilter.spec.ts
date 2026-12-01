import { expect, test } from '@playwright/test';
import { appUrlWithPlaywrightId } from '../';
import { setPartyLimitInfoDismissed } from './common';

const appURL = appUrlWithPlaywrightId('service-filter');

test.describe('Service resource filter with > 100 parties', () => {
  test('shows "Vis flere" when all parties are selected with a service filter, and updates the count after paging', async ({
    page,
  }) => {
    await setPartyLimitInfoDismissed(page);
    await page.goto(appURL);

    await page.locator('#toolbar-menu-root > button').click();
    await expect(page.locator('#toolbar-menu-listbox')).toBeVisible();
    await page.getByRole('option', { name: 'Alle virksomheter' }).click();
    await expect(page).toHaveURL(/group=ALL_COMPANIES/);

    await page.getByRole('button', { name: /^Legg til( filter)?$/ }).click();
    await page.locator('#tool-filter-add').getByRole('menuitem', { name: 'Tjeneste', exact: true }).click();
    await page.locator('input[aria-controls="toolbar-filter-menu-service-listbox"]').fill('Mock service journey');
    await page.locator('#toolbar-filter-menu-service-item-0').click();
    await page.keyboard.press('Escape');

    await expect(page.getByRole('heading', { level: 2, name: /^Mer enn 100 treff/ })).toBeVisible();
    await expect(page.getByTestId('search-results-status')).toHaveText(/^Mer enn 100 treff/);

    const fetchMore = page.getByRole('button', { name: 'Hent og vis flere dialoger' });
    await expect(fetchMore).toBeVisible();
    await fetchMore.click();

    await expect(page.getByRole('heading', { level: 2, name: /^120 treff/ })).toBeVisible();
    await expect(fetchMore).toBeHidden();
  });
});
