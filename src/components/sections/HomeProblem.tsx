import { getLocale } from 'next-intl/server';
import ProblemCompare from '@/components/ui/ProblemCompare';
import { ArrowDownIcon } from '@phosphor-icons/react/dist/ssr/ArrowDown';

const COPY = {
  ro: {
    eyebrow: 'După lansare', title: 'Automatizarea merge.', titleEm: 'Până într-o zi.',
    sub: 'O factură nu mai pleacă. Asistentul AI răspunde greșit. Pe cine suni?',
    toggle: 'Compară', labels: { many: 'La mulți', acl: 'La ACL' },
    steps: {
      many: ['Scrii la firmă și ajungi la un departament de suport', 'Omul care l-a construit lucrează acum la alte proiecte', 'Explici totul de la zero și aștepți zile pentru o reparație'],
      acl: ['Scrii direct celui care l-a construit', 'Știe deja procesul tău și aplicațiile conectate', 'Nu explici nimic de la zero. Răspunde același om.'],
    },
    bridge: 'Ce vrei să rezolvi?',
  },
  en: {
    eyebrow: 'After launch', title: 'The automation works.', titleEm: 'Until one day.',
    sub: 'An invoice stops going out. The AI assistant gives a wrong answer. Who do you call?',
    toggle: 'Compare', labels: { many: 'Elsewhere', acl: 'At ACL' },
    steps: {
      many: ['You write to the company and reach a support desk', 'The person who built it now works on other projects', 'You explain everything from scratch and wait days for a fix'],
      acl: ['You write directly to the person who built it', 'They already know your process and the connected applications', 'You explain nothing from scratch. The same person answers.'],
    },
    bridge: 'What would you like to solve?',
  },
};

/** Acasă, între hero și Soluții: problema de după lansare, „La mulți” față de „La ACL” (cerere proprietar 2026-12-07). */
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
