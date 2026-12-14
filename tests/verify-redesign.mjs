import assert from 'node:assert/strict';
import fs from 'node:fs';
const base = process.env.ACL_VERIFY_URL || 'http://localhost:3000';
const routes = ['', '/despre-noi', '/servicii', '/portofoliu', '/servicii/ai', '/servicii/produse', '/servicii/consultanta', '/politica-confidentialitate', '/termeni', '/cookies'];
const packageCounts = { ai: 4, produse: 5, consultanta: 6 };
const reports = [];
function readable(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}
async function page(route) {
  const response = await fetch(base + route, { signal: AbortSignal.timeout(60000) });
  assert.equal(response.status, 200, route);
  const raw = await response.text();
  const metadata = new Map(Array.from(raw.matchAll(/<meta\b[^>]*>/g), match => {
    const tag = match[0];
    return [tag.match(/(?:property|name)="([^"]+)"/)?.[1], tag.match(/content="([^"]*)"/)?.[1]];
  }));
  const locale = route.startsWith('/en') ? 'en' : 'ro';
  assert.equal(metadata.get('og:url'), 'https://acl-smartsoftware.ro' + route.split('?')[0], route + ' share URL');
  assert.ok(metadata.get('og:title'));
  assert.ok(metadata.get('og:description'));
  assert.equal(metadata.get('twitter:title'), metadata.get('og:title'));
  assert.equal(metadata.get('twitter:description'), metadata.get('og:description'));
  assert.equal(metadata.get('twitter:card'), 'summary_large_image');
  for (const key of ['og:image', 'twitter:image']) {
    const url = new URL(metadata.get(key));
    assert.equal(url.origin, process.env.ACL_VERIFY_SHARE_ORIGIN || 'https://acl-smartsoftware.ro');
    assert.ok([(locale === 'en' ? '/en' : '') + '/opengraph-image', '/' + locale + '/opengraph-image'].includes(url.pathname));
  }
  assert.equal(metadata.get('og:locale'), locale === 'en' ? 'en_US' : 'ro_RO');
  assert.equal(metadata.get('og:image:width'), '1200');
  assert.equal(metadata.get('og:image:height'), '630');
 
  if (route.includes('/servicii/')) {
    const scripts = Array.from(raw.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g), match => JSON.parse(match[1]));
    const offers = scripts.flatMap(document => (document['@graph'] || []).flatMap(node => node.hasOfferCatalog?.itemListElement || []));
    assert.equal(offers.length, packageCounts[route.split('/').at(-1)], route + ' package count');
    for (const offer of offers) {
      const pricing = offer.priceSpecification ?? offer;
      if (Object.hasOwn(pricing, 'price')) assert.match(pricing.price, /^\d+$/);
    }
  }
  const html = readable(raw);
  assert.match(html, /<h1[ >]/, route);
  assert.match(html, /CUI 51219715/, route);
  assert.match(html, /0758 154 490/, route); // telefonul e din nou în footer (proprietar, 2026-12-14)
  return html;
}
(async () => {
  for (const locale of ['ro', 'en']) {
    const prefix = locale === 'en' ? '/en' : '';
    const texts = new Map();
    for (const route of routes) {
      const html = await page(prefix + route);
      assert.match(html, new RegExp('<html[^>]*lang="' + locale + '"'));
      assert.match(html, /Soluții|Solutions/);
      if (route) assert.match(html, new RegExp('rel="canonical" href="https://acl-smartsoftware.ro' + prefix + route + '"'));
      assert.match(html, /hreflang="en"/i);
      texts.set(route, html);
      reports.push({ route: prefix + (route || '/'), status: 200, locale });
    }
    const solutions = texts.get('/servicii');
    const solutionsMain = solutions.match(/<main id="main-content">([\s\S]*?)<\/main>/)?.[1];
    assert.ok(solutionsMain);
    // User: "PE LANGA faptul ca e greu de citit si sunt 100 de mii de carduri".
    assert.equal((solutions.match(/class="services-index-card solution-overview"/g) || []).length, 3);
    assert.doesNotMatch(solutionsMain, /\/portofoliu/);
    assert.doesNotMatch(solutions, /solutions-guide-section|integration-map/);
    // User: "animatia aia din partea de sus, nu prea are sens" -> carusel de logo-uri.
    assert.match(solutions, /class="motion-surface logo-marquee"/);
    assert.match(solutions, /class="brand-icon"/);
    // Every offer linked from the overview must have a real destination on its detail page.
    const offerLinks = [...solutionsMain.matchAll(/<ul class="solution-packages"[^>]*>([\s\S]*?)<\/ul>/g)]
      .flatMap(([, list]) => [...list.matchAll(/href="([^"]+)"/g)].map(([, href]) => href));
    assert.equal(new Set(offerLinks).size, Object.values(packageCounts).reduce((sum, count) => sum + count, 0));
    for (const href of offerLinks) {
      assert.match(href, new RegExp(`^${prefix}/servicii/(?:connect|(?:ai|produse|consultanta)/[a-z-]+)$`));
    }
    await Promise.all(offerLinks.map(async href => {
      const response = await fetch(base + href, { redirect: 'manual', signal: AbortSignal.timeout(60000) });
      assert.equal(response.status, 200, 'Package destination: ' + href);
      const raw = await response.text();
      const html = readable(raw);
      assert.match(html, /class="svc-detail-hero pkg-page-hero"/, href);
      assert.match(html, /class="pkg-facts-included"[^>]*>[\s\S]*class="pkg-facts-pricing"/, href);
      assert.match(html, locale === 'en' ? /Price and limits/ : /Preț și limite/, href);
      if (href.endsWith('/verificare-aplicatie-ai')) {
        assert.match(html, locale === 'en' ? /What you get from the review/ : /Ce primești din verificarea ACL/, href);
      }
      if (href.endsWith('/connect')) {
        // Smart Connect is the linked destination of the integration package, so it publishes the same starting price.
        const label = locale === 'en' ? '€379' : '1.899 lei';
        const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
        assert.ok(title?.includes(label) && title.length <= 60, href + ' title with starting price');
        assert.ok(html.includes(`<meta property="og:title" content="${title}"`), href + ' social title');
        const graph = [...raw.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
          .flatMap(([, script]) => JSON.parse(script)['@graph'] ?? []);
        const offer = graph.find(node => node['@type'] === 'Service')?.offers;
        assert.equal(offer?.price, locale === 'en' ? '379' : '1899', href + ' structured price');
        assert.equal(offer?.priceCurrency, locale === 'en' ? 'EUR' : 'RON', href + ' currency');
      }
      assert.match(html, /class="contact-strip"/, href);
      assert.match(html, /class="pkg-timeline"/, href);
      assert.doesNotMatch(html, /href="[^"]*\/ghiduri|class="faq-item\b|class="pkg-example-play"/, href);
      const quoteForm = /<form\b[^>]*class="contact-form\b/;
      if (href.endsWith('/mvp')) {
        assert.match(html, /class="split-cta"/, href);
        assert.match(html, quoteForm, href);
      } else {
        assert.doesNotMatch(html, /class="split-cta"/, href);
        assert.doesNotMatch(html, quoteForm, href);
      }
    }));
    // User: "https://www.linkedin.com/company/acl-smartsoftware/?viewAsMember=true"; Instagram scos la cererea din 2026-11-24.
    assert.doesNotMatch(solutions, /instagram\.com/);
    for (const url of ['https://www.linkedin.com/company/acl-smartsoftware/']) {
      assert.ok(solutions.includes('href="' + url + '" target="_blank" rel="noopener noreferrer"'));
    }
    assert.doesNotMatch(solutions, /solutions-context|Nu știi încă|Not sure/);
    const home = texts.get('');
    assert.match(home, /hero-connected/);
    // Hero Acasă: „Cod → aplicație” randat pe server în starea finală (10 rânduri, 4 părți ale aplicației), plus câmpul 0/1.
    assert.equal(Array.from(home.matchAll(/class="ctp-line is-done"/g)).length, 10);
    assert.equal(Array.from(home.matchAll(/class="ctp-part [^"]* is-shown"/g)).length, 4);
    assert.match(home, /Exemplu ilustrativ|Illustrative example/);
    assert.match(home, /class="glyph-field glyph-field-hero"[^>]*aria-hidden="true"/);
    assert.match(home, /class="glyph-field glyph-field-footer"/);
    assert.doesNotMatch(home, /flow-node|flow-connections/);

    assert.match(home, /contact-terminal/);
    assert.doesNotMatch(home, /og-image\.png/);
    assert.match(home, /terminal-bar/);
    assert.match(home, /contact-direct/);
    assert.match(home, /footer-compact/);
    assert.equal((home.match(/id="journey-tab-/g) || []).length, 6);
    const processPanels = Array.from(home.matchAll(/<div\b[^>]*id="journey-panel-(\d+)"[^>]*>/g));
    assert.equal(processPanels.length, 6);
    assert.equal(processPanels.filter(panel => !/\bhidden(?:=| )/.test(panel[0])).length, 1);
    for (const [index, panel] of processPanels.entries()) {
      const end = processPanels[index + 1]?.index ?? home.indexOf('<div class="journey-summary"', panel.index);
      const content = home.slice(panel.index, end);
      assert.match(content, /class="journey-client"/);
      assert.match(content, /class="journey-checkpoint"/);
      assert.match(content, locale === 'en' ? /Your involvement/ : /Implicarea ta/);
      assert.match(content, locale === 'en' ? /What we check/ : /Ce verificăm/);
      const deliverables = content.slice(content.indexOf('<ul>'), content.indexOf('</ul>'));
      const count = Number(content.match(/class="journey-deliver-count">(\d+)<\/strong>/)[1]);
      assert.equal(count, (deliverables.match(/<li[ >]/g) || []).length, 'Displayed deliverables must match the actual list');
      assert.ok(count > 0);
    }
    const stageCount = Number(home.match(/class="journey-stage-count">(\d+)<\/strong>/)[1]);
    assert.equal(stageCount, processPanels.length);
    assert.match(home, /class="journey-demo-frequency">~2<\/strong>/);
    assert.match(home, /class="journey-support-duration">1<\/strong>/);
    assert.match(home, locale === 'en' ? /Weeks between demos/ : /Săptămâni între demo-uri/);
    assert.match(home, locale === 'en' ? /Year of free support/ : /An de suport gratuit/);
    assert.match(home, locale === 'en' ? /usage help and bug fixes in the delivered product/ : /utilizare și remedierea erorilor produsului livrat/);
    assert.match(home, locale === 'en' ? /New features and additional work are agreed separately/ : /Funcționalitățile noi și intervențiile suplimentare se stabilesc separat/);


    assert.doesNotMatch(home, /class="tech|class="about/);
    // 2026-12-06: „Ce am construit” s-a mutat în /portofoliu (problema, ce am construit, cum).
    assert.doesNotMatch(home, /home-project|featured-project|\/portofoliu#proiect-/);
    assert.doesNotMatch(home, /device-laptop|device-tablet|device-phone|home-project-arrow/);
    const portfolio = texts.get('/portofoliu');
    assert.equal((portfolio.match(/class="case"/g) || []).length, 6);
    assert.match(portfolio, /id="proiect-detalia"/);
    assert.match(portfolio, /id="proiect-seminar"/);
    assert.match(portfolio, locale === 'en' ? /Student and teacher portal/ : /Portal pentru studenți și profesori/);
    assert.match(portfolio, /href="https:\/\/seminarulteologicfiladelfia.ro\/"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
    assert.match(home, new RegExp('href="' + prefix + '/portofoliu"'));
    assert.match(portfolio, locale === 'en' ? /The problem/ : /Problema/);
    assert.equal((portfolio.match(/class="case-how"/g) || []).length, 6);
    assert.match(home, /class="contact-form-head"/);
    assert.match(home, /<fieldset[^>]*class="field budget-field"/);
    const about = texts.get('/despre-noi');
    assert.doesNotMatch(about, /projects-strip|why-bento|how-cards|journey-tab-|Înființare|Since 2024|Din 2024/);
    assert.equal((about.match(/id="review-tab-/g) || []).length, 4);
    assert.match(about, /review-collaboration/);
    assert.match(about, locale === 'en' ? /the same client, two projects/ : /același client, două proiecte/);
    assert.doesNotMatch(about, /studio|independent|În proiectele noastre|In our projects/i);
    assert.match(about, locale === 'en' ? /IT Custom and FlotaPro/ : /IT Custom și FlotaPro/);
    for (const [slug, count] of Object.entries(packageCounts)) {
      assert.equal((texts.get('/servicii/' + slug).match(/class="pkg-card rise"/g) || []).length, count, slug);
    }
    assert.match(texts.get('/servicii/ai'), locale === 'en' ? /€379/ : /1\.899 lei/);
    assert.match(about, locale === 'en' ? /Who we work with/ : /Cu cine lucrăm/);
    assert.match(about, /industry-map/);
    assert.doesNotMatch(about, /industry-orbit/);
    assert.equal((about.match(/class="industry-node-icon"/g) || []).length, 6);
    assert.match(about, /class="industry-hub"[^>]*><strong>ACL<\/strong>/);
    assert.match(about, locale === 'en' ? /individuals and legal entities/ : /persoane fizice și juridice/);
    assert.match(about, locale === 'en' ? /integrates AI and automates processes/ : /integrează AI și automatizează procese/);
    const glyphs = about.match(/<pre[^>]*class="hero-glyphs"[^>]*>([\s\S]*?)<\/pre>/);
    assert.ok(glyphs);
    assert.match(glyphs[1], /^[01\s]+$/);
    assert.match(texts.get('/servicii/produse'), locale === 'en' ? /€2,999/ : /14\.999 lei/);
    assert.match(texts.get('/servicii/ai'), locale === 'en' ? /€379/ : /1\.899 lei/);
    assert.doesNotMatch(texts.get('/servicii'), /FinOps|Kubernetes|DevOps retainer/);
    assert.match(texts.get('/cookies'), /acl-a11y-v1/);
    if (locale === 'en') {
      assert.match(texts.get('/politica-confidentialitate'), /Privacy policy/);
      assert.match(texts.get('/termeni'), /Terms and conditions/);
      assert.match(texts.get('/cookies'), /Cookie policy/);
    }
    // User: "eventual uneste cele doua pagini intr-una, chiar daca sunt mai putine servicii, important e sa fie ce putem livra. Dar cumva sa se deosebeasca ce ineamna integrare API si AI"
    for (const slug of ['ai', 'produse', 'consultanta']) {
      const backLink = texts.get('/servicii/' + slug).match(/<a\b[^>]*class="svc-back"[^>]*>/)?.[0];
      assert.ok(backLink?.includes('href="' + prefix + '/servicii"'), 'Back link opens /servicii at the top (2026-12-06)');
      assert.ok(solutions.includes('href="' + prefix + '/servicii/' + slug + '"'), 'Overview must link to its detail page');
    }
    assert.doesNotMatch(solutions, /role="tabpanel"|solution-tab-|servicii\/infrastructura/);
    const combined = texts.get('/servicii/ai');
    assert.match(combined, /id="integration-explainer-title"/);
    assert.ok(combined.indexOf('id="integration"') < combined.indexOf('id="integration-explainer-title"'), 'Show the actual offer before the explanation');
    // User: "poti face si cele 2 pagini neatinse".
    for (const slug of ['ai', 'produse', 'consultanta']) {
      const detail = texts.get('/servicii/' + slug);
      assert.doesNotMatch(detail, /class="wtb-layout"|class="audience-list"/);
      assert.equal((detail.match(/class="flow-strip"/g) || []).length, slug === 'ai' ? 3 : 0, slug);
    }
    assert.match(texts.get('/servicii/produse'), /id="stack-title"/);
    assert.match(combined, /class="integration-chips"/);
    assert.equal((combined.match(/class="flow-strip"/g) || []).length, 3);
    assert.match(combined, locale === 'en' ? /API integrations and automation/ : /Integrări API și automatizări/);
    assert.match(combined, locale === 'en' ? /AI assistants/ : /Asistenți AI/);
    for (const id of ['integration', 'customer-assistant', 'shop-assistant', 'ai-readiness']) assert.ok(combined.includes('id="' + id + '"'));
    assert.equal((combined.match(/class="pkg-card rise"/g) || []).length, 4);
    // User: "Carduri de pret + tabel comparativ": tabelul apare doar pe produse.
    assert.match(texts.get('/servicii/produse'), /class="pkg-compare"/);
    assert.doesNotMatch(combined + texts.get('/servicii/consultanta'), /class="pkg-compare"/);
    assert.doesNotMatch(combined, /id="(?:document-processing|automation-agent|ai-assessment|ai-feature)"/);
    for (const project of ['flotapro', 'itcustom']) {
      assert.ok(texts.get('/portofoliu').includes('id="proiect-' + project + '"'));
    }
    const retiredSlugs = ['infrastructura', 'cloud-devops', 'ai-ml'];
    if (locale === 'en') retiredSlugs.push('integrari-api');
    for (const old of retiredSlugs) {
      const response = await fetch(base + prefix + '/servicii/' + old, { redirect: 'manual' });
      assert.equal(response.status, 308, 'Permanent redirect: ' + prefix + '/' + old);
      assert.equal(new URL(response.headers.get('location'), base).pathname, prefix + '/servicii/ai');
    }
    for (const route of ['/servicii', '/despre-noi', '']) {
      const html = texts.get(route);
      const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]));
      // Tab panels are present in server HTML. On-demand dialogs mount only after activation.
      for (const [tab] of html.matchAll(/<button\b[^>]*role="tab"[^>]*>/g)) {
        const panel = tab.match(/aria-controls="([^"]+)"/)?.[1];
        assert.ok(panel && ids.has(panel), 'Missing tab panel: ' + panel);
      }
    }
  }
  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  // Paginile legale au noindex (2026-12-03), deci lipsesc din sitemap.
  for (const route of ['/cookies', '/termeni', '/politica-confidentialitate']) assert.ok(!xml.includes('https://acl-smartsoftware.ro/en' + route + '<'));
  assert.ok(xml.includes('https://acl-smartsoftware.ro/portofoliu'));
  assert.ok(xml.includes('https://acl-smartsoftware.ro/en/portofoliu'));
  assert.ok(!xml.includes('/servicii/infrastructura'));
  assert.ok(xml.includes('https://acl-smartsoftware.ro/servicii/ai'));
  assert.ok(xml.includes('https://acl-smartsoftware.ro/en/servicii/ai'));
  assert.doesNotMatch(xml, /\/ghiduri/);
  const formerGuides = {
    '': '/servicii',
    '/cat-costa-un-site-de-prezentare': '/servicii/produse/site-de-prezentare',
    '/cat-costa-un-magazin-online': '/servicii/produse/magazin-online',
    '/cat-costa-o-aplicatie-web-sau-un-portal': '/servicii/produse/aplicatie-web-portal',
    '/cat-costa-un-asistent-ai-pentru-firma': '/servicii/ai/asistent-ai-programari',
    '/cat-costa-automatizarea-intre-aplicatii': '/servicii/connect',
    '/cat-costa-mentenanta-unei-aplicatii-web': '/servicii/consultanta/mentenanta',
    '/aplicatie-facuta-cu-ai-este-sigura': '/servicii/consultanta/verificare-aplicatie-ai',
  };
  for (const [slug, destination] of Object.entries(formerGuides)) {
    const response = await fetch(`${base}/ghiduri${slug}`, { redirect: 'manual' });
    assert.equal(response.status, 308, slug);
    assert.equal(new URL(response.headers.get('location'), base).pathname, destination);
  }
  fs.mkdirSync('.remember/redesign-2026-10-10', { recursive: true });
  fs.writeFileSync('.remember/redesign-2026-10-10/http-verification.json', JSON.stringify({ at: new Date().toISOString(), reports, checks: 'HTTP and server-rendered content only; no browser or Playwright' }, null, 2));
  console.log('PASS: 20 RO/EN pages, 15 package pages per language, price and quote rules, 15 permanent redirects, localized navigation, metadata, portfolio, process and sitemap.');
})().catch(error => { console.error(error.message.split('Input:')[0]); process.exitCode = 1; });
