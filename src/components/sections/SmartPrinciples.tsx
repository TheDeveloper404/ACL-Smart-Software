import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { NotePencilIcon } from '@phosphor-icons/react/dist/ssr/NotePencil';
import { UsersThreeIcon } from '@phosphor-icons/react/dist/ssr/UsersThree';

// Numele firmei, explicat prin trei reguli, fiecare legată de serviciul care o aplică.
const RULES = {
  ro: [
    { title: 'Automatizăm ce se repetă', text: 'Plata, factura, programarea sau răspunsul către client se fac singure, iar tu doar verifici.', href: '/servicii/connect', link: 'ACL Connect' },
    { title: 'Conectăm ce ai deja', text: 'Folosim aplicațiile pe care le plătești deja și scriem cod doar unde lipsește o legătură.', href: '/servicii/ai', link: 'Integrări API și asistenți AI' },
    { title: 'Construim doar ce lipsește', text: 'Pornim de la fluxul esențial, îl testăm cu oameni reali și abia apoi extindem.', href: '/servicii/produse', link: 'Site-uri, portaluri și SaaS' },
  ],
  en: [
    { title: 'We automate what repeats', text: 'Payments, invoices, bookings or replies to customers happen on their own, and you only check.', href: '/servicii/connect', link: 'ACL Connect' },
    { title: 'We connect what you already have', text: 'We use the applications you already pay for and write code only where a connection is missing.', href: '/servicii/ai', link: 'API integrations and AI assistants' },
    { title: 'We build only what is missing', text: 'We start from the core flow, test it with real people and only then extend it.', href: '/servicii/produse', link: 'Websites, portals and SaaS' },
  ],
};

const EXAMPLE = {
  ro: {
    label: 'Exemplu de automatizare',
    title: 'De la cerere la ofertă',
    steps: [
      { tool: 'Formular', text: 'Clientul trimite cererea din site.' },
      { tool: 'CRM', text: 'Cererea se salvează cu toate detaliile.' },
      { tool: 'Email', text: 'Clientul primește oferta.' },
    ],
  },
  en: {
    label: 'Automation example',
    title: 'From enquiry to quote',
    steps: [
      { tool: 'Form', text: 'The customer sends an enquiry from your site.' },
      { tool: 'CRM', text: 'The enquiry is saved with all its details.' },
      { tool: 'Email', text: 'The customer receives the quote.' },
    ],
  },
};

const STEP_ICONS = [NotePencilIcon, UsersThreeIcon, EnvelopeSimpleIcon];

export default async function SmartPrinciples() {
  const locale = (await getLocale()) === 'en' ? 'en' : 'ro';
  const example = EXAMPLE[locale];

  return (
    <section className="section smart-section" aria-labelledby="smart-title">
      <div className="wrap smart-layout">
        <div>
          <h2 id="smart-title">{locale === 'en' ? <>Smart, <em>meaning…</em></> : <>Smart, <em>adică…</em></>}</h2>
          <ul className="smart-rules">
            {RULES[locale].map(rule => (
              <li key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
                <Link href={rule.href} className="text-link">
                  {rule.link} <ArrowRightIcon size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <figure className="smart-example">
          <figcaption>
            <span className="smart-example-label">{example.label}</span>
            <strong>{example.title}</strong>
          </figcaption>
          <ol className="smart-example-steps">
            {example.steps.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <li key={step.tool}>
                  <span className="smart-example-icon"><Icon size={23} aria-hidden="true" /></span>
                  <div>
                    <strong>{step.tool}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </figure>
      </div>
    </section>
  );
}
