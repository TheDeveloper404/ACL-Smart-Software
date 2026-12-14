import { PACKAGE_SLUGS } from '../data/package-details';

// Prețuri publicate: RO în lei („6.000 lei”, „2.500 lei / lună”), EN în euro („€1,200”) — decizie proprietar 2026-12-14.
const PRICE_EUR = /^€\s*([\d.,]+)/;
const PRICE_RON = /^([\d.,]+)\s*lei\b/;

/** Numeric amount for structured offers; an unpriced quote omits price. */
export function offerPrice(label: string): string | undefined {
  const match = label.match(PRICE_EUR) ?? label.match(PRICE_RON);
  return match ? match[1].replace(/[.,]/g, '') : undefined;
}

const BRAND_SUFFIX = ' | ACL Smart Software';
const TITLE_MAX = 60;

/**
 * Titlul paginii unui pachet, cu prețul în el (proprietar, 2026-12-14, idee de la snowglobe.ro): prețul crește click-urile
 * din Google. Ordinea: titlul SEO cu preț și brand → fără brand → numele scurt al pachetului cu preț, ca să încapă în
 * ~60 de caractere și prețul să nu fie tăiat. Pachetele fără preț păstrează titlul SEO cu brand.
 */
export function packageTitle(seoTitle: string, name: string, from: string, en: boolean): string {
  if (!offerPrice(from)) return seoTitle + BRAND_SUFFIX;
  const price = `${en ? 'from' : 'de la'} ${from}`;
  for (const title of [`${seoTitle}, ${price}${BRAND_SUFFIX}`, `${seoTitle}, ${price}`, `${name}, ${price}`]) {
    if (title.length <= TITLE_MAX) return title;
  }
  return `${name}, ${price}`;
}

/** ISO currency of a published price label, for `priceCurrency` in JSON-LD. */
export function offerCurrency(label: string): 'EUR' | 'RON' {
  return PRICE_RON.test(label) ? 'RON' : 'EUR';
}

/** Price fields for an Offer, with the billing unit when the public label specifies one. */
export function offerPriceFields(label: string) {
  const price = offerPrice(label);
  if (!price) return {};

  const priceCurrency = offerCurrency(label);
  const unit = label.match(/\/\s*(oră|hour|lună|month)\s*$/)?.[1];
  if (!unit) return { price, priceCurrency };

  const unitCode = unit === 'oră' || unit === 'hour' ? 'HUR' : 'MON';
  return {
    priceSpecification: {
      '@type': 'UnitPriceSpecification', price, priceCurrency,
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode },
    },
  };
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
  return packagePage(service, pkg.id) ?? packageDetailPath(service, pkg.id) ?? solutionHref(service);
}

/** Categoria pe /servicii (paginile de categorie au fost scoase 2026-12-14): ancora `#solution-<slug>` din ServicesExplorer. */
export function solutionHref(service: string): string {
  return `/servicii#solution-${service}`;
}
