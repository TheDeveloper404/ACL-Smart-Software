import { Link } from '@/i18n/navigation';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { getServiceBySlug } from '@/data';
import { LANDING_BY_SLUG, RELATED } from '@/data/landings';

/** Două linkuri spre servicii înrudite, pe aceleași clase ca previzualizarea de pe Acasă. */
export default function RelatedServices({ locale, slug }: { locale: string; slug: string }) {
  const en = locale === 'en';
  const items = (RELATED[en ? 'en' : 'ro'][slug] ?? []).flatMap(target => {
    const item = getServiceBySlug(locale, target) ?? (en ? undefined : LANDING_BY_SLUG[target]);
    return item ? [{ slug: target, title: item.title, short: item.short }] : [];
  });
  if (!items.length) return null;
  return <section className="svc-section" aria-labelledby="related-title"><div className="wrap">
    <div className="svc-section-head"><h2 id="related-title">{en ? 'Related' : 'Servicii'} <em>{en ? 'services' : 'conexe'}</em></h2></div>
    <div className="solutions-preview-grid">{items.map(item => <Link key={item.slug} href={`/servicii/${item.slug}`} className="solution-preview">
      <h3>{item.title}</h3><p>{item.short}</p>
      <span className="solution-preview-link">{en ? 'Explore the service' : 'Vezi serviciul'} <ArrowUpRightIcon size={18} aria-hidden="true" /></span>
    </Link>)}</div>
  </div></section>;
}
