'use client';

import type { CSSProperties } from 'react';
import { useHolidaySeason } from './useHolidaySeason';

// Ninsoare de sărbători, doar în hero-ul de pe Acasă (decizie proprietar 2026-12-14).
// Apare între 1 decembrie și 7 ianuarie și dispare singură după aceea (useHolidaySeason).
// Doar CSS (translate + opacity); ascunsă la reduce-motion (sistem sau setarea din panou), fără click-uri.

// Poziții fixe (nu aleatoare): același aspect la fiecare vizită.
const FLAKES = Array.from({ length: 40 }, (_, i) => ({
  x: `${(i * 37 + 11) % 100}%`,
  size: `${3 + ((i * 7) % 5)}px`,
  duration: `${8 + ((i * 13) % 7)}s`,
  delay: `${-((i * 29) % 14)}s`,
  drift: `${(((i * 17) % 5) - 2) * 14}px`,
  opacity: 0.55 + (i % 4) * 0.12,
}));

export default function Snowfall() {
  const visible = useHolidaySeason();
  if (!visible) return null;
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          style={{ '--x': f.x, '--size': f.size, '--duration': f.duration, '--delay': f.delay, '--drift': f.drift, '--opacity': f.opacity } as CSSProperties}
        />
      ))}
    </div>
  );
}
