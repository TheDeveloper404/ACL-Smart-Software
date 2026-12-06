'use client';

import { useEffect } from 'react';

/**
 * Evidențiază cardul de pachet din ancora URL-ului (ex. /servicii/produse#app-web),
 * cu același efect ca la hover. `:target` nu se actualizează la navigarea client din Next
 * (History API), de aceea citim hash-ul după montare și la fiecare schimbare.
 */
export default function PackageHighlight() {
  useEffect(() => {
    const apply = () => {
      // Cardurile pachetelor (`.pkg-card`), ținta ancorelor din tabelul comparativ.
      document.querySelectorAll('.pkg-card.is-targeted').forEach(card => card.classList.remove('is-targeted'));
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const card = document.getElementById(id);
      if (card?.classList.contains('pkg-card')) card.classList.add('is-targeted');
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);
  return null;
}
