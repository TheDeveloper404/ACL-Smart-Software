'use client';

import { useLocale } from 'next-intl';
import { openCookieSettings } from '@/lib/consent';

// Control permanent pentru modificarea/retragerea acordului (Legea 506/2004 art. 4 alin. (5^5)).
export default function CookieSettingsButton({ className = 'cookie-settings-link' }: { className?: string }) {
  const en = useLocale() === 'en';
  return <button type="button" className={className} aria-haspopup="dialog" onClick={openCookieSettings}>
    {en ? 'Cookie settings' : 'Setări cookies'}
  </button>;
}
