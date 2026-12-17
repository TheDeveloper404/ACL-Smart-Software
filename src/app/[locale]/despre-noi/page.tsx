import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHero from '@/components/sections/PageHero';
import { withBrand } from '@/components/ui/BrandName';
import ContactStrip from '@/components/sections/ContactStrip';
import ClientReviews from '@/components/sections/ClientReviews';
import MotionSurface from '@/components/ui/MotionSurface';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbDocument, GOOGLE_PROFILE_URL, localeAlternates, localePath, socialMetadata } from '@/lib/seo';
import { REVIEWS } from '@/data/reviews';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { ChatCircleTextIcon } from '@phosphor-icons/react/dist/ssr/ChatCircleText';
import { EyeIcon } from '@phosphor-icons/react/dist/ssr/Eye';
import { KeyIcon } from '@phosphor-icons/react/dist/ssr/Key';
import { BuildingsIcon } from '@phosphor-icons/react/dist/ssr/Buildings';
import { GraduationCapIcon } from '@phosphor-icons/react/dist/ssr/GraduationCap';
import { TruckIcon } from '@phosphor-icons/react/dist/ssr/Truck';
import { WrenchIcon } from '@phosphor-icons/react/dist/ssr/Wrench';
import { FirstAidIcon } from '@phosphor-icons/react/dist/ssr/FirstAid';
import { BankIcon } from '@phosphor-icons/react/dist/ssr/Bank';
import type { Metadata } from 'next';

const COPY = {
  ro: {
    title: 'Dezvoltare software, AI și automatizări — Despre ACL Smart Software', description: 'ACL Smart Software, din Petroșani, Valea Jiului: integrăm inteligența artificială în procesele firmelor din județul Hunedoara și din toată România.',
    idx: 'DESPRE NOI', hero: <>Spunem ce construim.<br /><em>Și construim ce spunem.</em></>,
    sub: 'ACL Smart Software construiește aplicații, integrează AI și automatizează procese pentru firme. Discuți direct cu cine scrie codul, de la prima idee până după lansare.',
    storyLabel: 'Cine suntem', storyTitle: <>Lucrăm aproape<br />de <em>problema ta.</em></>,
    story: ["ACL Smart Software ajută companiile să își eficientizeze operațiunile prin aplicații web, portaluri, produse SaaS și automatizări bazate pe AI.","Sunt Liviu, fondatorul ACL Smart Software. Am peste 7 ani de experiență în dezvoltarea software: proiectez arhitectura aplicațiilor, scriu codul și le duc până în producție. Lucrezi direct cu mine, de la prima discuție până după lansare.","Dezvolt software adaptat fluxurilor tale reale și integrez inteligența artificială acolo unde aduce valoare concretă: mai puțină muncă manuală, procese mai rapide și productivitate mai bună.","Pun accent pe transparență la fiecare pas: pornesc de la problema reală, stabilim împreună funcționalitățile și bugetul, îți arăt progresul pe parcurs și, la final, îți predau integral codul, accesurile și ghidul de administrare."],
    workTitle: 'Cu cine lucrăm', workIntro: 'Lucrăm cu persoane fizice și juridice. Proiectele noastre includ companii, organizații și instituții din aceste domenii:', industries: ['Construcții', 'Educație', 'Transport', 'Servicii IT', 'Medical', 'Instituții publice'],
    principlesLabel: 'Colaborarea, explicată', principlesTitle: <>Ce înseamnă asta<br /><em>pentru tine.</em></>,
    principles: [
      { title: 'Știi ce construim și cât costă', desc: 'Stabilim funcțiile, livrabilele și oferta înainte de implementare. Dacă apar cerințe noi, discutăm impactul înainte să extindem proiectul.', proof: 'Scop și ofertă agreate' },
      { title: 'Vezi produsul pe parcurs', desc: 'Îți arătăm versiuni de lucru și discutăm feedbackul. Poți verifica dacă fluxurile sunt potrivite înainte de lansare.', proof: 'Demo-uri și feedback' },
      { title: 'Primești acces și explicații', desc: 'La predare primești codul și accesul la resursele agreate. Dacă vrei să continuăm după lansare, stabilim separat mentenanța.', proof: 'Cod, acces și documentație' },
    ],
    processLink: 'Vezi cele șase etape ale unui proiect', reviewLabel: 'Din partea clienților', reviewTitle: <>Colaborări, în<br /><em>cuvintele lor.</em></>,
  },
  en: {
    title: 'Software Development, AI and Automation — About ACL Smart Software', description: 'ACL Smart Software, based in Petroșani in the Jiu Valley, brings artificial intelligence into the workflows of businesses in Hunedoara County and Romania.',
    idx: 'ABOUT US', hero: <>We say what we build.<br /><em>And we build what we say.</em></>,
    sub: 'ACL Smart Software builds applications, integrates AI and automates processes for businesses. You talk directly to the person who writes the code, from the first idea to after launch.',
    storyLabel: 'Who we are', storyTitle: <>Close to the problem<br /><em>you need to solve.</em></>,
    story: ["ACL Smart Software helps businesses streamline their operations through web applications, portals, SaaS products and AI-powered automation.","I am Liviu, the founder of ACL Smart Software. I have more than 7 years of experience in software development: I design the application architecture, write the code and take it all the way to production. You work directly with me, from the first conversation until after launch.","I build software around your real workflows and integrate artificial intelligence where it adds concrete value: less manual work, faster processes and better productivity.","I focus on transparency at every step: I start from the real problem, we agree together on features and budget, I show you progress along the way and, at the end, I hand over all the code, access and the administration guide."],
    workTitle: 'Who we work with', workIntro: 'We work with individuals and legal entities. Our projects include businesses, organisations and institutions in these fields:', industries: ['Construction', 'Education', 'Transport', 'IT services', 'Healthcare', 'Public institutions'],
    principlesLabel: 'Working together, explained', principlesTitle: <>What this means<br /><em>for you.</em></>,
    principles: [
      { title: 'You know the scope and cost', desc: 'We agree on features, deliverables and the quote before implementation. If new requirements emerge, we discuss their impact before expanding the project.', proof: 'Agreed scope and quote' },
      { title: 'You see the product as it develops', desc: 'We show working versions and discuss your feedback. You can check whether the workflows fit before launch.', proof: 'Demos and feedback' },
      { title: 'You receive access and guidance', desc: 'At handover, you receive the code and access to agreed resources. If you want us to continue after launch, we agree on maintenance separately.', proof: 'Code, access and documentation' },
    ],
    processLink: 'Explore the six project stages', reviewLabel: 'From our clients', reviewTitle: <>Working together,<br /><em>in their words.</em></>,
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === 'en' ? COPY.en : COPY.ro;
  return { title: { absolute: t.title }, description: t.description, alternates: localeAlternates('/despre-noi', locale), ...socialMetadata(locale, t.title, t.description, '/despre-noi') };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = locale === 'en' ? COPY.en : COPY.ro;
  const icons = [ChatCircleTextIcon, EyeIcon, KeyIcon];
  const industryIcons = [BuildingsIcon, GraduationCapIcon, TruckIcon, WrenchIcon, FirstAidIcon, BankIcon];
  return <>
    <JsonLd data={breadcrumbDocument([{ name: locale === 'en' ? 'Home' : 'Acasă', path: localePath(locale, '/') }, { name: locale === 'en' ? 'About us' : 'Despre noi', path: localePath(locale, '/despre-noi') }])} />
    <PageHero idx={t.idx} title={t.hero} sub={withBrand(t.sub)} />
    <section className="section about-story"><div className="wrap">
      <div className="about-story-grid"><div>
          <div className="section-heading"><div><p className="eyebrow">{t.storyLabel}</p><h2>{t.storyTitle}</h2></div></div>
          <div className="story-copy">{t.story.map(p => <p key={p}>{withBrand(p)}</p>)}</div>
        </div>
        <MotionSurface className="industry-surface">
          <aside className="story-work industry-card">
            <h3>{t.workTitle}</h3><p>{t.workIntro}</p>
            <div className="industry-map">
              {/* Șase noduri (stânga/dreapta, câte trei); coordonatele urmează pozițiile din rebrand.css (.industry-grid li:nth-child). */}
              <svg className="industry-connections" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
                {['M70 52C160 52 140 200 200 200', 'M330 76C240 76 260 200 200 200', 'M70 188C140 188 140 200 200 200', 'M330 212C260 212 260 200 200 200', 'M70 324C160 324 140 200 200 200', 'M330 348C240 348 260 200 200 200'].map((d, i) => <g key={d}>
                  <path d={d} className="industry-wire" />
                  <path d={d} className="industry-packet" pathLength={1} style={{ animationDelay: `${i * -1}s` }} />
                </g>)}
              </svg>
              <span className="industry-hub" aria-hidden="true"><strong>ACL</strong><span>Smart Software</span></span>
              <ul className="industry-grid">{t.industries.map((industry, i) => {
                const Icon = industryIcons[i];
                return <li key={industry} style={{ animationDelay: `${i * -1}s` }}>
                  <span className="industry-node-icon"><Icon size={34} weight="light" aria-hidden="true" /></span>
                  <span>{industry}</span>
                </li>;
              })}</ul>
            </div>
          </aside>
        </MotionSurface>
      </div>
    </div></section>
    <section className="section collaboration-section"><div className="wrap">
      <div className="section-heading"><div><p className="eyebrow">{t.principlesLabel}</p><h2>{t.principlesTitle}</h2></div>
        <Link href="/#proces" className="text-link">{t.processLink}<ArrowUpRightIcon size={18} aria-hidden="true" /></Link></div>
      <MotionSurface className="collaboration-list">{t.principles.map((principle, i) => { const Icon = icons[i]; return <article className="collaboration-item" key={principle.title}>
        <div className="collaboration-symbol"><Icon size={30} weight="light" aria-hidden="true" /><span>0{i + 1}</span></div>
        <div><h3>{principle.title}</h3><p>{principle.desc}</p></div><span className="collaboration-proof">{principle.proof}</span>
      </article>; })}</MotionSurface>
    </div></section>
    <section className="section reviews-section"><div className="wrap">
      <div className="section-heading"><div><p className="eyebrow">{t.reviewLabel}</p><h2>{t.reviewTitle}</h2></div>
        {/* Link spre recenziile de pe profilul Google (proprietar, 2026-12-14). Fără notă sau număr scris de mână: s-ar învechi. */}
        <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-link">{locale === 'en' ? 'Our reviews on Google' : 'Recenziile noastre pe Google'}<ArrowUpRightIcon size={18} aria-hidden="true" /></a></div>
      <ClientReviews reviews={REVIEWS[locale === 'en' ? 'en' : 'ro']} locale={locale} />
    </div></section>
    <ContactStrip />
  </>;
}
