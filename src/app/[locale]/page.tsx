import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import ServicesPreview from '@/components/sections/ServicesPreview';
import SmartPrinciples from '@/components/sections/SmartPrinciples';
import Process from '@/components/sections/Process';
import Contact from '@/components/sections/Contact';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import JsonLd from '@/components/seo/JsonLd';
import type { Metadata } from 'next';
import { BASE, localeAlternates, socialMetadata } from '@/lib/seo';

// Snippet-ul din Google pentru Acasă: ce facem, cu ACL Connect (≤60 / ≤160 caractere).
// Fără oraș în titlu/descriere: semnalul local vine din JSON-LD (adresă, areaServed) și din profilul Google.
const HOME_META = {
  ro: {
    title: 'ACL Smart Software: aplicații web și automatizări',
    description: 'Firmă de software: conectăm aplicațiile firmei tale cu ACL Connect, construim site-uri, portaluri și SaaS și facem audit de securitate.',
  },
  en: {
    title: 'ACL Smart Software: web apps and process automation',
    description: 'Software company in Romania: we connect your business applications with ACL Connect, build websites, portals and SaaS, and run security audits.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const meta = locale === 'en' ? HOME_META.en : HOME_META.ro;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: localeAlternates('', locale),
    ...socialMetadata(locale, meta.title, meta.description),
  };
}

function buildJsonLd(locale: string) {
  const isEn = locale === 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      // O singură entitate: firma ca ProfessionalService (subtip de Organization/LocalBusiness),
      // același @id pe care îl referă celelalte pagini prin ORGANIZATION_NODE.
      {
        '@type': 'ProfessionalService',
        '@id': `${BASE}/#organization`,
        name: 'ACL Smart Software SRL',
        url: BASE,
        logo: `${BASE}/icon.svg`,
        image: `${BASE}/icon.svg`,
        email: 'office@acl-smartsoftware.ro',
        telephone: '+40758154490',
        description: isEn
          ? 'Software company based in Romania. We build custom software, web apps, AI features, automation and security audits.'
          : 'Firmă de software din Petroșani. Construim software la comandă, aplicații web, AI, automatizări și audituri de securitate.',
        // Profilul Google (Maps CID, din fișa „ACL Smart Software S.R.L.”) — URL stabil, fără parametri de sesiune.
        sameAs: ['https://www.linkedin.com/company/acl-smartsoftware/', 'https://maps.google.com/?cid=8923279300927910444'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Str. Horea 2',
          addressLocality: 'Petroșani',
          addressRegion: 'Hunedoara',
          addressCountry: 'RO',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 45.4103, longitude: 23.3700 },
        areaServed: [
          { '@type': 'Country', name: isEn ? 'Romania' : 'România' },
          { '@type': 'AdministrativeArea', name: isEn ? 'Hunedoara County' : 'Județul Hunedoara' },
        ],
        priceRange: '€€',
        openingHours: 'Mo-Fr 09:00-18:00',
        currenciesAccepted: 'RON, EUR',
        paymentAccepted: 'Transfer bancar',
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE}/#website`,
        url: BASE,
        name: 'ACL Smart Software',
        publisher: { '@id': `${BASE}/#organization` },
        inLanguage: isEn ? 'en-US' : 'ro-RO',
      },
    ],
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale)} />
      <Hero />
      <RevealOnScroll>
        <SmartPrinciples />
      </RevealOnScroll>
      <RevealOnScroll>
        <ServicesPreview />
      </RevealOnScroll>
      <RevealOnScroll>
        <Process />
      </RevealOnScroll>
      <RevealOnScroll>
        <Contact />
      </RevealOnScroll>
    </>
  );
}
