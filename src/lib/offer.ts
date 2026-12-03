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

/** Pachetele cu preț duc la cardul lor (evidențiat); cele „Cere ofertă” direct la formular. */
export function packageHref(service: string, pkg: { id: string; from: string }): string {
  return packagePage(service, pkg.id) ?? (offerPrice(pkg.from) ? `/servicii/${service}#${pkg.id}` : '/#contact');
}
