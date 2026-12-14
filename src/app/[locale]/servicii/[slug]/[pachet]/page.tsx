import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { SERVICES, getServiceBySlug } from '@/data';
import { PACKAGE_DETAILS, PACKAGE_SLUGS, PACKAGES_WITH_SUPPORT } from '@/data/package-details';
import { PACKAGE_SUPPORT } from '@/data/package-guidance';
import { offerPrice, offerPriceFields, packageDetailPath, packageTitle, solutionHref } from '@/lib/offer';
import { BASE, ORG_ID, ORGANIZATION_NODE, breadcrumbJsonLd, localeAlternates, localePath, socialMetadata } from '@/lib/seo';
import Contact from '@/components/sections/Contact';
import ContactStrip from '@/components/sections/ContactStrip';
import QuoteButton from '@/components/ui/QuoteButton';
import JsonLd from '@/components/seo/JsonLd';
import PackageHero from '../PackageHero';
import PackageSummary from '../PackageSummary';
import PackageTimeline from '../PackageTimeline';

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
  const title = packageTitle(seo.title, found.pkg.name, found.pkg.from, locale === 'en');
  return {
    title: { absolute: title },
    description: seo.description,
    alternates: localeAlternates(path, locale),
    ...socialMetadata(locale, title, seo.description, path),
  };
}

export default async function PackagePage({ params }: Props) {
  const { locale, slug, pachet } = await params;
  setRequestLocale(locale);
  const found = resolve(locale, slug, pachet);
  if (!found) notFound();
  const { service, pkg, detail } = found;
  const en = locale === 'en';
  const hasPublishedPrice = offerPrice(pkg.from) !== undefined;
  const url = `${BASE}${localePath(locale, packageDetailPath(slug, pkg.id)!)}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_NODE,
      {
        '@type': 'Service', '@id': `${url}#service`, name: pkg.name, description: detail.intro, url,
        serviceType: pkg.name, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: en ? 'Romania' : 'România' },
        // Prețul apare doar pentru pachetele cu sumă publicată; „Cere ofertă” nu primește preț gol.
        offers: { '@type': 'Offer', name: pkg.name, url, ...offerPriceFields(pkg.from) },
      },
      breadcrumbJsonLd([
        { name: en ? 'Home' : 'Acasă', path: localePath(locale, '/') },
        { name: en ? 'Solutions' : 'Soluții', path: localePath(locale, '/servicii') },
        { name: pkg.name, path: localePath(locale, `/servicii/${slug}/${pachet}`) },
      ]),
    ],
  };

  return <div className="service-detail-page svc-compact pkg-page">
    <JsonLd data={jsonLd} />
    <PackageHero locale={locale} back={{ href: solutionHref(slug), label: service.title }}
      kicker={service.need} title={pkg.name} intro={detail.intro} price={hasPublishedPrice ? pkg.from : undefined}
      duration={pkg.duration} scope={{ label: 'Model', value: pkg.model }} note={pkg.priceNote}>
      {!hasPublishedPrice && <QuoteButton pkg={pkg.name} className="split-cta" service={slug}>{en ? 'Request a quote' : 'Cere ofertă'}</QuoteButton>}
    </PackageHero>

    <PackageSummary pkgId={pkg.id} locale={locale} title={detail.outcomeTitle} showTitle={false}
      includes={pkg.includes} excludes={detail.excludes} forWho={detail.forWho}
      support={PACKAGES_WITH_SUPPORT.has(pkg.id) ? PACKAGE_SUPPORT[en ? 'en' : 'ro'] : undefined}
      price={hasPublishedPrice ? pkg.from : undefined} />

    <PackageTimeline locale={locale} steps={detail.steps} />

    {!hasPublishedPrice && <Contact idx={null} />}
    <ContactStrip />
  </div>;
}
