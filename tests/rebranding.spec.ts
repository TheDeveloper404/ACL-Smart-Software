import { test, expect } from '@playwright/test';
import { normalizeA11y } from '../src/lib/accessibility';
import { SERVICES } from '../src/data/services';
import { SERVICES_EN } from '../src/data/services.en';

test('preferințele de accesibilitate acceptă doar booleene valide', () => {
  for (const input of [null, 42, 'true', [], { reduceMotion: 'true', largeText: 1 }]) {
    expect(normalizeA11y(input)).toEqual({ reduceMotion: false, largeText: false, highContrast: false });
  }
  expect(normalizeA11y({ reduceMotion: true, highContrast: true, extra: 'ignored' })).toEqual({ reduceMotion: true, largeText: false, highContrast: true });
});

test('oferta RO/EN este coerentă, fără pachetul mobil și cu audit OWASP', () => {
  // User: "eventual uneste cele doua pagini intr-una, chiar daca sunt mai putine servicii, important e sa fie ce putem livra."
  // User: "Cere oferta (poti scrie sub -- oferta se face in functie de complexitate)".
  // User (2026-12-14): prețurile RO în lei, EN rămâne în euro.
  const q = 'Cere ofertă', r = 'Request a quote'; // doar MVP pentru ideea ta rămâne la ofertă (2026-12-14)
  expect(SERVICES.flatMap(s => s.packages.map(p => p.from))).toEqual(['1.899 lei', '3.499 lei', '3.999 lei', '2.499 lei', '2.199 lei', '3.499 lei', '13.999 lei', '14.999 lei', q, '3.999 lei', '999 lei', '1.499 lei / lună', '2.999 lei', '2.499 lei', '249 lei / oră']);
  expect(SERVICES_EN.flatMap(s => s.packages.map(p => p.from))).toEqual(['€379', '€699', '€799', '€499', '€439', '€699', '€2,799', '€2,999', r, '€799', '€199', '€299 / month', '€599', '€499', '€49 / hour']);
  expect(SERVICES.find(s => s.slug === 'produse')?.pricing.from).toBe('2.199 lei');
  expect(SERVICES_EN.find(s => s.slug === 'produse')?.pricing.from).toBe('€439');
  expect(SERVICES.map(s => s.slug)).toEqual(SERVICES_EN.map(s => s.slug));
  for (let i = 0; i < SERVICES.length; i++) {
    expect(SERVICES[i].packages.map(p => p.id)).toEqual(SERVICES_EN[i].packages.map(p => p.id));
    for (let j = 0; j < SERVICES[i].packages.length; j++) {
      expect(/\d/.test(SERVICES[i].packages[j].from)).toBe(/\d/.test(SERVICES_EN[i].packages[j].from));
    }
  }
  expect(JSON.stringify(SERVICES)).not.toMatch(/app-mobile|React Native/);
  expect(JSON.stringify(SERVICES_EN)).not.toMatch(/app-mobile|React Native/);
  expect(SERVICES.find(s => s.slug === 'consultanta')?.packages[0].includes.join(' ')).toContain('OWASP ASVS');
});

for (const locale of ['ro', 'en']) {
  const prefix = locale === 'en' ? '/en' : '';
  test(`homepage: soluții și „Cod → aplicație”, fără proiecte (${locale})`, async ({ page }) => {
    await page.goto(prefix || '/');
    // 2026-12-06: proiectele sunt în /portofoliu.
    await expect(page.locator('.featured-project, .home-project')).toHaveCount(0);
    await expect(page.locator('.smart-section')).toHaveCount(0);
    await expect(page.locator('#servicii .solution-preview')).toHaveCount(3);
    await page.locator('.code-to-app').scrollIntoViewIfNeeded();
    await expect(page.locator('.ctp-app-bar.is-shown')).toContainText(locale === 'en' ? 'Appointments' : 'Programări', { timeout: 15_000 });
  });

  test(`servicii: explorare și acces la audit (${locale})`, async ({ page }) => {
    await page.goto(`${prefix}/servicii`);
    const security = page.locator('#solution-consultanta');
    await expect(security).toBeVisible();
    await expect(security.locator('.solution-packages a')).toHaveCount(6);
    await security.locator('.service-detail-link').click();
    await expect(page).toHaveURL(`${prefix}/servicii/consultanta`);
    const authorization = page.getByRole('button', { name: locale === 'en' ? 'Authorization' : 'Autorizare', exact: true });
    await authorization.click();
    await expect(authorization).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#audit-domain')).toContainText('IDOR');
    await expect(page.locator('#security-audit .pkg-price')).toContainText(locale === 'en' ? '€799' : '3.999 lei');
    await expect(page.locator('#security-audit .pkg-cta')).toContainText(locale === 'en' ? 'Learn more' : 'Află mai mult');
    await page.locator('#security-audit .pkg-cta').click();
    await expect(page).toHaveURL(`${prefix}/servicii/consultanta/audit-securitate-cod`);
    await expect(page.locator('main form')).toHaveCount(0);
  });

  test(`dark pe toate paginile și fără overflow (${locale})`, async ({ page }) => {
    for (const path of ['', '/servicii', '/servicii/produse', '/servicii/ai', '/servicii/infrastructura', '/servicii/consultanta', '/portofoliu', '/despre-noi', '/politica-confidentialitate', '/termeni', '/cookies']) {
      await page.goto(`${prefix}${path}` || '/');
      await expect(page.locator('body')).toHaveAttribute('data-mode', 'dark');
      await expect(page.locator('body')).toHaveAttribute('data-palette', 'lime');
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
  });
}

test('contact: eroare de transport, păstrarea datelor și retry confirmat', async ({ page }) => {
  await page.goto('/');
  let calls = 0;
  await page.route('**/api/contact', async route => {
    calls++;
    await route.fulfill({ status: calls === 1 ? 502 : 200, contentType: 'application/json', body: JSON.stringify(calls === 1 ? { error: 'delivery-failed' } : { ok: true }) });
  });
  await page.getByLabel('Nume', { exact: true }).fill('Test Rebranding');
  await page.getByLabel('Email', { exact: true }).fill('test@example.com');
  await page.getByLabel('Despre proiect', { exact: true }).fill('Un proiect de test, fără email real.');
  await page.getByRole('button', { name: 'Trimite mesaj →', exact: true }).click();
  await expect(page.locator('.contact-form').getByRole('alert')).toContainText('nu a putut fi trimis');
  await expect(page.locator('.form-success')).toHaveCount(0);
  await expect(page.locator('#f-msg')).toHaveValue('Un proiect de test, fără email real.');
  await page.getByRole('button', { name: 'Trimite mesaj →', exact: true }).click();
  await expect(page.locator('.form-success')).toContainText('Test');
});

test('pachet AI: detaliile de preț se citesc direct din card', async ({ page, isMobile }) => {
  const packagePath = '/servicii/ai/asistent-ai-magazin';
  if (isMobile) await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/servicii');
  await page.getByRole('button', { name: 'Refuză toate', exact: true }).click();
  await page.locator(`#solution-ai a[href="${packagePath}"]`).click();
  await expect(page).toHaveURL(packagePath);
  const hero = page.locator('.pkg-page-hero');
  await expect(hero.locator('.svc-hero-grid .svc-pricing-card')).toContainText('3.999 lei');
  const padding = await hero.evaluate(element => {
    const summary = element.nextElementSibling?.querySelector('h2');
    return summary ? summary.getBoundingClientRect().top - element.getBoundingClientRect().bottom : Infinity;
  });
  expect(padding).toBeLessThanOrEqual(24);
  const summary = page.locator('.pkg-summary');
  const included = summary.getByRole('region', { name: 'Ce primești', exact: true });
  const pricing = summary.getByRole('region', { name: 'Preț și limite', exact: true });
  const handover = summary.getByRole('region', { name: 'Predare și suport', exact: true });
  await expect(included.getByRole('heading', { name: 'Când îți este util', exact: true })).toBeVisible();
  await expect(pricing.getByRole('heading', { name: 'În afara pachetului', exact: true })).toBeVisible();
  await expect(handover.getByText('Un an de suport gratuit', { exact: false })).toBeVisible();
  await expect(summary.locator('details, select')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Rulează exemplul', exact: true })).toHaveCount(0);
  await expect(page.locator('main .faq-item')).toHaveCount(0);
  await expect(pricing.getByText(/Dimensiunea catalogului/)).toBeVisible();
  await expect(handover.getByText(/La predarea unui proiect/)).toBeVisible();
  await expect(page.locator('main form, main a[href^="/ghiduri"]')).toHaveCount(0);
  const strip = page.locator('main .contact-strip');
  await expect(strip.getByRole('heading')).toContainText('Ai un proiect în minte?');
  await expect(strip.getByRole('link')).toHaveAttribute('href', '/#contact');
  const stripGap = await strip.evaluate(element => {
    const prior = element.previousElementSibling;
    return prior ? element.getBoundingClientRect().top - prior.getBoundingClientRect().bottom : 0;
  });
  expect(stripGap).toBeGreaterThanOrEqual(32);
  const panel = await summary.locator('.pkg-facts').evaluate(element => {
    const [delivery, price, handover] = Array.from(element.children, item => item.getBoundingClientRect());
    return {
      stacked: price.top > delivery.top,
      fullWidthHandover: Math.abs(handover.width - (element.getBoundingClientRect().width - 2)) <= 1,
      fits: element.scrollWidth <= element.clientWidth + 1,
    };
  });
  expect(panel).toEqual({ stacked: isMobile, fullWidthHandover: true, fits: true });
  const details = await summary.locator('.pkg-facts-detail').evaluateAll(rows => rows.map(row => {
    const title = row.querySelector('h3')!.getBoundingClientRect();
    const items = [...row.querySelectorAll('li')].map(item => item.getBoundingClientRect());
    return {
      titleAboveItems: items[0].top >= title.bottom,
      itemsAligned: items.every(item => Math.abs(item.left - items[0].left) < 1),
    };
  }));
  expect(details).toEqual(Array(2).fill({ titleAboveItems: isMobile, itemsAligned: true }));
  await page.goto('/servicii/connect');
  await expect(page.locator('.pkg-page-hero .svc-pricing-card')).toContainText('1.899 lei');
  const processes = page.getByRole('region', { name: 'Ce procese conectăm', exact: true });
  await expect(processes.getByRole('heading', { level: 4 })).toHaveText([
    'Plată → factură', 'Mesaj → programare', 'Cerere → ofertă', 'Comandă → livrare',
  ]);
  const flows = processes.getByRole('list', { name: 'Cu Smart Connect', exact: true });
  await expect(flows).toHaveCount(4);
  await expect(flows.last().getByRole('listitem')).toHaveCount(3);
  await expect(flows.last().getByText('Fan Courier', { exact: true })).toBeVisible();
  await expect(processes.locator('button, details, select')).toHaveCount(0);
  const connectPricing = summary.getByRole('region', { name: 'Preț și limite', exact: true });
  await expect(connectPricing.getByText(/Peste 3 aplicații/)).toHaveCount(1);
  const timeline = page.getByRole('region', { name: 'Cum decurge', exact: true });
  await expect(timeline.locator('.pkg-timeline > li')).toHaveCount(4);
  await expect(timeline.locator('h3')).toHaveText(['Analiză', 'Harta procesului', 'Implementare', 'Lansare și suport']);
  await expect(strip).toBeVisible();
  await expect(page.locator('main form')).toHaveCount(0);

  await page.goto('/servicii/consultanta/verificare-aplicatie-ai');
  await expect(summary.getByRole('region', { name: 'Ce primești din verificarea ACL', exact: true })).toBeVisible();
  await expect(summary.getByRole('heading', { name: 'Ce poți verifica singur', exact: true })).toBeVisible();

  await page.goto('/servicii/produse/mvp');
  await page.getByRole('link', { name: 'Cere ofertă', exact: true }).click();
  await expect(page.getByLabel('Nume', { exact: true })).toBeFocused();
  await expect(page.locator('.interest-chip')).toContainText('MVP pentru ideea ta');
  await expect(strip).toBeVisible();

  await page.goto('/intrebari-frecvente');
  const question = page.getByRole('button', { name: 'Cât costă și cât durează verificarea unei aplicații făcute cu AI?' });
  await question.click();
  await expect(page.locator('.faq-item[data-open="true"] .faq-a')).toContainText('999 lei');
});

test('animația respectă preferința sistemului și setarea persistentă', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.ctp-line.is-done')).toHaveCount(10);
  await expect(page.locator('.ctp-toggle')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Refuză toate', exact: true }).click();
  await page.getByRole('contentinfo').getByRole('button', { name: 'Accesibilitate', exact: true }).click();
  await page.getByRole('switch', { name: 'Fără animații', exact: true }).click();
  await page.reload();
  await expect(page.locator('body')).toHaveAttribute('data-reduce-motion', 'true');
  await expect(page.locator('.ctp-toggle')).toHaveCount(0);
  await expect(page.locator('.ctp-line.is-done')).toHaveCount(10);
});
