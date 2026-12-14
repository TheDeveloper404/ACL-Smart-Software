'use client';

import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { Fragment, useState, useEffect, useRef } from 'react';
import SantaHat from '@/components/ui/SantaHat';
import { LOCALE_SWITCH_TYPE, markLocaleSwitch } from '@/lib/locale-switch';

// `raw: true` = ancoră `<a>` simplă în loc de `Link` din i18n/navigation (pentru rute care
// nu au variantă de locale). Momentan nefolosit, dar păstrat pentru rute RO-only viitoare.
// `short` = eticheta din bara de sus pe desktop, unde spațiul e limitat; meniul mobil folosește `label`.
const NAV_ITEMS: Record<'ro' | 'en', { id: string; label: string; short?: string; href: string; raw?: boolean }[]> = {
  ro: [
    { id: 'acasa', label: 'Acasă', href: '/' },
    { id: 'despre', label: 'Despre noi', href: '/despre-noi' },
    { id: 'servicii', label: 'Soluții', href: '/servicii' },
    { id: 'portofoliu', label: 'Portofoliu', href: '/portofoliu' },
    { id: 'faq', label: 'Întrebări frecvente', short: 'Întrebări', href: '/intrebari-frecvente' },
  ],
  en: [
    { id: 'acasa', label: 'Home', href: '/' },
    { id: 'despre', label: 'About us', href: '/despre-noi' },
    { id: 'servicii', label: 'Solutions', href: '/servicii' },
    { id: 'portofoliu', label: 'Portfolio', href: '/portofoliu' },
    { id: 'faq', label: 'FAQ', href: '/intrebari-frecvente' },
  ],
};

// Pe mobil, sub „Soluții”, fiecare serviciu cu linkul lui (cerere proprietar 2026-12-07). Aceleași etichete ca în footer.
const SERVICE_LINKS: Record<'ro' | 'en', { href: string; label: string }[]> = {
  ro: [
    { href: '/servicii/connect', label: 'Smart Connect' },
    { href: '/servicii#solution-ai', label: 'Integrări API și asistenți AI' },
    { href: '/servicii#solution-produse', label: 'Site-uri, portaluri și SaaS' },
    { href: '/servicii#solution-consultanta', label: 'Consultanță, audit și mentenanță' },
  ],
  en: [
    { href: '/servicii/connect', label: 'Smart Connect' },
    { href: '/servicii#solution-ai', label: 'API integrations and AI assistants' },
    { href: '/servicii#solution-produse', label: 'Websites, portals and SaaS' },
    { href: '/servicii#solution-consultanta', label: 'Consultation, audit and maintenance' },
  ],
};

const LANGS = [{ code: 'ro', name: 'Română' }, { code: 'en', name: 'English' }] as const;

const COPY = {
  ro: { brand: 'ACL Smart Software — acasă', cta: 'Discută proiectul →', open: 'Deschide meniu', close: 'Închide meniu', nav: 'Navigare principală', menu: 'Meniu mobil', lang: 'Limba site-ului' },
  en: { brand: 'ACL Smart Software — home', cta: 'Discuss your project →', open: 'Open menu', close: 'Close menu', nav: 'Main navigation', menu: 'Mobile menu', lang: 'Site language' },
};

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale() as 'ro' | 'en';
  const items = NAV_ITEMS[locale] ?? NAV_ITEMS.ro;
  const serviceLinks = SERVICE_LINKS[locale] ?? SERVICE_LINKS.ro;
  const t = COPY[locale] ?? COPY.ro;
  const otherLocale = locale === 'en' ? 'ro' : 'en';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  // Fundalul care urmărește linkul de sub mouse (desktop). `jump` = prima apariție, fără alunecare din poziția veche.
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0, on: false, jump: true });
  const movePill = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return;
    const link = event.currentTarget;
    setPill(prev => ({ x: link.offsetLeft, y: link.offsetTop, w: link.offsetWidth, h: link.offsetHeight, on: true, jump: !prev.on }));
  };
  const hidePill = () => setPill(prev => ({ ...prev, on: false }));

  // Meniul mobil se închide abia când pagina nouă e afișată (s-a schimbat ruta sau limba), nu la tap:
  // închis la tap, lăsa vizibilă pagina veche până se încărca cea nouă (cerere proprietar 2026-12-06).
  const route = locale + pathname;
  const [menuRoute, setMenuRoute] = useState(route);
  if (menuRoute !== route) { setMenuRoute(route); setMenuOpen(false); }

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menu.current?.querySelector<HTMLElement>('a')?.focus();
    const desktop = window.matchMedia('(min-width: 881px)');
    const onDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener('change', onDesktop);
    onDesktop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); toggle.current?.focus(); }
      if (event.key !== 'Tab') return;
      const controls = menu.current?.querySelectorAll<HTMLElement>('a, button');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };
  // Tap pe pagina curentă nu schimbă ruta, deci acolo meniul se închide imediat.
  const closeIfCurrent = (href: string) => { if (href.split('#')[0] === pathname) setMenuOpen(false); };

  // `router.replace(..., { locale })` actualizează cookie-ul de locale pe client și navighează
  // direct spre ruta țintă — spre deosebire de `<Link locale=...>`, care la RO (implicită,
  // neprefixată) trece printr-un hop `/ro/...` → redirect 307 spre `/...`, o navigare hard
  // care resetează scroll-ul și dă flash vizibil.
  // Logo pe Acasă: Link spre aceeași rută nu derulează, deci urcăm explicit în topul paginii.
  const goTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return;
    event.preventDefault();
    setMenuOpen(false);
    if (window.location.hash) history.replaceState(history.state, '', window.location.pathname + window.location.search);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.dataset.reduceMotion === 'true';
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  };

  const switchLocale = (next: 'ro' | 'en') => {
    if (next === locale) return;
    markLocaleSwitch();
    router.replace(pathname, { locale: next, scroll: false, transitionTypes: [LOCALE_SWITCH_TYPE] });
  };

  return (
    <>
      <nav className={`nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`} aria-label={t.nav}>
        <div className="nav-inner">
          <Link href="/" className="brand" aria-label={t.brand} onClick={goTop}>
            <div className="brand-mark" aria-hidden="true">&gt;_<SantaHat /></div>
            <div className="brand-name"><span className="brand-acl">ACL</span> <span className="sub">Smart Software</span></div>
          </Link>

          <div className="nav-links" onPointerLeave={hidePill}>
            <span
              className="nav-pill"
              aria-hidden="true"
              data-on={pill.on || undefined}
              data-jump={pill.jump || undefined}
              style={{ width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)` }}
            />
            {items.map(item => item.raw ? (
              <a
                key={item.id}
                href={item.href}
                className={isActive(item.href) ? 'is-active' : ''}
                onPointerEnter={movePill}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className={isActive(item.href) ? 'is-active' : ''}
                onPointerEnter={movePill}
              >
                {item.short ?? item.label}
              </Link>
            ))}
            {/* Comutator RO | EN ca pastilă cu limba curentă marcată (2026-12-14), înaintea butonului de contact. */}
            <div className="nav-lang" role="group" aria-label={t.lang}>
              {LANGS.map(lang => (
                <button
                  key={lang.code}
                  type="button"
                  lang={lang.code}
                  aria-label={lang.name}
                  aria-pressed={lang.code === locale}
                  onClick={() => switchLocale(lang.code)}
                >
                  {lang.code.toUpperCase()}
                </button>
              ))}
            </div>
            <Link href="/#contact" className="nav-cta">
              {t.cta}
            </Link>
          </div>

          <button
            ref={toggle}
            type="button"
            className="nav-mobile-toggle"
            aria-label={menuOpen ? t.close : t.open}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(v => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        ref={menu}
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={menuOpen}
        aria-label={t.menu}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu-inner">
          {items.map(item => item.raw ? (
            <a
              key={item.id}
              href={item.href}
              className={isActive(item.href) ? 'is-active' : ''}
              onClick={() => closeIfCurrent(item.href)}
            >
              {item.label}
            </a>
          ) : (
            <Fragment key={item.id}>
              <Link
                href={item.href}
                className={isActive(item.href) ? 'is-active' : ''}
                onClick={() => closeIfCurrent(item.href)}
              >
                {item.label}
              </Link>
              {item.id === 'servicii' && <ul className="mobile-submenu">{serviceLinks.map(link => <li key={link.href}>
                <Link href={link.href} className={pathname.startsWith(link.href) ? 'is-active' : ''} onClick={() => closeIfCurrent(link.href)}>{link.label}</Link>
              </li>)}</ul>}
            </Fragment>
          ))}
          <Link href="/#contact" className="btn btn-primary btn-cta" onClick={() => closeIfCurrent('/#contact')}>
            {t.cta}
          </Link>
          <button type="button" className="lang-switch" onClick={() => switchLocale(otherLocale)}>
            {otherLocale === 'en' ? 'English' : 'Română'}
          </button>
        </div>
      </div>
    </>
  );
}
