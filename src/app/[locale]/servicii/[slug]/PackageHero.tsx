import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import GlyphField from '@/components/ui/GlyphField';

type Props = {
  back: { href: string; label: string };
  title: string;
  kicker: string;
  intro: string;
  price?: string;
  duration: string;
  scope: { label: string; value: string };
  note: string;
  locale: string;
  children?: ReactNode;
};

export default function PackageHero({ back, title, kicker, intro, price, duration, scope, note, locale, children }: Props) {
  const en = locale === 'en';
  return <header className="svc-detail-hero pkg-page-hero">
    <GlyphField />
    <div className="wrap">
      <Link href={back.href} className="svc-back">← {back.label}</Link>
      <div className="svc-hero-grid">
        <div>
          <p className="eyebrow">{kicker}</p>
          <h1 className="svc-hero-title">{title}</h1>
          <p className="svc-hero-desc">{intro}</p>
        </div>
        <div className="svc-pricing-card">
          {price && <>
            <p className="from">{en ? 'Starting from' : 'Începând de la'}</p>
            <p className="price">{price}</p>
          </>}
          <dl className="meta">
            <div className="meta-row"><dt className="k">{en ? 'Timeline' : 'Durată'}</dt><dd className="v">{duration}</dd></div>
            <div className="meta-row"><dt className="k">{scope.label}</dt><dd className="v">{scope.value}</dd></div>
          </dl>
          {children}
          <p className="svc-price-note">{note}</p>
        </div>
      </div>
    </div>
  </header>;
}
