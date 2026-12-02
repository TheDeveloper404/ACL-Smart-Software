import { notFound } from 'next/navigation';
import { offerPrice } from '@/lib/offer';
import { Link } from '@/i18n/navigation';
import type { ReactNode } from 'react';
import { SERVICES, getCases, getServiceBySlug } from '@/data';
import ContactStrip from '@/components/sections/ContactStrip';
import FaqAccordion from './FaqAccordion';
import LandingPage from './LandingPage';
import RelatedServices from '@/components/sections/RelatedServices';
import { LANDINGS, LANDING_BY_SLUG } from '@/data/landings';
import AuditCoverage from '@/components/sections/AuditCoverage';
import { FlowStrip, IntegrationCatalog, StackCatalog, type FlowStep } from '@/components/sections/Integrations';
import MotionSurface from '@/components/ui/MotionSurface';
import FlowTabs from '@/components/ui/FlowTabs';
import GlyphField from '@/components/ui/GlyphField';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';
import JsonLd from '@/components/seo/JsonLd';
import { BASE, ORG_ID, ORGANIZATION_NODE, breadcrumbJsonLd, localeAlternates, localePath, socialMetadata } from '@/lib/seo';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

const TITLE_DISPLAY: Record<string, Record<string, ReactNode>> = {
  ro: {
    'produse':        <>Site-uri, portaluri <em>și SaaS</em></>,
    'ai':             <>Integrări API <em>și asistenți AI</em></>,
    'consultanta':    <>Consultanță, audit <em>și mentenanță</em></>,
  },
  en: {
    'produse':        <>Websites, portals <em>and SaaS</em></>,
    'ai':             <>API integrations <em>and AI assistants</em></>,
    'consultanta':    <>Consultation, audit <em>and maintenance</em></>,
  },
};

const COPY = {
  ro: {
    back: '← Soluții', startingPrice: 'Preț de pornire', timeline: 'Durată estimată', model: 'Colaborare', term: 'Estimare',
    cta: 'Discutăm proiectul →', pkgCta: 'Cere ofertă', build: 'Cu ce', buildEm: 'construim', flows: 'Cum arată', flowsEm: 'în practică',
    faq: 'Întrebări', faqEm: 'frecvente', area: 'România',
    packages: 'Pachete', packagesEm: 'și livrabile', from: 'de la',
    quoteNote: 'Prețul se stabilește în funcție de complexitate, după ce clarificăm câteva detalii.',
    quoteCta: 'Discutăm detaliile', compareCaption: 'Comparația pachetelor', included: 'Inclus', notIncluded: 'Nu este inclus',
  },
  en: {
    back: '← Solutions', startingPrice: 'Starting price', timeline: 'Timeline', model: 'Model', term: 'Term',
    cta: 'Let’s talk about your project →', pkgCta: 'Request a quote', build: 'What we', buildEm: 'build with', flows: 'How it works', flowsEm: 'in practice',
    faq: 'Frequently asked', faqEm: 'questions', area: 'Romania',
    packages: 'Packages', packagesEm: '& deliverables', from: 'from',
    quoteNote: 'The price depends on complexity and is set once we clarify a few details.',
    quoteCta: 'Let’s discuss the details', compareCaption: 'Package comparison', included: 'Included', notIncluded: 'Not included',
  },
};

// Comparația pachetelor de produse, derivată din ce include fiecare (aprobată de proprietar).
const COMPARE_IDS = ['website', 'app-web', 'mvp-saas', 'product-mvp'];
const COMPARE_ROWS: Record<string, { label: string; values: boolean[] }[]> = {
  ro: [
    { label: 'Design pe identitatea ta, pentru mobil', values: [true, true, true, true] },
    { label: 'Formular de contact și SEO tehnic', values: [true, false, false, false] },
    { label: 'Conturi și roluri pentru utilizatori', values: [false, true, true, true] },
    { label: 'Fluxuri și integrări din ofertă', values: [false, true, true, false] },
    { label: 'Abonamente și plăți online', values: [false, false, true, false] },
    { label: 'Panou de administrare', values: [false, true, true, false] },
    { label: 'Lansare pe domeniul tău, cu acces la cod', values: [true, true, true, true] },
  ],
  en: [
    { label: 'Design built on your identity, for mobile', values: [true, true, true, true] },
    { label: 'Contact form and technical SEO', values: [true, false, false, false] },
    { label: 'User accounts and roles', values: [false, true, true, true] },
    { label: 'Workflows and integrations from the quote', values: [false, true, true, false] },
    { label: 'Subscriptions and online payments', values: [false, false, true, false] },
    { label: 'Admin panel', values: [false, true, true, false] },
    { label: 'Launch on your domain, with code access', values: [true, true, true, true] },
  ],
};

// Câte trei exemple concrete per categorie, în locul descrierilor generale.
const DETAIL_FLOWS: Record<string, Record<string, { title: string; steps: FlowStep[] }[]>> = {
  ro: {
    ai: [
      { title: 'De la plată la factură', steps: [{ tool: 'Stripe', text: 'Plata e confirmată în site' }, { tool: 'SmartBill', text: 'Factura se emite automat' }, { tool: 'Email', text: 'Factura ajunge la client' }] },
      { title: 'De la mesaj la programare', steps: [{ tool: 'WhatsApp', text: '„Aș vrea o programare vineri”' }, { tool: 'AI', text: 'Află serviciul și ora potrivită' }, { tool: 'Google Calendar', text: 'Programarea e salvată' }] },
      { title: 'Ajutor direct în magazin', steps: [{ tool: 'WooCommerce', text: '„Caut un cadou până în 200 lei”' }, { tool: 'AI', text: 'Caută în catalog și în stoc' }, { tool: 'Răspuns', text: 'Produse recomandate, cu link de comandă' }] },
    ],
    produse: [
      { title: 'Site de prezentare', steps: [{ tool: 'Google', text: 'Clientul te găsește' }, { tool: 'Site', text: 'Vede ce faci, pe telefon sau desktop' }, { tool: 'Formular', text: 'Cererea lui ajunge pe email' }] },
      { title: 'Portal pentru utilizatori', steps: [{ tool: 'Cont', text: 'Utilizatorul se autentifică' }, { tool: 'Cerere', text: 'Trimite o cerere sau un document' }, { tool: 'Admin', text: 'Echipa o vede și răspunde' }] },
      { title: 'Produs SaaS', steps: [{ tool: 'Înregistrare', text: 'Clientul își face cont' }, { tool: 'Stripe', text: 'Plătește abonamentul' }, { tool: 'Acces', text: 'Folosește produsul imediat' }] },
    ],
    consultanta: [
      { title: 'Audit de securitate', steps: [{ tool: 'Perimetru', text: 'Stabilim ce verificăm' }, { tool: 'OWASP', text: 'Testăm autentificarea, accesul și datele' }, { tool: 'Raport', text: 'Probleme cu dovezi și priorități' }] },
      { title: 'Mentenanță', steps: [{ tool: 'Actualizări', text: 'Verificări periodice' }, { tool: 'Erori', text: 'Remediate în limita pachetului' }, { tool: 'Progres', text: 'Știi ce s-a făcut' }] },
      { title: 'Consultanță', steps: [{ tool: 'Obiective', text: 'Utilizatori, buget, priorități' }, { tool: 'Analiză', text: 'Ideea sau aplicația existentă' }, { tool: 'Plan', text: 'Ce construim și în ce ordine' }] },
    ],
  },
  en: {
    ai: [
      { title: 'From payment to invoice', steps: [{ tool: 'Stripe', text: 'Payment confirmed on the website' }, { tool: 'SmartBill', text: 'Invoice issued automatically' }, { tool: 'Email', text: 'The invoice reaches the customer' }] },
      { title: 'From message to appointment', steps: [{ tool: 'WhatsApp', text: '“I’d like an appointment on Friday”' }, { tool: 'AI', text: 'Finds the right service and time' }, { tool: 'Google Calendar', text: 'The appointment is saved' }] },
      { title: 'Help inside your store', steps: [{ tool: 'WooCommerce', text: '“Looking for a gift under €40”' }, { tool: 'AI', text: 'Searches the catalog and stock' }, { tool: 'Reply', text: 'Recommended products, with an order link' }] },
    ],
    produse: [
      { title: 'Company website', steps: [{ tool: 'Google', text: 'A customer finds you' }, { tool: 'Website', text: 'Sees what you do, on mobile or desktop' }, { tool: 'Form', text: 'Their request reaches your email' }] },
      { title: 'User portal', steps: [{ tool: 'Account', text: 'The user signs in' }, { tool: 'Request', text: 'Sends a request or a document' }, { tool: 'Admin', text: 'Your team sees it and replies' }] },
      { title: 'SaaS product', steps: [{ tool: 'Sign-up', text: 'The customer creates an account' }, { tool: 'Stripe', text: 'Pays the subscription' }, { tool: 'Access', text: 'Uses the product right away' }] },
    ],
    consultanta: [
      { title: 'Security audit', steps: [{ tool: 'Scope', text: 'We agree what to check' }, { tool: 'OWASP', text: 'We test authentication, access and data' }, { tool: 'Report', text: 'Issues with evidence and priorities' }] },
      { title: 'Maintenance', steps: [{ tool: 'Updates', text: 'Periodic checks' }, { tool: 'Bugs', text: 'Fixed within the package' }, { tool: 'Progress', text: 'You know what was done' }] },
      { title: 'Consultation', steps: [{ tool: 'Goals', text: 'Users, budget, priorities' }, { tool: 'Review', text: 'The idea or existing application' }, { tool: 'Plan', text: 'What to build, and in what order' }] },
    ],
  },
};

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return [...SERVICES, ...LANDINGS].map((s) => ({ slug: s.slug }));
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const landing = locale === 'ro' ? LANDING_BY_SLUG[slug] : undefined;
  if (landing) return {
    title: { absolute: `${landing.seo.title} | ACL Smart Software` },
    description: landing.seo.description,
    alternates: localeAlternates(`/servicii/${slug}`, locale, { enAvailable: false }),
    ...socialMetadata(locale, `${landing.seo.title} — ACL Smart Software`, landing.seo.description, `/servicii/${slug}`),
  };
  const svc = getServiceBySlug(locale, slug);
  if (!svc) return {};
  return {
    title: { absolute: `${svc.seo.title} | ACL Smart Software` },
    description: svc.seo.description,
    alternates: localeAlternates(`/servicii/${slug}`, locale),
    ...socialMetadata(locale, `${svc.seo.title} — ACL Smart Software`, svc.seo.description, `/servicii/${slug}`),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  // Landing-urile sunt doar RO; /en/servicii/<landing> e redirecționat în next.config.ts.
  const landing = locale === 'ro' ? LANDING_BY_SLUG[slug] : undefined;
  if (landing) return <LandingPage landing={landing} />;
  const svc = getServiceBySlug(locale, slug);
  if (!svc) notFound();
  const copy = COPY[locale as keyof typeof COPY] ?? COPY.ro;
  const titleDisplay = TITLE_DISPLAY[locale] ?? TITLE_DISPLAY.ro;
  const en = locale === 'en';
  const flows = (en ? DETAIL_FLOWS.en : DETAIL_FLOWS.ro)[slug] ?? [];
  const compareRows = slug === 'produse' ? (en ? COMPARE_ROWS.en : COMPARE_ROWS.ro) : null;

  const url = `${BASE}${localePath(locale, `/servicii/${slug}`)}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: svc.title,
        description: svc.longDesc,
        url,
        serviceType: svc.title,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: copy.area },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: url,
        },
        // Pachetele productizate, expuse ca OfferCatalog — pot apărea cu preț în SERP.
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: svc.title,
          itemListElement: svc.packages.map((pkg) => ({
            '@type': 'Offer',
            name: pkg.name,
            description: pkg.deliverable,
            ...(offerPrice(pkg.from) ? { priceCurrency: 'EUR', price: offerPrice(pkg.from) } : {}),
            url: `${url}#${pkg.id}`,
          })),
        },
      },
      breadcrumbJsonLd([
        { name: locale === 'en' ? 'Home' : 'Acasă', path: localePath(locale, '/') },
        { name: locale === 'en' ? 'Solutions' : 'Soluții', path: localePath(locale, '/servicii') },
        { name: svc.title, path: localePath(locale, `/servicii/${slug}`) },
      ]),
    ],
  };

  return (
    <div className="service-detail-page svc-compact">
      <JsonLd data={jsonLd} />
      <header className={`svc-detail-hero${slug === 'consultanta' ? ' audit-hero' : ''}`}>
        <div className="grid-bg" aria-hidden="true" />
        <GlyphField />
        <div className="wrap">
          <Link href={`/servicii#solution-${svc.slug}`} className="svc-back">{copy.back}</Link>
          <div className="svc-hero-grid">
            <div>
              <h1 className="svc-hero-title">
                {titleDisplay[svc.slug] ?? svc.title}
              </h1>
              <p className="svc-hero-tagline">{svc.tagline}</p>
              <p className="svc-hero-desc">{svc.longDesc}</p>
            </div>
            <div className="svc-pricing-card">
              <div className="from">{slug === 'ai' ? (en ? 'Implementation' : 'Implementare') : slug === 'consultanta' ? (en ? 'Security audit from' : 'Audit de securitate de la') : copy.startingPrice}</div>
              <div className="price">{slug === 'consultanta' ? svc.packages[0].from : svc.pricing.from}</div>
              {slug !== 'ai' && <div className="meta">
                <div className="meta-row">
                  <span className="k">{copy.timeline}</span>
                  <span className="v">{slug === 'consultanta' ? svc.packages[0].duration : svc.timeline}</span>
                </div>
                <div className="meta-row">
                  <span className="k">{copy.model}</span>
                  <span className="v">{slug === 'consultanta' ? svc.packages[0].model : svc.pricing.model}</span>
                </div>
                <div className="meta-row">
                  <span className="k">{copy.term}</span>
                  <span className="v">{slug === 'consultanta' ? (locale === 'en' ? 'Agreed scope' : 'Perimetru agreat') : svc.pricing.duration}</span>
                </div>
              </div>}
              <Link href="/#contact" className="cta" data-track="service_cta" data-service={slug}>
                {copy.cta}
              </Link>
              <p className="svc-price-note">{slug === 'ai' ? copy.quoteNote : en ? 'Indicative starting price. Final scope and recurring costs are agreed separately.' : 'Preț de pornire orientativ. Scopul final și costurile recurente se stabilesc separat.'}</p>
            </div>
          </div>
        </div>
      </header>

      {slug === 'consultanta' && <AuditCoverage locale={locale} />}



      <section className="svc-section">
        <div className="wrap">
          <div className="svc-section-head">
            <div className="idx">01</div>
            <h2>{slug === 'ai' ? (en ? 'Three services.' : 'Trei servicii.') : copy.packages} <em>{slug === 'ai' ? (en ? 'Clear deliverables.' : 'Livrabile clare.') : copy.packagesEm}</em></h2>
          </div>
          <div className="pkg-grid" data-count={svc.packages.length}>
            {svc.packages.map((pkg) => {
              const column = compareRows ? COMPARE_IDS.indexOf(pkg.id) : -1;
              return <article className="pkg-card rise" id={pkg.id} key={pkg.id}>
                <p className="pkg-model">{pkg.model}</p>
                <h3>{pkg.name}</h3>
                <p className="pkg-deliverable">{pkg.deliverable}</p>
                <div className="pkg-price">{offerPrice(pkg.from) && <span className="pkg-from">{copy.from}</span>} {pkg.from}</div>
                <p className="pkg-duration">{offerPrice(pkg.from) ? pkg.duration : copy.quoteNote}</p>
                {compareRows
                  ? <ul className="pkg-includes pkg-compare-list">{compareRows.filter(row => row.values[column]).map(row => <li key={row.label}>{row.label}</li>)}</ul>
                  : <ul className="pkg-includes">{pkg.includes.map((it) => <li key={it}>{it}</li>)}</ul>}
                {!compareRows && <p className="pkg-price-scope">{pkg.priceNote}</p>}
                <Link href="/#contact" className="pkg-cta" data-track="service_cta" data-service={slug}>{offerPrice(pkg.from) ? copy.pkgCta : copy.quoteCta} <span aria-hidden="true">→</span></Link>
              </article>;
            })}
          </div>
          {compareRows && <div className="pkg-compare-wrap">
            <table className="pkg-compare">
              <caption className="visually-hidden">{copy.compareCaption}</caption>
              <thead><tr>
                <td />
                {COMPARE_IDS.map(id => svc.packages.find(pkg => pkg.id === id)).map(pkg => pkg && <th scope="col" key={pkg.id}>
                  <a href={'#' + pkg.id}>{pkg.name}</a>
                  <span>{offerPrice(pkg.from) ? `${copy.from} ${pkg.from}` : pkg.from}</span>
                </th>)}
              </tr></thead>
              <tbody>{compareRows.map(row => <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((included, i) => <td key={COMPARE_IDS[i]}>
                  {included ? <CheckIcon size={20} weight="bold" aria-hidden="true" /> : <span aria-hidden="true">—</span>}
                  <span className="visually-hidden">{included ? copy.included : copy.notIncluded}</span>
                </td>)}
              </tr>)}</tbody>
            </table>
            <p className="pkg-compare-note">{svc.packages.map(pkg => pkg.priceNote).join(' ')}</p>
          </div>}
        </div>
      </section>

      {slug === 'ai' && <section className="svc-section integration-explainer" aria-labelledby="integration-explainer-title"><div className="wrap">
        <div className="svc-section-head"><div className="idx">02</div><h2 id="integration-explainer-title">{en ? 'What we' : 'Cu ce'} <em>{en ? 'connect' : 'ne integrăm'}</em></h2></div>
        <IntegrationCatalog locale={locale} />
        <MotionSurface className="integration-examples"><FlowTabs titles={flows.map(flow => flow.title)} label={en ? 'Examples' : 'Exemple'}>
          {flows.map(flow => <FlowStrip key={flow.title} steps={flow.steps} label={flow.title} />)}
        </FlowTabs></MotionSurface>
      </div></section>}

      {slug === 'produse' && <section className="svc-section" aria-labelledby="stack-title"><div className="wrap">
        <div className="svc-section-head"><div className="idx">02</div><h2 id="stack-title">{copy.build} <em>{copy.buildEm}</em></h2></div>
        <StackCatalog locale={locale} />
      </div></section>}

      {slug !== 'ai' && <section className="svc-section" aria-labelledby="flows-title"><div className="wrap">
        <div className="svc-section-head"><div className="idx">{slug === 'produse' ? '03' : '02'}</div><h2 id="flows-title">{copy.flows} <em>{copy.flowsEm}</em></h2></div>
        <MotionSurface className="integration-examples"><FlowTabs titles={flows.map(flow => flow.title)} label={en ? 'Examples' : 'Exemple'}>
          {flows.map(flow => <FlowStrip key={flow.title} steps={flow.steps} label={flow.title} />)}
        </FlowTabs></MotionSurface>
      </div></section>}

      {slug === 'ai' && <section className="svc-section" aria-labelledby="integration-projects-title"><div className="wrap">
        <div className="svc-section-head"><div className="idx">03</div><h2 id="integration-projects-title">{en ? 'Integrations from' : 'Integrări din'} <em>{en ? 'our portfolio' : 'portofoliul nostru'}</em></h2></div>
        <div className="integration-projects">{getCases(locale).filter(project => ['flotapro', 'itcustom'].includes(project.slug)).map(project => <article key={project.slug}>
          <p className="eyebrow">{project.label}</p><h3>{project.title}</h3><p>{project.desc}</p>
          <Link href={`/portofoliu#proiect-${project.slug}`} className="text-link">{en ? 'View the project' : 'Vezi proiectul'} →</Link>
        </article>)}</div>
      </div></section>}

      <section className="svc-section">
        <div className="wrap">
          <div className="svc-section-head">
            <div className="idx">04</div>
            <h2>{copy.faq} <em>{copy.faqEm}</em></h2>
          </div>
          <FaqAccordion items={svc.faq} />
        </div>
      </section>

      <RelatedServices locale={locale} slug={slug} />
      <ContactStrip />
    </div>
  );
}
