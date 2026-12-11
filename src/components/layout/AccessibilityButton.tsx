'use client';

import { useLocale } from 'next-intl';
import { openAccessibilityPanel } from '@/lib/accessibility';

// Setarile de accesibilitate se deschid din footer (butonul plutitor a fost scos ca sa ramana loc pentru Smarty).
export default function AccessibilityButton() {
  const en = useLocale() === 'en';
  return <button type="button" className="cookie-settings-link" aria-haspopup="dialog" aria-controls="accessibility-panel" onClick={openAccessibilityPanel}>
    {en ? 'Accessibility' : 'Accesibilitate'}
  </button>;
}
