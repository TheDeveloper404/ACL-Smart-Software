import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { getServices } from '@/data';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';

const NEEDS: Record<'ro' | 'en', Record<string, string>> = {
  ro: {
    ai: 'Vreau să automatizez',
    produse: 'Vreau să construiesc un site sau un produs',
    consultanta: 'Vreau să îmbunătățesc o aplicație',
  },
  en: {
    ai: 'I want to automate my work',
    produse: 'I want to build a website or a product',
    consultanta: 'I want to improve an application',
  },
};

export default async function ServicesPreview() {
  const locale = await getLocale();
  const language = locale === 'en' ? 'en' : 'ro';

  return (
    <section className="section services-preview" id="servicii" aria-labelledby="services-preview-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{language === 'en' ? 'Solutions' : 'Soluții'}</p>
            <h2 id="services-preview-title">
              {language === 'en' ? <>Start with what <em>you need.</em></> : <>Pornim de la ce <em>ai nevoie.</em></>}
            </h2>
          </div>
        </div>
        <ul className="solutions-preview-grid">
          {getServices(locale).map(service => (
            <li key={service.slug}>
              <Link href={`/servicii/${service.slug}`} className="solution-preview" aria-labelledby={`solution-need-${service.slug}`}>
                <span className="solution-preview-icon"><ServiceIcon slug={service.slug} size={28} /></span>
                <h3 id={`solution-need-${service.slug}`}>{NEEDS[language][service.slug] ?? service.need}</h3>
                <p>{service.short}</p>
                <span className="solution-preview-link">
                  {service.title} <ArrowUpRightIcon size={19} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
