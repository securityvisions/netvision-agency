import { test, expect, type Page } from '@playwright/test';

import { LEGACY_LATIN, LEGACY_PERSIAN } from '../scripts/brand-tokens.mjs';

/**
 * Brand seam: what a customer can see on the built site.
 *
 * These assertions run against `vite build` + `vite preview` (see playwright.config.ts),
 * never against source, so a refactor cannot make them pass by accident. The legacy
 * patterns are shared with the source guard (scripts/brand-tokens.mjs) so both seams
 * agree on what counts as the old name.
 */

// Deliberately independent of src/data/content.ts: a spec that imports the constant
// proves nothing about the rendered href. This literal is the assertion.
const STUDIO_EMAIL = 'hello@novelle.studio';
const BRAND = 'Novelle';

async function expectNoLegacyBrand(page: Page) {
  const bodyText = await page.locator('body').innerText();
  expect(bodyText).not.toMatch(LEGACY_LATIN);
  expect(bodyText).not.toMatch(LEGACY_PERSIAN);
}

async function expectBrandSurface(page: Page) {
  await expect(page).toHaveTitle(new RegExp(BRAND));
  await expect(page.locator('h1.hero-brand')).toHaveText(BRAND);
  await expect(page.locator('.footer-wordmark')).toHaveText(BRAND);

  const mailtoTargets = await page
    .locator('a[href^="mailto:"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));

  expect(mailtoTargets.length).toBeGreaterThan(0);
  for (const href of mailtoTargets) {
    const address = href.slice('mailto:'.length).split('?')[0];
    expect(address).toBe(STUDIO_EMAIL);
  }
}

test.describe('Novelle brand', () => {
  test('renders the Novelle identity in Persian and in English', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');

    await expectBrandSurface(page);
    await expectNoLegacyBrand(page);

    // The toggle is the EN/FA button in the floating nav; its label is the
    // *other* language, so in Persian it reads "EN".
    const toggle = page.locator('button.lang-toggle');
    await expect(toggle).toHaveText('EN');
    await toggle.click();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expectBrandSurface(page);
    await expectNoLegacyBrand(page);
    await expect(page.locator('a.nav-link').first()).toHaveText('Work');

    // Only the new key is written by the app.
    expect(
      await page.evaluate(() => ({
        novelle: window.localStorage.getItem('novelle-lang'),
        legacy: window.localStorage.getItem('netvision-lang'),
      })),
    ).toEqual({ novelle: 'en', legacy: null });
  });

  test('honours the legacy language key and migrates it forward', async ({ page }) => {
    await page.goto('/');

    // A visitor who chose English before the rename has only the old key stored.
    await page.evaluate(() => {
      window.localStorage.clear();
      window.localStorage.setItem('netvision-lang', 'en');
    });
    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('a.nav-link').first()).toHaveText('Work');

    await expectBrandSurface(page);
    await expectNoLegacyBrand(page);

    // Reading the old key must not turn into writing it: the preference now lives
    // under the new key, so dropping the legacy key and reloading stays English.
    await page.evaluate(() => window.localStorage.removeItem('netvision-lang'));
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('a.nav-link').first()).toHaveText('Work');

    expect(
      await page.evaluate(() => ({
        novelle: window.localStorage.getItem('novelle-lang'),
        legacy: window.localStorage.getItem('netvision-lang'),
      })),
    ).toEqual({ novelle: 'en', legacy: null });
  });
});
