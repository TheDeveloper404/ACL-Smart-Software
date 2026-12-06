import FaqAccordion from './FaqAccordion';
import QuoteButton from '@/components/ui/QuoteButton';
import { Link } from '@/i18n/navigation';

// Întrebări frecvente pe două coloane: titlu + contact în stânga, întrebările în dreapta.
export default function FaqSection({ items, locale }: { items: { q: string; a: string }[]; locale: string }) {
  const en = locale === 'en';
  return <section className="svc-section" aria-labelledby="faq-title"><div className="wrap faq-layout">
    <div className="faq-intro">
      <h2 id="faq-title">{en ? 'Frequently asked' : 'Întrebări'} <em>{en ? 'questions' : 'frecvente'}</em></h2>
      <p>{en ? 'Can’t find your answer? We reply within 24h.' : 'Nu găsești răspunsul? Îți răspundem în 24h.'}</p>
      <QuoteButton className="faq-cta">{en ? 'Write to us' : 'Scrie-ne'} <span aria-hidden="true">→</span></QuoteButton>
      <Link href="/intrebari-frecvente" className="text-link faq-all">{en ? 'See all questions' : 'Vezi toate întrebările'} <span aria-hidden="true">→</span></Link>
    </div>
    <FaqAccordion items={items} />
  </div></section>;
}
