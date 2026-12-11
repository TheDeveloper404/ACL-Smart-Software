'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { A11Y_KEY, DEFAULT_A11Y, OPEN_A11Y_EVENT, normalizeA11y, applyA11y, type A11yPrefs } from '@/lib/accessibility';

// Logo-ul oficial WhatsApp (glif din simple-icons, CC0), scris direct ca să nu încărcăm tot pachetul în client.
const WHATSAPP_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

/** `showWhatsApp`: butonul plutitor WhatsApp; cand asistentul Smarty e activ, locul lui il ia Smarty. */
export default function ThemePanel({ showWhatsApp = true }: { showWhatsApp?: boolean }) {
  const en = useLocale() === 'en';
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_A11Y);
  // Butonul care a deschis panoul (linkul din footer): focusul revine pe el la inchidere.
  const opener = useRef<HTMLElement | null>(null);
  const close = useRef<HTMLButtonElement>(null);
  const settings = en ? 'Accessibility settings' : 'Setări de accesibilitate';
  useEffect(() => {
    try {
      const stored = normalizeA11y(JSON.parse(localStorage.getItem(A11Y_KEY) || '{}'));
      // Synchronize persisted browser preferences after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPrefs(stored);
      applyA11y(stored);
      localStorage.removeItem('acl-tweaks-v2');
    } catch { applyA11y(DEFAULT_A11Y); }
  }, []);
  useEffect(() => { if (open) close.current?.focus(); }, [open]);
  useEffect(() => {
    const show = () => { opener.current = document.activeElement as HTMLElement | null; setOpen(true); };
    window.addEventListener(OPEN_A11Y_EVENT, show);
    return () => window.removeEventListener(OPEN_A11Y_EVENT, show);
  }, []);
  function dismiss() { setOpen(false); opener.current?.focus(); }
  function change(key: keyof A11yPrefs) {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    applyA11y(next);
    try { localStorage.setItem(A11Y_KEY, JSON.stringify(next)); } catch {}
  }
  const rows: { key: keyof A11yPrefs; name: string; description: string }[] = [
    { key: 'reduceMotion', name: en ? 'No animations' : 'Fără animații', description: en ? 'Stop motion and transitions' : 'Oprește mișcarea și tranzițiile' },
    { key: 'largeText', name: en ? 'Larger text' : 'Text mai mare', description: en ? 'Increase reading size' : 'Mărește textul pentru citire' },
    { key: 'highContrast', name: en ? 'High contrast' : 'Contrast ridicat', description: en ? 'Emphasize text and borders' : 'Evidențiază textul și marginile' },
  ];
  return <>
    {showWhatsApp && <a className="wa-btn" href="https://wa.me/40758154490" target="_blank" rel="noopener noreferrer" aria-label={en ? 'Contact us on WhatsApp' : 'Contactează-ne pe WhatsApp'}><svg className="wa-logo" viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d={WHATSAPP_PATH} /></svg></a>}
    {open && <aside id="accessibility-panel" className="theme-panel" role="dialog" aria-label={settings} onKeyDown={event => { if (event.key === 'Escape') dismiss(); }}><div className="theme-panel-header"><span>{en ? 'Accessibility' : 'Accesibilitate'}</span><button ref={close} type="button" aria-label={en ? 'Close' : 'Închide'} onClick={dismiss}><XIcon size={20} aria-hidden="true" /></button></div><div className="a11y-list">{rows.map(row => <div className="a11y-row" key={row.key}><span className="a11y-info"><span className="a11y-name" id={`pref-${row.key}`}>{row.name}</span><span className="a11y-desc">{row.description}</span></span><button type="button" className={`a11y-toggle${prefs[row.key] ? ' is-on' : ''}`} role="switch" aria-checked={prefs[row.key]} aria-labelledby={`pref-${row.key}`} onClick={() => change(row.key)}><span className="a11y-thumb" /></button></div>)}</div></aside>}
  </>;
}
