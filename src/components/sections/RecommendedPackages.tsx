import { Link } from '@/i18n/navigation';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { getServiceBySlug } from '@/data';
import { RECOMMENDED } from '@/data/landings';
import { offerPrice, packageHref } from '@/lib/offer';

/** „Recomandate împreună”: trei pachete din alte servicii, fiecare cu motivul recomandării. */
export default function RecommendedPackages({ locale, slug }: { locale: string; slug: string }) {
  const en = locale === 'en';
  const items = (RECOMMENDED[en ? 'en' : 'ro'][slug] ?? []).flatMap(rec => {
    const pkg = getServiceBySlug(locale, rec.service)?.packages.find(p => p.id === rec.pkg);
    return pkg ? [{ ...rec, pkg }] : [];
  });
  if (!items.length) return null;
  return <section className="svc-section" aria-labelledby="recommended-title"><div className="wrap">
    <div className="svc-section-head"><h2 id="recommended-title">{en ? 'Recommended' : 'Recomandate'} <em>{en ? 'together' : 'împreună'}</em></h2></div>
    <ul className="recommended-grid">{items.map(({ service, pkg, tag, reason }) => <li key={pkg.id}>
      <Link href={packageHref(service, pkg)} className="recommended-card">
        <span className="recommended-tag">{tag}</span>
        <h3>{pkg.name}</h3>
        <p>{reason}</p>
        <span className="recommended-price">
          {offerPrice(pkg.from) ? <span>{en ? 'from ' : 'de la '}<strong>{pkg.from}</strong></span> : <strong>{pkg.from}</strong>}
          <ArrowRightIcon size={20} aria-hidden="true" />
        </span>
      </Link>
    </li>)}</ul>
  </div></section>;
}
