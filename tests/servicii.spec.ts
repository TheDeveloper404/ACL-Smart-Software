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
    });

    // User: "poti face si cele 2 pagini neatinse" — exemple concrete (fluxuri) in locul textului general.
    test(`/servicii/${slug} — arata trei fluxuri concrete`, async ({ page }) => {
      await page.goto(`/servicii/${slug}`);
      // User: „un singur flux vizibil, celelalte pe taburi”.
      await expect(page.locator('.flow-tabs .flow-strip')).toHaveCount(3);
      await expect(page.locator('.flow-tabs .flow-strip:visible')).toHaveCount(1);
      await expect(page.locator('.flow-tabs .flow-strip').first().locator('li')).toHaveCount(3);
      await page.locator('.flow-tab').nth(1).click();
      await expect(page.locator('.flow-tab').nth(1)).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('.flow-tabs .flow-strip').nth(1)).toBeVisible();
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
  // User: "eventual uneste cele doua pagini intr-una, chiar daca sunt mai putine servicii, important e sa fie ce putem livra. Dar cumva sa se deosebeasca ce ineamna integrare API si AI"
  test('pagina comuna explica API si AI si duce spre servicii si portofoliu ' + (prefix || 'ro'), async ({ page }) => {
    await page.goto(prefix + '/servicii');
    await expect(page.locator('.services-index-card')).toHaveCount(3);
    await page.locator('#solution-ai .service-detail-link').click();
    await expect(page).toHaveURL(prefix + '/servicii/ai');
    await expect(page.locator('h1')).toContainText(prefix ? 'API integrations' : 'Integrări API');
    await expect(page.locator('.integration-chips li')).toHaveCount(18);
    await expect(page.locator('.flow-tabs .flow-strip')).toHaveCount(3);
    // User: "Carduri de pret + tabel comparativ" -> grupurile AI devin etichete pe card.
    // 2026-12-06: pachetele sunt celule bento; celula mare = Smart Connect (integration).
    await expect(page.locator('.pkg-card')).toHaveCount(4);
    await expect(page.locator('.pkg-card').first()).toHaveAttribute('id', 'integration');
    for (const id of ['integration', 'customer-assistant', 'shop-assistant', 'ai-readiness']) {
      await expect(page.locator('#' + id)).toBeVisible();
    }
    // 2026-12-06: fără proiecte livrate pe paginile de servicii.
    await expect(page.locator('main a[href*="/portofoliu"]')).toHaveCount(0);
    await page.locator('.svc-back').click();
    await expect(page).toHaveURL(prefix + '/servicii');
  });

  test('vechea pagina de integrari redirectioneaza permanent ' + (prefix || 'ro'), async ({ request }) => {
    const response = await request.get(prefix + '/servicii/infrastructura', { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(prefix + '/servicii/ai');
  });
}

for (const prefix of ['', '/en']) {
  // User: "serviciile nu sunt clare"; "https://diffco.us/services/".
  test('lista de servicii duce direct la oferta selectata ' + (prefix || 'ro'), async ({ page }) => {
    await page.goto(prefix + '/servicii');
    // 2026-12-06: „Cere ofertă” din bento precompletează formularul din aceeași pagină, fără să schimbe URL-ul.
    // 2026-12-06: fiecare pachet are pagina lui; „Cere ofertă” de acolo precompletează formularul.
    await page.locator(`#solution-produse a[href="${prefix}/servicii/produse/site-de-prezentare"]`).click();
    await expect(page).toHaveURL(prefix + '/servicii/produse/site-de-prezentare');
    await expect(page.locator('h1')).toHaveText(prefix ? 'Company website' : 'Site de prezentare');
    await page.locator('.pkg-page-hero .split-cta').click();
    await expect(page).toHaveURL(prefix + '/servicii/produse/site-de-prezentare');
    await expect(page.locator('.interest-chip strong')).toHaveText(prefix ? 'Company website' : 'Site de prezentare');
    await page.goto(prefix + '/servicii/produse');
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator('.pkg-compare thead th')).toHaveCount(5);
    await expect(page.locator('.pkg-compare tbody tr')).toHaveCount(7);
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
