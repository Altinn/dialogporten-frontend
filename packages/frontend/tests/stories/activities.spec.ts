import { expect, test } from '@playwright/test';
import { appURLArchived, appUrlWithPlaywrightId } from '../';

test.describe('Activity history - transmissions and activities', () => {
  test('basic navigation', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    // Go to details for dialog with activity history
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await expect(page.getByRole('link', { name: 'Tilbake', exact: true })).toBeVisible();

    // Open modal dialog with activity history

    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');

    await dialog.getByText('Skatteetaten: Meldingen ble sendt.').click();
    await expect(dialog.getByText('Skatteetaten: Meldingen ble sendt.')).toBeVisible();
    await dialog.getByText('Skatteetaten: Meldingen ble åpnet.').click();
    await dialog.getByRole('button', { name: 'Tittel', exact: true }).click();
    await dialog.getByText('Oppsummering').click();
    await dialog.getByText('Skatteetaten: Denne meldingen er utløpt.').click();

    await dialog.getByRole('button', { name: 'Lukk' }).click();
    await expect(dialog).not.toBeVisible;
  });

  test('notification log entries are merged into the activity log', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');

    // The same dispatch to several recipients is correlated into a single entry
    await expect(
      dialog.getByText('Varsel på e-post til kari.nordmann@example.com og post@firma-as.no ble levert.'),
    ).toBeVisible();
    // The same dispatch on another channel stays a separate entry
    await expect(dialog.getByText('Varsel på SMS til +4799887766 ble levert.')).toBeVisible();
    await expect(dialog.getByText('Påminnelse på e-post til kari.nordmann@example.com ble levert.')).toBeVisible();
    // A recipient whose delivery failed is not folded into the delivered ones
    await expect(dialog.getByText('Påminnelse på e-post til post@firma-as.no kunne ikke leveres.')).toBeVisible();
    // An expired delivery is unconfirmed rather than failed
    await expect(dialog.getByText('Varsel på SMS til +4791122334 kunne ikke bekreftes som levert.')).toBeVisible();
    // Long recipient lists are capped so one dispatch cannot flood the log
    await expect(
      dialog.getByText(
        'Påminnelse på e-post til post@firma-as.no, regnskap@firma-as.no, daglig.leder@firma-as.no og 1 annen mottaker ble levert.',
      ),
    ).toBeVisible();
    // A notification tied to a transmission renders like any other, without naming it
    await expect(dialog.getByText('Varsel på e-post til kari.nordmann@example.com ble levert.')).toBeVisible();
  });

  test('label assignment log entries are merged into the activity log', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');

    // A move writes both a set and a remove; only the set is worth a sentence
    await expect(dialog.getByText('Fantasifull 2024 Søster flyttet meldingen til arkivet.')).toBeVisible();
    await expect(dialog.getByText('Fantasifull 2024 Søster flyttet meldingen til papirkurven.')).toBeVisible();
    await expect(dialog.getByText('flyttet meldingen ut av innboksen')).toHaveCount(0);

    // Whoever performed the change is named, with the same name handling as every other entry
    await expect(dialog.getByText('Ola Nordmann flyttet meldingen til innboksen.')).toHaveCount(1);

    // Read and unread are orthogonal to the folder, so both halves say something
    await expect(dialog.getByText('Fantasifull 2024 Søster markerte meldingen som ulest.')).toBeVisible();
    await expect(dialog.getByText('Fantasifull 2024 Søster markerte meldingen som lest.')).toBeVisible();

    // Sent is not something anyone filed, so it stays out of the log
    await expect(dialog.getByText('sendt av Fantasifull 2024 Søster')).toHaveCount(0);
  });

  test('filters the activity log by type of activity', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const activityEntry = dialog.getByText('Skatteetaten: Meldingen ble sendt.');
    const notificationEntry = dialog.getByText('Varsel på SMS til +4799887766 ble levert.');
    const labelEntry = dialog.getByText('Fantasifull 2024 Søster flyttet meldingen til arkivet.');
    const transmissionEntry = dialog.getByRole('button', { name: 'Tittel', exact: true });
    const allTypes = dialog.getByRole('option', { name: 'Alle typer' });

    // Every type is in the log until the filter narrows it
    await expect(dialog.getByRole('button', { name: 'Alle typer' })).toBeVisible();
    await expect(activityEntry).toBeVisible();
    await expect(notificationEntry).toBeVisible();
    await expect(labelEntry).toBeVisible();
    await expect(transmissionEntry).toBeVisible();

    await dialog.getByRole('button', { name: 'Alle typer' }).click();

    // One heading, on the first group only, with the kinds counted below the divider
    await expect(dialog.getByText('Velg type')).toHaveCount(1);
    await expect(allTypes).toHaveAttribute('aria-selected', 'true');

    // Ticking a kind unticks "Alle typer" — the two can never be on together
    await dialog.getByRole('option', { name: 'Varsler' }).click();
    await expect(allTypes).toHaveAttribute('aria-selected', 'false');
    await expect(dialog.getByRole('button', { name: 'Varsler' })).toBeVisible();
    await expect(notificationEntry).toBeVisible();
    await expect(activityEntry).toHaveCount(0);
    await expect(labelEntry).toHaveCount(0);
    await expect(transmissionEntry).toHaveCount(0);

    // The menu stays open for checkboxes, so a second kind can be added
    await dialog.getByRole('option', { name: 'Flytting og merking' }).click();
    await expect(dialog.getByRole('button', { name: '2 typer' })).toBeVisible();
    await expect(notificationEntry).toBeVisible();
    await expect(labelEntry).toBeVisible();
    await expect(activityEntry).toHaveCount(0);

    // Ticking every kind is the same as no filtering, so it collapses back
    await dialog.getByRole('option', { name: 'Aktiviteter' }).click();
    await dialog.getByRole('option', { name: 'Forsendelser' }).click();
    await expect(dialog.getByRole('button', { name: 'Alle typer' })).toBeVisible();
    await expect(allTypes).toHaveAttribute('aria-selected', 'true');
    await expect(activityEntry).toBeVisible();
    await expect(notificationEntry).toBeVisible();
    await expect(labelEntry).toBeVisible();
    await expect(transmissionEntry).toBeVisible();

    // The radio clears everything back to all types
    await dialog.getByRole('option', { name: 'Varsler' }).click();
    await expect(dialog.getByRole('button', { name: 'Varsler' })).toBeVisible();
    await dialog.getByRole('option', { name: 'Alle typer' }).click();
    await expect(dialog.getByRole('button', { name: 'Alle typer' })).toBeVisible();
    await expect(activityEntry).toBeVisible();
  });

  test('searches the activity log across every type of entry', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const search = dialog.getByRole('searchbox');
    const activityEntry = dialog.getByText('Skatteetaten: Meldingen ble sendt.');
    const notificationEntry = dialog.getByText('Varsel på SMS til +4799887766 ble levert.');

    // A term only the notification entries carry
    await search.fill('sms');
    await expect(notificationEntry).toBeVisible();
    await expect(activityEntry).toHaveCount(0);

    // Every term has to match, so an unrelated second term empties the log
    await search.fill('sms skatteetaten');
    await expect(dialog.getByText('Ingen treff')).toBeVisible();

    // Transmissions are searchable by title even though they render as expandable cards
    await search.fill('Språktest');
    await expect(dialog.getByRole('button', { name: 'Språktest: innhold per språk' })).toBeVisible();
    await expect(notificationEntry).toHaveCount(0);

    // Search and the type filter narrow together
    await search.fill('meldingen');
    await dialog.getByRole('button', { name: 'Alle typer' }).click();
    await dialog.getByRole('option', { name: 'Flytting og merking' }).click();
    // Checkboxes keep the menu open, so close it before touching the toolbar again
    await page.keyboard.press('Escape');
    await expect(dialog.getByRole('button', { name: 'Flytting og merking' })).toBeVisible();
    await expect(dialog.getByText('Fantasifull 2024 Søster flyttet meldingen til arkivet.')).toBeVisible();
    await expect(activityEntry).toHaveCount(0);

    await search.fill('');
    await expect(dialog.getByText('Ola Nordmann flyttet meldingen til innboksen.')).toBeVisible();
  });

  test('highlights the matched words, inside transmission cards too', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const search = dialog.getByRole('searchbox');

    // Case-insensitive, and the actor keeps its bold with the mark nested inside
    await search.fill('SKATTEETATEN');
    await expect(dialog.locator('mark', { hasText: 'Skatteetaten' }).first()).toBeVisible();
    await expect(dialog.locator('strong mark').first()).toBeVisible();

    // A transmission renders its own card, and the title is marked inside it
    await search.fill('språktest');
    await expect(dialog.locator('mark', { hasText: 'Språktest' }).first()).toBeVisible();
  });

  test('says so plainly when nothing matches, without a heading or a reset button', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const search = dialog.getByRole('searchbox');

    await search.fill('finnes ikke');
    await expect(dialog.getByText('Ingen treff')).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Ingen treff' })).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Nullstill alt' })).toHaveCount(0);

    // The search field's own clear button is the way back
    await search.fill('');
    await expect(dialog.getByText('Skatteetaten: Meldingen ble sendt.')).toBeVisible();
  });

  test('keeps the modal the same size while typing', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const search = dialog.getByRole('searchbox');
    await expect(search).toBeVisible();

    const before = await dialog.boundingBox();
    const searchBefore = await search.boundingBox();

    await search.fill('sms');
    await expect(dialog.getByText('Varsel på SMS til +4799887766 ble levert.')).toBeVisible();

    const after = await dialog.boundingBox();
    const searchAfter = await search.boundingBox();

    expect(Math.abs((after?.height ?? 0) - (before?.height ?? 0))).toBeLessThanOrEqual(1);
    expect(Math.abs((searchAfter?.y ?? 0) - (searchBefore?.y ?? 0))).toBeLessThanOrEqual(1);
  });

  test('hides the toolbar when there is no activity at all', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('empty-activity-log'));
    await page.getByRole('link', { name: 'Dialog med tom aktivitetslogg' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');

    await expect(dialog.getByText('Det er ikke registrert noen aktiviteter på denne meldingen.')).toBeVisible();
    await expect(dialog.getByRole('searchbox')).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Alle typer' })).toHaveCount(0);
  });

  test('hides the toolbar entirely when the filter feature flag is off', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history-no-filter'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');

    await expect(dialog.getByRole('searchbox')).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Alle typer' })).toHaveCount(0);

    // The log itself is untouched, and still shows every type
    await expect(dialog.getByText('Skatteetaten: Meldingen ble sendt.')).toBeVisible();
    await expect(dialog.getByText('Varsel på SMS til +4799887766 ble levert.')).toBeVisible();
    await expect(dialog.getByText('Fantasifull 2024 Søster flyttet meldingen til arkivet.')).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Tittel', exact: true })).toBeVisible();
  });

  test('keeps every entry under its own type when an activity and a transmission share an id', async ({ page }) => {
    await page.goto(`${appURLArchived}&playwrightId=activity-log-shared-ids`);
    await page.getByRole('link', { name: 'Testdriverens dialogtittel' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const submitted = dialog.getByText('Lekker Nitrogen sendte inn skjemaet.');
    const saved = dialog.getByText('Lekker Nitrogen lagret skjemaet.');
    const binned = dialog.getByText('Lekker Nitrogen flyttet meldingen til papirkurven.');
    const archived = dialog.getByText('Lekker Nitrogen flyttet meldingen til arkivet.');
    const submission = dialog.getByRole('button', { name: 'Innsending #1' });

    await expect(submitted).toHaveCount(1);
    await expect(submission).toBeVisible();

    await dialog.getByRole('button', { name: 'Alle typer' }).click();
    await expect(dialog.getByRole('option', { name: 'Aktiviteter' })).toContainText('3');
    await expect(dialog.getByRole('option', { name: 'Flytting og merking' })).toContainText('2');
    await expect(dialog.getByRole('option', { name: 'Forsendelser' })).toContainText('1');

    await dialog.getByRole('option', { name: 'Aktiviteter' }).click();
    await expect(submitted).toHaveCount(1);
    await expect(saved).toBeVisible();
    await expect(binned).toHaveCount(0);
    await expect(submission).toHaveCount(0);

    await dialog.getByRole('option', { name: 'Aktiviteter' }).click();
    await dialog.getByRole('option', { name: 'Flytting og merking' }).click();
    await expect(dialog.getByRole('button', { name: 'Flytting og merking' })).toBeVisible();
    await expect(binned).toBeVisible();
    await expect(archived).toBeVisible();
    await expect(submitted).toHaveCount(0);
    await expect(saved).toHaveCount(0);
    await expect(submission).toHaveCount(0);

    await dialog.getByRole('option', { name: 'Flytting og merking' }).click();
    await dialog.getByRole('option', { name: 'Forsendelser' }).click();
    await expect(submission).toBeVisible();
    await expect(submitted).toHaveCount(0);
    await expect(binned).toHaveCount(0);
  });

  test('searches transmissions by title only, so every match shows what it matched on', async ({ page }) => {
    await page.goto(`${appURLArchived}&playwrightId=activity-log-transmission-search`);
    await page.getByRole('link', { name: 'VassenDialog' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');
    const search = dialog.getByRole('searchbox');
    const transmissions = dialog.getByRole('button', { name: /^Forsendelse/ });

    await expect(transmissions).toHaveCount(8);

    await search.fill('a');
    await expect(dialog.getByText(/Skjema opprettet og forhåndsutfylt/)).toBeVisible();
    await expect(transmissions).toHaveCount(0);

    await search.fill('oppsummering');
    await expect(dialog.getByText('Ingen treff')).toBeVisible();

    await search.fill('tittel');
    await expect(transmissions).toHaveCount(8);
    await expect(dialog.locator('h2 mark')).toHaveCount(8);
  });

  test('shows a message when the activity log is empty', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('empty-activity-log'));
    await page.getByRole('link', { name: 'Dialog med tom aktivitetslogg' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const dialog = page.getByRole('dialog');

    await expect(dialog.getByText('Det er ikke registrert noen aktiviteter på denne meldingen.')).toBeVisible();
  });
});

test.describe('Activity log filter on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('shows a results button and keeps the log open when the filter drawer closes', async ({ page }) => {
    await page.goto(appUrlWithPlaywrightId('activity-history'));
    await page.getByRole('link', { name: 'This has a sender name defined' }).click();
    await page.getByRole('button', { name: 'Aktivitetslogg', exact: true }).first().click();

    const activityLog = page.getByRole('dialog', { name: 'This has a sender name defined' });
    const filterDrawer = page.getByRole('dialog', { name: 'Type aktivitet' });
    const activityEntry = activityLog.getByText('Skatteetaten: Meldingen ble sendt.');
    const notificationEntry = activityLog.getByText('Varsel på SMS til +4799887766 ble levert.');
    await expect(activityLog).toBeVisible();

    await activityLog.getByRole('button', { name: 'Alle typer' }).click();
    await filterDrawer.getByRole('checkbox', { name: 'Varsler' }).click();
    await filterDrawer.getByRole('button', { name: 'Vis alle resultater' }).click();
    await expect(filterDrawer).toBeHidden();
    await expect(activityLog).toBeVisible();
    await expect(notificationEntry).toBeVisible();
    await expect(activityEntry).toHaveCount(0);

    await activityLog.getByRole('button', { name: 'Varsler' }).click();
    await filterDrawer.getByRole('button', { name: 'Lukk' }).click();
    await expect(filterDrawer).toBeHidden();
    await expect(activityLog).toBeVisible();

    await activityLog.getByRole('button', { name: 'Varsler' }).click();
    await filterDrawer.getByRole('button', { name: 'Alle typer' }).click();
    await expect(filterDrawer).toBeHidden();
    await expect(activityLog).toBeVisible();
    await expect(activityEntry).toBeVisible();

    await activityLog.getByRole('button', { name: 'Alle typer' }).click();
    await page.keyboard.press('Escape');
    await expect(filterDrawer).toBeHidden();
    await expect(activityLog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(activityLog).toBeHidden();
  });
});
