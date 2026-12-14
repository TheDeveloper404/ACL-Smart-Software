import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { getServices } from '@/data';
import MotionSurface from '@/components/ui/MotionSurface';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { offerPrice, packageHref, solutionHref } from '@/lib/offer';

const NEEDS: Record<'ro' | 'en', Record<string, string>> = {
  ro: {
    ai: 'Vreau aplicații conectate sau ajutor pentru clienți',
    produse: 'Vreau un site sau un produs',
    consultanta: 'Vreau un plan, un audit sau mentenanță',
  },
  en: {
    ai: 'Connect my applications or assist my customers',
    produse: 'Build a website or product',
    consultanta: 'Plan, assess or maintain my application',
  },
};

// Pe Acasă, primele 3 pachete din fiecare categorie (proprietar, 2026-12-14); restul pe pagina categoriei.
const HOME_PACKAGES = 3;

export default async function ServicesPreview() {
  const locale = await getLocale();
  const en = locale === 'en';
  const needs = NEEDS[en ? 'en' : 'ro'];

  return (
    <section className="section services-preview" id="servicii" aria-labelledby="services-preview-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{en ? 'Solutions' : 'Soluții'}</p>
            <h2 id="services-preview-title">
              {en ? 'Start with what' : 'Pornim de la ce'}<br />
              <em>{en ? 'you need.' : 'ai nevoie.'}</em>
            </h2>
          </div>
          <p>{en ? 'What would you like to solve? Choose the option that fits your situation.' : 'Ce vrei să rezolvi? Alege direcția care se potrivește situației tale.'}</p>
        </div>
        <MotionSurface className="solutions-preview-grid">
          {/* Pachetele direct pe Acasă, cu ce primești și prețul (proprietar, 2026-12-14, idee de la snowglobe.ro):
              vizitatorul înțelege oferta fără click și ajunge la pagina pachetului dintr-un singur click. */}
          {getServices(locale).map((service, index) => (
            <article key={service.slug} className="solution-preview" aria-labelledby={`solution-title-${service.slug}`}>
              <div className="solution-preview-top" aria-hidden="true">
                <ServiceIcon slug={service.slug} size={30} />
                <span className="solution-index">0{index + 1}</span>
              </div>
              <p className="solution-need">{needs[service.slug] ?? service.need}</p>
              <h3 id={`solution-title-${service.slug}`}><Link href={solutionHref(service.slug)}>{service.title}</Link></h3>
              <ul className="solution-preview-packages">{service.packages.slice(0, HOME_PACKAGES).map(pkg => <li key={pkg.id}>
                <Link href={packageHref(service.slug, pkg)}>
                  <span className="solution-preview-pkg-name">{pkg.name}</span>
                  <span className="solution-preview-pkg-desc">{pkg.deliverable}</span>
                  <span className="solution-preview-pkg-price">{offerPrice(pkg.from) ? <>{en ? 'starting from ' : 'începând de la '}<strong>{pkg.from}</strong></> : <strong>{pkg.from}</strong>}</span>
                </Link>
              </li>)}</ul>
              <Link href={solutionHref(service.slug)} className="solution-preview-link">
                {en ? `See all ${service.packages.length} packages` : `Vezi toate cele ${service.packages.length} pachete`} <ArrowUpRightIcon size={18} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </MotionSurface>
      </div>
    </section>
  );
}
