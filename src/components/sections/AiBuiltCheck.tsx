import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { getServiceBySlug } from '@/data';
import { offerPrice, packageHref } from '@/lib/offer';
import { BOOKING_URL } from '@/lib/booking';
import { KeyIcon } from '@phosphor-icons/react/dist/ssr/Key';
import { DatabaseIcon } from '@phosphor-icons/react/dist/ssr/Database';
import { UsersThreeIcon } from '@phosphor-icons/react/dist/ssr/UsersThree';
import { CreditCardIcon } from '@phosphor-icons/react/dist/ssr/CreditCard';
import { CloudArrowUpIcon } from '@phosphor-icons/react/dist/ssr/CloudArrowUp';
import { ChartLineUpIcon } from '@phosphor-icons/react/dist/ssr/ChartLineUp';

// Iconițele urmează ordinea celor șase verificări din pachetul `ai-app-review` (services.ts / services.en.ts).
const ICONS = [KeyIcon, DatabaseIcon, UsersThreeIcon, CreditCardIcon, CloudArrowUpIcon, ChartLineUpIcon];

const COPY = {
  ro: {
    eyebrow: 'Construit cu AI',
    title: <>Ți-ai făcut aplicația cu AI? Bravo. <em>Acum hai să vedem dacă e și sigură.</em></>,
    text: 'AI-ul scrie cod repede. Nu îți spune însă unde a lăsat ușa deschisă. Verificăm exact lucrurile pe care nu ai cum să le vezi singur.',
    cta: 'Verifică-mi aplicația', from: 'de la', book: 'Programează un apel',
  },
  en: {
    eyebrow: 'Built with AI',
    title: <>Built your app with AI? Well done. <em>Now let’s see if it is safe.</em></>,
    text: 'AI writes code fast. It does not tell you where it left the door open. We check exactly what you cannot see on your own.',
    cta: 'Check my app', from: 'from', book: 'Book a call',
  },
};

/**
 * Banda pentru cei care își construiesc singuri aplicația cu AI (proprietar, 2026-12-14: titlul 1, oferta B).
 * Verificările, prețul și linkul vin din pachetul `ai-app-review`, ca să nu existe două surse.
 */
export default async function AiBuiltCheck() {
  const locale = await getLocale();
  const en = locale === 'en';
  const t = en ? COPY.en : COPY.ro;
  const pkg = getServiceBySlug(locale, 'consultanta')?.packages.find(item => item.id === 'ai-app-review');
  if (!pkg) return null;
  return (
    <section className="section ai-built" aria-labelledby="ai-built-title">
      <div className="wrap">
        <div className="ai-built-panel">
          <div className="ai-built-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="ai-built-title">{t.title}</h2>
            <p>{t.text}</p>
            <div className="ai-built-cta">
              <Link href={packageHref('consultanta', pkg)} className="btn btn-primary">
                {t.cta}{offerPrice(pkg.from) && <> — {t.from} {pkg.from}</>} <span aria-hidden="true">→</span>
              </Link>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost ai-built-book">{t.book} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <ul className="ai-built-checks">{pkg.includes.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return <li key={item}><span className="ai-built-icon" aria-hidden="true"><Icon size={22} weight="light" /></span>{item}</li>;
          })}</ul>
        </div>
      </div>
    </section>
  );
}
