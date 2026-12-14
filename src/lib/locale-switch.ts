// Schimbarea limbii din header (2026-12-14). La RO ↔ EN, Next remontează tot layout-ul `[locale]`,
// deci fiecare secțiune vizibilă își relua animația de intrare și pagina „sărea”.
// Nav marchează momentul schimbării; `RevealOnScroll` nu mai reia animația în fereastra asta,
// iar layout-ul face un crossfade scurt doar pentru tipul de tranziție de mai jos.
export const LOCALE_SWITCH_TYPE = 'locale-switch';

let switchedAt = 0;

export function markLocaleSwitch() {
  switchedAt = Date.now();
}

export function isLocaleSwitching() {
  return Date.now() - switchedAt < 1500;
}
