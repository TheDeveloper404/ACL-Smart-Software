'use client';

import type { MouseEvent, ReactNode } from 'react';

/** Evenimentul prin care un buton „Cere ofertă” precompletează pachetul în formularul din aceeași pagină. */
export const QUOTE_EVENT = 'acl:quote';

/**
 * „Cere ofertă” fără să plece de pe pagină: derulează la formularul `#contact` din aceeași pagină
 * și, dacă primește `pkg`, îl precompletează. Nu adaugă o intrare în istoric: un `#contact` în URL
 * făcea ca Back să rămână la formular în loc să revină unde era vizitatorul (măsurat 2026-12-06).
 * Fără JS rămâne o ancoră simplă spre formular.
 */
export default function QuoteButton({ pkg, className, service, children }: { pkg?: string; className?: string; service?: string; children: ReactNode }) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    const form = document.getElementById('contact');
    if (!form || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    if (pkg) window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: pkg }));
    // Derulare lină doar pe distanțe scurte; pe paginile lungi derularea lină dura peste 2s (măsurat), deci sare direct.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.dataset.reduceMotion === 'true';
    const near = Math.abs(form.getBoundingClientRect().top) < window.innerHeight * 1.5;
    form.scrollIntoView({ behavior: reduce || !near ? 'instant' : 'smooth', block: 'start' });
    document.getElementById('f-name')?.focus({ preventScroll: true });
  }
  // `data-track` doar unde exista deja evenimentul `service_cta` (butoanele de serviciu), nu pe linkuri noi.
  return <a href="#contact" className={className} data-track={service ? 'service_cta' : undefined} data-service={service} onClick={open}>{children}</a>;
}
