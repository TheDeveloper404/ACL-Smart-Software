'use client';

import { useState } from 'react';

/**
 * „Ce verifici în ofertă” ca listă pe care vizitatorul o bifează singur (proprietar, 2026-12-14).
 * Bifele rămân doar în pagină (nu se salvează nicăieri). Lângă listă: la ACL sunt toate bifate din start.
 */
export default function OfferChecklist({ items, locale }: { items: string[]; locale: string }) {
  const en = locale === 'en';
  const [checked, setChecked] = useState<Set<number>>(() => new Set());
  const toggle = (index: number) => setChecked(current => {
    const next = new Set(current);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  return <div className="pkg-offer-check">
    <ul>{items.map((item, index) => <li key={item}>
      <label>
        <input type="checkbox" checked={checked.has(index)} onChange={() => toggle(index)} />
        <span>{item}</span>
      </label>
    </li>)}</ul>
    <p className="pkg-offer-check-status">
      <span aria-live="polite">{en ? `${checked.size} of ${items.length} checked` : `${checked.size} din ${items.length} bifate`}</span>
      <strong>{en ? 'At ACL: all checked from the start' : 'La ACL: toate bifate din start'}</strong>
    </p>
  </div>;
}
