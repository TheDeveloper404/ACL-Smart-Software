import { test, expect } from '@playwright/test';

test.describe('Theme Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  // 2026-12-11: setarile de accesibilitate se deschid din footer, nu din butonul plutitor.
  const a11yLink = (page: import('@playwright/test').Page) => page.locator('footer').getByRole('button', { name: 'Accesibilitate' });

  test('linkul de accesibilitate din footer este vizibil, iar butonul plutitor nu mai exista', async ({ page }) => {
    await a11yLink(page).scrollIntoViewIfNeeded();
    await expect(a11yLink(page)).toBeVisible();
    await expect(page.locator('.theme-panel-toggle')).toHaveCount(0);
  });

  test('panoul se deschide și închide', async ({ page }) => {
    await a11yLink(page).click();
    await expect(page.locator('.theme-panel')).toBeVisible();
    await page.locator('.theme-panel button[aria-label="Închide"]').click();
    await expect(page.locator('.theme-panel')).not.toBeVisible();
    await expect(a11yLink(page)).toBeFocused();
  });

  test('identitatea rămâne dark și lime inclusiv cu preferințe vechi', async ({ page }) => {
    await page.evaluate(() => localStorage.setItem('acl-tweaks-v2', JSON.stringify({ palette: 'orange', mode: 'light', fontPair: 'serif' })));
    await page.reload();
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'dark');
    await expect(page.locator('body')).toHaveAttribute('data-palette', 'lime');
    await a11yLink(page).click();
    await expect(page.locator('.palette-swatch, .theme-radio')).toHaveCount(0);
  });

  test('toggle reduce motion funcționează', async ({ page }) => {
    await a11yLink(page).click();
    await page.locator('.theme-panel').waitFor({ state: 'visible' });
    const toggle = page.locator('.a11y-toggle').first();
    await toggle.click();
    await expect(toggle).toHaveClass(/is-on/);
    await expect(page.locator('body')).toHaveAttribute('data-reduce-motion', 'true');
  });
});

test.describe('Accesibilitate', () => {
  test('skip-to-content link există și este focusabil', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
  });

  test('toate imaginile au atribut alt', async ({ page }) => {
    await page.goto('/');
    const imgs = page.locator('img');
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      const alt = await imgs.nth(i).getAttribute('alt');
      expect(alt).not.toBeNull();
    }
  });

  test('formular de contact are labels asociate', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('label[for="f-name"]')).toBeVisible();
    await expect(page.locator('label[for="f-email"]')).toBeVisible();
    await expect(page.locator('label[for="f-msg"]')).toBeVisible();
  });

  test('nav are aria-label', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('nav[aria-label]')).toBeVisible();
  });

  test('WhatsApp are aria-label (butonul plutitor sau, cu Smarty activ, linkul din fereastra de chat)', async ({ page }) => {
    await page.goto('/');
    // Cu NEXT_PUBLIC_AI_CHAT_ENABLED=1, Smarty ia locul butonului WhatsApp; WhatsApp ramane in antetul chat-ului.
    if (await page.locator('.chat-btn').count() > 0) await page.locator('.chat-btn').click();
    const waBtn = page.locator('a.wa-btn, #chat-panel a.chat-wa').first();
    await expect(waBtn).toHaveAttribute('aria-label');
    await expect(waBtn).toHaveAttribute('rel', /noopener/);
  });
});

test.describe('SEO & Meta', () => {
  test('homepage are title și description', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/ACL Smart Software/);
    const desc = page.locator('meta[name="description"]');
    await expect(desc).toHaveAttribute('content', /.+/);
  });

  test('pagina servicii are title specific', async ({ page }) => {
    await page.goto('/servicii/software-custom');
    await expect(page).toHaveTitle(/Software.*ACL/i);
  });

  test('robots.txt este accesibil', async ({ page }) => {
    const res = await page.goto('/robots.txt');
    expect(res?.status()).toBe(200);
    const body = await res?.text();
    expect(body?.toLowerCase()).toContain('user-agent');
  });

  test('sitemap.xml este accesibil', async ({ page }) => {
    const res = await page.goto('/sitemap.xml');
    expect(res?.status()).toBe(200);
    const body = await res?.text();
    expect(body).toContain('<urlset');
  });
});
