import { test, expect } from '@playwright/test';

// Hero Acasă (decizia proprietarului, 2026-11-24): „Cod → aplicație” — editorul scrie codul, aplicația se
// construiește alături, apoi build + deploy. Avansează doar cât e vizibil, cu pauză (WCAG 2.2.2), static la reduce-motion.

test.describe('Hero Acasă — Cod → aplicație', () => {
  for (const locale of ['ro', 'en']) {
    test(`codul se scrie, aplicația se construiește, apoi deploy; pauza oprește (${locale})`, async ({ page }) => {
      await page.goto(locale === 'en' ? '/en' : '/');
      const hero = page.locator('.code-to-app');
      await expect(hero.locator('.ctp-line.is-typing')).toHaveCount(1);
      await expect(hero.locator('.ctp-app-bar')).toHaveClass(/is-shown/, { timeout: 8_000 });
      await expect(hero.locator('.ctp-app-bar')).toContainText(locale === 'en' ? 'Appointments' : 'Programări');
      await expect(hero.locator('.ctp-live')).toHaveClass(/is-live/, { timeout: 15_000 });
      await expect(hero.locator('.ctp-line.is-done')).toHaveCount(10);
      await expect(hero.locator('.ctp-part.is-shown')).toHaveCount(4);

      await hero.getByRole('button', { name: locale === 'en' ? 'Pause' : 'Pauză' }).click();
      const done = await hero.locator('.ctp-line.is-done').count();
      await page.waitForTimeout(4000);
      await expect(hero.locator('.ctp-line.is-done')).toHaveCount(done);
      await hero.getByRole('button', { name: locale === 'en' ? 'Play' : 'Pornește' }).click();
      await expect(hero.locator('.ctp-line.is-typing')).toHaveCount(1, { timeout: 5_000 });
    });
  }

  test('reduce-motion: starea finală, fără autoplay și fără buton de pauză', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const hero = page.locator('.code-to-app');
    await expect(hero.locator('.ctp-line.is-done')).toHaveCount(10);
    await expect(hero.locator('.ctp-part.is-shown')).toHaveCount(4);
    await expect(hero.locator('.ctp-toggle')).toHaveCount(0);
    await page.waitForTimeout(1500);
    await expect(hero.locator('.ctp-line.is-typing')).toHaveCount(0);
  });

  test('randat pe server în starea finală, fără JavaScript, cu rezumat pentru cititoare de ecran', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('.code-to-app .ctp-line.is-done')).toHaveCount(10);
    await expect(page.locator('.code-to-app .ctp-window')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.code-to-app .visually-hidden')).toContainText('Exemplu ilustrativ');
    await context.close();
  });

  for (const width of [1000, 1280, 1440]) {
    test(`titlul hero nu se suprapune peste fereastră la ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/en');
      await page.evaluate(() => document.fonts.ready);
      const title = await page.locator('.hero h1').evaluate(h1 => {
        const range = document.createRange();
        range.selectNodeContents(h1);
        return Math.max(...Array.from(range.getClientRects(), rect => rect.right));
      });
      const window = (await page.locator('.ctp-window').boundingBox())!;
      const heading = (await page.locator('.hero h1').boundingBox())!;
      const stacked = window.y >= heading.y + heading.height;
      expect(stacked || title <= window.x).toBe(true);
    });
  }
});
