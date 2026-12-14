import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHero from '@/components/sections/PageHero';
import ContactStrip from '@/components/sections/ContactStrip';
import JsonLd from '@/components/seo/JsonLd';
import FaqAccordion from '../servicii/[slug]/FaqAccordion';
import { getFaqGroups } from '@/lib/faq';
import { breadcrumbDocument, localeAlternates, localePath, socialMetadata } from '@/lib/seo';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';

const PATH = '/intrebari-frecvente';

const COPY = {
  ro: {
    title: 'Întrebări frecvente — ACL Smart Software',
    description: 'Răspunsuri clare despre AI în firma ta, automatizări, costuri, durata proiectelor, codul predat, suport după lansare și audit de securitate.',
    idx: 'ÎNTREBĂRI FRECVENTE',
    hero: <>Întrebări și<br /><em>răspunsuri clare.</em></>,
    sub: 'Tot ce ne întreabă clienții despre servicii, costuri, colaborare și ce se întâmplă după lansare, într-un singur loc.',
    crumb: 'Întrebări frecvente', service: 'Vezi serviciul',
  },
  en: {
    title: 'Frequently asked questions — ACL Smart Software',
    description: 'Clear answers about AI in your business, automation, costs, project timelines, code ownership, support after launch and security audits.',
    idx: 'FAQ',
    hero: <>Questions and<br /><em>clear answers.</em></>,
    sub: 'Everything clients ask us about services, costs, collaboration and what happens after launch, in one place.',
    crumb: 'FAQ', service: 'View the service',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === 'en' ? COPY.en : COPY.ro;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: localeAlternates(PATH, locale),
    ...socialMetadata(locale, t.title, t.description, PATH),
  };
}

/** Pagina „Întrebări frecvente” (decizie proprietar 2026-12-07): singurul loc cu întrebări, grupate pe teme, în meniu. */
export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = locale === 'en' ? COPY.en : COPY.ro;
  const en = locale === 'en';
  return <>
    {/* Fără FAQPage: Google nu mai afișează rich results FAQ pentru site-uri comerciale (decizie anterioară, testată). */}
    <JsonLd data={breadcrumbDocument([{ name: en ? 'Home' : 'Acasă', path: localePath(locale, '/') }, { name: t.crumb, path: localePath(locale, PATH) }])} />
    <PageHero idx={t.idx} title={t.hero} sub={t.sub} />
    {getFaqGroups(locale).map(group => <section key={group.id} className="svc-section faq-page-group" aria-labelledby={`faq-group-${group.id}`}>
      <div className="wrap faq-layout">
        <div className="faq-intro">
          <h2 id={`faq-group-${group.id}`}>{group.title}</h2>
          {group.href && <Link href={group.href} className="text-link">{t.service} <ArrowRightIcon size={16} aria-hidden="true" /></Link>}
        </div>
        <div>
          <FaqAccordion items={group.items} idPrefix={`faq-${group.id}`} />
        </div>
      </div>
    </section>)}
    {/* Aceeași bandă ca pe Portofoliu și Despre noi, în locul formularului (proprietar, 2026-12-14). */}
    <ContactStrip variant="faq" />
  </>;
}
