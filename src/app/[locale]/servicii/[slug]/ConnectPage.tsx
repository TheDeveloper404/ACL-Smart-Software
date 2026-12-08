import { Link } from '@/i18n/navigation';
import { CONNECT, CONNECT_SLUG } from '@/data/connect';
import Contact from '@/components/sections/Contact';
import QuoteButton from '@/components/ui/QuoteButton';
import { FlowStrip } from '@/components/sections/Integrations';
import MotionSurface from '@/components/ui/MotionSurface';
import FlowTabs from '@/components/ui/FlowTabs';
import GlyphField from '@/components/ui/GlyphField';
import JsonLd from '@/components/seo/JsonLd';
import { BASE, ORG_ID, ORGANIZATION_NODE, breadcrumbJsonLd, localePath } from '@/lib/seo';

/** Smart Connect: serviciul principal — un proces conectat cap-coadă (date în `src/data/connect.ts`). */
export default function ConnectPage({ locale }: { locale: string }) {
  const en = locale === 'en';
  const c = en ? CONNECT.en : CONNECT.ro;
  const url = `${BASE}${localePath(locale, `/servicii/${CONNECT_SLUG}`)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      // Fără preț: Connect se ofertează după analiza procesului.
      { '@type': 'Service', '@id': `${url}#service`, name: c.title, description: c.intro, url, serviceType: c.title,
        provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: en ? 'Romania' : 'România' } },
      breadcrumbJsonLd([
        { name: en ? 'Home' : 'Acasă', path: localePath(locale, '/') },
        { name: en ? 'Solutions' : 'Soluții', path: localePath(locale, '/servicii') },
        { name: c.title, path: localePath(locale, `/servicii/${CONNECT_SLUG}`) },
      ]),
    ],
  };

  return (
    <div className="service-detail-page svc-compact connect-page">
      <JsonLd data={jsonLd} />
      <header className="svc-detail-hero">
        <div className="grid-bg" aria-hidden="true" />
        <GlyphField />
        <div className="wrap">
          <Link href="/servicii" className="svc-back">{en ? '← Solutions' : '← Soluții'}</Link>
          <div className="svc-hero-grid">
            <div>
              <p className="eyebrow">{en ? 'Our core service' : 'Serviciul nostru principal'}</p>
              <h1 className="svc-hero-title">ACL <em>Connect</em></h1>
              <p className="svc-hero-tagline">{c.tagline}</p>
              <p className="svc-hero-desc">{c.intro}</p>
            </div>
            <div className="svc-pricing-card">
              <div className="from">{en ? 'One connected process' : 'Un proces conectat'}</div>
              <div className="price">{c.price}</div>
              <div className="meta">
                <div className="meta-row"><span className="k">{en ? 'Timeline' : 'Durată'}</span><span className="v">{c.term}</span></div>
                <div className="meta-row"><span className="k">{en ? 'Scope' : 'Scop'}</span><span className="v">{c.limit}</span></div>
              </div>
              <QuoteButton pkg="Smart Connect" className="cta" service={CONNECT_SLUG}>{en ? 'Request a quote →' : 'Cere ofertă →'}</QuoteButton>
              <p className="svc-price-note">{en ? 'The price depends on the process and is set after the analysis.' : 'Prețul depinde de proces și se stabilește după analiză.'}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="svc-section" aria-labelledby="connect-processes-title"><div className="wrap">
        <div className="svc-section-head"><h2 id="connect-processes-title">{en ? 'Processes we' : 'Ce procese'} <em>{en ? 'connect' : 'conectăm'}</em></h2></div>
        <p className="connect-how">{c.howItWorks}</p>
        {/* Fiecare exemplu: ce faci azi de mână, apoi același proces conectat (cerere proprietar 2026-12-07). */}
        <MotionSurface className="integration-examples"><FlowTabs titles={c.processes.map(p => p.title)} label={en ? 'Processes' : 'Procese'}>
          {c.processes.map(p => <div key={p.title} className="connect-compare">
            <div className="connect-manual">
              <p className="connect-compare-label">{en ? 'Today, by hand' : 'Azi, de mână'}</p>
              <p>{p.manual}</p>
            </div>
            <div className="connect-auto">
              <p className="connect-compare-label is-accent">{en ? 'With Smart Connect' : 'Cu Smart Connect'}</p>
              <FlowStrip steps={p.steps} label={p.title} />
              <p className="connect-result">{en ? 'No more copying data by hand.' : 'Fără date copiate de mână.'}</p>
            </div>
          </div>)}
        </FlowTabs></MotionSurface>
      </div></section>

      <section className="svc-section" aria-label={en ? 'What is included' : 'Ce este inclus'}><div className="wrap connect-scope">
        <div>
          <h2 className="landing-subhead">{en ? 'What you' : 'Ce'} <em>{en ? 'get' : 'primești'}</em></h2>
          <ul className="pkg-includes">{c.includes.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="connect-excludes">
          <h2 className="landing-subhead">{en ? 'Not' : 'Ce nu'} <em>{en ? 'included' : 'intră'}</em></h2>
          <ul>{c.excludes.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div></section>

      <section className="svc-section" aria-labelledby="connect-steps-title"><div className="wrap">
        <div className="svc-section-head"><h2 id="connect-steps-title">{en ? 'How it' : 'Cum'} <em>{en ? 'works' : 'decurge'}</em></h2></div>
        <ol className="work-steps" data-count={c.steps.length}>{c.steps.map((step, i) => <li key={step.title}>
          <span className="work-step-n">{String(i + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.text}</p>
        </li>)}</ol>
      </div></section>

      <Contact idx={null} />
    </div>
  );
}
