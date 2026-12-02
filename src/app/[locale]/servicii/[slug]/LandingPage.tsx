import { Link } from '@/i18n/navigation';
import { getCases, getServiceBySlug } from '@/data';
import { offerPrice } from '@/lib/offer';
import type { Landing, ServicePackage } from '@/types';
import ContactStrip from '@/components/sections/ContactStrip';
import RelatedServices from '@/components/sections/RelatedServices';
import GlyphField from '@/components/ui/GlyphField';
import JsonLd from '@/components/seo/JsonLd';
import { BASE, ORG_ID, ORGANIZATION_NODE, breadcrumbJsonLd } from '@/lib/seo';
import FaqAccordion from './FaqAccordion';

/**
 * Pagină RO dedicată unei intenții de căutare. Aceleași clase ca pagina de arie
 * (`svc-*`, `pkg-*`, `integration-projects`), fără stiluri noi.
 */
export default function LandingPage({ landing }: { landing: Landing }) {
  const hub = getServiceBySlug('ro', landing.hub);
  const packages = landing.offers.flatMap(({ service, pkg }) => {
    const found = getServiceBySlug('ro', service)?.packages.find(p => p.id === pkg);
    return found ? [{ service, pkg: found }] : [];
  });
  const cases = getCases('ro').filter(c => landing.cases.includes(c.slug));
  const url = `${BASE}/servicii/${landing.slug}`;
  const lead = packages[0]?.pkg;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: landing.title,
        description: landing.intro,
        url,
        serviceType: landing.title,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'România' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: landing.title,
          itemListElement: packages.map(({ service, pkg }) => ({
            '@type': 'Offer',
            name: pkg.name,
            description: pkg.deliverable,
            ...(offerPrice(pkg.from) ? { priceCurrency: 'EUR', price: offerPrice(pkg.from) } : {}),
            url: `${BASE}/servicii/${service}#${pkg.id}`,
          })),
        },
      },
      breadcrumbJsonLd([
        { name: 'Acasă', path: '/' },
        { name: 'Soluții', path: '/servicii' },
        { name: landing.title, path: `/servicii/${landing.slug}` },
      ]),
    ],
  };

  return (
    <div className="service-detail-page svc-compact landing-page">
      <JsonLd data={jsonLd} />
      <header className="svc-detail-hero">
        <div className="grid-bg" aria-hidden="true" />
        <GlyphField />
        <div className="wrap">
          <Link href={`/servicii/${landing.hub}`} className="svc-back">← {hub?.title ?? 'Soluții'}</Link>
          <div className="svc-hero-grid">
            <div>
              <p className="eyebrow">{landing.eyebrow}</p>
              <h1 className="svc-hero-title">{landing.h1} <em>{landing.h1Em}</em></h1>
              <p className="svc-hero-desc">{landing.intro}</p>
            </div>
            {lead && <div className="svc-pricing-card">
              <div className="from">{offerPrice(lead.from) ? 'Preț de pornire' : lead.name}</div>
              <div className="price">{lead.from}</div>
              <Link href="/#contact" className="cta" data-track="service_cta" data-service={landing.slug}>Discutăm proiectul →</Link>
              <p className="svc-price-note">{lead.priceNote}</p>
            </div>}
          </div>
        </div>
      </header>

      <section className="svc-section" aria-labelledby="problems-title"><div className="wrap">
        <div className="svc-section-head"><h2 id="problems-title">Când <em>are sens</em></h2></div>
        <div className="landing-problems">{landing.problems.map(p => <article key={p.title}><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>
      </div></section>

      <section className="svc-section" aria-label="Proiecte tipice și livrabile"><div className="wrap landing-split">
        <div>
          <h2 className="landing-subhead">Proiecte <em>tipice</em></h2>
          <dl className="landing-scenarios">{landing.scenarios.map(s => <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>)}</dl>
        </div>
        <div>
          <h2 className="landing-subhead">Ce <em>primești</em></h2>
          <ul className="pkg-includes landing-deliverables">{landing.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
        </div>
      </div></section>

      {packages.length > 0 && <section className="svc-section" aria-labelledby="offers-title"><div className="wrap">
        <div className="svc-section-head"><h2 id="offers-title">Pachete <em>și prețuri</em></h2></div>
        <ul className="landing-offers">{packages.map(({ service, pkg }) => <OfferRow key={pkg.id} service={service} pkg={pkg} slug={landing.slug} />)}</ul>
        {cases.length > 0 && <div className="landing-cases">
          <p className="eyebrow">Din portofoliu</p>
          <ul>{cases.map(project => <li key={project.slug}>
            <Link href={`/portofoliu#proiect-${project.slug}`} className="text-link"><span className="landing-case-label">{project.label}</span> {project.title} <span aria-hidden="true">→</span></Link>
          </li>)}</ul>
        </div>}
      </div></section>}

      <section className="svc-section" aria-labelledby="faq-title"><div className="wrap">
        <div className="svc-section-head"><h2 id="faq-title">Întrebări <em>frecvente</em></h2></div>
        <FaqAccordion items={landing.faq} />
      </div></section>

      <RelatedServices locale="ro" slug={landing.slug} />
      <ContactStrip />
    </div>
  );
}

/** Un rând per pachet: nume, livrabil, preț și CTA. Detaliile complete rămân pe pagina ariei. */
function OfferRow({ service, pkg, slug }: { service: string; pkg: ServicePackage; slug: string }) {
  const priced = offerPrice(pkg.from);
  return <li className="landing-offer">
    <div>
      <h3><Link href={`/servicii/${service}#${pkg.id}`}>{pkg.name}</Link></h3>
      <p>{pkg.deliverable}</p>
    </div>
    <div className="landing-offer-price">{priced && <span className="pkg-from">de la</span>} {pkg.from}<small>{priced ? pkg.duration : 'Estimare după discuție'}</small></div>
    <Link href="/#contact" className="pkg-cta" data-track="service_cta" data-service={slug}>{priced ? 'Cere ofertă' : 'Discutăm detaliile'} <span aria-hidden="true">→</span></Link>
  </li>;
}
