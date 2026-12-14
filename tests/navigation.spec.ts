import { test, expect } from '@playwright/test';

const NAV_LINKS = [
  { label: 'Soluții', href: '/servicii' },
  { label: 'Portofoliu', href: '/portofoliu' },
  { label: 'Despre noi', href: '/despre-noi' },
];

test.describe('Navigare desktop', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('logo duce la homepage', async ({ page }) => {
    await page.click('nav a[aria-label*="acas"]');
    await expect(page).toHaveURL('/');
  });

  test('Acasă apare înainte de Despre noi și duce la homepage', async ({ page }) => {
    await page.goto('/despre-noi');
    const links = page.locator('.nav-links').getByRole('link');
    await expect(links.nth(0)).toHaveAccessibleName('Acasă');
    await expect(links.nth(1)).toHaveAccessibleName('Despre noi');
    await links.nth(0).click();
    await expect(page).toHaveURL('/');
    await expect(links.nth(0)).toHaveClass('is-active');
  });

  for (const link of NAV_LINKS) {
    test(`link "${link.label}" duce la ${link.href}`, async ({ page }) => {
      await page.click(`nav a[href="${link.href}"]`);
      await expect(page).toHaveURL(link.href);
      await expect(page.locator('h1')).toBeVisible();
    });
  }

  test('CTA "Discută proiectul" duce la #contact', async ({ page }) => {
    await page.click('a.nav-cta');
    await expect(page).toHaveURL('/#contact');
    await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.3 });
  });

  test('link activ este marcat pe pagina curentă', async ({ page }) => {
    await page.goto('/servicii');
    const activeLink = page.locator('nav a.is-active');
    await expect(activeLink).toHaveAttribute('href', '/servicii');
  });

  test('nav devine scrolled după scroll', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 100));
    await expect(page.locator('nav.is-scrolled')).toBeVisible();
  });
});

test.describe('Navigare mobilă', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('meniu mobil se deschide și închide', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('.nav-mobile-toggle');
    await toggle.click();
    await expect(page.locator('.mobile-menu')).toBeVisible();
    await toggle.click();
    await expect(page.locator('.mobile-menu')).not.toBeVisible();
  });

  test('click link din meniu mobil închide meniul', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-mobile-toggle').click();
    await page.locator('.mobile-menu a[href="/servicii"]').click();
    await expect(page.locator('.mobile-menu')).not.toBeVisible();
    await expect(page).toHaveURL('/servicii');
  });

  test('Escape și trecerea la desktop închid meniul și deblochează scroll-ul', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Deschide meniu', exact: true });
    await toggle.click();
    const firstLink = page.locator('.mobile-menu').getByRole('link', { name: 'Acasă', exact: true });
    await expect(firstLink).toBeFocused();
    await firstLink.press('Escape');
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.setViewportSize({ width: 1280, height: 720 });
    await expect(page.locator('.mobile-menu')).not.toBeVisible();
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
    await expect(page.locator('.nav-links')).toBeVisible();
  });
});
