import { test, expect } from '@playwright/test';

test.describe('Portofoliu: problema, ce am construit și cum', () => {
  for (const locale of ['ro', 'en']) {
    const prefix = locale === 'en' ? '/en' : '';
    test(`fiecare proiect explică problema, ce am construit și cum (${locale})`, async ({ page }) => {
      // User (2026-12-06): „trece-l in portofoliu, nu in acasa si explica acolo ce si cum”.
      await page.goto(prefix + '/portofoliu#proiect-seminar');
      await expect(page.locator('#proiect-seminar')).toBeInViewport({ ratio: 0.2 });
      for (const project of await page.locator('article.case').all()) {
        await expect(project.locator('.case-problem')).not.toBeEmpty();
        expect(await project.locator('.case-how li').count()).toBeGreaterThanOrEqual(3);
      }
      await expect(page.locator('#proiect-seminar a[target="_blank"]')).toHaveAttribute('href', 'https://seminarulteologicfiladelfia.ro/');
    });

    test(`toate proiectele sunt prezentate complet pe pagina proprie (${locale})`, async ({ page }) => {
      await page.goto(prefix + '/portofoliu');
      await expect(page).toHaveURL(prefix + '/portofoliu');
      const cards = page.locator('article.case');
      await expect(cards).toHaveCount(6);
      for (const [index, slug] of ['meridian-transconstruct', 'detalia', 'seminarul-teologic-filadelfia', 'flotapro', 'filadelfia', 'itcustom'].entries()) {
        await expect(cards.nth(index)).toHaveAttribute('data-slug', slug);
        await expect(cards.nth(index).locator('h3')).toBeVisible();
        await expect(cards.nth(index).locator('p')).toBeVisible();
        await expect(cards.nth(index).getByRole('link')).toHaveAttribute('target', '_blank');
        await expect(cards.nth(index).getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
      }
      await expect(page.locator('.case-done-badge')).toHaveCount(6);
    });
  }
});

test.describe('Despre noi și rute istorice', () => {
  test('fără poza fondatorului; cele 4 recenzii reale, inclusiv Meridian', async ({ page }) => {
    await page.goto('/despre-noi');
    await expect(page.getByRole('img', { name: 'Liviu Băncilă', exact: true })).toHaveCount(0);
    await expect(page.locator('.review-selector')).toHaveCount(4);
    const meridian = page.getByRole('tab', { name: /Meridian Transconstruct/ });
    await meridian.click();
    await expect(meridian).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.review-spotlight:visible')).toContainText('exact ce aveam nevoie pentru o firmă de construcții');
  });

  test('colaborarea este explicată clar, iar recenziile se selectează cu tastatura', async ({ page }) => {
    await page.goto('/despre-noi');
    await expect(page.locator('.collaboration-item')).toHaveCount(3);
    await expect(page.locator('.collaboration-item').first()).toContainText('Știi ce construim și cât costă');
    await expect(page.locator('.how-cards, .why-bento, .projects-strip')).toHaveCount(0);
    const clients = page.locator('.review-selector');
    await clients.first().focus();
    await page.keyboard.press('ArrowDown');
    await expect(clients.nth(1)).toBeFocused();
    await expect(clients.nth(1)).toHaveAttribute('aria-selected', 'true');
  });
  for (const path of ['/echipa', '/cariere', '/insights']) {
    test(path + ' redirecționează spre homepage', async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL('/');
      await expect(page.locator('.hero h1')).toBeVisible();
    });
  }
});

test.describe('Pagini legale', () => {
  for (const path of ['/politica-confidentialitate', '/termeni', '/cookies']) {
    test(`${path} se randează`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main')).not.toBeEmpty();
    });
  }
});

test.describe('Pagina 404', () => {
  test('ruta invalidă arată pagina 404', async ({ page }) => {
    const res = await page.goto('/pagina-care-nu-exista-deloc');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('nu există');
  });

  test('link înapoi acasă funcționează din 404', async ({ page }) => {
    await page.goto('/pagina-care-nu-exista-deloc');
    await page.locator('main a[href="/"]').first().click();
    await expect(page).toHaveURL('/');
  });
});
