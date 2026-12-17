import { getLocale } from 'next-intl/server';
import ProblemCompare from '@/components/ui/ProblemCompare';
import { ArrowDownIcon } from '@phosphor-icons/react/dist/ssr/ArrowDown';

const COPY = {
  ro: {
    eyebrow: 'Când ceva se strică', title: 'Site-ul și automatizările merg.', titleEm: 'Până într-o zi.',
    sub: 'Site-ul cade în plină campanie. Formularul nu mai trimite cereri și afli după o lună. O factură nu mai pleacă. Pe cine suni?',
    toggle: 'Compară', labels: { many: 'La alte firme', acl: 'La ACL' },
    steps: {
      many: ['Deschizi un tichet și primești un răspuns automat', 'Cine ți-a făcut site-ul a plecat sau nu mai răspunde', 'Pierzi clienți cât aștepți, iar reparația vine după zile'],
      acl: ['Scrii direct omului care l-a construit', 'Știe deja site-ul, procesul tău și aplicațiile conectate', 'Nu explici nimic de la zero. Răspunde același om.'],
    },
    bridge: 'Ce vrei să rezolvi?',
  },
  en: {
    eyebrow: 'When something breaks', title: 'Your site and automations work.', titleEm: 'Until one day.',
    sub: 'Your site goes down mid-campaign. The contact form stops sending requests and you find out a month later. An invoice stops going out. Who do you call?',
    toggle: 'Compare', labels: { many: 'Elsewhere', acl: 'At ACL' },
    steps: {
      many: ['You open a ticket and get an automated reply', 'Whoever built your site has left or stopped answering', 'You lose customers while you wait, and the fix takes days'],
      acl: ['You write directly to the person who built it', 'They already know your site, your process and the connected apps', 'You explain nothing from scratch. The same person answers.'],
    },
    bridge: 'What would you like to solve?',
  },
};

/** Acasă, între hero și Soluții: problema de după lansare, „La alte firme” față de „La ACL” (cerere proprietar 2026-12-07; text nou 2026-12-17). */
export default async function HomeProblem() {
  const t = (await getLocale()) === 'en' ? COPY.en : COPY.ro;
  return <section className="section home-problem" aria-labelledby="home-problem-title">
    {/* Fără JavaScript, ambele coloane rămân vizibile și pe mobil. */}
    <noscript><style>{'.problem-compare .problem-col{display:flex!important}.problem-toggle{display:none!important}'}</style></noscript>
    <div className="wrap">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="home-problem-title">{t.title} <em>{t.titleEm}</em></h2>
      <p className="home-problem-sub">{t.sub}</p>
      <ProblemCompare labels={t.labels} steps={t.steps} toggleLabel={t.toggle} />
      <p className="home-problem-bridge">{t.bridge} <ArrowDownIcon size={18} aria-hidden="true" /></p>
    </div>
  </section>;
}
