import { CONNECT, CONNECT_SLUG } from '@/data/connect';
import ContactStrip from '@/components/sections/ContactStrip';
import JsonLd from '@/components/seo/JsonLd';
import { offerPriceFields } from '@/lib/offer';
import { BASE, ORG_ID, ORGANIZATION_NODE, breadcrumbJsonLd, localePath } from '@/lib/seo';
import PackageHero from './PackageHero';
import PackageSummary from './PackageSummary';
import PackageTimeline from './PackageTimeline';

/** Smart Connect: serviciul principal — un proces conectat cap-coadă (date în `src/data/connect.ts`). */
export default function ConnectPage({ locale }: { locale: string }) {
  const en = locale === 'en';
  const c = en ? CONNECT.en : CONNECT.ro;
  const manualLabel = en ? 'By hand today' : 'Azi, de mână';
  const connectedLabel = en ? 'With Smart Connect' : 'Cu Smart Connect';
  const url = `${BASE}${localePath(locale, `/servicii/${CONNECT_SLUG}`)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      { '@type': 'Service', '@id': `${url}#service`, name: c.title, description: c.intro, url, serviceType: c.title,
        provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: en ? 'Romania' : 'România' },
        offers: { '@type': 'Offer', name: c.title, url, ...offerPriceFields(c.price) },
      },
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
      <PackageHero locale={locale} back={{ href: '/servicii', label: en ? 'Solutions' : 'Soluții' }}
        kicker={c.tagline} title={c.title} intro={c.intro} price={c.price} duration={c.term}
        scope={{ label: en ? 'Scope' : 'Scop', value: c.limit }}
        note={en ? 'The final price depends on the process and is set after the analysis.' : 'Prețul final depinde de proces și se stabilește după analiză.'} />

      <PackageSummary pkgId="integration" locale={locale} includes={c.includes} excludes={c.excludes} forWho={c.forWho} support={c.support} price={c.price}>
        <section className="connect-processes" aria-labelledby="connect-processes-title">
          <h3 id="connect-processes-title">{en ? 'Processes we connect' : 'Ce procese conectăm'}</h3>
          <div className="connect-process-labels" aria-hidden="true">
            <span>{manualLabel}</span>
            <span>{connectedLabel}</span>
          </div>
          {c.processes.map(process => (
            <div className="connect-process-row" key={process.title}>
              <div className="connect-process-context">
                <h4>{process.title}</h4>
                <p><span className="visually-hidden">{manualLabel}. </span>{process.manual}</p>
              </div>
              <ol className="connect-process-flow" role="list" aria-label={connectedLabel}>
                {process.steps.map(step => (
                  <li key={step.tool}>
                    <strong>{step.tool}</strong>{' '}
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      </PackageSummary>

      <PackageTimeline locale={locale} steps={c.steps} />

      <ContactStrip />
    </div>
  );
}
