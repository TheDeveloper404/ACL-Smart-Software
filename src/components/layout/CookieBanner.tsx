'use client';

import { useState, useEffect, useRef, useId } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

import {
  ALL_PURPOSES, NO_PURPOSES, OPEN_SETTINGS_EVENT, hasDecided, migrateLegacyConsent, openCookieSettings,
  readConsent, saveConsent, subscribeConsent, takeSettingsRequest, type ConsentAction, type ConsentPurpose, type ConsentPurposes,
} from '@/lib/consent';

// Primul nivel: „Acceptă toate” și „Refuză toate” la același nivel și cu aceeași clasă (Legea 506/2004
// art. 4 alin. (5^2), (5^4) lit. c)); preferințele detaliate separat (alin. (5^3)). Nicio opțiune
// preselectată (alin. (5^4) lit. a)); închiderea dialogului fără alegere nu înseamnă acord.
const COPY = {
  ro: {
    aria: 'Consimțământ cookie-uri',
    text: <>Folosim stocare strict necesară pentru limbă, setările de accesibilitate, alegerea ta și protecția împotriva roboților (Cloudflare). Cu acordul tău activăm și statistici de utilizare (Vercel Web Analytics) și măsurarea performanței paginilor (Vercel Speed Insights); până alegi, nu pornește nimic opțional. Poți schimba sau retrage oricând acordul din „Setări cookies”, în subsolul paginii. Detalii în{' '}
      <Link href="/cookies">Politica Cookies</Link>{' '}și{' '}
      <Link href="/politica-confidentialitate">Politica de confidențialitate</Link>.</>,
    accept: 'Acceptă toate',
    reject: 'Refuză toate',
    customize: 'Configurează preferințele',
    title: 'Setări cookies',
    intro: <>Alege ce tehnologii opționale permiți. Sunt oprite până le activezi și le poți opri oricând de aici. Detalii în <Link href="/cookies">Politica Cookies</Link>.</>,
    close: 'Închide setările cookies',
    save: 'Salvează preferințele',
    alwaysOn: 'Întotdeauna active',
    necessary: { title: 'Strict necesare', text: 'Rețin limba în care este afișat site-ul (cookie NEXT_LOCALE, pe durata sesiunii), setările de accesibilitate pe care le schimbi (acl-a11y-v1) alegerea de aici (acl-cookie-consent) și protecția Cloudflare împotriva roboților (script de detecție, cookie-urile cf_clearance și __cf_bm). Sunt necesare pentru opțiunile pe care le ceri și nu pot fi oprite.' },
    analytics: { title: 'Statistici de utilizare — Vercel Web Analytics', text: 'Numără vizitele și paginile vizitate: adresa paginii, pagina de proveniență, țara, regiunea și orașul, tipul de dispozitiv, sistemul de operare și browserul. Datele sunt prelucrate de Vercel Inc. (SUA).' },
    performance: { title: 'Performanță — Vercel Speed Insights', text: 'Măsoară pe dispozitivul tău viteza de încărcare și de răspuns a paginilor (Core Web Vitals), împreună cu tipul de dispozitiv, browserul, țara și viteza rețelei. Datele sunt prelucrate de Vercel Inc. (SUA).' },
  },
  en: {
    aria: 'Cookie consent',
    text: <>We use strictly necessary storage for your language, accessibility settings, this choice and bot protection (Cloudflare). With your consent we also enable usage statistics (Vercel Web Analytics) and page performance measurement (Vercel Speed Insights); nothing optional starts until you choose. You can change or withdraw consent at any time from “Cookie settings” in the page footer. Details in our{' '}
      <Link href="/cookies">Cookie Policy</Link>{' '}and{' '}
      <Link href="/politica-confidentialitate">Privacy Policy</Link>.</>,
    accept: 'Accept all',
    reject: 'Reject all',
    customize: 'Customize preferences',
    title: 'Cookie settings',
    intro: <>Choose which optional technologies you allow. They stay off until you enable them, and you can turn them off here at any time. Details in our <Link href="/cookies">Cookie Policy</Link>.</>,
    close: 'Close cookie settings',
    save: 'Save preferences',
    alwaysOn: 'Always active',
    necessary: { title: 'Strictly necessary', text: 'Remember the language the site is shown in (NEXT_LOCALE cookie, for the session), the accessibility settings you change (acl-a11y-v1) the choice made here (acl-cookie-consent) and Cloudflare’s bot protection (detection script, cf_clearance and __cf_bm cookies). They are required for options you ask for and cannot be turned off.' },
    analytics: { title: 'Usage statistics — Vercel Web Analytics', text: 'Counts visits and the pages viewed: page address, referring page, country, region and city, device type, operating system and browser. The data is processed by Vercel Inc. (USA).' },
    performance: { title: 'Performance — Vercel Speed Insights', text: 'Measures on your device how fast pages load and respond (Core Web Vitals), together with device type, browser, country and network speed. The data is processed by Vercel Inc. (USA).' },
  },
};

const OPTIONAL: ConsentPurpose[] = ['analytics', 'performance'];

export default function CookieBanner() {
  const locale = useLocale() as 'ro' | 'en';
  const t = COPY[locale] ?? COPY.ro;
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState<ConsentPurposes>(NO_PURPOSES);
  const banner = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const id = useId();

  useEffect(() => {
    migrateLegacyConsent();
    // localStorage nu există pe server — citirea trebuie să aștepte montarea pe client,
    // deci setState-ul de aici e sincronizarea inițială cu un sistem extern, nu un antipattern.
    const sync = () => setVisible(!hasDecided());
    sync();
    const open = () => {
      if (!takeSettingsRequest()) return;
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setDraft(readConsent()?.purposes ?? NO_PURPOSES);
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    open();
    const unsubscribe = subscribeConsent(sync);
    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, open);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const element = banner.current;
    if (!visible || !element) return;
    const updateHeight = () => document.documentElement.style.setProperty('--cookie-banner-height', `${element.getBoundingClientRect().height}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--cookie-banner-height');
    };
  }, [visible]);

  function choose(purposes: ConsentPurposes, action: ConsentAction) {
    saveConsent(purposes, action);
    setVisible(false);
    dialog.current?.close();
  }

  function restoreFocus() {
    const target = opener.current;
    opener.current = null;
    // Deschis din banner: după alegere bannerul dispare, deci focusul merge pe controlul permanent din footer.
    if (target?.isConnected) target.focus();
    else document.querySelector<HTMLElement>('footer .cookie-settings-link')?.focus();
  }

  return <>
    {visible && <div ref={banner} className="cookie-banner" role="dialog" aria-label={t.aria} aria-modal="false">
      <div className="cookie-banner-inner">
        <div className="cookie-text">
          <p>{t.text}</p>
        </div>
        <div className="cookie-actions">
          <button type="button" className="btn btn-primary cookie-btn-accept" onClick={() => choose(ALL_PURPOSES, 'accept_all')}>{t.accept}</button>
          <button type="button" className="btn btn-primary cookie-btn-reject" onClick={() => choose(NO_PURPOSES, 'reject_all')}>{t.reject}</button>
          <button type="button" className="btn btn-ghost cookie-btn-settings" aria-haspopup="dialog" onClick={openCookieSettings}>{t.customize}</button>
        </div>
      </div>
    </div>}
    <dialog ref={dialog} className="cookie-settings" aria-labelledby={`${id}-title`} onClose={restoreFocus}>
      <div className="cookie-settings-head">
        <h2 id={`${id}-title`}>{t.title}</h2>
        <button type="button" className="cookie-settings-close" aria-label={t.close} onClick={() => dialog.current?.close()}><span aria-hidden="true">×</span></button>
      </div>
      <p className="cookie-settings-intro">{t.intro}</p>
      <ul className="cookie-categories">
        <li className="cookie-category">
          <div className="cookie-category-head">
            <h3 id={`${id}-necessary`}>{t.necessary.title}</h3>
            <span className="cookie-always">{t.alwaysOn}</span>
          </div>
          <p>{t.necessary.text}</p>
        </li>
        {OPTIONAL.map(purpose => <li className="cookie-category" key={purpose}>
          <div className="cookie-category-head">
            <h3 id={`${id}-${purpose}`}>{t[purpose].title}</h3>
            <input type="checkbox" role="switch" className="cookie-switch" data-purpose={purpose}
              aria-labelledby={`${id}-${purpose}`} aria-describedby={`${id}-${purpose}-text`}
              checked={draft[purpose]} onChange={event => setDraft({ ...draft, [purpose]: event.target.checked })} />
          </div>
          <p id={`${id}-${purpose}-text`}>{t[purpose].text}</p>
        </li>)}
      </ul>
      <div className="cookie-settings-actions">
        <button type="button" className="btn btn-primary cookie-btn-reject" onClick={() => choose(NO_PURPOSES, 'reject_all')}>{t.reject}</button>
        <button type="button" className="btn btn-primary cookie-btn-accept" onClick={() => choose(ALL_PURPOSES, 'accept_all')}>{t.accept}</button>
        <button type="button" className="btn btn-primary cookie-btn-save" onClick={() => choose(draft, 'custom')}>{t.save}</button>
      </div>
    </dialog>
  </>;
}
