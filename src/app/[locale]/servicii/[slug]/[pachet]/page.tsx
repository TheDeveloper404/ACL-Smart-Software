import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { SERVICES, getServiceBySlug } from '@/data';
import { PACKAGE_DETAILS, PACKAGE_SLUGS, PACKAGES_WITH_SUPPORT } from '@/data/package-details';
import { offerPrice, packageDetailPath } from '@/lib/offer';
import { BASE, ORG_ID, ORGANIZATION_NODE, breadcrumbJsonLd, localeAlternates, localePath, socialMetadata } from '@/lib/seo';
import Contact from '@/components/sections/Contact';
import QuoteButton from '@/components/ui/QuoteButton';
import GlyphField from '@/components/ui/GlyphField';
import JsonLd from '@/components/seo/JsonLd';
import PackageCompare from './PackageCompare';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { BuildingsIcon } from '@phosphor-icons/react/dist/ssr/Buildings';
import { UsersThreeIcon } from '@phosphor-icons/react/dist/ssr/UsersThree';
import { TargetIcon } from '@phosphor-icons/react/dist/ssr/Target';

// Iconițe generice pentru „Pentru cine este” (firme, echipe, obiectiv), în ordine.
const WHO_ICONS = [BuildingsIcon, UsersThreeIcon, TargetIcon];

type Props = { params: Promise<{ locale: string; slug: string; pachet: string }> };

/** Pagina separată a unui pachet (decizie proprietar 2026-12-06): /servicii/<categorie>/<slug>. */
function resolve(locale: string, slug: string, pachet: string) {
  const service = getServiceBySlug(locale, slug);
  const pkg = service?.packages.find(item => PACKAGE_SLUGS[item.id] === pachet);
  const detail = pkg ? PACKAGE_DETAILS[locale === 'en' ? 'en' : 'ro'][pkg.id] : undefined;
  return service && pkg && detail ? { service, pkg, detail } : undefined;
}

export async function generateStaticParams() {
  return SERVICES.flatMap(service => service.packages.filter(pkg => PACKAGE_SLUGS[pkg.id]).map(pkg => ({ slug: service.slug, pachet: PACKAGE_SLUGS[pkg.id] })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, pachet } = await params;
  const found = resolve(locale, slug, pachet);
  if (!found) return {};
  const path = `/servicii/${slug}/${pachet}`;
  const { seo } = found.detail;
  return {
    title: { absolute: `${seo.title} | ACL Smart Software` },
    description: seo.description,
    alternates: localeAlternates(path, locale),
    ...socialMetadata(locale, `${seo.title} — ACL Smart Software`, seo.description, path),
  };
}

export default async function PackagePage({ params }: Props) {
  const { locale, slug, pachet } = await params;
  setRequestLocale(locale);
  const found = resolve(locale, slug, pachet);
  if (!found) notFound();
  const { service, pkg, detail } = found;
  const en = locale === 'en';
  const price = offerPrice(pkg.from);
  const story = service.problems.find(item => item.pkg === pkg.id);
  const url = `${BASE}${localePath(locale, packageDetailPath(slug, pkg.id)!)}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      {
        '@type': 'Service', '@id': `${url}#service`, name: pkg.name, description: detail.intro, url,
        serviceType: pkg.name, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: en ? 'Romania' : 'România' },
        // Prețul apare doar pentru pachetele cu sumă publicată; „Cere ofertă” nu primește preț gol.
        offers: { '@type': 'Offer', name: pkg.name, url, ...(price ? { priceCurrency: 'EUR', price } : {}) },
      },
      breadcrumbJsonLd([
        { name: en ? 'Home' : 'Acasă', path: localePath(locale, '/') },
        { name: en ? 'Solutions' : 'Soluții', path: localePath(locale, '/servicii') },
        { name: service.title, path: localePath(locale, `/servicii/${slug}`) },
        { name: pkg.name, path: localePath(locale, `/servicii/${slug}/${pachet}`) },
      ]),
    ],
  };

  return <div className="service-detail-page svc-compact pkg-page">
    <JsonLd data={jsonLd} />
    <header className="svc-detail-hero pkg-page-hero">
      <GlyphField />
      <div className="wrap">
        <Link href={`/servicii/${slug}`} className="svc-back">← {service.title}</Link>
        <p className="pkg-page-kicker">{service.need}</p>
        <h1>{pkg.name}</h1>
        <p className="pkg-page-intro">{detail.intro}</p>
        <dl className="pkg-page-facts">
          {price && <div><dt>{en ? 'Price' : 'Preț'}</dt><dd>{en ? 'from ' : 'de la '}<strong>{pkg.from}</strong></dd></div>}
          <div><dt>{en ? 'Timeline' : 'Durată'}</dt><dd>{pkg.duration}</dd></div>
          <div><dt>{en ? 'Model' : 'Model'}</dt><dd>{pkg.model}</dd></div>
        </dl>
        <QuoteButton pkg={pkg.name} className="split-cta" service={slug}>{en ? 'Request a quote' : 'Cere ofertă'}</QuoteButton>
        <p className="svc-price-note">{pkg.priceNote}</p>
      </div>
    </header>

    {/* Secțiunile de sub hero, ca un traseu vizual: problemă → soluție, pentru cine, ce primești, pași (cerere proprietar 2026-12-07). */}
    {story && <section className="pkg-page-section"><div className="wrap">
      <p className="pkg-flow-eyebrow">{en ? 'The problem → the solution' : 'Problema → soluția'}</p>
      <div className="pkg-flow">
        <div className="pkg-flow-card is-before">
          <p className="pkg-flow-tag"><span className="pkg-flow-icon" aria-hidden="true"><XIcon size={14} weight="bold" /></span>{en ? 'Today' : 'Azi'}</p>
          <p className="pkg-flow-text">{story.before}</p>
        </div>
        <span className="pkg-flow-arrow" aria-hidden="true"><ArrowRightIcon size={20} /></span>
        <div className="pkg-flow-card is-after">
          <p className="pkg-flow-tag"><span className="pkg-flow-icon" aria-hidden="true"><CheckIcon size={14} weight="bold" /></span>{en ? 'With ACL' : 'Cu ACL'}</p>
          <p className="pkg-flow-text">{story.after}</p>
          <p className="pkg-flow-get"><span>{en ? 'You get' : 'Primești'}</span>{pkg.deliverable}</p>
        </div>
      </div>
    </div></section>}

    <section className="pkg-page-section"><div className="wrap">
      <h2 className="pkg-page-title">{en ? 'Who it is for' : 'Pentru cine este'}</h2>
      <ul className="pkg-who">{detail.forWho.map((item, i) => {
        const Icon = WHO_ICONS[i % WHO_ICONS.length];
        return <li key={item}><span className="pkg-who-icon" aria-hidden="true"><Icon size={24} weight="light" /></span><span>{item}</span></li>;
      })}</ul>
    </div></section>

    <PackageCompare includes={pkg.includes} excludes={detail.excludes} support={PACKAGES_WITH_SUPPORT.has(pkg.id)} locale={locale} />

    <section className="pkg-page-section"><div className="wrap">
      <h2 className="pkg-page-title">{en ? 'How it works' : 'Cum decurge'}</h2>
      <ol className="pkg-timeline">{detail.steps.map((step, i) => <li key={step.title}>
        <span className="pkg-timeline-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.text}</p>
      </li>)}</ol>
    </div></section>

    <Contact idx={null} />
  </div>;
}
