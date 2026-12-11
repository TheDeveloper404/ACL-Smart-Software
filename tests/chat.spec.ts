import { test, expect } from '@playwright/test';

// Asistentul AI apare doar cu NEXT_PUBLIC_AI_CHAT_ENABLED=1 pe serverul de dev (`.env.local`).
// `/api/chat` e simulat: testul nu cheama OpenRouter si nu costa nimic.

test.describe('Asistent AI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    const launcher = page.locator('.chat-btn');
    test.skip(await launcher.count() === 0, 'NEXT_PUBLIC_AI_CHAT_ENABLED nu e 1 pe serverul de dev');
  });

  test('cardul de intampinare apare dupa alegerea cookies, se scrie, apoi X il strange in pastila', async ({ page }) => {
    // Inainte de alegerea cookies, cardul nu apare (nu se suprapune cu bannerul).
    await page.waitForTimeout(6_000);
    await expect(page.locator('.chat-greet')).toHaveCount(0);

    await page.locator('.cookie-banner').getByRole('button', { name: 'Refuză toate' }).click();
    const card = page.locator('.chat-greet');
    await expect(card).toBeVisible({ timeout: 8_000 });
    await expect(page.locator('.chat-btn')).toBeVisible();
    await expect(page.locator('a.wa-btn')).toHaveCount(0);
    await expect(card.locator('.chat-greet-text')).toHaveText('Salut! Sunt Smarty. Ai o întrebare despre prețuri sau pachete?');
    await expect(page.getByRole('status').filter({ hasText: 'Salut! Sunt Smarty.' })).toHaveCount(1);

    await card.getByRole('button', { name: 'Ascunde mesajul' }).click();
    await expect(card).toHaveCount(0);
    await expect(page.locator('.chat-btn')).toBeVisible();
    await expect(page.locator('.chat-btn')).toBeFocused();
  });

  test('„Întreabă-l pe Smarty” din card deschide chat-ul, cu WhatsApp in antet', async ({ page }) => {
    await page.locator('.cookie-banner').getByRole('button', { name: 'Refuză toate' }).click();
    await page.locator('.chat-greet').getByRole('button', { name: 'Întreabă-l pe Smarty' }).click({ timeout: 8_000 });
    const panel = page.locator('#chat-panel');
    await expect(panel).toBeVisible();
    await expect(panel.locator('.chat-title strong')).toHaveText('Smarty');
    await expect(panel.getByRole('link', { name: 'Scrie-ne pe WhatsApp' })).toHaveAttribute('href', 'https://wa.me/40758154490');
    await expect(page.locator('.chat-greet')).toHaveCount(0);
  });

  test('pe telefon: camp de 16px (fara zoom iOS), fereastra mai mica, pagina blocata, fundalul inchide chat-ul', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.chat-btn').click();
    const field = page.locator('#chat-panel textarea');
    expect(parseFloat(await field.evaluate(el => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
    const box = await page.locator('#chat-panel').boundingBox();
    expect(box?.x).toBe(10);
    expect(box?.width).toBe(370);
    expect(box?.height).toBeLessThanOrEqual(844 * 0.7 + 1);
    // Pagina din spate nu se deruleaza cat chat-ul e deschis; inchiderea o deblocheaza.
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
    await page.locator('.chat-backdrop').click({ position: { x: 5, y: 5 } });
    await expect(page.locator('#chat-panel')).toHaveCount(0);
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  });

  test('din pastila: trimite, arata punctul animat, apoi raspunsul cu link doar spre site-ul nostru', async ({ page }) => {
    let sent: { locale: string; messages: { role: string; content: string }[] } | null = null;
    await page.route('**/api/chat', async route => {
      sent = route.request().postDataJSON();
      await new Promise(resolve => setTimeout(resolve, 800));
      await route.fulfill({
        status: 200,
        contentType: 'text/plain; charset=utf-8',
        body: 'Un site de prezentare pornește de la prețul din pachet. Detalii: https://acl-smartsoftware.ro/#contact sau https://evil.example.com',
      });
    });

    await page.locator('.chat-btn').click();
    const panel = page.locator('#chat-panel');
    await expect(panel).toBeVisible();
    await expect(panel.locator('textarea')).toBeFocused();

    await panel.locator('textarea').fill('Cât costă un site?');
    await panel.locator('textarea').press('Enter');
    await expect(panel.locator('.chat-msg.is-user')).toHaveText('Cât costă un site?');
    await expect(panel.locator('.chat-msg.is-waiting .chat-dot')).toBeVisible();

    const answer = panel.locator('.chat-msg.is-assistant').last();
    await expect(answer).toContainText('pornește de la prețul din pachet');
    await expect(panel.locator('.chat-msg.is-waiting')).toHaveCount(0);
    await expect(answer.locator('a[href="https://acl-smartsoftware.ro/#contact"]')).toHaveCount(1);
    await expect(answer.locator('a[href*="evil.example.com"]')).toHaveCount(0);
    expect(sent).toEqual({ locale: 'ro', messages: [{ role: 'user', content: 'Cât costă un site?' }] });

    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);
    await expect(page.locator('.chat-btn')).toBeFocused();
  });

  test('la eroare arata mesajul cu formularul si WhatsApp', async ({ page }) => {
    await page.route('**/api/chat', route => route.fulfill({ status: 502, contentType: 'application/json', body: '{"error":"x"}' }));
    await page.locator('.chat-btn').click();
    const panel = page.locator('#chat-panel');
    await panel.locator('textarea').fill('Salut');
    await panel.locator('button[type="submit"]').click();
    const error = panel.locator('.chat-msg.is-error');
    await expect(error).toBeVisible();
    await expect(error.locator('a[href="/#contact"]')).toHaveCount(1);
    await expect(error.locator('a[href="https://wa.me/40758154490"]')).toHaveCount(1);
  });
});
