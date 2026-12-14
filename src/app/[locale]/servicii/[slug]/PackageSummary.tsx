import type { ReactNode } from 'react';
import { APP_REVIEW_EN, APP_REVIEW_RO, COMPARISON_EN, COMPARISON_RO, PACKAGE_COSTS_EN, PACKAGE_COSTS_RO } from '@/data/package-guidance';
import PackageGuidance from './PackageGuidance';

type Props = {
  pkgId: string;
  locale: string;
  title?: string;
  includes: string[];
  excludes: string[];
  forWho?: string[];
  support?: string;
  children?: ReactNode;
};

function PackageItems({ items, className }: { items: string[]; className?: string }) {
  return <ul className={className}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function PackageSummary({ pkgId, locale, title, includes, excludes, forWho, support, children }: Props) {
  const en = locale === 'en';
  const costs = (en ? PACKAGE_COSTS_EN : PACKAGE_COSTS_RO)[pkgId];
  const comparison = costs && (en ? COMPARISON_EN : COMPARISON_RO);
  const review = pkgId === 'ai-app-review' ? (en ? APP_REVIEW_EN : APP_REVIEW_RO) : undefined;
  const outsidePackage = [...excludes, ...(costs?.recurring ?? [])];
  const handover = [
    ...(support ? [...(comparison?.ownership ?? []), support] : []),
    ...(costs?.aftercare ? [costs.aftercare] : []),
    ...(review?.delivery.items ?? []),
  ];

  return (
    <section className="pkg-summary" aria-labelledby="package-outcome">
      <div className="wrap">
        <h2 className="pkg-page-title" id="package-outcome">{title ?? (en ? 'What you get' : 'Ce obții')}</h2>
        {children && <div className="pkg-summary-example">{children}</div>}
        <div className="pkg-facts">
          <section className="pkg-facts-included" aria-labelledby="package-included">
            <h3 id="package-included">{en ? 'What’s included' : 'Ce primești'}</h3>
            <PackageItems items={includes} className="pkg-facts-deliverables" />
            {forWho && <div className="pkg-facts-group">
              <h4>{en ? 'When it helps' : 'Când îți este util'}</h4>
              <PackageItems items={forWho} />
            </div>}
          </section>
          <section className="pkg-facts-pricing" aria-labelledby="package-pricing">
            <h3 id="package-pricing">{en ? 'Price and limits' : 'Preț și limite'}</h3>
            <div className="pkg-facts-group">
              <h4>{en ? 'Outside the package' : 'În afara pachetului'}</h4>
              <PackageItems items={outsidePackage} />
            </div>
            {costs && <div className="pkg-facts-group">
              <h4>{en ? 'What affects the price' : 'Ce influențează prețul'}</h4>
              <PackageItems items={costs.factors} />
              {costs.notes?.map(note => <p key={note}>{note}</p>)}
            </div>}
          </section>
          {handover.length > 0 && <section className={`pkg-facts-wide pkg-facts-handover${review ? '' : ' pkg-facts-detail'}`} aria-labelledby="package-handover">
            <h3 id="package-handover">{review?.delivery.title ?? (en ? 'Handover and support' : 'Predare și suport')}</h3>
            <PackageItems items={handover} />
          </section>}
          {comparison && <section className="pkg-facts-wide pkg-facts-comparison pkg-facts-detail" aria-labelledby="package-comparison">
            <h3 id="package-comparison">{en ? 'What to check in your quote' : 'Ce verifici în ofertă'}</h3>
            <PackageItems items={support ? comparison.items : [...comparison.ownership, ...comparison.items]} />
          </section>}
          {review && <PackageGuidance sections={review.sections} />}
        </div>
      </div>
    </section>
  );
}
