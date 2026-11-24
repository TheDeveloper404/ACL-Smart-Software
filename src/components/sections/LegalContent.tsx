import type { LegalDocument } from '@/data/legal';
import { Link } from '@/i18n/navigation';
import CookieSettingsButton from '@/components/layout/CookieSettingsButton';

function LinkedText({ text }: { text: string }) {
  const parts = text.split(/(office@acl-smartsoftware\.ro|dataprotection\.ro)/g);
  return <>{parts.map((part, i) => part === 'office@acl-smartsoftware.ro'
    ? <a key={i} href="mailto:office@acl-smartsoftware.ro">{part}</a>
    : part === 'dataprotection.ro' ? <a key={i} href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">{part}</a>
    : part)}</>;
}

export default function LegalContent({ document, locale, cookies = false }: { document: LegalDocument; locale: string; cookies?: boolean }) {
  const en = locale === 'en';
  return <section className="section"><div className="wrap legal-content">
    <div className="legal-sections">{document.sections.map(section => <section className="legal-section" key={section.title}>
      <h2>{section.title}</h2><p><LinkedText text={section.text} /></p>
    </section>)}</div>
    {cookies && <>
      <div className="legal-table-wrap" role="region" tabIndex={0} aria-label={en ? 'Cookie table' : 'Tabel cookie-uri'}><table className="legal-table"><caption className="legal-table-caption">{en ? 'Cookies and similar technologies used by the site' : 'Cookie-uri și tehnologii similare folosite de site'}</caption>
        <thead><tr><th scope="col">{en ? 'Name' : 'Nume'}</th><th scope="col">{en ? 'Provider' : 'Furnizor'}</th><th scope="col">{en ? 'Storage' : 'Stocare'}</th><th scope="col">{en ? 'Purpose' : 'Scop'}</th><th scope="col">{en ? 'Duration' : 'Durată'}</th><th scope="col">{en ? 'Consent' : 'Acord'}</th></tr></thead>
        <tbody>
          <tr><td>NEXT_LOCALE</td><td>ACL ({en ? 'first party' : 'propriu'})</td><td>Cookie</td><td>{en ? 'Language the site is shown in' : 'Limba în care e afișat site-ul'}</td><td>{en ? 'Browser session' : 'Sesiunea browserului'}</td><td>{en ? 'No — strictly necessary' : 'Nu — strict necesar'}</td></tr>
          <tr><td>acl-a11y-v1</td><td>ACL ({en ? 'first party' : 'propriu'})</td><td>Local Storage</td><td>{en ? 'Motion, text size and contrast preferences you set' : 'Preferințele de mișcare, text și contrast setate de tine'}</td><td>{en ? 'Until you delete it' : 'Până la ștergere'}</td><td>{en ? 'No — strictly necessary' : 'Nu — strict necesar'}</td></tr>
          <tr><td>acl-cookie-consent</td><td>ACL ({en ? 'first party' : 'propriu'})</td><td>Local Storage</td><td>{en ? 'Your choice, policy version and when you chose' : 'Alegerea ta, versiunea politicii și momentul alegerii'}</td><td>{en ? '12 months' : '12 luni'}</td><td>{en ? 'No — strictly necessary' : 'Nu — strict necesar'}</td></tr>
          <tr><td>Cloudflare JavaScript Detections (cf_clearance, __cf_bm)</td><td>Cloudflare Inc. ({en ? 'USA' : 'SUA'})</td><td>{en ? 'Script + cookies' : 'Script + cookie-uri'}</td><td>{en ? 'Bot protection (site security)' : 'Protecție împotriva roboților (securitate)'}</td><td>{en ? '~15 minutes / 30 minutes of inactivity (Cloudflare)' : '~15 minute / 30 de minute de inactivitate (Cloudflare)'}</td><td>{en ? 'No — strictly necessary' : 'Nu — strict necesar'}</td></tr>
          <tr><td>Vercel Web Analytics (__va_attribution)</td><td>Vercel Inc. ({en ? 'USA' : 'SUA'})</td><td>{en ? 'Script; reads Local Storage' : 'Script; citește Local Storage'}</td><td>{en ? 'Usage statistics' : 'Statistici de utilizare'}</td><td>{en ? 'No cookie; session discarded after 24 hours (Vercel)' : 'Fără cookie; sesiune ștearsă după 24 de ore (Vercel)'}</td><td>{en ? 'Yes' : 'Da'}</td></tr>
          <tr><td>Vercel Speed Insights</td><td>Vercel Inc. ({en ? 'USA' : 'SUA'})</td><td>Script</td><td>{en ? 'Page performance (Core Web Vitals)' : 'Performanța paginilor (Core Web Vitals)'}</td><td>{en ? 'Nothing stored on the device' : 'Nimic stocat pe dispozitiv'}</td><td>{en ? 'Yes' : 'Da'}</td></tr>
        </tbody>
      </table></div>
      <p className="legal-settings"><CookieSettingsButton className="btn btn-primary" /></p>
      <p className="legal-sources">{en ? 'Provider documentation: ' : 'Documentația furnizorului: '}
        <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel Web Analytics</a>{' · '}
        <a href="https://vercel.com/docs/speed-insights/privacy-policy" target="_blank" rel="noopener noreferrer">Speed Insights</a>.
      </p>
    </>}
    <nav className="legal-related" aria-label={en ? 'Legal information' : 'Informații legale'}>
      <Link href="/politica-confidentialitate">{en ? 'Privacy policy' : 'Confidențialitate'}</Link>
      <Link href="/termeni">{en ? 'Terms and conditions' : 'Termeni și condiții'}</Link>
      <Link href="/cookies">{en ? 'Cookie policy' : 'Politică Cookies'}</Link>
    </nav>
  </div></section>;
}
