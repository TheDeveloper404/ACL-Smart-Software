'use client';

import { Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { LinkedinLogoIcon } from '@phosphor-icons/react/dist/ssr/LinkedinLogo';
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { MapPinIcon } from '@phosphor-icons/react/dist/ssr/MapPin';
import { PhoneIcon } from '@phosphor-icons/react/dist/ssr/Phone';
import { BuildingsIcon } from '@phosphor-icons/react/dist/ssr/Buildings';
import CookieSettingsButton from './CookieSettingsButton';
import AccessibilityButton from './AccessibilityButton';
import GlyphField from '@/components/ui/GlyphField';
import SantaHat from '@/components/ui/SantaHat';

export default function Footer() {
  const en = useLocale() === 'en';
  const company = [
    { href: '/', label: en ? 'Home' : 'Acasă' },
    { href: '/despre-noi', label: en ? 'About us' : 'Despre noi' },
    { href: '/servicii', label: en ? 'Solutions' : 'Soluții' },
    { href: '/portofoliu', label: en ? 'Portfolio' : 'Portofoliu' },
    { href: '/intrebari-frecvente', label: en ? 'FAQ' : 'Întrebări frecvente' },
  ];
  const solutions = [
    { href: '/servicii/connect', label: 'Smart Connect' },
    { href: '/servicii#solution-ai', label: en ? 'API integrations and AI assistants' : 'Integrări API și asistenți AI' },
    { href: '/servicii#solution-produse', label: en ? 'Websites, portals and SaaS' : 'Site-uri, portaluri și SaaS' },
    { href: '/servicii#solution-consultanta', label: en ? 'Consultation, audit and maintenance' : 'Consultanță, audit și mentenanță' },
    // Landing-urile există doar în RO; aici primesc link intern de pe fiecare pagină.
    // Scrise direct, ca footerul (componentă client) să nu încarce datele din landings.ts.
    ...(en ? [] : [
      { href: '/servicii/software-custom', label: 'Dezvoltare software la comandă' },
      { href: '/servicii/integrari-api', label: 'Integrări API și automatizări' },
      { href: '/servicii/mentenanta-suport', label: 'Mentenanță și preluare aplicații web' },
    ]),
  ];
  return <footer className="footer footer-compact" id="footer"><GlyphField variant="footer" /><div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link href="/" className="brand" aria-label={en ? 'ACL Smart Software — home' : 'ACL Smart Software — acasă'}>
          <div className="brand-mark" aria-hidden="true">&gt;_<SantaHat /></div>
          <div className="brand-name"><span className="brand-acl">ACL</span> <span className="sub">Smart Software</span></div>
        </Link>
        <p>{en ? 'Smart software. Simple business.' : 'Software smart. Afaceri simple.'}</p>
      </div>
      <div className="footer-col"><h2>{en ? 'Solutions' : 'Soluții'}</h2><ul>{solutions.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></div>
      <div className="footer-col"><h2>{en ? 'Company' : 'Companie'}</h2><ul>{company.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></div>
      <div className="footer-col footer-contact"><h2>Contact</h2><ul>
        <li><a href="mailto:office@acl-smartsoftware.ro"><EnvelopeSimpleIcon size={15} aria-hidden="true" />office@acl-smartsoftware.ro</a></li>
        <li><a href="tel:+40758154490"><PhoneIcon size={15} aria-hidden="true" />0758 154 490</a></li>
        <li><span className="footer-contact-item"><MapPinIcon size={15} aria-hidden="true" />Petroșani, Hunedoara</span></li>
        <li><span className="footer-contact-item"><BuildingsIcon size={15} aria-hidden="true" />CUI 51219715 · J2025007081009</span></li>
      </ul></div>
      <div className="footer-col footer-social"><h2>{en ? 'Follow us' : 'Urmărește-ne'}</h2><ul className="footer-socials">
        <li><a href="https://www.linkedin.com/company/acl-smartsoftware/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinLogoIcon size={22} aria-hidden="true" /></a></li>
      </ul></div>
    </div>
    <div className="footer-bottom">
      <span>© 2026 <strong>ACL SMART SOFTWARE SRL</strong> · {en ? 'All rights reserved' : 'Toate drepturile rezervate'}</span>
      <div className="legal">
        <Link href="/politica-confidentialitate">{en ? 'Privacy policy' : 'Confidențialitate'}</Link>
        <Link href="/termeni">{en ? 'Terms and conditions' : 'Termeni și condiții'}</Link>
        <Link href="/cookies">{en ? 'Cookie policy' : 'Politică Cookies'}</Link>
        <CookieSettingsButton />
        <AccessibilityButton />
        <a href="https://anpc.ro" target="_blank" rel="noopener noreferrer">ANPC</a>
      </div>
    </div>
  </div></footer>;
}
