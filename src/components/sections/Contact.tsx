'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { BOOKING_URL } from '@/lib/booking';
import { useLocale } from 'next-intl';
import MotionSurface from '@/components/ui/MotionSurface';
import { Link } from '@/i18n/navigation';
import GlyphField from '@/components/ui/GlyphField';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { track } from '@vercel/analytics';
import { QUOTE_EVENT } from '@/components/ui/QuoteButton';

type FormData = {
  name: string;
  email: string;
  company: string;
  message: string;
  budget: string;
  interest: string;
  _hp: string;
};

const EMPTY: FormData = { name: '', email: '', company: '', message: '', budget: '', interest: '', _hp: '' };

const COPY = {
  ro: {
    eyebrow: 'Spune-ne despre proiect', h2: <>Hai să <em>vorbim</em>.</>,
    intro: 'Ai o idee, un proces de automatizat sau o aplicație de îmbunătățit? Spune-ne ce vrei să rezolvi. Răspundem în 24 de ore lucrătoare.',
    formTitle: 'Povestește-ne despre proiect', formNote: 'Câteva detalii sunt suficiente pentru a începe discuția.',
    email: 'Email', call: 'Apel online', callLink: 'Programează un apel',
    name: 'Nume', namePh: 'Andrei Popescu', emailPh: 'andrei@firma.ro',
    company: 'Companie', companyPh: 'Numele firmei (opțional)',
    budget: 'Buget estimat', budgets: ['Sub 2.500 lei', '2.500–5.000 lei', '5.000–15.000 lei', '15.000–30.000 lei', 'Peste 30.000 lei', 'Discutăm'],
    interest: 'Pachet ales', clearInterest: 'Șterge pachetul ales',
    message: 'Despre proiect', messagePh: 'Ce vrei să construiești? Care e problema reală?',
    hint: '↵ Răspuns în 24h', submit: 'Trimite mesaj',
    privacy: <>Folosim datele din formular pentru a-ți răspunde și, dacă ceri, pentru a pregăti o ofertă. Detalii în <Link href="/politica-confidentialitate">Politica de confidențialitate</Link>.</>,
    thanks: (first: string) => `Mulțumim, ${first}!`,
    received: (email: string) => <>Am primit mesajul. Revenim în maxim 24 de ore lucrătoare la <strong>{email}</strong>.</>,
  },
  en: {
    eyebrow: 'Tell us about your project', h2: <>Let’s <em>talk</em>.</>,
    intro: 'Have an idea, a process to automate or an application to improve? Tell us what you need to solve. We reply within 24 business hours.',
    formTitle: 'Tell us about your project', formNote: 'A few details are enough to start the conversation.',
    email: 'Email', call: 'Online call', callLink: 'Book a call',
    name: 'Name', namePh: 'John Smith', emailPh: 'john@company.com',
    company: 'Company', companyPh: 'Company name (optional)',
    budget: 'Estimated budget', budgets: ['Under €500', '€500–1,000', '€1,000–3,000', '€3,000–6,000', 'Over €6,000', 'Let’s discuss'],
    interest: 'Selected package', clearInterest: 'Remove the selected package',
    message: 'About the project', messagePh: 'What do you want to build? What’s the real problem?',
    hint: '↵ Response within 24h', submit: 'Send message',
    privacy: <>We use the form data to reply to you and, if you ask, to prepare an offer. Details in our <Link href="/politica-confidentialitate">Privacy Policy</Link>.</>,
    thanks: (first: string) => `Thanks, ${first}!`,
    received: (email: string) => <>We’ve received your message. We’ll get back to you within 24 business hours at <strong>{email}</strong>.</>,
  },
};

/** `idx` = numărul secțiunii pe Acasă; pe paginile de servicii formularul apare fără număr. */
export default function Contact({ idx = 'CONTACT' }: { idx?: string | null }) {
  const locale = useLocale() as 'ro' | 'en';
  const t = COPY[locale] ?? COPY.ro;
  const [form, setForm] = useState<FormData>(EMPTY);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  // „Cere ofertă” din aceeași pagină precompletează pachetul (vezi QuoteButton).
  useEffect(() => {
    const select = (event: Event) => {
      const pkg = (event as CustomEvent<unknown>).detail;
      if (typeof pkg === 'string') setForm(current => ({ ...current, interest: pkg.slice(0, 150) }));
    };
    window.addEventListener(QUOTE_EVENT, select);
    return () => window.removeEventListener(QUOTE_EVENT, select);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!form.name.trim() || !form.email || !form.message.trim()) {
      setError(locale === 'en' ? 'Please enter your name, email and project details.' : 'Completează numele, emailul și detaliile proiectului.');
      return;
    }
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('contact-failed');
      setSent(true);
      // Fără date din formular: doar faptul că trimiterea a reușit. `track` e no-op fără consimțământ.
      track('contact_success', { locale });
    } catch {
      setError(locale === 'en' ? 'Your message could not be sent. Please try again or contact us by email.' : 'Mesajul nu a putut fi trimis. Încearcă din nou sau contactează-ne pe email.');
    } finally { setSending(false); }
  }

  return (
    <section className="section contact-section" id="contact">
      <GlyphField />
      <div className="wrap">
        <div className="section-head">
          <div className="label-col">
            {idx && <div className="idx">{idx}</div>}
            <div className="eyebrow">{t.eyebrow}</div>
          </div>
          <h2>{t.h2}</h2>
        </div>

        <p className="contact-intro">{t.intro}</p>
        <MotionSurface className="contact-grid">
          <form className="contact-form contact-terminal" onSubmit={handleSubmit} aria-busy={sending}>
            <div className="terminal-bar"><span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span><span className="terminal-title">acl / {locale === 'en' ? 'new message' : 'mesaj nou'}</span><span className="terminal-locale" aria-hidden="true">{locale.toUpperCase()}</span></div>
            {!sent && <div className="contact-form-head"><div><span className="terminal-prompt" aria-hidden="true">acl &gt; <span className="terminal-cursor" /></span><h3>{t.formTitle}</h3><p>{t.formNote}</p></div><span className="terminal-mark" aria-hidden="true">&gt;_</span></div>}
                {/* Honeypot — ascuns de utilizatori, completat doar de boți */}
                <input type="text" name="_hp" value={form._hp} onChange={(e) => setForm({ ...form, _hp: e.target.value })} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            {sent ? (
              <div className="form-success" role="status">
                <div className="check">✓</div>
                <h4>{t.thanks(form.name.split(' ')[0])}</h4>
                <p>{t.received(form.email)}</p>
              </div>
            ) : (
              <>
                {form.interest && <div className="field interest-field">
                  <span className="interest-label">{t.interest}</span>
                  <span className="interest-chip"><strong>{form.interest}</strong><button type="button" onClick={() => setForm({ ...form, interest: '' })} aria-label={t.clearInterest}>×</button></span>
                </div>}
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-name">{t.name}</label>
                    <input id="f-name" name="name" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.namePh} />
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">{t.email}</label>
                    <input id="f-email" name="email" autoComplete="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t.emailPh} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-company">{t.company}</label>
                  <input id="f-company" name="company" autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder={t.companyPh} />
                </div>
                <fieldset className="field budget-field">
                  <legend>{t.budget}</legend>
                  <div className="budget-pills">
                    {t.budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        className="budget-pill"
                        aria-pressed={form.budget === b}
                        onClick={() => setForm({ ...form, budget: b })}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="field">
                  <label htmlFor="f-msg">{t.message}</label>
                  <textarea id="f-msg" name="message" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t.messagePh} />
                </div>
                <div className="submit-row">
                  <span className="hint">{t.hint}</span>
                  <button type="submit" className="btn btn-primary" disabled={sending}>
                    {sending ? (locale === 'en' ? 'Sending…' : 'Se trimite…') : t.submit} <span className="arrow">→</span>
                  </button>
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
                <p className="form-privacy">{t.privacy}</p>
              </>
            )}
          <div className="contact-direct"><p>{locale === 'en' ? 'Prefer to contact us directly?' : 'Preferi să ne contactezi direct?'}</p><dl className="contact-info">
              <div>
                <dt>{t.email}</dt>
                <dd><a href="mailto:office@acl-smartsoftware.ro">office@acl-smartsoftware.ro<ArrowUpRightIcon size={18} aria-hidden="true" /></a></dd>
              </div>
              <div>
                <dt>{t.call}</dt>
                <dd><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="contact-book-link">{t.callLink}<ArrowUpRightIcon size={18} aria-hidden="true" /></a></dd>
              </div>
            </dl></div>
          </form>
        </MotionSurface>
      </div>
    </section>
  );
}
