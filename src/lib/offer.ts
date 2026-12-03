/** Numeric EUR amount for structured offers; an unpriced quote omits price. */
export function offerPrice(label: string): string | undefined {
  const match = label.match(/^€\s*([\d.,]+)/);
  return match ? match[1].replace(/[.,]/g, '') : undefined;
}

/** Pachetele cu preț duc la cardul lor (evidențiat); cele „Cere ofertă” direct la formular. */
export function packageHref(service: string, pkg: { id: string; from: string }): string {
  return offerPrice(pkg.from) ? `/servicii/${service}#${pkg.id}` : '/#contact';
}
