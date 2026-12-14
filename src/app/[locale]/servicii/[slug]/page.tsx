import { notFound } from 'next/navigation';
import { offerPrice, offerPriceFields, packageHref, packagePage, packageTitle } from '@/lib/offer';
import { Link } from '@/i18n/navigation';
import type { ReactNode } from 'react';
import { SERVICES, getServiceBySlug, getSteps } from '@/data';
import Contact from '@/components/sections/Contact';
import QuoteButton from '@/components/ui/QuoteButton';
import PackageHighlight from './PackageHighlight';
import LandingPage from './LandingPage';
import ConnectPage from './ConnectPage';
import { CONNECT, CONNECT_SLUG } from '@/data/connect';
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
    back: '← Soluții', startingPrice: 'Începând de la', timeline: 'Durată estimată', model: 'Colaborare', term: 'Estimare',
    cta: 'Discutăm proiectul →', pkgCta: 'Cere ofertă', build: 'Cu ce', buildEm: 'construim',
    area: 'România',
    packages: 'Pachete', packagesEm: 'și livrabile', from: 'începând de la',
    quoteNote: 'Prețul se stabilește în funcție de complexitate, după ce clarificăm câteva detalii.',
    compareCaption: 'Comparația pachetelor', included: 'Inclus', notIncluded: 'Nu este inclus',
  },
  en: {
    back: '← Solutions', startingPrice: 'Starting from', timeline: 'Timeline', model: 'Model', term: 'Term',
    cta: 'Let’s talk about your project →', pkgCta: 'Request a quote', build: 'What we', buildEm: 'build with',
    area: 'Romania',
    packages: 'Packages', packagesEm: '& deliverables', from: 'starting from',
    quoteNote: 'The price depends on complexity and is set once we clarify a few details.',
    compareCaption: 'Package comparison', included: 'Included', notIncluded: 'Not included',
  },
};

// Comparația pachetelor de produse, derivată din ce include fiecare (aprobată de proprietar).
const COMPARE_IDS = ['website', 'online-store', 'app-web', 'mvp-saas', 'product-mvp'];
const COMPARE_ROWS: Record<string, { label: string; values: boolean[] }[]> = {
  ro: [
    { label: 'Design pe identitatea ta, pentru mobil', values: [true, true, true, true, true] },
    { label: 'Formular de contact și SEO tehnic', values: [true, true, false, false, false] },
    { label: 'Catalog de produse, coș și plată cu cardul', values: [false, true, false, false, false] },
    { label: 'Conturi și roluri pentru utilizatori', values: [false, false, true, true, true] },
    { label: 'Fluxuri și integrări din ofertă', values: [false, true, true, true, false] },
    { label: 'Abonamente și plăți online', values: [false, false, false, true, false] },
    { label: 'Panou de administrare', values: [false, true, true, true, false] },
    { label: 'Lansare pe domeniul tău, cu acces la cod', values: [true, true, true, true, true] },
  ],
  en: [
    { label: 'Design built on your identity, for mobile', values: [true, true, true, true, true] },
    { label: 'Contact form and technical SEO', values: [true, true, false, false, false] },
    { label: 'Product catalogue, cart and card payment', values: [false, true, false, false, false] },
    { label: 'User accounts and roles', values: [false, false, true, true, true] },
    { label: 'Workflows and integrations from the quote', values: [false, true, true, true, false] },
    { label: 'Subscriptions and online payments', values: [false, false, false, true, false] },
    { label: 'Admin panel', values: [false, true, true, true, false] },
    { label: 'Launch on your domain, with code access', values: [true, true, true, true, true] },
  ],
};

// Exemple concrete de integrări, afișate doar pe /servicii/ai.
const DETAIL_FLOWS: Record<string, Record<string, { title: string; steps: FlowStep[] }[]>> = {
  ro: {
    ai: [
      { title: 'De la plată la factură', steps: [{ tool: 'Stripe', text: 'Plata e confirmată în site' }, { tool: 'SmartBill', text: 'Factura se emite automat' }, { tool: 'Email', text: 'Factura ajunge la client' }] },
      { title: 'De la mesaj la programare', steps: [{ tool: 'WhatsApp', text: '„Aș vrea o programare vineri”' }, { tool: 'AI', text: 'Află serviciul și ora potrivită' }, { tool: 'Google Calendar', text: 'Programarea e salvată' }] },
      { title: 'Ajutor direct în magazin', steps: [{ tool: 'WooCommerce', text: '„Caut un cadou până în 200 lei”' }, { tool: 'AI', text: 'Caută în catalog și în stoc' }, { tool: 'Răspuns', text: 'Produse recomandate, cu link de comandă' }] },
    ],
  },
  en: {
    ai: [
      { title: 'From payment to invoice', steps: [{ tool: 'Stripe', text: 'Payment confirmed on the website' }, { tool: 'SmartBill', text: 'Invoice issued automatically' }, { tool: 'Email', text: 'The invoice reaches the customer' }] },
      { title: 'From message to appointment', steps: [{ tool: 'WhatsApp', text: '“I’d like an appointment on Friday”' }, { tool: 'AI', text: 'Finds the right service and time' }, { tool: 'Google Calendar', text: 'The appointment is saved' }] },
      { title: 'Help inside your store', steps: [{ tool: 'WooCommerce', text: '“Looking for a gift under €40”' }, { tool: 'AI', text: 'Searches the catalog and stock' }, { tool: 'Reply', text: 'Recommended products, with an order link' }] },
    ],
  },
};

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return [...SERVICES, ...LANDINGS, { slug: CONNECT_SLUG }].map((s) => ({ slug: s.slug }));
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (slug === CONNECT_SLUG) {
    const en = locale === 'en';
    const { seo, title: name, price } = en ? CONNECT.en : CONNECT.ro;
    const title = packageTitle(seo.title, name, price, en);
    return {
      title: { absolute: title },
      description: seo.description,
      alternates: localeAlternates(`/servicii/${slug}`, locale),
      ...socialMetadata(locale, title, seo.description, `/servicii/${slug}`),
    };
  }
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
  if (slug === CONNECT_SLUG) return <ConnectPage locale={locale} />;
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
            ...offerPriceFields(pkg.from),
            url: `${BASE}${localePath(locale, packageHref(slug, pkg))}`,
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
      <PackageHighlight />
      <header className={`svc-detail-hero${slug === 'consultanta' ? ' audit-hero' : ''}`}>
        <div className="grid-bg" aria-hidden="true" />
        <GlyphField />
        <div className="wrap">
          <Link href="/servicii" className="svc-back">{copy.back}</Link>
          <div className="svc-hero-grid">
            <div>
              <h1 className="svc-hero-title">
                {titleDisplay[svc.slug] ?? svc.title}
              </h1>
              <p className="svc-hero-tagline">{svc.tagline}</p>
              <p className="svc-hero-desc">{svc.longDesc}</p>
            </div>
            <div className="svc-pricing-card">
              <div className="from">{slug === 'ai' ? (en ? 'Implementation, starting from' : 'Implementare, începând de la') : slug === 'consultanta' ? (en ? 'Security audit, starting from' : 'Audit de securitate, începând de la') : copy.startingPrice}</div>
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
              <QuoteButton className="cta" service={slug}>
                {copy.cta}
              </QuoteButton>
              <p className="svc-price-note">{en ? 'Indicative starting price. Final scope and recurring costs are agreed separately.' : 'Preț de pornire orientativ. Scopul final și costurile recurente se stabilesc separat.'}</p>
            </div>
          </div>
        </div>
      </header>

      {slug === 'consultanta' && <AuditCoverage locale={locale} />}

      <section className="svc-section">
        <div className="wrap">
          <div className="svc-section-head">
            <div className="idx">01</div>
            <h2>{slug === 'ai' ? (en ? 'Four services.' : 'Patru servicii.') : copy.packages} <em>{slug === 'ai' ? (en ? 'Clear deliverables.' : 'Livrabile clare.') : copy.packagesEm}</em></h2>
          </div>
          {/* Cardurile pachetelor (stilul cu carduri, readus la cererea proprietarului 2026-12-06); fiecare card duce și la pagina dedicată a pachetului. */}
          <div className="pkg-grid" data-count={svc.packages.length}>
            {svc.packages.map((pkg) => {
              const column = compareRows ? COMPARE_IDS.indexOf(pkg.id) : -1;
              const page = packagePage(slug, pkg.id);
              const price = offerPrice(pkg.from);
              return <article className="pkg-card rise" id={pkg.id} key={pkg.id}>
                <p className="pkg-model">{pkg.model}</p>
                <h3>{pkg.name}</h3>
                <p className="pkg-deliverable">{pkg.deliverable}</p>
                {(price || page) && <div className="pkg-price">{price && <span className="pkg-from">{copy.from}</span>} {pkg.from}</div>}
                <p className="pkg-duration">{price ? pkg.duration : copy.quoteNote}</p>
                {compareRows
                  ? <ul className="pkg-includes pkg-compare-list">{compareRows.filter(row => row.values[column]).map(row => <li key={row.label}>{row.label}</li>)}</ul>
                  : <ul className="pkg-includes">{pkg.includes.map((it) => <li key={it}>{it}</li>)}</ul>}
                {!compareRows && <p className="pkg-price-scope">{pkg.priceNote}</p>}
                {price || page
                  ? <Link href={packageHref(slug, pkg)} className="pkg-cta pkg-card-link"
                    aria-label={page ? undefined : `${en ? 'Learn more about' : 'Află mai mult despre'} ${pkg.name}`}>
                    {page ? (en ? 'Explore Smart Connect' : 'Vezi Smart Connect') : (en ? 'Learn more' : 'Află mai mult')} <span aria-hidden="true">→</span>
                  </Link>
                  : <>
                    <QuoteButton pkg={pkg.name} className="pkg-cta" service={slug}>{copy.pkgCta} <span aria-hidden="true">→</span></QuoteButton>
                    <Link href={packageHref(slug, pkg)} className="pkg-more">{en ? 'Learn more' : 'Află mai mult'}</Link>
                  </>}
              </article>;
            })}
          </div>
          {compareRows && <div className="pkg-compare-wrap">
            <table className="pkg-compare">
              <caption className="visually-hidden">{copy.compareCaption}</caption>
              <thead><tr>
                <td />
                {COMPARE_IDS.map(id => svc.packages.find(pkg => pkg.id === id)).map(pkg => pkg && <th scope="col" key={pkg.id}>
                  {/* Numele pachetului deschide pagina lui, ca peste tot pe site (cerere proprietar 2026-12-07). */}
                  <Link href={packageHref(slug, pkg)}>{pkg.name}</Link>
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


      {slug === 'produse' && <section className="svc-section" aria-labelledby="work-steps-title"><div className="wrap">
        <div className="svc-section-head"><div className="idx">03</div><h2 id="work-steps-title">{en ? 'How we' : 'Cum'} <em>{en ? 'work' : 'lucrăm'}</em></h2></div>
        {/* Aceleași etape ca pe Acasă, condensate: titlu + primul livrabil. */}
        <ol className="work-steps">{getSteps(locale).map(step => <li key={step.n}>
          <span className="work-step-n">{step.n}</span><h3>{step.title}</h3><p>{step.deliver[0]}</p>
        </li>)}</ol>
      </div></section>}


      <Contact idx={null} />
    </div>
  );
}
