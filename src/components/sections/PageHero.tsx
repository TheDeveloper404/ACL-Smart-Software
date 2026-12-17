import type { ReactNode } from 'react';
import GlyphField from '@/components/ui/GlyphField';

interface PageHeroProps {
  idx: string;
  title: ReactNode;
  sub?: ReactNode;
  /** Conținut suplimentar sub subtitlu (ex.: caruselul de logo-uri de pe /servicii). */
  children?: ReactNode;
}

// Câmp decorativ de caractere (fundal „data"), determinist ca serverul și clientul să randeze identic.
const CHARS = '01';
let seed = 7;
const GLYPHS = Array.from({ length: 14 }, () => Array.from({ length: 72 }, () => { seed = (seed * 16807) % 2147483647; return seed % 5 === 0 ? ' ' : CHARS[seed % CHARS.length]; }).join(' ')).join('\n');

// Un singur hero centrat pentru toate paginile interioare (decizie proprietar 2026-12-06).
export default function PageHero({ idx, title, sub, children }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className="grid-bg" aria-hidden="true" />
      <div className="hero-beam" aria-hidden="true" />
      <pre className="hero-glyphs" aria-hidden="true">{GLYPHS}</pre>
      <GlyphField />
      <div className="wrap">
        <p className="eyebrow">{idx}</p>
        <h1>{title}</h1>
        {sub && <p className="page-hero-sub">{sub}</p>}
        {children}
      </div>
    </header>
  );
}
