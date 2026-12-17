'use client';

import { useState } from 'react';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';

type Side = 'many' | 'acl';
type Props = { labels: Record<Side, string>; steps: Record<Side, string[]>; toggleLabel: string };

/**
 * „La alte firme” / „La ACL”: pe desktop ambele coloane sunt vizibile; pe mobil comutatorul arată una singură,
 * iar cardurile ei apar pe rând (animația pornește când coloana devine vizibilă). Textul ambelor coloane
 * e randat pe server, deci rămâne în HTML.
 */
export default function ProblemCompare({ labels, steps, toggleLabel }: Props) {
  const [active, setActive] = useState<Side>('many');
  const sides: Side[] = ['many', 'acl'];
  return <div className="problem-compare" data-active={active}>
    <div className="problem-toggle" role="group" aria-label={toggleLabel}>
      {sides.map(side => <button key={side} type="button" className={`problem-toggle-btn is-${side}`} aria-pressed={active === side} onClick={() => setActive(side)}>{labels[side]}</button>)}
    </div>
    {sides.map(side => <div key={side} className={`problem-col is-${side}`}>
      <h3 className="problem-col-title">{labels[side]}</h3>
      <ol className="problem-steps">{steps[side].map((step, i) => <li key={step} className="problem-card">
        <span className="problem-card-n" aria-hidden="true">{i + 1}</span><span>{step}</span>
      </li>)}</ol>
      <span className="problem-verdict" aria-hidden="true">{side === 'acl' ? <CheckIcon size={18} weight="bold" /> : <XIcon size={18} weight="bold" />}</span>
    </div>)}
  </div>;
}
