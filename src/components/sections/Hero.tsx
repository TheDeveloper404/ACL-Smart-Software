import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import CodeToApp from '@/components/ui/CodeToApp';
import GlyphField from '@/components/ui/GlyphField';
import Snowfall from '@/components/ui/Snowfall';
import { BOOKING_URL } from '@/lib/booking';

export default async function Hero() {
  const locale = await getLocale();
  const en = locale === 'en';
  return (
    <section className="hero" id="top">
      <GlyphField />
      <Snowfall />
      <div className="wrap hero-connected">
        <div className="hero-copy">
          <p className="eyebrow">{en ? 'Connected processes. Real outcomes.' : 'Procese conectate. Rezultate reale.'}</p>
          <h1><span className="hero-line">{en ? 'We build software.' : 'Construim software.'}</span> <em>{en ? 'We connect processes.' : 'Conectăm procese.'}</em></h1>
          <p className="hero-sub">{en ? 'Custom software development: web applications, API integrations and automation for businesses in Romania.' : 'Dezvoltare software la comandă: aplicații web, integrări API și automatizări pentru firme din România.'}</p>
          <div className="hero-cta-row">
            <Link href="/#contact" className="btn btn-primary">{en ? 'Discuss your project' : 'Discută proiectul'} <span aria-hidden="true">→</span></Link>
            {/* Programare apel lângă CTA-ul principal (proprietar, 2026-12-14). */}
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost hero-book">{en ? 'Book a call' : 'Programează un apel'} <span aria-hidden="true">↗</span></a>
            <Link href="/portofoliu" className="text-link">{en ? 'See our work' : 'Vezi proiectele'} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <CodeToApp locale={locale} />
      </div>
    </section>
  );
}
