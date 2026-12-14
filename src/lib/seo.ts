import type { Metadata } from 'next';

export const BASE = 'https://acl-smartsoftware.ro';

export const ORG_ID = `${BASE}/#organization`;

/** Profilul Google al firmei (Maps CID): link stabil, fără parametri de sesiune sau de urmărire. Folosit în `sameAs` și la recenzii. */
export const GOOGLE_PROFILE_URL = 'https://maps.google.com/?cid=8923279300927910444';

/**
 * Nod Organization minimal, de inclus în graful FIECĂREI pagini care îl referențiază.
 *
 * Google rezolvă referințele `@id` doar în interiorul structured data al aceleiași pagini
 * — un `{ '@id': ORG_ID }` care trimite spre nodul complet de pe homepage rămâne o
 * referință moartă, iar câmpuri ca `author.name` apar ca lipsă la validare. Nodul complet
 * (adresă, geo, program) rămâne pe homepage; aici e doar identitatea necesară.
 */
export const ORGANIZATION_NODE = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'ACL Smart Software SRL',
  url: BASE,
  logo: `${BASE}/icon.svg`,
} as const;

/** Paginile legale rămân accesibile, dar nu apar în Google (lasă locul paginilor de servicii). */
export const LEGAL_ROBOTS: Metadata['robots'] = { index: false, follow: true };

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList — apare direct sub titlu în rezultatele Google. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${BASE}${crumb.path}`,
    })),
  };
}

/**
 * Document JSON-LD complet cu doar breadcrumbs — pentru paginile de listare, care nu au
 * altă entitate proprie de descris. Paginile de detaliu își compun singure graful.
 */
export function breadcrumbDocument(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbJsonLd(crumbs)],
  };
}

/**
 * `alternates` (canonical + hreflang) pentru o pagină, dat fiind path-ul ei RO (fără
 * prefix), ex. '/servicii', '/servicii/aplicatii-web', '' pentru homepage.
 *
 * Fiecare pagină trebuie să-și seteze propriul canonical — niciodată moștenit de la layout
 * — altfel Google primește un semnal greșit ("indexează homepage-ul în locul ăsteia").
 * Pentru pagini fără variantă EN (paginile legale), `enAvailable: false` omite blocul
 * `languages`, ca să nu promitem o traducere care nu există.
 */
/** Prefixează un path RO cu `/en` când locale e engleză — folosit pt. breadcrumbs/link-uri. */
export function localePath(locale: string, path: string): string {
  return locale === 'en' ? `/en${path}` : path;
}

export function localeAlternates(path: string, locale: string, opts?: { enAvailable?: boolean }) {
  const enAvailable = opts?.enAvailable ?? true;
  const roUrl = `${BASE}${path}`;

  if (!enAvailable) return { canonical: roUrl };

  const enUrl = `${BASE}/en${path}`;
  return {
    canonical: locale === 'en' ? enUrl : roUrl,
    languages: { ro: roUrl, en: enUrl, 'x-default': roUrl },
  };
}

/** Page-specific share metadata with a localized 1200×630 image. */
export function socialMetadata(locale: string, title: string, description: string, path = ''): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = { url: BASE + localePath(locale, '/opengraph-image'), width: 1200, height: 630, alt: 'ACL Smart Software' };
  return {
    openGraph: {
      title, description, url: BASE + localePath(locale, path), siteName: 'ACL Smart Software', type: 'website',
      locale: locale === 'en' ? 'en_US' : 'ro_RO', images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
