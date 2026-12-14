import { notFound } from 'next/navigation';
import { packageTitle } from '@/lib/offer';
import LandingPage from './LandingPage';
import ConnectPage from './ConnectPage';
import { CONNECT, CONNECT_SLUG } from '@/data/connect';
import { LANDINGS, LANDING_BY_SLUG } from '@/data/landings';
import { localeAlternates, socialMetadata } from '@/lib/seo';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

// Paginile de categorie (/servicii/ai, /produse, /consultanta) au fost scoase (proprietar, 2026-12-14):
// pachetele sunt pe /servicii, iar vechile adrese redirecționează 301 spre ancora categoriei (next.config.ts).
// Aici rămân Smart Connect și landing-urile RO. Paginile pachetelor sunt în `[pachet]/page.tsx`.

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return [...LANDINGS, { slug: CONNECT_SLUG }].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (slug === CONNECT_SLUG) {
    const en = locale === 'en';
    const { seo, title: name, price } = en ? CONNECT.en : CONNECT.ro;
    const title = packageTitle(seo.title, name, price, en);
    return {
      title: { absolute: title },
      description: seo.description,
      alternates: localeAlternates(`/servicii/${slug}`, locale),
      ...socialMetadata(locale, title, seo.description, `/servicii/${slug}`),
    };
  }
  const landing = locale === 'ro' ? LANDING_BY_SLUG[slug] : undefined;
  if (!landing) return {};
  return {
    title: { absolute: `${landing.seo.title} | ACL Smart Software` },
    description: landing.seo.description,
    alternates: localeAlternates(`/servicii/${slug}`, locale, { enAvailable: false }),
    ...socialMetadata(locale, `${landing.seo.title} — ACL Smart Software`, landing.seo.description, `/servicii/${slug}`),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (slug === CONNECT_SLUG) return <ConnectPage locale={locale} />;
  // Landing-urile sunt doar RO; /en/servicii/<landing> e redirecționat în next.config.ts.
  const landing = locale === 'ro' ? LANDING_BY_SLUG[slug] : undefined;
  if (landing) return <LandingPage landing={landing} />;
  notFound();
}
