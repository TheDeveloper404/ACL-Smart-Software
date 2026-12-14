import { test, expect } from '@playwright/test';

const SLUGS = [
  'produse',
  'ai',
  'consultanta',
];

test.describe('Pagina Soluții', () => {
  test('se randează cu toate serviciile listate', async ({ page }) => {
    await page.goto('/servicii');
    await expect(page.locator('h1')).toBeVisible();
    const cards = page.locator('.services-index-card');
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBe(SLUGS.length);
  });

  test('toate categoriile sunt vizibile si au link spre detalii', async ({ page }) => {
    await page.goto('/servicii');
    for (const slug of SLUGS) {
      const group = page.locator('#solution-' + slug);
      await expect(group).toBeVisible();
      await expect(group.getByRole('heading', { level: 2 })).toBeVisible();
    }
    await expect(page.locator('.solution-tab')).toHaveCount(0);
  });
});

test.describe('Pagini detaliu servicii', () => {
  for (const slug of SLUGS) {
    test(`/servicii/${slug} se randează corect`, async ({ page }) => {
      await page.goto(`/servicii/${slug}`);
      await expect(page).not.toHaveURL('/404');
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('.svc-pricing-card')).toBeVisible();
      await expect(page.locator('.flow-tabs .flow-strip')).toHaveCount(slug === 'ai' ? 3 : 0);
      await expect(page.locator('.wtb-layout, .audience-list')).toHaveCount(0);
    });

    test(`/servicii/${slug} — fără secțiune FAQ (întrebările sunt pe /intrebari-frecvente)`, async ({ page }) => {
      await page.goto(`/servicii/${slug}`);
      await expect(page.locator('.faq-item')).toHaveCount(0);
    });

    test(`/servicii/${slug} — back link duce la /servicii`, async ({ page }) => {
      await page.goto(`/servicii/${slug}`);
      await page.click('a.svc-back');
      // 2026-12-06: linkurile între pagini duc la începutul paginii.
      await expect(page).toHaveURL('/servicii');
      await expect(page.locator('h1')).toBeInViewport();
    });
  }

});

test.describe('Slug invalid', () => {
  test('/servicii/inexistent returnează 404', async ({ page }) => {
    const response = await page.goto('/servicii/inexistent');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('nu există');
  });
});

for (const prefix of ['', '/en']) {
  // User (2026-12-14): paginile de categorie scoase; pachetele sunt pe /servicii, iar adresele vechi duc la ancora categoriei.
  test('fara pagini de categorie: /servicii are pachetele, adresele vechi redirectioneaza ' + (prefix || 'ro'), async ({ page, request }) => {
    await page.goto(prefix + '/servicii');
    await expect(page.locator('.services-index-card')).toHaveCount(3);
    await expect(page.locator('.service-detail-link')).toHaveCount(0);
    for (const slug of ['ai', 'produse', 'consultanta']) {
      const response = await request.get(prefix + '/servicii/' + slug, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(prefix + '/servicii#solution-' + slug);
    }
  });

  test('vechea pagina de integrari redirectioneaza permanent ' + (prefix || 'ro'), async ({ request }) => {
    const response = await request.get(prefix + '/servicii/infrastructura', { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(prefix + '/servicii#solution-ai');
  });
}

for (const prefix of ['', '/en']) {
  // User: "serviciile nu sunt clare"; "https://diffco.us/services/".
  test('lista de servicii duce direct la oferta selectata ' + (prefix || 'ro'), async ({ page }) => {
    await page.goto(prefix + '/servicii');
    await page.locator(`#solution-produse a[href="${prefix}/servicii/produse/site-de-prezentare"]`).click();
    await expect(page).toHaveURL(prefix + '/servicii/produse/site-de-prezentare');
    await expect(page.locator('h1')).toHaveText(prefix ? 'Company website' : 'Site de prezentare');
    await expect(page.locator('main form, .pkg-page-hero .split-cta')).toHaveCount(0);
    // User (2026-11-24): "scoate linkul de instagram" — în footer rămâne doar LinkedIn.
    await expect(page.locator('footer').getByRole('link', { name: 'Instagram' })).toHaveCount(0);
    await expect(page.locator('footer').getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/company/acl-smartsoftware/');
  });
}

test('/intrebari-frecvente — acordeonul se deschide', async ({ page }) => {
  await page.goto('/intrebari-frecvente');
  const firstItem = page.locator('.faq-item').first();
  await expect(firstItem).toBeVisible();
  await firstItem.getByRole('button').click();
  await expect(page.locator('.faq-item[data-open="true"] .faq-a').first()).toBeVisible();
});
