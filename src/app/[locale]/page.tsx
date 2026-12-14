import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import HomeProblem from '@/components/sections/HomeProblem';
import ServicesPreview from '@/components/sections/ServicesPreview';
import AiBuiltCheck from '@/components/sections/AiBuiltCheck';
import Process from '@/components/sections/Process';
import Contact from '@/components/sections/Contact';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import JsonLd from '@/components/seo/JsonLd';
import type { Metadata } from 'next';
import { BASE, GOOGLE_PROFILE_URL, localeAlternates, socialMetadata } from '@/lib/seo';

// Snippet-ul din Google pentru Acasă: ce facem, cu Smart Connect (≤60 / ≤160 caractere).
// Titlul rămâne fără oraș. Descrierea (vizibilă doar în rezultatele Google, nu pe pagină) e axată pe AI
// și numește zona locală (decizie proprietar 2026-12-07).
const HOME_META = {
  ro: {
    title: 'ACL Smart Software: integrare AI și automatizări',
    description: 'Integrăm AI în firma ta: asistenți AI, integrări API și automatizări cu Smart Connect, pentru firme din Petroșani, Valea Jiului, Hunedoara și toată România.',
  },
  en: {
    title: 'ACL Smart Software: AI integration and automation',
    description: 'AI integration for your business: AI assistants, API integrations and Smart Connect automation, for companies in Petroșani, Jiu Valley, Hunedoara and Romania.',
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
        sameAs: ['https://www.linkedin.com/company/acl-smartsoftware/', GOOGLE_PROFILE_URL],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Str. Horea 2',
          addressLocality: 'Petroșani',
          addressRegion: 'Hunedoara',
          addressCountry: 'RO',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 45.4103, longitude: 23.3700 },
        // Zona locală doar în date structurate, invizibilă pe pagină (decizie proprietar 2026-12-07).
        areaServed: [
          { '@type': 'Country', name: isEn ? 'Romania' : 'România' },
          { '@type': 'AdministrativeArea', name: isEn ? 'Hunedoara County' : 'Județul Hunedoara' },
          { '@type': 'Place', name: isEn ? 'Jiu Valley' : 'Valea Jiului' },
          ...['Petroșani', 'Lupeni', 'Vulcan', 'Petrila', 'Uricani', 'Aninoasa'].map(name => ({ '@type': 'City', name })),
        ],
        // Domeniile AI, doar pentru motoarele de căutare (decizie proprietar 2026-12-07).
        knowsAbout: isEn
          ? ['Artificial intelligence', 'AI integration', 'AI assistants', 'AI automation', 'API integrations', 'Process automation']
          : ['Inteligență artificială', 'Integrare AI', 'Asistenți AI', 'Automatizări cu AI', 'Integrări API', 'Automatizare procese'],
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
        <HomeProblem />
      </RevealOnScroll>
      <RevealOnScroll>
        <ServicesPreview />
      </RevealOnScroll>
      <RevealOnScroll>
        <AiBuiltCheck />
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
