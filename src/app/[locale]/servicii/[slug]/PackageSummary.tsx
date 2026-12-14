import type { ReactNode } from 'react';
import { APP_REVIEW_EN, APP_REVIEW_RO, COMPARISON_EN, COMPARISON_RO, PACKAGE_COSTS_EN, PACKAGE_COSTS_RO } from '@/data/package-guidance';
import { offerPrice } from '@/lib/offer';
import OfferChecklist from './OfferChecklist';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { ArrowUpIcon } from '@phosphor-icons/react/dist/ssr/ArrowUp';
import { BuildingsIcon } from '@phosphor-icons/react/dist/ssr/Buildings';
import { UsersThreeIcon } from '@phosphor-icons/react/dist/ssr/UsersThree';
import { TargetIcon } from '@phosphor-icons/react/dist/ssr/Target';

// Secțiunile pachetului ca elemente vizuale, nu liste de text (proprietar, 2026-12-14): jurnal de terminal, carduri „Te regăsești?”,
// bon de preț, linie de timp la predare, checklist interactiv. Textele sunt aceleași.
const FIT_ICONS = [BuildingsIcon, UsersThreeIcon, TargetIcon];

type Props = {
  pkgId: string;
  locale: string;
  title?: string;
  /** `false` = fără titlul „Ce obții” (paginile pachetelor; îl păstrează doar Smart Connect — proprietar, 2026-12-14). */
  showTitle?: boolean;
  includes: string[];
  excludes: string[];
  forWho?: string[];
  support?: string;
  /** Prețul de pornire, afișat sus pe „bonul” de preț. */
  price?: string;
  children?: ReactNode;
};

function PackageItems({ items, className }: { items: string[]; className?: string }) {
  return <ul className={className}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function PackageSummary({ pkgId, locale, title, showTitle = true, includes, excludes, forWho, support, price, children }: Props) {
  const en = locale === 'en';
  const costs = (en ? PACKAGE_COSTS_EN : PACKAGE_COSTS_RO)[pkgId];
  const comparison = costs && (en ? COMPARISON_EN : COMPARISON_RO);
  // Verificarea aplicațiilor AI: un rând în plus, în același stil, cu motivul pentru care nu ajunge să întrebi un AI.
  const whyNotAi = pkgId === 'ai-app-review' ? (en ? APP_REVIEW_EN : APP_REVIEW_RO).whyNotAi : undefined;
  const outsidePackage = [...excludes, ...(costs?.recurring ?? [])];
  const handover = [
    ...(support ? [...(comparison?.ownership ?? []), support] : []),
    ...(costs?.aftercare ? [costs.aftercare] : []),
  ];

  return (
    <section className="pkg-summary" {...(showTitle ? { 'aria-labelledby': 'package-outcome' } : { 'aria-label': title ?? (en ? 'What you get' : 'Ce obții') })}>
      <div className="wrap">
        {showTitle && <h2 className="pkg-page-title" id="package-outcome">{title ?? (en ? 'What you get' : 'Ce obții')}</h2>}
        {children && <div className="pkg-summary-example">{children}</div>}
        <div className="pkg-facts">
          <section className="pkg-facts-included" aria-labelledby="package-included">
            <h3 id="package-included">{en ? 'What’s included' : 'Ce primești'}</h3>
            <ul className="pkg-log">{includes.map(item => <li key={item}>
              <span className="pkg-log-ok" aria-hidden="true"><CheckIcon size={16} weight="bold" /></span><span>{item}</span>
            </li>)}</ul>
            {forWho && <div className="pkg-facts-group">
              <h4>{en ? 'Sound familiar?' : 'Te regăsești?'}</h4>
              <ul className="pkg-fit">{forWho.map((item, index) => {
                const Icon = FIT_ICONS[index % FIT_ICONS.length];
                return <li key={item}><span className="pkg-fit-icon" aria-hidden="true"><Icon size={20} weight="light" /></span><span>{item}</span></li>;
              })}</ul>
            </div>}
          </section>
          <section className="pkg-facts-pricing" aria-labelledby="package-pricing">
            <h3 id="package-pricing">{en ? 'Price and limits' : 'Preț și limite'}</h3>
            {price && offerPrice(price) && <p className="pkg-ticket-price"><span>{en ? 'starting from' : 'începând de la'}</span><strong>{price}</strong></p>}
            <div className="pkg-facts-group">
              <h4>{en ? 'Not included' : 'Nu e inclus'}</h4>
              <ul className="pkg-x">{outsidePackage.map(item => <li key={item}>
                <span className="pkg-x-mark" aria-hidden="true"><XIcon size={14} weight="bold" /></span><span>{item}</span>
              </li>)}</ul>
            </div>
            {costs && <div className="pkg-facts-group">
              <h4>{en ? 'What affects the price' : 'Ce influențează prețul'}</h4>
              <ul className="pkg-up">{costs.factors.map(item => <li key={item}>
                <span className="pkg-up-mark" aria-hidden="true"><ArrowUpIcon size={14} weight="bold" /></span><span>{item}</span>
              </li>)}</ul>
              {costs.notes?.map(note => <p key={note}>{note}</p>)}
            </div>}
          </section>
          {handover.length > 0 && <section className="pkg-facts-wide pkg-facts-handover pkg-facts-detail" aria-labelledby="package-handover">
            <h3 id="package-handover">{en ? 'Handover and support' : 'Predare și suport'}</h3>
            <ol className="pkg-handover-steps">{handover.map((item, index) => <li key={item}>
              <span className="pkg-handover-dot" aria-hidden="true">{index + 1}</span><span>{item}</span>
            </li>)}</ol>
          </section>}
          {whyNotAi && <section className="pkg-facts-wide pkg-facts-detail" aria-labelledby="package-why-not-ai">
            <h3 id="package-why-not-ai">{whyNotAi.title}</h3>
            <PackageItems items={whyNotAi.items} />
          </section>}
          {comparison && <section className="pkg-facts-wide pkg-facts-comparison pkg-facts-detail" aria-labelledby="package-comparison">
            <h3 id="package-comparison">{en ? 'What to check in your quote' : 'Ce verifici în ofertă'}</h3>
            <OfferChecklist items={support ? comparison.items : [...comparison.ownership, ...comparison.items]} locale={locale} />
          </section>}
        </div>
      </div>
    </section>
  );
}
