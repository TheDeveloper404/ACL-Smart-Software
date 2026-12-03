import type { Service, Case, ProcessStep } from '@/types';
import { SERVICES } from './services';
import { SERVICES_EN } from './services.en';
import { CASES_EN } from './portfolio.en';

export { SERVICES };

export const SERVICE_BY_SLUG = Object.fromEntries(SERVICES.map(s => [s.slug, s]));
const SERVICE_BY_SLUG_EN = Object.fromEntries(SERVICES_EN.map(s => [s.slug, s]));

export function getServices(locale: string): Service[] {
  return locale === 'en' ? SERVICES_EN : SERVICES;
}

export function getServiceBySlug(locale: string, slug: string): Service | undefined {
  return locale === 'en' ? SERVICE_BY_SLUG_EN[slug] : SERVICE_BY_SLUG[slug];
}

export const CASES: Case[] = [
  {
    slug: 'meridian-transconstruct',
    tag: 'Construcții & Prezență online',
    year: '2026',
    label: 'MERIDIAN TRANSCONSTRUCT',
    title: 'Website de prezentare pentru o firmă de construcții',
    desc: 'Website pentru Meridian Transconstruct, firmă de construcții din Petroșani: prezentarea serviciilor, portofoliu de lucrări cu fotografii reale și căi clare de contact pentru cereri de ofertă.',
    services: ['produse'],
    results: [{ n: 'Servicii', l: 'Prezentate pe tipuri de lucrări' }, { n: 'Portofoliu', l: 'Fotografii din proiecte reale' }, { n: 'Contact', l: 'Cereri de ofertă' }],
    image: '/meridian-preview.png',
    link: 'https://meridian-transconstruct.ro/',
  },
  {
    slug: 'detalia',
    tag: 'Comunitate & Arhitectură',
    year: '2026',
    label: 'DETALIA',
    title: 'Platformă comunitară pentru detalii de execuție în construcții',
    desc: 'Comunitate profesională unde arhitecți, constructori și beneficiari dezbat detalii de execuție pe roluri — publici un detaliu, alți profesioniști propun soluții direct peste el, iar comunitatea validează deschis.',
    services: ['produse'],
    results: [{ n: 'Pe roluri', l: 'Arhitect / constructor / beneficiar' }, { n: 'Validare', l: 'Deschisă, cu nume' }, { n: 'Comunitate', l: 'Profesională' }],
    image: '/detalia-current.jpg',
    link: 'https://detalia.ro/',
  },
  {
    slug: 'seminarul-teologic-filadelfia',
    tag: 'Educație & Portal',
    year: '2026',
    label: 'SEMINARUL TEOLOGIC FILADELFIA',
    title: 'Portal pentru studenți și profesori — Seminarul Filadelfia',
    desc: 'Seminarul avea nevoie de un portal pentru studenți și profesori, cu acces la cursuri și materiale educaționale. Am construit un spațiu digital pentru această nevoie.',
    services: ['produse'],
    results: [],
    image: '/seminarul-teologic-preview.png',
    link: 'https://seminarulteologicfiladelfia.ro/',
  },
  {
    slug: 'filadelfia',
    tag: 'Non-profit & Religie',
    year: '2025',
    label: 'FILADELFIA',
    title: 'Site instituțional — Biserica Penticostală Filadelfia Petroșani',
    desc: 'Prezență online modernă pentru o comunitate locală din Petroșani. Design curat, conținut editorial, optimizat pentru mobil și motoare de căutare.',
    services: ['produse'],
    results: [{ n: 'Mobile-first', l: 'Design responsive' }, { n: 'SEO', l: 'Optimizat local' }],
    image: '/filadelfia-preview.png',
    link: 'https://www.filadelfia-petrosani.ro/',
  },
  {
    slug: 'flotapro',
    tag: 'Transport & SaaS',
    year: '2025',
    label: 'FLOTAPRO',
    title: 'Platformă SaaS pentru gestionarea facturilor Uber Fleet',
    desc: 'Aplicație multi-tenant pentru Uber Fleet Partners: import CSV din rapoartele Uber, generare facturi în format CSV/XLS, abonamente cu plăți online prin EuPlatesc și securitate avansată cu audit logging.',
    services: ['produse', 'ai'],
    results: [{ n: 'Conturi separate', l: 'Pentru fiecare flotă' }, { n: 'CSV/XLS', l: 'Facturi auto-generate' }, { n: 'EuPlatesc', l: 'Plăți integrate' }],
    image: '/flotapro-preview.png',
    link: 'https://flotapro.ro/',
  },
  {
    slug: 'itcustom',
    tag: 'E-commerce & Automatizări',
    year: '2024',
    label: 'IT CUSTOM',
    title: 'Platformă e-commerce, dropshipping și automatizări pentru afaceri',
    desc: 'Soluții complete pentru antreprenori: magazine online, integrări cu furnizori, feed-uri XML, automatizări de procese și consultanță digitală pentru scalarea afacerilor.',
    services: ['produse', 'ai'],
    results: [{ n: 'E-commerce', l: 'Magazine online' }, { n: 'XML feeds', l: 'Integrări furnizori' }, { n: 'Automatizări', l: 'Procese digitalizate' }],
    image: '/itcustom-preview.png',
    link: 'https://itcustom.ro/',
  },
];

export function getCases(locale: string): Case[] {
  return locale === 'en' ? CASES_EN : CASES;
}

export const STEPS: ProcessStep[] = [
  {
    "n": "01",
    "title": "Consultanță",
    "desc": "Discutăm ce vrei să rezolvi, cine va folosi produsul și ce contează în prima versiune. Stabilim scopul înainte de implementare.",
    "deliver": [
      "Nevoia definită clar",
      "Priorități agreate",
      "Estimare inițială"
    ]
  },
  {
    "n": "02",
    "title": "Arhitectură",
    "desc": "Transformăm ideea în fluxuri și un design pe care îl poți discuta. Alegem o soluție tehnică potrivită proiectului.",
    "deliver": [
      "Fluxuri de utilizare",
      "Propunere de interfață",
      "Plan de implementare"
    ]
  },
  {
    "n": "03",
    "title": "Dezvoltare",
    "desc": "Construim în etape și îți arătăm versiuni funcționale în demo-uri la aproximativ două săptămâni. Poți verifica produsul și da feedback în timp ce acesta prinde formă.",
    "deliver": [
      "Versiuni funcționale",
      "Demo-uri și feedback",
      "Progres comunicat"
    ]
  },
  {
    "n": "04",
    "title": "Testare",
    "desc": "Verificăm fluxurile importante, cazurile de eroare și regulile de acces înainte de lansare. Reparăm problemele identificate în scopul agreat.",
    "deliver": [
      "Fluxuri principale verificate",
      "Erori remediate",
      "Versiune pregătită de lansare"
    ]
  },
  {
    "n": "05",
    "title": "Lansare",
    "desc": "Publicăm produsul în mediul stabilit și verificăm că este disponibil. Primești acces și explicațiile necesare pentru a-l folosi.",
    "deliver": [
      "Produs disponibil",
      "Accesurile agreate",
      "Instrucțiuni de utilizare"
    ]
  },
  {
    "n": "06",
    "title": "Mentenanță",
    "desc": "După lansare primești un an de suport gratuit pentru utilizare și remedierea erorilor produsului livrat. Funcționalitățile noi și intervențiile suplimentare se stabilesc separat.",
    "deliver": [
      "Un an de suport gratuit",
      "Ajutor la utilizare și remedieri",
      "Plan separat pentru dezvoltări noi"
    ]
  }
];

export const STEPS_EN: ProcessStep[] = [
  { n: '01', title: 'Consulting', desc: 'We discuss what you want to solve, who will use the product and what matters in the first version. We agree on the scope before implementation.', deliver: ['A clearly defined need', 'Agreed priorities', 'An initial estimate'] },
  { n: '02', title: 'Architecture', desc: 'We turn the idea into workflows and a design you can discuss. We choose a technical approach that fits the project.', deliver: ['User workflows', 'Interface proposal', 'Implementation plan'] },
  { n: '03', title: 'Development', desc: 'We build in stages and show working versions in demos approximately every two weeks. You can check the product and give feedback while it develops.', deliver: ['Working versions', 'Demos and feedback', 'Progress updates'] },
  { n: '04', title: 'Testing', desc: 'We check the important workflows, error cases and access rules before launch. We fix identified issues within the agreed scope.', deliver: ['Main workflows checked', 'Errors addressed', 'A version ready for launch'] },
  { n: '05', title: 'Launch', desc: 'We publish the product in the agreed environment and check that it is available. You receive access and the guidance needed to use it.', deliver: ['Live product', 'Agreed access', 'Usage instructions'] },
  { n: '06', title: 'Maintenance', desc: 'After launch, you receive one year of free support for usage help and bug fixes in the delivered product. New features and additional work are agreed separately.', deliver: ['One year of free support', 'Usage help and bug fixes', 'Separate plan for new features'] },
];

export function getSteps(locale: string): ProcessStep[] {
  return locale === 'en' ? STEPS_EN : STEPS;
}
