import { test, expect, type Page } from '@playwright/test';

// Câmpul 0/1 animat (decizia proprietarului, 2026-11-24): în fiecare hero, în zona formularului de contact și ca fundal al footerului, decorativ (aria-hidden),
// nu blochează interacțiunea, static la reduce-motion, oprit pe GPU software (cu fallback-ul CSS).
// Chrome headless randează WebGL software; pentru a verifica randarea reală, testul prezintă un renderer
// hardware și renunță la failIfMajorPerformanceCaveat — doar în browserul de test, nu în cod.
async function emulateHardwareGpu(page: Page) {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: Record<string, unknown>) {
      return (getContext as (...args: unknown[]) => unknown).call(this, type, options ? { ...options, failIfMajorPerformanceCaveat: false } : options);
    } as typeof getContext;
    const getParameter = WebGLRenderingContext.prototype.getParameter;
    WebGLRenderingContext.prototype.getParameter = function (this: WebGLRenderingContext, name: number) {
      return name === 0x9246 || name === this.RENDERER ? 'Test Hardware GPU' : getParameter.call(this, name);
    };
  });
}

const PAGES = [
  { path: '/', hero: '.hero' },
  { path: '/en', hero: '.hero' },
  { path: '/despre-noi', hero: '.page-hero' },
  { path: '/portofoliu', hero: '.page-hero' },
  { path: '/servicii', hero: '.page-hero' },
  { path: '/servicii/connect', hero: '.svc-detail-hero' },
  { path: '/cookies', hero: '.page-hero' },
];

test.describe('Câmp 0/1 animat în hero-uri și footer', () => {
  for (const { path, hero } of PAGES) {
    test(`rulează în hero și footer, fără erori și fără overflow: ${path}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      await emulateHardwareGpu(page);
      await page.goto(path);
      const field = page.locator(`${hero} > .glyph-field-hero`);
      await expect(field).toHaveAttribute('aria-hidden', 'true');
      await expect(field).toHaveAttribute('data-state', 'live');
      await expect(field).toHaveCSS('pointer-events', 'none');
      const footer = page.locator('footer > .glyph-field-footer');
      await footer.scrollIntoViewIfNeeded();
      await expect(footer).toHaveAttribute('data-state', 'live');
      await expect(footer).toHaveCSS('pointer-events', 'none');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      if (hero === '.page-hero') await expect(page.locator('.page-hero .hero-glyphs')).toBeHidden();
      expect(errors.filter(message => !/Failed to load resource|_vercel|vercel-scripts/i.test(message))).toEqual([]);
    });
  }

  test('zona formularului de contact are câmpul 0/1, iar formularul rămâne utilizabil', async ({ page }) => {
    await emulateHardwareGpu(page);
    await page.goto('/');
    const field = page.locator('.contact-section > .glyph-field');
    await field.scrollIntoViewIfNeeded();
    await expect(field).toHaveAttribute('data-state', 'live');
    await page.locator('#f-name').click();
    await expect(page.locator('#f-name')).toBeFocused();
  });

  test('nu blochează CTA-urile din hero', async ({ page }) => {
    await emulateHardwareGpu(page);
    await page.goto('/');
    await expect(page.locator('.hero > .glyph-field')).toHaveAttribute('data-state', 'live');
    const cta = page.locator('.hero .btn-primary');
    const box = (await cta.boundingBox())!;
    const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('a')?.className ?? '', [box.x + box.width / 2, box.y + box.height / 2]);
    expect(hit).toContain('btn-primary');
  });

  test('reduce-motion din sistem și din panoul de accesibilitate: cadru static', async ({ page }) => {
    await emulateHardwareGpu(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/despre-noi');
    await expect(page.locator('.page-hero > .glyph-field')).toHaveAttribute('data-state', 'static');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('.page-hero > .glyph-field')).toHaveAttribute('data-state', 'live');
    await page.evaluate(() => { document.body.dataset.reduceMotion = 'true'; });
    await expect(page.locator('.page-hero > .glyph-field')).toHaveAttribute('data-state', 'static');
  });

  test('pe GPU software nu pornește: rămâne fundalul 0/1 static, iar canvas-ul footerului e invizibil', async ({ page }) => {
    await page.goto('/despre-noi');
    await page.waitForLoadState('networkidle');
    const field = page.locator('.page-hero > .glyph-field');
    const state = await field.getAttribute('data-state');
    test.skip(state !== 'off', 'Browserul de test are GPU hardware; fallback-ul nu se aplică.');
    await expect(page.locator('.page-hero .hero-glyphs')).toBeVisible();
    await expect(page.locator('footer > .glyph-field')).toHaveCSS('opacity', '0');
  });
});
