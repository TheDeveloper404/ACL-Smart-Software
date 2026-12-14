'use client';

import { useHolidaySeason } from './useHolidaySeason';

// Căciulă de Moș Crăciun pe pătratul logo-ului din Nav și footer (decizie proprietar 2026-12-14).
// Apare doar 1 decembrie – 7 ianuarie (useHolidaySeason); decor, fără text pentru cititoare de ecran.
export default function SantaHat() {
  const visible = useHolidaySeason();
  if (!visible) return null;
  return (
    <svg className="santa-hat" viewBox="0 0 24 20" aria-hidden="true" focusable="false">
      <path d="M3 15C5 7 10 2 17 3c3 .5 4.5 3 4 6-1.5-2-3.5-2.5-5-1.5-1 2.5 0 5.5 1 7.5Z" fill="#d62f2f" />
      <rect x="1.5" y="13.5" width="17" height="5" rx="2.5" fill="#f4f4f4" />
      <circle cx="21" cy="10" r="2.6" fill="#f4f4f4" />
    </svg>
  );
}
