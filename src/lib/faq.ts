import { getServices } from '../data';
import { CONNECT, CONNECT_SLUG } from '../data/connect';
import { PACKAGE_DETAILS } from '../data/package-details';

export type FaqGroup = { id: string; title: string; href: string; items: { q: string; a: string }[] };

/**
 * Pagina „Întrebări frecvente” (decizie proprietar 2026-12-06): adună întrebările deja publicate pe site —
 * ACL Connect, cele 3 categorii și paginile pachetelor — fără texte noi. Dublurile (aceeași întrebare)
 * apar o singură dată, la prima apariție.
 */
export function getFaqGroups(locale: string): FaqGroup[] {
  const lang = locale === 'en' ? 'en' : 'ro';
  const seen = new Set<string>();
  const unique = (items: { q: string; a: string }[]) => items.filter(item => {
    const key = item.q.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const connect: FaqGroup = { id: CONNECT_SLUG, title: CONNECT[lang].title, href: `/servicii/${CONNECT_SLUG}`, items: unique(CONNECT[lang].faq) };
  const services = getServices(lang).map(service => ({
    id: service.slug,
    title: service.title,
    href: `/servicii/${service.slug}`,
    items: unique([...service.faq, ...service.packages.flatMap(pkg => PACKAGE_DETAILS[lang][pkg.id]?.faq ?? [])]),
  }));
  return [connect, ...services].filter(group => group.items.length > 0);
}
