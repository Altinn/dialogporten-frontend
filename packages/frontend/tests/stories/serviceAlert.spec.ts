import { expect, type Page, test } from '@playwright/test';
import { appURLInbox, appUrlWithPlaywrightId } from '../index';

const IN_PERIOD = new Date('2027-01-12T12:00:00+01:00');
const BEFORE_PERIOD = new Date('2027-01-05T23:59:59+01:00');
const PERIOD_END = new Date('2027-01-20T00:00:00+01:00');

const FIRMA_AS_URN = 'urn:altinn:organization:identifier-no:320000001';
const BANNER = 'Altinn-rollene fases ut nå.';
const PERSON_TITLE = 'Savner du noe i innboksen?';
const COMPANY_TITLE = 'Nå er Altinn-rollene faset ut';

const storyURL = appUrlWithPlaywrightId('service-alert');

const openInbox = async (page: Page, now: Date, url: string) => {
  await page.clock.setFixedTime(now);
  await page.goto(url);
  await expect(page.getByRole('heading', { name: 'Innboks', level: 1 })).toBeVisible();
};

test.describe('Service alert while the Altinn roles are phased out', () => {
  test('person sees the person message and no top banner', async ({ page }) => {
    await openInbox(page, IN_PERIOD, storyURL);

    await expect(page.getByText(PERSON_TITLE)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Les mer om hva du må gjøre' })).toHaveAttribute(
      'href',
      'https://info.altinn.no/nyheter/har-du-gitt-noen-tilgang-til-aa-hjelpe-deg-i-altinn-eller-faatt-tilgang-til-aa-hjelpe-andre/',
    );
    await expect(page.getByText(COMPANY_TITLE)).toBeHidden();
    await expect(page.getByText(BANNER)).toBeHidden();
  });

  test('company sees the company message and no top banner', async ({ page }) => {
    await openInbox(page, IN_PERIOD, `${storyURL}&party=${FIRMA_AS_URN}`);

    await expect(page.getByText(COMPANY_TITLE)).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Les om fullmakt til tilgangspakker eller enkelttjenester' }),
    ).toHaveAttribute(
      'href',
      'https://info.altinn.no/nyheter/altinn-rollene-fases-ut-innen-nyttaar-soerg-for-at-relevante-fullmakter-blir-med-videre/',
    );
    await expect(page.getByText(PERSON_TITLE)).toBeHidden();
    await expect(page.getByText(BANNER)).toBeHidden();
  });

  test('all companies sees the company message', async ({ page }) => {
    await openInbox(page, IN_PERIOD, `${storyURL}&group=ALL_COMPANIES`);

    await expect(page.getByText(COMPANY_TITLE)).toBeVisible();
    await expect(page.getByText(PERSON_TITLE)).toBeHidden();
  });

  test('without the flag the top banner is still hidden but no alert is shown', async ({ page }) => {
    await openInbox(page, IN_PERIOD, appURLInbox);

    await expect(page.getByText(PERSON_TITLE)).toBeHidden();
    await expect(page.getByText(BANNER)).toBeHidden();
  });

  const outsidePeriod: [string, Date][] = [
    ['before 6 January', BEFORE_PERIOD],
    ['from 20 January', PERIOD_END],
  ];

  for (const [label, now] of outsidePeriod) {
    test(`shows the top banner and no alert ${label}`, async ({ page }) => {
      await openInbox(page, now, storyURL);

      await expect(page.getByText(BANNER)).toBeVisible();
      await expect(page.getByText(PERSON_TITLE)).toBeHidden();
    });
  }
});
