import fs from 'node:fs';
import path from 'node:path';
import { AxeBuilder } from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { createHtmlReport } from 'axe-html-reporter';
import { PageRoutes } from '../../src/pages/routes';
import {
  appURLArchived,
  appURLBin,
  appURLDrafts,
  appURLInbox,
  appURLProfileLanding,
  appURLProfileNotifications,
  appURLProfileParties,
  appURLSavedSearches,
  appURLSent,
  appUrlWithPlaywrightId,
} from '../index';
import { getSidebarMenuItem } from '../stories/common';

const WCAG_TAGS_CONFIG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const VIOLATION_FILTERS = ['critical', 'serious'];
const REPORTS_DIR = './axe-reports';

if (!fs.existsSync(REPORTS_DIR)) {
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

const PAGE_DIMMED_BY_DROPDOWN_BACKDROP = ['color-contrast'];

const expectPageRendered = async (page: Page) => {
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
};

type AxeViolation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number];

const expectWithFilterViolations = async (violations: AxeViolation[], disabledRules: string[] = []) => {
  const filteredViolations = violations
    .filter((violation) => violation.impact && VIOLATION_FILTERS.includes(violation.impact))
    .filter((violation) => !disabledRules.includes(violation.id));
  expect(filteredViolations).toEqual([]);
};

const testAccessibility = async (page: Page, url: string, name: string) => {
  await page.goto(url);
  await expectPageRendered(page);
  const accessibilityScanResults = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();

  const reportPath = path.join(REPORTS_DIR, `axe-report-${name.replace(/\W/g, '_')}.html`);
  createHtmlReport({
    results: accessibilityScanResults,
    options: {
      outputDir: REPORTS_DIR,
      reportFileName: `axe-report-${name.replace(/\W/g, '_')}.html`,
    },
  });

  console.info(`Accessibility report generated: ${reportPath}`);

  await expectWithFilterViolations(accessibilityScanResults.violations);
};

test.describe('Axe test', () => {
  const testCases = [
    { name: 'Inbox', path: appURLInbox },
    { name: 'Drafts', path: appURLDrafts },
    { name: 'Sent', path: appURLSent },
    { name: 'Archive', path: appURLArchived },
    { name: 'SavedSearches', path: appURLSavedSearches },
    { name: 'Bin', path: appURLBin },
    { name: 'ProfileLanding', path: appURLProfileLanding },
    { name: 'ProfileParties', path: appURLProfileParties },
    { name: 'ProfileNotifications', path: appURLProfileNotifications },
  ];

  for (const { name, path } of testCases) {
    test(`${name} - should not have any automatically detectable accessibility issues`, async ({ page }) => {
      await testAccessibility(page, path, name);
    });
  }

  test('should not have any automatically detectable accessibility issues for the Saved Search page with saved searches', async ({
    page,
  }) => {
    await page.goto(appURLInbox);
    await expectPageRendered(page);
    const toolbarArea = page.getByTestId('inbox-toolbar');
    await toolbarArea.getByRole('button', { name: 'Legg til filter' }).click();
    await toolbarArea.locator('#tool-filter-add').getByRole('menuitem', { name: 'Tjenesteeier' }).click();
    await page.getByRole('option', { name: 'Oslo kommune' }).click();
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Lagre søk' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Lagre søk' }).click();
    await expect(page.getByText('Søket ditt er lagret')).toBeVisible();
    await getSidebarMenuItem(page, PageRoutes.savedSearches).click();
    const savedSearchItem = page.locator('li', { has: page.locator('a[href*="org=ok"]') }).first();
    await expect(savedSearchItem).toBeVisible();
    await expectPageRendered(page);

    const accessibilityScanResults = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResults.violations);

    await savedSearchItem.getByRole('button', { name: 'Åpne meny' }).click();
    await expect(page.getByRole('menu')).toBeVisible();
    const accessibilityScanResultsMenuOpen = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsMenuOpen.violations);
  });

  test('should not have any automatically detectable accessibility issues for the Bin and Archived pages with items', async ({
    page,
  }) => {
    await page.goto(appUrlWithPlaywrightId('login-party-context'));
    await expect(page.getByRole('link', { name: 'Skatten din for 2022' })).toBeVisible();
    await page.getByRole('link', { name: 'Skatten din for 2022' }).click();
    await page.getByRole('button', { name: 'Flytt til papirkurv' }).click();
    await expect(page.getByText('Flyttet til papirkurv')).toBeVisible();
    await getSidebarMenuItem(page, PageRoutes.bin).click();
    const accessibilityScanResultsBin = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsBin.violations);

    await page.getByRole('link', { name: 'Skatten din for 2022' }).click();
    await page.getByRole('button', { name: 'Flytt til arkiv' }).click();
    await getSidebarMenuItem(page, PageRoutes.archive).click();
    const accessibilityScanResultsArchive = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsArchive.violations);
  });

  test('should not have any automatically detectable accessibility issues for the dialog detailed view', async ({
    page,
  }) => {
    await page.goto(appURLInbox);
    await expect(page.getByRole('link', { name: 'Skatten din for 2022' })).toBeVisible();
    await page.getByRole('link', { name: 'Skatten din for 2022' }).click();
    await expect(page.getByRole('heading', { name: 'Skatten din for 2022' }).first()).toBeVisible();
    await expectPageRendered(page);

    const accessibilityScanResults = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResults.violations);

    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const accessibilityScanResultsActivityLogTab = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsActivityLogTab.violations);
  });

  test('should not have any automatically detectable accessibility issues for menus and dropdowns', async ({
    page,
  }) => {
    await page.goto(appURLInbox);
    await expectPageRendered(page);
    const toolbarArea = page.getByTestId('inbox-toolbar');
    const search = page.getByRole('combobox', { name: 'Søk i innboksen' });
    await search.fill('mel');
    await expect(search).toHaveAttribute('aria-expanded', 'true');
    const accessibilityScanResultsSearchBar = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsSearchBar.violations);
    await page.keyboard.press('Escape');

    await toolbarArea.getByRole('button', { name: /^Endre aktør/ }).click();
    await expect(page.locator('#toolbar-menu-listbox')).toBeVisible();
    const accessibilityScanResultsPartyDropdown = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(
      accessibilityScanResultsPartyDropdown.violations,
      PAGE_DIMMED_BY_DROPDOWN_BACKDROP,
    );
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Meny', exact: true }).click();
    await expect(page.getByRole('navigation', { name: 'Meny', exact: true })).toBeVisible();
    const accessibilityScanResultsHeaderMenu = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsHeaderMenu.violations);
    await page.keyboard.press('Escape');

    await toolbarArea.getByRole('button', { name: 'Legg til filter' }).click();
    await expect(toolbarArea.locator('#tool-filter-add').getByRole('menuitem', { name: 'Status' })).toBeVisible();
    const accessibilityScanResultsAddFilter = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsAddFilter.violations, PAGE_DIMMED_BY_DROPDOWN_BACKDROP);

    await toolbarArea.locator('#tool-filter-add').getByRole('menuitem', { name: 'Status' }).click();
    await expect(page.getByRole('option', { name: 'Avsluttet' })).toBeVisible();
    const accessibilityScanResultsFilterListbox = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(
      accessibilityScanResultsFilterListbox.violations,
      PAGE_DIMMED_BY_DROPDOWN_BACKDROP,
    );
    await page.keyboard.press('Escape');

    await page
      .locator('[id^="dialog-context-menu-"][id$="-root"]')
      .first()
      .getByRole('button', { name: /^Åpne meny/ })
      .click();
    await expect(page.getByRole('menu')).toBeVisible();
    const accessibilityScanResultsContextMenu = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsContextMenu.violations);
  });

  test('should not have any automatically detectable accessibility issues for the forward by email modal', async ({
    page,
  }) => {
    await page.goto(appURLInbox);
    await expect(page.getByRole('link', { name: 'Skatten din for 2022' })).toBeVisible();
    await page.getByRole('link', { name: 'Skatten din for 2022' }).click();
    await page.locator('#dialog-context-menu-root').getByRole('button', { name: 'Åpne meny' }).click();
    await page.getByRole('menuitem', { name: 'Videresend på e-post' }).click();
    const modal = page.getByRole('dialog');
    await expect(modal.getByLabel('E-postadresse')).toBeVisible();

    const accessibilityScanResultsForm = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsForm.violations);

    await modal.getByRole('button', { name: 'Videresend' }).click();
    await expect(modal.getByText('Skriv inn minst én e-postadresse.')).toBeVisible();
    const accessibilityScanResultsInvalid = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsInvalid.violations);
  });

  test('should not have any automatically detectable accessibility issues for the profile settings modal', async ({
    page,
  }) => {
    await page.goto(appURLProfileLanding);
    await expectPageRendered(page);

    await page.getByRole('button', { name: 'Språk/language' }).click();
    const accessibilityScanResultsLanguageModal = await new AxeBuilder({ page }).withTags(WCAG_TAGS_CONFIG).analyze();
    await expectWithFilterViolations(accessibilityScanResultsLanguageModal.violations);
  });
});
