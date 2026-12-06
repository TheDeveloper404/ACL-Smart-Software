import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { getServices } from '@/data';
import MotionSurface from '@/components/ui/MotionSurface';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';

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
          {getServices(locale).map((service, index) => (
            <Link key={service.slug} href={`/servicii/${service.slug}`} className="solution-preview" aria-labelledby={`solution-title-${service.slug}`}>
              <div className="solution-preview-top" aria-hidden="true">
                <ServiceIcon slug={service.slug} size={30} />
                <span className="solution-index">0{index + 1}</span>
              </div>
              <p className="solution-need">{needs[service.slug] ?? service.need}</p>
              <h3 id={`solution-title-${service.slug}`}>{service.title}</h3>
              <p>{service.short}</p>
              <span className="solution-preview-link">
                {en ? 'Explore the solution' : 'Vezi soluția'} <ArrowUpRightIcon size={18} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </MotionSurface>
      </div>
    </section>
  );
}
