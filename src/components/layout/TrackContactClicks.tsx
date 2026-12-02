'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';

/**
 * Un singur listener delegat pentru clickurile de contact. Montat doar cu consimțământ
 * pentru analytics (vezi ConsentAnalytics). Trimite doar tipul clickului, locul din pagină
 * și slug-ul serviciului — niciodată adresa, numărul sau alt conținut.
 */
export default function TrackContactClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      const location = link.closest('footer') ? 'footer' : link.closest('#contact') ? 'contact' : 'page';
      if (href.startsWith('mailto:')) track('email_click', { location });
      else if (href.startsWith('tel:')) track('phone_click', { location });
      else if (link.dataset.track === 'service_cta') track('service_cta_click', { service: link.dataset.service ?? '' });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
