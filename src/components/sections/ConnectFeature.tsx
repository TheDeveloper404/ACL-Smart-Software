import { Link } from '@/i18n/navigation';
import { CONNECT, CONNECT_SLUG } from '@/data/connect';
import { BrandIcon } from '@/components/sections/Integrations';

/**
 * ACL Connect pe Acasă și pe /servicii: serviciul principal, cu procesele exemplu, termenul și limita.
 * `compact` = fără titlul mare de secțiune (pe /servicii stă deasupra listei de oferte).
 */
export default function ConnectFeature({ locale, compact = false }: { locale: string; compact?: boolean }) {
  const en = locale === 'en';
  const c = en ? CONNECT.en : CONNECT.ro;
  const panel = <div className="connect-feature">
    <div className="connect-feature-copy">
      <p className="eyebrow">{en ? 'Our core service' : 'Serviciul nostru principal'}</p>
      <h2>ACL <em>Connect</em></h2>
      <p>{c.tagline}</p>
      <ul className="connect-feature-facts"><li>{c.term}</li><li>{c.limit}</li><li>{en ? 'One year of support' : 'Un an de suport'}</li></ul>
      <div className="connect-feature-actions">
        <Link href={`/servicii/${CONNECT_SLUG}`} className="btn btn-primary btn-cta">{en ? 'Explore ACL Connect' : 'Vezi ACL Connect'} <span aria-hidden="true">→</span></Link>
        <Link href="/#contact" className="btn btn-ghost" data-track="service_cta" data-service={CONNECT_SLUG}>{c.price}</Link>
      </div>
    </div>
    <ul className="connect-feature-processes" aria-label={en ? 'Processes we connect' : 'Procese pe care le conectăm'}>
      {c.processes.map(process => <li key={process.title}>
        <span className="connect-feature-icons" aria-hidden="true">{process.steps.map(step => <BrandIcon key={step.tool} name={step.tool} size={18} />)}</span>
        <span>{process.title}</span>
      </li>)}
    </ul>
  </div>;
  if (compact) return panel;
  return <section className="section connect-section" aria-label="ACL Connect"><div className="wrap">{panel}</div></section>;
}
