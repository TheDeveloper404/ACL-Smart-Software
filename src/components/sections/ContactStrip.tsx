import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';

const COPY = {
  ro: {
    eyebrow: 'Hai să vorbim',
    h2: <>Ai un proiect în minte? <em>Răspundem în 24h.</em></>,
    cta: 'Începe un proiect',
  },
  en: {
    eyebrow: 'Let’s talk',
    h2: <>Got a project in mind? <em>We reply within 24h.</em></>,
    cta: 'Start a project',
  },
};

// Varianta de pe pagina de întrebări (proprietar, 2026-12-14): același design, altă întrebare.
const FAQ_COPY = {
  ro: { eyebrow: 'Hai să vorbim', h2: <>N-ai găsit răspunsul? <em>Scrie-ne.</em></>, cta: 'Scrie-ne' },
  en: { eyebrow: 'Let’s talk', h2: <>Didn’t find your answer? <em>Ask us.</em></>, cta: 'Ask us' },
};

export default async function ContactStrip({ variant }: { variant?: 'faq' } = {}) {
  const locale = await getLocale();
  const copy = variant === 'faq' ? FAQ_COPY : COPY;
  const t = copy[locale as keyof typeof copy] ?? copy.ro;

  return (
    <section className="contact-strip" aria-label={locale === 'en' ? 'Discuss your project' : 'Discută proiectul'}>
      <div className="wrap contact-strip-inner">
        <h2>{t.h2}</h2>
        <div className="contact-strip-actions">
          <Link href="/#contact" className="btn btn-primary btn-cta">
            {t.cta} <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
