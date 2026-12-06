import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { createRequire } from 'node:module';
const runtimeRequire = createRequire(import.meta.url);

const cache = new Map();
function loadTs(file) {
  const resolved = path.resolve(file);
  if (cache.has(resolved)) return cache.get(resolved);
  const compiledModule = { exports: {} };
  cache.set(resolved, compiledModule.exports);
  const source = ts.transpileModule(fs.readFileSync(resolved, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  const localRequire = name => {
    if (name.startsWith('.')) {
      const base = path.resolve(path.dirname(resolved), name);
      return loadTs(fs.existsSync(base + '.ts') ? base + '.ts' : path.join(base, 'index.ts'));
    }
    return runtimeRequire(name);
  };
  vm.runInNewContext(source, { module: compiledModule, exports: compiledModule.exports, require: localRequire, URLSearchParams }, { filename: resolved });
  return compiledModule.exports;
}
const { SERVICES } = loadTs('src/data/services.ts');
const { SERVICES_EN } = loadTs('src/data/services.en.ts');
const { CASES, STEPS, getServices, getServiceBySlug } = loadTs('src/data/index.ts');
const { CASES_EN } = loadTs('src/data/portfolio.en.ts');
const { LEGAL } = loadTs('src/data/legal.ts');
const { REVIEWS } = loadTs('src/data/reviews.ts');
const { offerPrice } = loadTs('src/lib/offer.ts');
const { solutionIndex, solutionUrl } = loadTs('src/lib/solution-selection.ts');
const numeric = value => { const match = value.match(/[\d.,]+/); return match ? Number(match[0].replace(/[.,]/g, '')) : null; }

test('Public offers retain the approved prices in both languages', () => {
  // User: "paginile cele doua tirmise in link, alea nu trebuie schimbate, ca ce ofera"
  for (const services of [SERVICES, SERVICES_EN]) {
    const offers = services.flatMap(service => service.packages);
    for (const [id, amount] of [['mvp-saas', 4500], ['security-audit', 1500], ['maintenance', 500]]) {
      assert.equal(numeric(offers.find(offer => offer.id === id).from), amount, id);
    }
    assert.equal(numeric(offers.find(offer => offer.id === 'website').from), 1200);
    assert.equal(numeric(offers.find(offer => offer.id === 'app-web').from), 3500);
  }
});

test('Every solution and package has matching RO/EN identity and numeric prices', () => {
  assert.deepEqual(Array.from(SERVICES, service => service.slug), Array.from(SERVICES_EN, service => service.slug));
  assert.deepEqual(Array.from(SERVICES, service => service.slug).sort(), ['ai', 'consultanta', 'produse']);
  for (const ro of SERVICES) {
    const en = SERVICES_EN.find(service => service.slug === ro.slug);
    assert.deepEqual(Array.from(ro.packages, offer => offer.id), Array.from(en.packages, offer => offer.id));
    assert.equal(new Set(ro.packages.map(offer => offer.id)).size, ro.packages.length);
    for (const offer of ro.packages) assert.equal(numeric(offer.from), numeric(en.packages.find(item => item.id === offer.id).from));
    for (const item of [ro, en]) {
      assert.ok(item.packages.length > 0);
      assert.ok(item.faq.length > 0);
      assert.ok(item.packages.every(offer => offer.includes.length > 0 && offer.deliverable && offer.priceNote));
      assert.ok(item.packages.some(offer => numeric(offer.from) === numeric(item.pricing.from)), 'Category price must be an available offer');
    }
  }
});

test('Historical solution URLs resolve to the correct localized data', () => {
  for (const locale of ['ro', 'en']) {
    for (const service of getServices(locale)) assert.equal(getServiceBySlug(locale, service.slug).title, service.title);
    assert.equal(getServiceBySlug(locale, 'missing'), undefined);
  }
});

test('Seminary is described as the requested portal, without invented results', () => {
  // User: „portal pt studenti/profesori pt cursuri ... nu trebuie rezultate publice”.
  const ro = CASES.find(item => item.slug === 'seminarul-teologic-filadelfia');
  const en = CASES_EN.find(item => item.slug === ro.slug);
  assert.match(ro.desc, /studenți și profesori/);
  assert.match(en.desc, /students and teachers/);
  assert.match(ro.desc, /cursuri/);
  assert.match(en.desc, /courses/);
  assert.equal(ro.link, 'https://seminarulteologicfiladelfia.ro/');
  assert.equal(en.link, ro.link);
  assert.equal(ro.results.length, 0);
  assert.equal(en.results.length, 0);
});

test('The six project stages retain a defined output', () => {
  assert.deepEqual(Array.from(STEPS, step => step.n), ['01', '02', '03', '04', '05', '06']);
  assert.ok(STEPS.every(step => step.title && step.desc && step.deliver.length > 0));
});

test('Portfolio assets and project links have RO/EN parity', () => {
  assert.deepEqual(Array.from(CASES, item => item.slug), Array.from(CASES_EN, item => item.slug));
  for (const ro of CASES) {
    const en = CASES_EN.find(item => item.slug === ro.slug);
    assert.equal(en.image, ro.image);
    assert.equal(en.link, ro.link);
    assert.ok(fs.existsSync(path.join('public', ro.image)), ro.image);
  }
});

test('All three legal pages have an English version with matching sections', () => {
  for (const type of ['privacy', 'terms', 'cookies']) {
    assert.equal(LEGAL.ro[type].sections.length, LEGAL.en[type].sections.length);
    assert.notEqual(LEGAL.ro[type].title, LEGAL.en[type].title);
    assert.ok(LEGAL.en[type].sections.every(section => section.title && section.text));
  }
});

test('Real testimonials are preserved for every client in RO and EN', () => {
  assert.equal(REVIEWS.ro.length, 4);
  assert.deepEqual(Array.from(REVIEWS.ro, review => review.name), Array.from(REVIEWS.en, review => review.name));
  assert.ok(REVIEWS.ro.every(review => review.quote && review.role));
});

test('The merged category has one integration offer and the two approved AI assistants', () => {
  // User: "pentru pagina de AI, da 1 si 2, 3 e mai greu."
  // User: "eventual uneste cele doua pagini intr-una, chiar daca sunt mai putine servicii, important e sa fie ce putem livra. Dar cumva sa se deosebeasca ce ineamna integrare API si AI"
  // User (2026-12-06): „Da, aplica” — Evaluare AI de la €800 în AI și Evaluare pentru modernizare de la €1.500 în consultanță.
  const counts = { ai: 4, produse: 4, consultanta: 4 };
  for (const [locale, services] of [['ro', SERVICES], ['en', SERVICES_EN]]) {
    for (const service of services) assert.equal(service.packages.length, counts[service.slug]);
    const combined = services.find(service => service.slug === 'ai');
    assert.deepEqual(Array.from(combined.packages, offer => offer.id), ['integration', 'customer-assistant', 'shop-assistant', 'ai-readiness']);
    assert.notEqual(combined.packages[0].model, combined.packages[1].model);
    assert.equal(combined.packages[1].model, combined.packages[2].model);
    for (const offer of combined.packages.slice(0, 3)) {
      // User: "Cere oferta (poti scrie sub -- oferta se face in functie de complexitate)".
      assert.equal(offer.from, locale === 'ro' ? 'Cere ofertă' : 'Request a quote');
      assert.equal(offerPrice(offer.from), undefined);
    }
    assert.equal(services.some(service => service.slug === 'infrastructura'), false);
    assert.doesNotMatch(JSON.stringify(combined), /document-processing|automation-agent|ai-assessment|ai-feature|\bvoice\b|\bvocal\b/i);
  }
});

test('Portfolio service references point to categories still available after the merge', () => {
  for (const [locale, cases] of [['ro', CASES], ['en', CASES_EN]]) {
    for (const project of cases) {
      for (const slug of project.services) assert.ok(getServiceBySlug(locale, slug), project.slug + ': ' + slug);
    }
  }
});

test('Structured offers parse public EUR prices and omit unpriced quotes', () => {
  assert.equal(offerPrice('€4.500'), '4500');
  assert.equal(offerPrice('€4,500'), '4500');
  assert.equal(offerPrice('€500 / lună'), '500');
  assert.equal(offerPrice('Cere ofertă'), undefined);
  assert.equal(offerPrice('Request a quote'), undefined);
  assert.equal(offerPrice(''), undefined);
});

test('Dani attribution includes IT Custom and FlotaPro without altering his quote', () => {
  for (const locale of ['ro', 'en']) {
    const review = REVIEWS[locale].find(item => item.name === 'Dani N.');
    assert.match(review.role, /IT Custom/);
    assert.match(review.role, /FlotaPro/);
  }
});

test('Category state resolves valid URLs and falls back safely for unknown categories', () => {
  for (const [index, service] of SERVICES.entries()) assert.equal(solutionIndex(SERVICES, service.slug), index);
  assert.equal(solutionIndex(SERVICES, null), 0);
  assert.equal(solutionIndex(SERVICES, 'unknown'), 0);
  assert.equal(solutionIndex([], 'produse'), 0);
});

test('Selection replaces the category while preserving locale, other query parameters and hash', () => {
  assert.equal(solutionUrl('/servicii', '', '', 'produse'), '/servicii?solutie=produse');
  assert.equal(solutionUrl('/en/servicii', 'source=mail&solutie=ai', '#oferte', 'infrastructura'), '/en/servicii?source=mail&solutie=infrastructura#oferte');
  assert.equal(solutionUrl('/servicii', 'source=a%26b', '', 'consultanta'), '/servicii?source=a%26b&solutie=consultanta');
});

const { orderedProjects, homeProjects, projectAnchor } = loadTs('src/lib/project-selection.ts');

test('Portfolio retains all six projects and the approved leading order in both languages', () => {
  for (const cases of [CASES, CASES_EN]) {
    const ordered = orderedProjects(cases);
    assert.deepEqual(Array.from(ordered.slice(0, 4), item => item.slug),
      ['meridian-transconstruct', 'detalia', 'seminarul-teologic-filadelfia', 'flotapro']);
    assert.equal(ordered.length, cases.length);
    assert.equal(new Set(ordered.map(item => item.slug)).size, cases.length);
  }
  const future = { slug: 'future-project' };
  assert.equal(orderedProjects([...CASES, future]).at(-1), future);
});

test('Home highlights Detalia, the Seminary and Meridian with their real localized data', () => {
  // User: „mai adaugă și Meridian tot în Acasă”; păstrăm Detalia și Seminarul.
  for (const cases of [CASES, CASES_EN]) {
    const highlights = homeProjects(cases);
    assert.deepEqual(Array.from(highlights, item => item.slug), ['detalia', 'seminarul-teologic-filadelfia', 'meridian-transconstruct']);
    for (const project of highlights) assert.equal(project, cases.find(item => item.slug === project.slug));
    assert.equal(highlights[1].results.length, 0);
  }
  assert.equal(homeProjects([]).length, 0);
});

test('Portfolio detail anchors are unique and language independent', () => {
  assert.equal(projectAnchor('seminarul-teologic-filadelfia'), 'proiect-seminar');
  const anchors = Array.from(CASES, project => projectAnchor(project.slug));
  assert.equal(new Set(anchors).size, CASES.length);
  assert.deepEqual(anchors, Array.from(CASES_EN, project => projectAnchor(project.slug)));
});


test('Process retains the approved demo cadence and free support scope', () => {
  // User: „demo-uri cam la 2 saptamani ... un an gratis suport”.
  // Scope approved: „Ajutor la utilizare și remedierea erorilor produsului livrat”.
  const development = STEPS.find(step => step.n === '03');
  const support = STEPS.find(step => step.n === '06');
  assert.match(development.desc, /aproximativ două săptămâni/);
  assert.match(support.desc, /un an de suport gratuit/);
  assert.match(support.desc, /utilizare și remedierea erorilor produsului livrat/);
  assert.match(support.desc, /Funcționalitățile noi .* se stabilesc separat/);
  assert.ok(support.deliver.includes('Un an de suport gratuit'));
});

test('Filadelfia church and seminary are explained as the same returning client', () => {
  // User: church site first, then the satisfied client returned for the Seminary portal.
  const ro = REVIEWS.ro.find(review => review.name === 'Biserica Filadelfia Petroșani');
  const en = REVIEWS.en.find(review => review.name === ro.name);
  assert.match(ro.role, /bisericii.*Seminarului/);
  assert.match(ro.context, /mai întâi.*Bisericii.*din nou.*Seminarului/);
  assert.match(en.context, /first.*website.*returned.*Seminary/);
  assert.match(ro.quote, /O experiență foarte bună/);
});

test('Cookie and privacy policies match the implemented consent (version, keys, 12-month renewal)', () => {
  const consent = loadTs('src/lib/consent.ts');
  const { A11Y_KEY } = loadTs('src/lib/accessibility.ts');
  const table = fs.readFileSync('src/components/sections/LegalContent.tsx', 'utf8');
  assert.equal(consent.CONSENT_MAX_AGE_MS, 365 * 24 * 60 * 60 * 1000);
  for (const key of ['NEXT_LOCALE', A11Y_KEY, consent.CONSENT_KEY, '__va_attribution', 'Vercel Speed Insights', 'cf_clearance', '__cf_bm']) assert.ok(table.includes(key), key);
  for (const locale of ['ro', 'en']) {
    const cookies = LEGAL[locale].cookies.sections.map(section => section.text).join(' ');
    const privacy = LEGAL[locale].privacy.sections.map(section => section.text).join(' ');
    for (const text of [cookies, privacy]) assert.ok(text.includes(consent.CONSENT_POLICY_VERSION), locale);
    for (const key of ['NEXT_LOCALE', A11Y_KEY, consent.CONSENT_KEY, '__va_attribution', 'Speed Insights', 'Web Analytics', '219/2026', '12', 'cf_clearance', '__cf_bm', 'challenge-platform']) assert.ok(cookies.includes(key), `${locale}: ${key}`);
    assert.match(privacy, /ANSPDCP/);
    assert.doesNotMatch(cookies, /Doar esențiale|Essential only/);
  }
});

const { LANDINGS, RECOMMENDED } = loadTs('src/data/landings.ts');
const { CONNECT, CONNECT_SLUG } = loadTs('src/data/connect.ts');
const read = file => fs.readFileSync(file, 'utf8');

test('RO landing pages reuse existing offers and real portfolio projects, without their own prices', () => {
  assert.deepEqual(Array.from(LANDINGS, l => l.slug).sort(), ['integrari-api', 'mentenanta-suport', 'software-custom']);
  for (const landing of LANDINGS) {
    assert.equal(getServiceBySlug('ro', landing.slug), undefined, 'landing slug must not shadow a service');
    assert.ok(getServiceBySlug('ro', landing.hub), landing.slug + ' hub');
    for (const { service, pkg } of landing.offers) assert.ok(getServiceBySlug('ro', service).packages.some(p => p.id === pkg), `${service}#${pkg}`);
    for (const slug of landing.cases) assert.ok(CASES.some(c => c.slug === slug), slug);
    assert.ok(landing.problems.length && landing.scenarios.length && landing.deliverables.length && landing.faq.length);
    assert.ok(!('price' in landing) && !('packages' in landing));
  }
});

test('SEO titles and descriptions are unique across service and landing pages', () => {
  const pages = [...SERVICES, ...SERVICES_EN, ...LANDINGS, CONNECT.ro, CONNECT.en];
  for (const field of ['title', 'description']) {
    const values = pages.map(p => p.seo[field]);
    assert.equal(new Set(values).size, values.length, field);
    assert.ok(values.every(v => v.length > 20 && v.length <= (field === 'title' ? 60 : 160)), field + ' length');
  }
});

test('Recommended packages exist in that language and point to another service', () => {
  for (const [locale, map] of Object.entries(RECOMMENDED)) {
    for (const [from, items] of Object.entries(map)) {
      assert.equal(items.length, 3, from);
      for (const { service, pkg, tag, reason } of items) {
        assert.notEqual(service, from, from);
        assert.ok(getServiceBySlug(locale, service)?.packages.some(p => p.id === pkg), `${locale}:${from}->${service}#${pkg}`);
        assert.ok(tag && reason, `${locale}:${from}->${pkg} copy`);
      }
    }
  }
});

test('ACL Connect keeps the owner decisions and matches between RO and EN', () => {
  assert.equal(CONNECT_SLUG, 'connect');
  assert.ok(!SERVICES.some(service => service.slug === CONNECT_SLUG), 'Connect stays outside the 3 categories');
  for (const key of ['processes', 'includes', 'excludes', 'steps', 'faq']) assert.equal(CONNECT.ro[key].length, CONNECT.en[key].length, key);
  assert.equal(CONNECT.ro.processes.length, 4);
  for (const c of [CONNECT.ro, CONNECT.en]) {
    assert.doesNotMatch(c.price, /€|\d/, 'no amount shown');
    assert.match(c.term, /^3-4 /);
    assert.match(c.limit, /\b3\b/);
    for (const process of c.processes) assert.equal(process.steps.length, 3, process.title);
  }
  assert.ok(read('src/app/sitemap.ts').includes('bilingualEntry(`/servicii/${CONNECT_SLUG}`'));
  assert.ok(read('src/components/layout/Footer.tsx').includes("'/servicii/connect'"));
});

test('Package links: integration goes to ACL Connect, priced to its card, quotes to the form', () => {
  const { packageHref } = loadTs('src/lib/offer.ts');
  const ai = getServiceBySlug('ro', 'ai').packages;
  assert.equal(packageHref('ai', ai.find(p => p.id === 'integration')), '/servicii/connect');
  assert.equal(packageHref('ai', ai.find(p => p.id === 'customer-assistant')), '/#contact');
  assert.equal(packageHref('produse', { id: 'app-web', from: '€3.500' }), '/servicii/produse#app-web');
});

test('Legal pages are noindex and left out of the sitemap; home snippet fits Google limits', () => {
  for (const page of ['cookies', 'termeni', 'politica-confidentialitate']) {
    assert.ok(read(`src/app/[locale]/${page}/page.tsx`).includes('robots: LEGAL_ROBOTS'), page);
  }
  assert.match(read('src/lib/seo.ts'), /LEGAL_ROBOTS[^=]*= \{ index: false, follow: true \}/);
  const sitemap = read('src/app/sitemap.ts');
  for (const path of ['/cookies', '/termeni', '/politica-confidentialitate']) assert.ok(!sitemap.includes(`'${path}'`), path);
  const home = read('src/app/[locale]/page.tsx');
  for (const [, field, value] of home.matchAll(/(title|description): '([^']+)',\n/g)) {
    assert.ok(value.length <= (field === 'title' ? 60 : 160), `${field}: ${value.length}`);
  }
  assert.ok(home.includes('https://maps.google.com/?cid=8923279300927910444'));
});

test('Footer links to every RO landing page', () => {
  const footer = read('src/components/layout/Footer.tsx');
  for (const landing of LANDINGS) assert.ok(footer.includes(`'/servicii/${landing.slug}'`), landing.slug);
});

test('Landing slugs are served in RO, redirected in EN, and other historical redirects stay', () => {
  const config = read('next.config.ts');
  for (const slug of ['software-custom', 'integrari-api', 'mentenanta-suport']) {
    assert.ok(!config.includes(`source: '/servicii/${slug}'`), slug + ' must not redirect in RO');
  }
  assert.match(config, /\{ from: 'integrari-api', to: 'ai' \}[\s\S]*source: `\/en\/servicii\/\$\{from\}`/);
  assert.match(config, /source: '\/servicii\/aplicatii-web', destination: '\/servicii\/software-custom'/);
  for (const old of ['aplicatii-mobile', 'ai-ml', 'cloud-devops', 'consultanta-it']) assert.ok(config.includes(`from: '${old}'`), old);
  assert.match(config, /source: '\/ro\/:path\*', destination: '\/:path\*', permanent: true/);
  const sitemap = read('src/app/sitemap.ts');
  assert.match(sitemap, /LANDINGS\.map/);
});

test('Structured data no longer emits FAQPage and home declares one ProfessionalService', () => {
  assert.ok(!read('src/app/[locale]/servicii/[slug]/page.tsx').includes('FAQPage'));
  const home = read('src/app/[locale]/page.tsx');
  assert.ok(home.includes("'@type': 'ProfessionalService'") && !home.includes("'@type': 'LocalBusiness'"));
  assert.ok(home.includes('linkedin.com/company/acl-smartsoftware'));
});

test('Contact form offers a small-budget option and analytics events carry no form data', () => {
  const contact = read('src/components/sections/Contact.tsx');
  assert.ok(contact.includes("'Sub 1.200 €'") && contact.includes("'Under €1,200'"));
  assert.match(contact, /track\('contact_success', \{ locale \}\)/);
  const clicks = read('src/components/layout/TrackContactClicks.tsx');
  assert.ok(!/track\([^)]*href/.test(clicks), 'href must not be sent');
  assert.ok(read('src/components/layout/ConsentAnalytics.tsx').includes("allowed.includes('analytics') && <><Analytics"));
});

test('Commercial headings, home/default titles and the share image stay geographically neutral', () => {
  // Decizie proprietar (2026-12-06): orașul/regiunea apar doar în date factuale (adresă, JSON-LD,
  // portofoliu, recenzii, legal), nu în Hero, titluri comerciale sau imaginea de share.
  const geo = /Petro[sș]ani|Valea Jiului|Hunedoara/i;
  const block = (file, start, end) => { const s = read(file); return s.slice(s.indexOf(start), s.indexOf(end, s.indexOf(start))); };
  const sources = {
    hero: read('src/components/sections/Hero.tsx'),
    pageHero: read('src/components/sections/PageHero.tsx'),
    shareImage: read('src/app/[locale]/opengraph-image.tsx'),
    homeMeta: block('src/app/[locale]/page.tsx', 'const HOME_META', '};'),
    layoutMeta: block('src/app/[locale]/layout.tsx', 'const LAYOUT_METADATA', '};'),
  };
  for (const [name, source] of Object.entries(sources)) assert.ok(!geo.test(source), `${name} contains a geographic name`);
  for (const service of [...SERVICES, ...SERVICES_EN]) {
    assert.ok(!geo.test(`${service.title} ${service.tagline}`), `${service.slug} heading contains a geographic name`);
    for (const offer of service.packages) assert.ok(!geo.test(offer.name ?? ''), `${offer.id} name contains a geographic name`);
  }
  const home = read('src/app/[locale]/page.tsx');
  assert.ok(home.includes("'Județul Hunedoara'") && home.includes("addressLocality: 'Petroșani'"), 'geography stays in structured data');
});

test('Solutions are grouped by client need and the two assessments keep the approved prices', () => {
  // User (2026-12-06): pagina Soluții „pare la grămadă”; grupuri pe situația clientului, fără banner ACL Connect separat.
  const needs = { ro: ['Vrei mai puțină muncă manuală', 'Construiești ceva nou', 'Ai deja o aplicație'], en: ['You want less manual work', 'You are building something new', 'You already have an application'] };
  for (const [locale, services] of [['ro', SERVICES], ['en', SERVICES_EN]]) {
    assert.deepEqual(Array.from(services, service => service.need), needs[locale]);
    const offers = services.flatMap(service => service.packages);
    assert.equal(numeric(offers.find(offer => offer.id === 'ai-readiness').from), 800);
    assert.equal(numeric(offers.find(offer => offer.id === 'modernization').from), 1500);
    assert.match(offers.find(offer => offer.id === 'security-audit').includes.join(' '), locale === 'ro' ? /Review de cod/ : /Code review/);
    assert.equal(services.find(service => service.slug === 'consultanta').packages[0].id, 'security-audit', 'audit stays first: the detail hero reads packages[0]');
  }
  const page = read('src/app/[locale]/servicii/page.tsx');
  assert.ok(!page.includes('ConnectFeature'), 'no separate ACL Connect banner on /servicii');
  // User (2026-12-06): „Da, centrat” — un singur hero centrat pentru paginile interioare.
  assert.ok(page.includes('<PageHero') && !page.includes('services-hero'), '/servicii uses the shared PageHero');
  for (const p of ['despre-noi', 'portofoliu', 'termeni', 'cookies', 'politica-confidentialitate']) assert.ok(read(`src/app/[locale]/${p}/page.tsx`).includes('<PageHero'), p);
  assert.ok(!read('src/components/sections/PageHero.tsx').includes('centered'), 'no second hero layout');
  assert.ok(read('src/components/sections/ServicesExplorer.tsx').includes('<h2>{service.need}</h2>'));
});
