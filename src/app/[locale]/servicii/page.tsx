import ServicesExplorer from '@/components/sections/ServicesExplorer';
import ConnectFeature from '@/components/sections/ConnectFeature';
import { IntegrationMarquee } from '@/components/sections/Integrations';
import { getServices } from '@/data';
import ContactStrip from '@/components/sections/ContactStrip';
import GlyphField from '@/components/ui/GlyphField';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbDocument, localeAlternates, localePath, socialMetadata } from '@/lib/seo';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

const COPY = {
  ro: {
    title: 'Servicii software: aplicații web, integrări API și AI',
    description: 'Dezvoltare software la comandă pentru firme din România: site-uri, portaluri și SaaS, integrări API, asistenți AI, audit de securitate și mentenanță.',
    idx: 'SOLUȚII',
    hero: <>Construim software.<br /><em>Conectăm aplicații.</em></>,
    sub: 'Legăm plățile, facturarea, calendarul și magazinul tău, ca datele să circule singure. Plus site-uri, portaluri și asistenți AI.',
  },
  en: {
    title: 'Software services: web apps, API integrations and AI',
    description: 'Websites, portals and SaaS, API integrations and AI assistants for enquiries, appointments and online stores. Consultation, audit and maintenance.',
    idx: 'SOLUTIONS',
    hero: <>We build software.<br /><em>We connect applications.</em></>,
    sub: 'We connect your payments, invoicing, calendar and store so data moves on its own. Plus websites, portals and AI assistants.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === 'en' ? COPY.en : COPY.ro;
  return { title: t.title, description: t.description, alternates: localeAlternates('/servicii', locale),
    ...socialMetadata(locale, t.title, t.description, '/servicii') };
}

export default async function SolutionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = locale === 'en' ? COPY.en : COPY.ro;
  return <>
    <JsonLd data={breadcrumbDocument([{ name: locale === 'en' ? 'Home' : 'Acasă', path: localePath(locale, '/') },
      { name: locale === 'en' ? 'Solutions' : 'Soluții', path: localePath(locale, '/servicii') }])} />
    <header className="services-hero"><GlyphField /><div className="wrap"><p className="eyebrow">{t.idx}</p><h1>{t.hero}</h1><p className="services-hero-intro">{t.sub}</p><IntegrationMarquee locale={locale} /></div></header>
    <section className="section services-list-section"><div className="wrap"><ConnectFeature locale={locale} compact /><ServicesExplorer services={getServices(locale)} locale={locale} /></div></section>
    <ContactStrip />
  </>;
}
