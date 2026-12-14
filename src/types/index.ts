/**
 * Un pachet productizat din interiorul unei arii de servicii — scope fix, preț „de la",
 * durată și livrabil clar. Afișat ca tabel pe pagina de arie; alimentează și nodurile
 * `Offer` din structured data.
 */
export interface ServicePackage {
  /** Slug local, unic în cadrul ariei — folosit ca ancoră (#) și cheie de listă. */
  id: string;
  name: string;
  /** Preț de pornire formatat: RO în lei („13.999 lei”, „1.750 lei / lună”), EN în euro („€2,799”), sau „Cere ofertă” / „Request a quote”. */
  from: string;
  /** Explains the starting scope or why a tailored quote is required. */
  priceNote: string;
  /** Durată formatată, ex. „5–8 săpt" sau „continuu". */
  duration: string;
  /** Model comercial, ex. „Scope fix" / „Retainer lunar" / „Preț fix pe livrabil". */
  model: string;
  /** 3–5 puncte: ce include pachetul. */
  includes: string[];
  /** O propoziție: ce rămâne clientul cu în mână la final. */
  deliverable: string;
}

export interface Service {
  slug: string;
  title: string;
  /** Situația clientului, afișată ca titlu de grup pe /servicii. */
  need: string;
  /** Pachetul din celula mare a bento-ului (2×2). */
  feature: string;
  /** O problemă reală per pachet, „înainte → după”; prima linie a fiecărei celule bento. */
  problems: { pkg: string; before: string; after: string }[];
  /** Un fapt deja publicat, afișat ca celulă scurtă în „Ce probleme rezolvăm”. */
  fact: { value: string; label: string };
  short: string;
  tags: string[];
  tagline: string;
  longDesc: string;
  packages: ServicePackage[];
  pricing: { from: string; duration: string; model: string };
  timeline: string;
  /** Titlu (fără sufixul de brand) și descriere pentru <title>/meta, scrise pe intenția de căutare. */
  seo: { title: string; description: string };
}

/** Conținutul paginii separate a unui pachet (`/servicii/<categorie>/<slug>`). */
export interface PackageDetail {
  intro: string;
  outcomeTitle?: string;
  forWho: string[];
  steps: { title: string; text: string }[];
  excludes: string[];
  seo: { title: string; description: string };
}

export interface Case {
  slug: string;
  tag: string;
  year: string;
  label: string;
  title: string;
  desc: string;
  /** Problema clientului, afișată în /portofoliu (2026-12-06; de confirmat de proprietar). */
  problem: string;
  /** Cum am rezolvat: funcțiile și integrările reale ale proiectului. */
  how: string[];
  services: string[];
  results: { n: string; l: string }[];
  image?: string;
  link?: string;
}

export interface ProcessStep {
  n: string;
  title: string;
  desc: string;
  deliver: string[];
}

export type Palette = 'lime' | 'blue' | 'orange' | 'violet';
export type Mode = 'dark' | 'light';
export type FontPair = 'grotesk' | 'geist' | 'serif' | 'plex';
export type Density = 'comfortable' | 'compact';

export interface Theme {
  palette: Palette;
  mode: Mode;
  fontPair: FontPair;
  density: Density;
}

/**
 * Pagină de serviciu dedicată unei intenții de căutare (doar RO), pe un slug istoric
 * `/servicii/<slug>`. Ofertele NU au prețuri proprii: trimit la pachetele existente din
 * `Service.packages` (`service` + `pkg`), ca prețul să rămână într-un singur loc.
 */
export interface Landing {
  slug: string;
  /** Aria-hub din SERVICES (link „înapoi” și breadcrumb). */
  hub: string;
  /** Nume scurt, folosit în breadcrumbs și în linkurile „Servicii conexe”. */
  title: string;
  short: string;
  seo: { title: string; description: string };
  eyebrow: string;
  h1: string;
  h1Em: string;
  intro: string;
  problems: { title: string; text: string }[];
  scenarios: { title: string; text: string }[];
  deliverables: string[];
  offers: { service: string; pkg: string }[];
}

/** Smart Connect: serviciul principal (un proces conectat cap-coadă), pagină proprie în afara SERVICES. */
export interface ConnectContent {
  title: string;
  tagline: string;
  intro: string;
  /** Prețul de pornire afișat, în moneda localei. */
  price: string;
  term: string;
  limit: string;
  /** Ce este serviciul, într-o frază, deasupra exemplelor. */
  howItWorks: string;
  /** `manual` = ce face clientul azi, de mână; `steps` = același proces conectat. */
  processes: { title: string; manual: string; steps: { tool: string; text: string }[] }[];
  includes: string[];
  /** „Te regăsești?”: cui îi folosește Smart Connect (proprietar, 2026-12-14). */
  forWho: string[];
  support: string;
  excludes: string[];
  steps: { title: string; text: string }[];
  seo: { title: string; description: string };
}
