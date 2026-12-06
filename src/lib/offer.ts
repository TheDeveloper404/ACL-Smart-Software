import { PACKAGE_SLUGS } from '../data/package-details';

/** Numeric EUR amount for structured offers; an unpriced quote omits price. */
export function offerPrice(label: string): string | undefined {
  const match = label.match(/^€\s*([\d.,]+)/);
  return match ? match[1].replace(/[.,]/g, '') : undefined;
}

/** Pachete prezentate de un serviciu dedicat: linkurile lor duc acolo (decizie proprietar 2026-12-03). */
const PACKAGE_PAGES: Record<string, string> = { 'ai#integration': '/servicii/connect' };

export function packagePage(service: string, pkgId: string): string | undefined {
  return PACKAGE_PAGES[`${service}#${pkgId}`];
}

/** Pagina separată a unui pachet: `/servicii/<categorie>/<slug>` (decizie proprietar 2026-12-06). */
export function packageDetailPath(service: string, pkgId: string): string | undefined {
  const slug = PACKAGE_SLUGS[pkgId];
  return slug ? `/servicii/${service}/${slug}` : undefined;
}

/**
 * Link spre un pachet din alt loc al site-ului: pagina lui dedicată (Connect sau pagina pachetului),
 * mereu la începutul paginii, fără ancoră (ancorele între pagini aterizau la mijloc sau sub meniu).
 */
export function packageHref(service: string, pkg: { id: string }): string {
  return packagePage(service, pkg.id) ?? packageDetailPath(service, pkg.id) ?? `/servicii/${service}`;
}
