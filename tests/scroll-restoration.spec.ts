import { test, expect } from '@playwright/test';

for (const locale of ['ro', 'en']) {
  // 2026-12-06: proiectele nu mai sunt pe Acasă; sursa testului devine /servicii → pagina unui pachet.
  const home = locale === 'en' ? '/en/servicii' : '/servicii';
  const portfolio = (locale === 'en' ? '/en' : '') + '/servicii/consultanta/audit-securitate-cod';
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test.describe(`Back restores the source position — ${locale} — ${viewport.width}px`, () => {
      test.use({ viewport });
      for (const sourceHash of ['']) {
        test(`home → portfolio → Back/Forward with source ${sourceHash || 'without hash'}`, async ({ page }) => {
          // User: „la back, să mă ducă exact în pagina de unde am plecat, nu mai sus sau jos”.
          await page.goto(home + sourceHash);
          await page.evaluate(() => document.fonts.ready);
          await expect.poll(() => page.evaluate(() => history.scrollRestoration)).toBe('auto');
          const card = page.locator(`a[href="${portfolio}"]`);
          await expect(card).toHaveCount(1);
          await card.scrollIntoViewIfNeeded();
          const sourceY = await page.evaluate(() => window.scrollY);
          await card.click();
          await expect(page).toHaveURL(portfolio);
          await expect(page.locator('h1')).toBeInViewport();
          await page.evaluate(() => document.fonts.ready);
          await page.evaluate(() => window.scrollBy({ top: 90, behavior: 'instant' }));
          const destinationY = await page.evaluate(() => window.scrollY);
          await page.goBack();
          await expect(page).toHaveURL(home + sourceHash);
          await expect.poll(() => page.evaluate(source => Math.abs(window.scrollY - source), sourceY)).toBeLessThanOrEqual(1);
          await page.goForward();
          await expect(page).toHaveURL(portfolio);
          await expect.poll(() => page.evaluate(destination => Math.abs(window.scrollY - destination), destinationY)).toBeLessThanOrEqual(1);
        });
      }

      test('separate visits to Home retain their own positions', async ({ page }) => {
        await page.goto(home);
        await page.evaluate(() => document.fonts.ready);
        const project = page.locator(`a[href="${portfolio}"]`);
        await project.scrollIntoViewIfNeeded();
        const originalY = await page.evaluate(() => window.scrollY);
        await project.click();
        await expect(page).toHaveURL(portfolio);
        await page.goto(home);
        await page.evaluate(() => window.scrollTo({ top: 240, behavior: 'instant' }));
        await page.goBack();
        await page.goBack();
        await expect(page).toHaveURL(home);
        await expect.poll(() => page.evaluate(original => Math.abs(window.scrollY - original), originalY)).toBeLessThanOrEqual(1);
      });
    });
  }
}
