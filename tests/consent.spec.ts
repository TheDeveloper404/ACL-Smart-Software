import { test, expect, type BrowserContext, type Page, type TestInfo } from '@playwright/test';
import { CONSENT_KEY, CONSENT_POLICY_VERSION } from '../src/lib/consent';

// Regula — Legea 506/2004 art. 4, modificată prin Legea 219/2026 (MO 964/19.11.2026). PARAFRAZĂ după textul
// publicat (citit pe lege5.ro, nu verbatim — textul integral e în Monitorul Oficial):
//  (5^2) dacă interfața oferă „accept all” la primul nivel, oferă la același nivel și refuzul direct, clar,
//        nu nejustificat mai puțin accesibil sau vizibil;   (5^3) preferințele detaliate separat, nu în locul refuzului;
//  (5^4) interzise: opțiuni preselectate, formulări ambigue, refuz îngreunat prin design;
//  (5^5) retragerea oricând, printr-un mecanism ușor accesibil, cel puțin la fel de simplă ca acordul;
//  (5^6) operatorul trebuie să poată dovedi acordul și momentul exprimării lui.
// Fragment verbatim confirmat din alin. (5^6): „acordului şi a momentului exprimării acestuia”.
// Fără consimțământ valid nu se încarcă niciun script Vercel și nu pleacă nicio cerere către Vercel.

// Scripturile reale nu sunt descărcate și nu se trimite nimic către Vercel: toate cererile sunt interceptate.
const TRACKERS = /\/_vercel\/(insights|speed-insights)\/|va\.vercel-scripts\.com|vercel-insights\.com/;
// Imită coada SDK-urilor: reține funcția beforeSend primită, ca testul să o poată apela.
const STUB = `(function(){var s=(document.currentScript&&document.currentScript.src)||'';
if(s.indexOf('speed-insights')>-1){(window.siq||[]).forEach(function(c){if(c[0]==='beforeSend')window.__siBefore=c[1];});window.si=function(n,f){if(n==='beforeSend')window.__siBefore=f;};}
else{(window.vaq||[]).forEach(function(c){if(c[0]==='beforeSend')window.__vaBefore=c[1];});window.va=function(n,f){if(n==='beforeSend')window.__vaBefore=f;};}})();`;
const DOCUMENTED_STORAGE = ['acl-a11y-v1', CONSENT_KEY, '__va_attribution'];
const DOCUMENTED_COOKIES = ['NEXT_LOCALE'];

async function intercept(context: BrowserContext) {
  const hits: string[] = [];
  await context.route(TRACKERS, route => {
    hits.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'application/javascript', body: STUB });
  });
  return hits;
}

const analyticsHits = (hits: string[]) => hits.filter(url => !url.includes('speed-insights'));
const speedHits = (hits: string[]) => hits.filter(url => url.includes('speed-insights'));

async function settle(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
}

async function storedRecord(page: Page) {
  const raw = await page.evaluate(key => localStorage.getItem(key), CONSENT_KEY);
  return raw ? JSON.parse(raw) : null;
}

async function evidence(page: Page, testInfo: TestInfo, label: string, hits: string[]) {
  const storage = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(key => [key, localStorage.getItem(key)])));
  const session = await page.evaluate(() => Object.keys(sessionStorage));
  const cookies = (await page.context().cookies()).map(cookie => ({ name: cookie.name, expires: cookie.expires }));
  await testInfo.attach(label, { contentType: 'application/json', body: JSON.stringify({ url: page.url(), trackerRequests: hits, localStorage: storage, sessionStorage: session, cookies }, null, 2) });
  return { storage, session, cookies };
}

function record(patch: Record<string, unknown> = {}, at = new Date().toISOString()) {
  return JSON.stringify({ schema: 2, policy: CONSENT_POLICY_VERSION, purposes: { analytics: true, performance: true }, action: 'accept_all', createdAt: at, updatedAt: at, ...patch });
}

/** Scrie în Local Storage pe aceeași origine înainte de prima pagină a testului. */
async function seed(page: Page, value: string) {
  await page.goto('/robots.txt');
  await page.evaluate(([key, raw]) => localStorage.setItem(key, raw), [CONSENT_KEY, value]);
}

const banner = (page: Page) => page.locator('.cookie-banner');
const dialog = (page: Page) => page.locator('dialog.cookie-settings');

test.describe('Consimțământ cookies — Legea 506/2004 art. 4 (Legea 219/2026)', () => {
  test('prima vizită: trei opțiuni la primul nivel, refuz la fel de vizibil, nimic opțional încărcat', async ({ page, context }, testInfo) => {
    const hits = await intercept(context);
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    const accept = banner(page).getByRole('button', { name: 'Acceptă toate' });
    const reject = banner(page).getByRole('button', { name: 'Refuză toate' });
    await expect(accept).toBeVisible();
    await expect(reject).toBeVisible();
    await expect(banner(page).getByRole('button', { name: 'Configurează preferințele' })).toBeVisible();
    await expect(banner(page).getByRole('link', { name: 'Politica Cookies' })).toHaveAttribute('href', '/cookies');
    const style = (selector: string) => banner(page).locator(selector).evaluate(element => {
      const css = getComputedStyle(element);
      return [css.fontSize, css.fontWeight, css.color, css.backgroundColor, css.borderTopWidth, css.borderTopColor, css.paddingTop, css.paddingLeft, Math.round(element.getBoundingClientRect().height)].join('|');
    });
    expect(await style('.cookie-btn-reject')).toBe(await style('.cookie-btn-accept'));
    await settle(page);
    expect(hits).toEqual([]);
    const state = await evidence(page, testInfo, 'before-consent', hits);
    expect(state.storage[CONSENT_KEY]).toBeUndefined();
    expect(state.session).toEqual([]);
    expect(state.cookies.every(cookie => DOCUMENTED_COOKIES.includes(cookie.name))).toBe(true);
    expect(await page.evaluate(() => typeof (window as unknown as { va?: unknown }).va)).toBe('undefined');
  });

  test('Refuză toate: nimic încărcat, nici după navigare client, reîncărcare sau acces direct', async ({ page, context }, testInfo) => {
    const hits = await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Refuză toate' }).click();
    await expect(banner(page)).toBeHidden();
    const saved = await storedRecord(page);
    expect(saved).toMatchObject({ schema: 2, policy: CONSENT_POLICY_VERSION, action: 'reject_all', purposes: { analytics: false, performance: false } });
    expect(Date.parse(saved.updatedAt)).toBeGreaterThan(Date.now() - 60_000);
    await page.locator('footer').getByRole('link', { name: 'Soluții' }).first().click();
    await expect(page).toHaveURL('/servicii');
    await page.reload();
    await page.goto('/despre-noi');
    await settle(page);
    await expect(banner(page)).toBeHidden();
    expect(hits).toEqual([]);
    await evidence(page, testInfo, 'after-reject', hits);
  });

  test('Acceptă toate: ambele scripturi încărcate o singură dată, persistent după navigare și reîncărcare', async ({ page, context }, testInfo) => {
    const hits = await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Acceptă toate' }).click();
    await expect(banner(page)).toBeHidden();
    await expect.poll(() => hits.length).toBe(2);
    expect(await storedRecord(page)).toMatchObject({ action: 'accept_all', purposes: { analytics: true, performance: true } });
    await page.locator('footer').getByRole('link', { name: 'Despre noi' }).click();
    await expect(page).toHaveURL('/despre-noi');
    await settle(page);
    expect(analyticsHits(hits)).toHaveLength(1);
    expect(speedHits(hits)).toHaveLength(1);
    await page.reload();
    await settle(page);
    await expect(banner(page)).toBeHidden();
    expect(analyticsHits(hits)).toHaveLength(2);
    const state = await evidence(page, testInfo, 'after-accept', hits);
    expect(Object.keys(state.storage).every(key => DOCUMENTED_STORAGE.includes(key))).toBe(true);
    expect(state.cookies.every(cookie => DOCUMENTED_COOKIES.includes(cookie.name))).toBe(true);
  });

  test('Configurează preferințele: nimic preselectat, alegere pe scop, salvare', async ({ page, context }, testInfo) => {
    const hits = await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Configurează preferințele' }).click();
    await expect(dialog(page)).toBeVisible();
    const switches = dialog(page).getByRole('switch');
    await expect(switches).toHaveCount(2);
    for (const item of await switches.all()) await expect(item).not.toBeChecked();
    await settle(page);
    expect(hits).toEqual([]);
    await dialog(page).getByRole('switch', { name: /Performanță/ }).check();
    await dialog(page).getByRole('button', { name: 'Salvează preferințele' }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(banner(page)).toBeHidden();
    await expect.poll(() => speedHits(hits).length).toBe(1);
    await settle(page);
    expect(analyticsHits(hits)).toEqual([]);
    expect(await storedRecord(page)).toMatchObject({ action: 'custom', purposes: { analytics: false, performance: true } });
    await evidence(page, testInfo, 'after-granular', hits);
  });

  test('modificare din footer: preferințele curente afișate, scopul retras oprit după reîncărcare', async ({ page, context }) => {
    const hits = await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Acceptă toate' }).click();
    await expect.poll(() => hits.length).toBe(2);
    const first = await storedRecord(page);
    await page.locator('footer').getByRole('button', { name: 'Setări cookies' }).click();
    await expect(dialog(page).getByRole('switch', { name: /Statistici/ })).toBeChecked();
    await expect(dialog(page).getByRole('switch', { name: /Performanță/ })).toBeChecked();
    await dialog(page).getByRole('switch', { name: /Statistici/ }).uncheck();
    hits.length = 0;
    await Promise.all([page.waitForEvent('load'), dialog(page).getByRole('button', { name: 'Salvează preferințele' }).click()]);
    await settle(page);
    expect(analyticsHits(hits)).toEqual([]);
    expect(speedHits(hits)).toHaveLength(1);
    const changed = await storedRecord(page);
    expect(changed).toMatchObject({ action: 'custom', purposes: { analytics: false, performance: true }, createdAt: first.createdAt });
    expect(Date.parse(changed.updatedAt)).toBeGreaterThanOrEqual(Date.parse(first.updatedAt));
  });

  test('retragere: la fel de simplă, oprește colectarea, șterge stocarea Vercel, păstrează preferințele necesare', async ({ page, context }, testInfo) => {
    const hits = await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Acceptă toate' }).click();
    await expect.poll(() => hits.length).toBe(2);
    await page.evaluate(() => { localStorage.setItem('__va_attribution', '{}'); localStorage.setItem('acl-a11y-v1', '{"largeText":true}'); });
    await page.locator('footer').getByRole('button', { name: 'Setări cookies' }).click();
    hits.length = 0;
    await Promise.all([page.waitForEvent('load'), dialog(page).getByRole('button', { name: 'Refuză toate' }).click()]);
    await settle(page);
    await page.locator('footer').getByRole('link', { name: 'Portofoliu' }).click();
    await expect(page).toHaveURL('/portofoliu');
    await settle(page);
    expect(hits).toEqual([]);
    expect(await page.evaluate(() => typeof (window as unknown as { va?: unknown }).va)).toBe('undefined');
    const state = await evidence(page, testInfo, 'after-withdrawal', hits);
    expect(state.storage.__va_attribution).toBeUndefined();
    expect(state.storage['acl-a11y-v1']).toBe('{"largeText":true}');
    expect(JSON.parse(state.storage[CONSENT_KEY] ?? 'null')).toMatchObject({ action: 'reject_all' });
    await expect(banner(page)).toBeHidden();
  });

  test('acces direct pe o pagină internă: banner și default-deny; cu acord valid, scripturile pornesc', async ({ page, context }) => {
    const hits = await intercept(context);
    await page.goto('/servicii/connect');
    await expect(banner(page)).toBeVisible();
    await settle(page);
    expect(hits).toEqual([]);
    await seed(page, record());
    await page.goto('/servicii/produse/site-de-prezentare');
    await expect.poll(() => hits.length).toBe(2);
    await expect(banner(page)).toBeHidden();
  });

  test('schimbarea limbii nu resetează refuzul și nu activează nimic; textele sunt în engleză', async ({ page, context }) => {
    const hits = await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Refuză toate' }).click();
    const switcher = page.locator('.nav-lang').getByRole('button', { name: 'English' });
    if (await switcher.isVisible()) await switcher.click();
    else await page.goto('/en');
    await expect(page).toHaveURL('/en');
    await settle(page);
    await expect(banner(page)).toBeHidden();
    expect(hits).toEqual([]);
    await page.locator('footer').getByRole('button', { name: 'Cookie settings' }).click();
    await expect(dialog(page).getByRole('heading', { name: 'Cookie settings' })).toBeVisible();
    await expect(dialog(page).getByRole('button', { name: 'Reject all' })).toBeVisible();
    await expect(dialog(page).getByRole('switch', { name: /Usage statistics/ })).not.toBeChecked();
  });

  test('banner englez la prima vizită are Accept all / Reject all / Customize preferences', async ({ page, context }) => {
    await intercept(context);
    await page.goto('/en');
    for (const name of ['Accept all', 'Reject all', 'Customize preferences']) await expect(banner(page).getByRole('button', { name })).toBeVisible();
  });

  test('viewport mobil: butoanele și dialogul încap în ecran', async ({ page, context }) => {
    await intercept(context);
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');
    for (const button of await banner(page).getByRole('button').all()) {
      const box = await button.boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= 360 && box.height >= 44).toBeTruthy();
    }
    await banner(page).getByRole('button', { name: 'Configurează preferințele' }).click();
    const box = await dialog(page).boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= 360 && box.height <= 740).toBeTruthy();
    await dialog(page).getByRole('button', { name: 'Salvează preferințele' }).scrollIntoViewIfNeeded();
    await expect(dialog(page).getByRole('button', { name: 'Salvează preferințele' })).toBeInViewport();
  });

  test('tastatură: dialog modal accesibil, Escape închide fără acord, focusul revine', async ({ page, context }) => {
    const hits = await intercept(context);
    await page.goto('/');
    const configure = banner(page).getByRole('button', { name: 'Configurează preferințele' });
    await configure.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: 'Setări cookies' })).toBeVisible();
    expect(await page.evaluate(() => document.activeElement?.closest('dialog.cookie-settings') !== null)).toBe(true);
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.closest('dialog.cookie-settings') !== null)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog(page)).toBeHidden();
    await expect(configure).toBeFocused();
    await expect(banner(page)).toBeVisible();
    expect(await storedRecord(page)).toBeNull();
    await banner(page).getByRole('button', { name: 'Refuză toate' }).focus();
    await page.keyboard.press('Enter');
    await expect(banner(page)).toBeHidden();
    await settle(page);
    expect(hits).toEqual([]);
  });

  test('după o alegere în dialogul deschis din banner, focusul ajunge pe „Setări cookies” din footer', async ({ page, context }) => {
    await intercept(context);
    await page.goto('/');
    await settle(page);
    await banner(page).getByRole('button', { name: 'Configurează preferințele' }).click();
    await dialog(page).getByRole('button', { name: 'Salvează preferințele' }).focus();
    await page.keyboard.press('Enter');
    await expect(dialog(page)).toBeHidden();
    await expect(page.locator('footer').getByRole('button', { name: 'Setări cookies' })).toBeFocused();
  });

  test('controlul permanent „Setări cookies” e buton accesibil din tastatură, pe orice pagină', async ({ page, context }) => {
    await intercept(context);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Refuză toate' }).click();
    for (const path of ['/termeni', '/cookies']) {
      await page.goto(path);
      await settle(page);
      const control = page.locator('footer').getByRole('button', { name: 'Setări cookies' });
      await expect(control).toHaveAttribute('aria-haspopup', 'dialog');
      await control.focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('dialog', { name: 'Setări cookies' })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(control).toBeFocused();
    }
    await page.locator('main').getByRole('button', { name: 'Setări cookies' }).click();
    await expect(dialog(page)).toBeVisible();
  });

  for (const [label, raw] of [
    ['JSON corupt', '{bad'],
    ['înregistrare manipulată (accept_all cu scop oprit)', record({ purposes: { analytics: true, performance: false } })],
    ['versiune de politică veche', record({ policy: '2025-01-01' })],
    ['acord expirat (13 luni)', record({}, new Date(Date.now() - 395 * 24 * 60 * 60 * 1000).toISOString())],
    ['format vechi „accepted”', 'accepted'],
  ] as const) {
    test(`fail closed: ${label} → banner din nou, nimic încărcat`, async ({ page, context }) => {
      const hits = await intercept(context);
      await seed(page, raw);
      await page.goto('/');
      await expect(banner(page)).toBeVisible();
      await settle(page);
      expect(hits).toEqual([]);
    });
  }

  test('migrare: refuzul din formatul vechi rămâne refuz, fără a cere din nou', async ({ page, context }) => {
    const hits = await intercept(context);
    await seed(page, 'declined');
    await page.goto('/');
    await settle(page);
    await expect(banner(page)).toBeHidden();
    expect(hits).toEqual([]);
    expect(await storedRecord(page)).toMatchObject({ schema: 2, action: 'reject_all', migratedFrom: 'v1-declined' });
  });

  test('storage indisponibil: alegerea ascunde bannerul, dar nimic nu pornește', async ({ page, context }) => {
    const hits = await intercept(context);
    await page.addInitScript(() => {
      for (const method of ['getItem', 'setItem', 'removeItem'] as const) {
        Storage.prototype[method] = () => { throw new DOMException('blocked', 'SecurityError'); };
      }
    });
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    await banner(page).getByRole('button', { name: 'Acceptă toate' }).click();
    await expect(banner(page)).toBeHidden();
    await settle(page);
    expect(hits).toEqual([]);
  });

  test('mai multe taburi: alegerea se sincronizează, retragerea oprește trimiterile și în celălalt tab', async ({ page, context }) => {
    const hits = await intercept(context);
    await page.goto('/');
    const other = await context.newPage();
    await other.goto('/servicii');
    await expect(banner(other)).toBeVisible();
    await banner(page).getByRole('button', { name: 'Acceptă toate' }).click();
    await expect(banner(other)).toBeHidden();
    await expect.poll(() => hits.length).toBe(4);
    const gate = (target: Page) => target.evaluate(() => {
      const w = window as unknown as { __vaBefore?: (e: object) => unknown; __siBefore?: (e: object) => unknown };
      return [w.__vaBefore?.({ type: 'pageview', url: location.href }) ?? null, w.__siBefore?.({ type: 'vital', url: location.href }) ?? null];
    });
    expect((await gate(other)).every(result => result !== null)).toBe(true);
    await page.locator('footer').getByRole('button', { name: 'Setări cookies' }).click();
    await Promise.all([page.waitForEvent('load'), dialog(page).getByRole('button', { name: 'Refuză toate' }).click()]);
    await expect.poll(() => gate(other)).toEqual([null, null]);
    await expect(banner(other)).toBeHidden();
  });

  test('cursă la hidratare: cu acord valid scripturile pornesc o singură dată; cu refuz, niciodată', async ({ page, context }) => {
    const hits = await intercept(context);
    await seed(page, record());
    await page.goto('/', { waitUntil: 'commit' });
    await settle(page);
    expect(analyticsHits(hits)).toHaveLength(1);
    expect(speedHits(hits)).toHaveLength(1);
    hits.length = 0;
    await seed(page, record({ purposes: { analytics: false, performance: false }, action: 'reject_all' }));
    await page.goto('/', { waitUntil: 'commit' });
    await settle(page);
    expect(hits).toEqual([]);
  });

  test('formularul de contact nu transmite date personale către analytics', async ({ page, context }) => {
    const hits = await intercept(context);
    const submitted: string[] = [];
    await page.route('**/api/contact', route => { submitted.push(route.request().postData() ?? ''); return route.fulfill({ json: { ok: true } }); });
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Acceptă toate' }).click();
    await page.locator('#f-name').fill('Persoana Test');
    await page.locator('#f-email').fill('persoana.test@example.com');
    await page.locator('#f-msg').fill('Mesaj de test confidential');
    await expect(page.locator('.form-privacy a')).toHaveAttribute('href', '/politica-confidentialitate');
    await page.getByRole('button', { name: /Trimite mesaj/ }).click();
    await expect(page.locator('.form-success')).toBeVisible();
    await settle(page);
    expect(submitted).toHaveLength(1);
    expect(page.url()).not.toMatch(/persoana|example|Mesaj/i);
    for (const url of hits) expect(decodeURIComponent(url)).not.toMatch(/persoana|example\.com|confidential/i);
  });

  test('politica cookies afișată corespunde implementării', async ({ page, context }) => {
    await intercept(context);
    await page.goto('/cookies');
    const text = await page.locator('main').innerText();
    for (const key of ['NEXT_LOCALE', 'acl-a11y-v1', CONSENT_KEY, '__va_attribution', 'Vercel Speed Insights', 'cf_clearance', '__cf_bm', CONSENT_POLICY_VERSION, '219/2026']) expect(text).toContain(key);
    expect(text).not.toMatch(/Doar esențiale/);
  });
});
