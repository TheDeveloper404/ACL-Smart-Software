import { Fragment, type ReactNode } from 'react';

// Numele firmei in text, ca in logo: Chakra Petch, „ACL” lime (2026-12-17, cerere proprietar).
const NAME = 'ACL Smart Software';

export function BrandName() {
  return <span className="brand-inline"><strong className="brand-acl">ACL</strong> Smart Software</span>;
}

/** Inlocuieste fiecare „ACL Smart Software” dintr-un text cu `<BrandName />`. */
export function withBrand(text: string): ReactNode {
  const parts = text.split(NAME);
  if (parts.length === 1) return text;
  return parts.map((part, i) => <Fragment key={i}>{i > 0 && <BrandName />}{part}</Fragment>);
}
