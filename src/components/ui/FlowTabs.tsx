'use client';

import { Children, useId, type ReactNode } from 'react';
import useRovingTabs from './useRovingTabs';

/**
 * Un singur flux vizibil, celelalte pe taburi. Panourile vin randate de pe server (copii),
 * deci textul tuturor fluxurilor rămâne în HTML; aici doar comutăm vizibilitatea.
 */
export default function FlowTabs({ titles, label, children }: { titles: string[]; label: string; children: ReactNode }) {
  const panels = Children.toArray(children);
  const { active, setActive, refs, onKeyDown } = useRovingTabs(titles.length);
  const id = useId();
  return <div className="flow-tabs">
    <div className="flow-tabs-list" role="tablist" aria-label={label}>
      {titles.map((title, i) => <button key={title} ref={el => { refs.current[i] = el; }} id={`${id}-tab-${i}`} type="button" role="tab"
        aria-selected={active === i} aria-controls={`${id}-panel-${i}`} tabIndex={active === i ? 0 : -1}
        className={active === i ? 'flow-tab is-active' : 'flow-tab'} onClick={() => setActive(i)} onKeyDown={e => onKeyDown(e, i)}>{title}</button>)}
    </div>
    {panels.map((panel, i) => <div key={titles[i]} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={active !== i}>{panel}</div>)}
  </div>;
}
