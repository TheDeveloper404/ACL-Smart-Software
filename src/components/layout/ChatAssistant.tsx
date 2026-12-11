'use client';

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { PaperPlaneRightIcon } from '@phosphor-icons/react/dist/ssr/PaperPlaneRight';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { MAX_CHAT_ASSISTANT_CHARS, MAX_CHAT_MESSAGES, MAX_CHAT_MESSAGE_CHARS, type ChatMessage } from '@/lib/chat-validation';
import { hasDecided, subscribeConsent } from '@/lib/consent';

// Asistentul AI de pe site (v1): raspunde din continutul site-ului prin `/api/chat`.
// Conversatia sta doar in starea React: fara localStorage, fara cookie, dispare la reincarcare.
// Intampinare: o pastila „AI” in stanga-jos; o data la incarcarea site-ului, la 5 s dupa alegerea
// privind cookie-urile, iese din ea un card care se scrie litera cu litera si se strange la loc dupa 10 s.

const GREET_DELAY_MS = 5_000;
const GREET_VISIBLE_MS = 10_000;
const TYPE_STEP_MS = 30;

const COPY = {
  ro: {
    open: 'Deschide asistentul AI', title: 'Asistent AI', close: 'Închide',
    greet: 'Salut! Ai o întrebare despre prețuri sau pachete?', ask: 'Întreabă AI-ul', dismissGreet: 'Ascunde mesajul',
    welcome: 'Salut! Te ajut cu informații despre serviciile, pachetele și prețurile ACL Smart Software. Ce vrei să afli?',
    placeholder: 'Scrie o întrebare…', send: 'Trimite',
    note: 'Răspunsuri generate de AI. Nu scrie date personale.', privacy: 'Confidențialitate', privacyHref: '/politica-confidentialitate',
    failed: 'Asistentul nu poate răspunde acum. Scrie-ne prin', rate: 'Ai trimis multe mesaje. Încearcă mai târziu sau scrie-ne prin',
    form: 'formular', formHref: '/#contact', or: 'sau pe',
  },
  en: {
    open: 'Open the AI assistant', title: 'AI assistant', close: 'Close',
    greet: 'Hi! Any questions about prices or packages?', ask: 'Ask the AI', dismissGreet: 'Hide the message',
    welcome: 'Hi! I can help with information about ACL Smart Software services, packages and prices. What would you like to know?',
    placeholder: 'Type a question…', send: 'Send',
    note: 'AI-generated answers. Do not share personal data.', privacy: 'Privacy', privacyHref: '/en/politica-confidentialitate',
    failed: 'The assistant cannot answer right now. Reach us through the', rate: 'You sent many messages. Try again later or reach us through the',
    form: 'form', formHref: '/en#contact', or: 'or on',
  },
};

const WHATSAPP = 'https://wa.me/40758154490';

// Doar linkurile noastre devin clickabile; orice alt URL din raspunsul modelului ramane text.
// Linkul spre site acopera doar domeniul nostru plus o cale care incepe cu `/`, `?` sau `#`, deci href-ul ramane
// mereu pe acl-smartsoftware.ro: din `acl-smartsoftware.ro.evil.com` sau `acl-smartsoftware.ro@evil.com` doar
// partea noastra devine link, restul ramane text. Numarul WhatsApp si emailul nu pot continua cu alte caractere.
const LINK = /(https:\/\/acl-smartsoftware\.ro(?![\w-])(?:[/?#][^\s)*\]"'<>]*)?|https:\/\/wa\.me\/40758154490(?![\w/])|(?<![\w.+-])office@acl-smartsoftware\.ro(?![\w-]|\.\w))/g;

export function withLinks(text: string): ReactNode {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const href = part.startsWith('office@') ? `mailto:${part}` : part.replace(/[.,;:!?]+$/, '');
    const external = href.startsWith(WHATSAPP);
    return <a key={i} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{part}</a>;
  });
}

export default function ChatAssistant() {
  const locale = useLocale() === 'en' ? 'en' : 'ro';
  const t = COPY[locale];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'waiting' | 'streaming'>('idle');
  const [error, setError] = useState<'failed' | 'rate' | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const [greet, setGreet] = useState<'waiting' | 'shown' | 'done'>('waiting');
  const [typed, setTyped] = useState(0);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => { if (open) field.current?.focus(); }, [open]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [messages, status, error]);
  useEffect(() => () => request.current?.abort(), []);

  // Cardul porneste doar dupa alegerea privind cookie-urile, ca sa nu se suprapuna cu bannerul.
  useEffect(() => {
    if (greet !== 'waiting') return;
    let timer: number | undefined;
    const arm = () => {
      if (timer !== undefined || !hasDecided()) return;
      timer = window.setTimeout(() => {
        setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.dataset.reduceMotion === 'true');
        setGreet('shown');
      }, GREET_DELAY_MS);
    };
    arm();
    const unsubscribe = subscribeConsent(arm);
    return () => { unsubscribe(); window.clearTimeout(timer); };
  }, [greet]);

  // Textul se scrie litera cu litera (cu miscare redusa apare intreg, vezi `shownGreet`).
  useEffect(() => {
    if (greet !== 'shown' || still) return;
    const timer = window.setInterval(() => setTyped(n => (n >= t.greet.length ? n : n + 1)), TYPE_STEP_MS);
    return () => window.clearInterval(timer);
  }, [greet, still, t.greet.length]);

  // Fara interactiune, cardul se strange la loc in pastila; hover sau focus il tin deschis.
  useEffect(() => {
    if (greet !== 'shown' || held) return;
    const timer = window.setTimeout(() => setGreet('done'), GREET_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [greet, held]);

  function focusLauncher() { requestAnimationFrame(() => toggle.current?.focus()); }
  function dismiss() { setOpen(false); focusLauncher(); }
  function openChat() { setGreet('done'); setOpen(true); }
  function hideGreet() { setGreet('done'); focusLauncher(); }

  async function send(event?: FormEvent) {
    event?.preventDefault();
    const text = input.trim();
    if (!text || status !== 'idle') return;
    const history: ChatMessage[] = [...messages, { role: 'user', content: text }];
    setMessages(history);
    setInput('');
    setError(null);
    setStatus('waiting');
    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Raspunsurile vechi foarte lungi sunt scurtate, ca serverul sa nu respinga istoricul.
        body: JSON.stringify({ locale, messages: history.slice(-MAX_CHAT_MESSAGES).map(m => m.role === 'assistant' ? { ...m, content: m.content.slice(0, MAX_CHAT_ASSISTANT_CHARS) } : m) }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) throw new Error(response.status === 429 ? 'rate' : 'failed');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setStatus('streaming');
        setMessages([...history, { role: 'assistant', content: answer }]);
      }
      if (!answer.trim()) throw new Error('failed');
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof Error && err.message === 'rate' ? 'rate' : 'failed');
    } finally {
      if (request.current === controller) request.current = null;
      setStatus('idle');
    }
  }

  const busy = status !== 'idle';
  const last = messages[messages.length - 1];
  const greeting = greet === 'shown' && !open;
  const shownGreet = still ? t.greet : t.greet.slice(0, typed);

  return <>
    <button type="button" ref={toggle} className="chat-btn" hidden={open || greeting} aria-label={t.open} aria-expanded={open} aria-controls="chat-panel" onClick={openChat}>
      <span className="chat-dot is-static" aria-hidden="true" />AI
    </button>
    <p className="visually-hidden" role="status">{greeting ? t.greet : ''}</p>
    {greeting && <div className={`chat-greet${still ? ' is-still' : ''}`} onMouseEnter={() => setHeld(true)} onFocus={() => setHeld(true)}>
      <p className="chat-greet-text" aria-hidden="true">
        <span className={`chat-dot${still ? ' is-static' : ''}`} />
        <span>{shownGreet}</span>
      </p>
      <div className="chat-greet-actions">
        <button type="button" className="chat-greet-ask" onClick={openChat}>{t.ask}</button>
        <button type="button" className="chat-greet-close" aria-label={t.dismissGreet} onClick={hideGreet}><XIcon size={18} aria-hidden="true" /></button>
      </div>
    </div>}
    {open && <aside id="chat-panel" className="chat-panel" role="dialog" aria-label={t.title} onKeyDown={event => { if (event.key === 'Escape') dismiss(); }}>
      <div className="chat-header">
        <span className="chat-title"><span className="chat-dot is-static" aria-hidden="true" />{t.title}</span>
        <button type="button" aria-label={t.close} onClick={dismiss}><XIcon size={20} aria-hidden="true" /></button>
      </div>
      <div className="chat-log" role="log" aria-live="polite" aria-busy={busy}>
        <p className="chat-msg is-assistant">{t.welcome}</p>
        {messages.map((message, i) => (
          <p key={i} className={`chat-msg is-${message.role}`}>
            {message.role === 'assistant' ? withLinks(message.content) : message.content}
            {status === 'streaming' && message === last && message.role === 'assistant' && <span className="chat-dot" aria-hidden="true" />}
          </p>
        ))}
        {status === 'waiting' && <p className="chat-msg is-assistant is-waiting"><span className="chat-dot" aria-hidden="true" /></p>}
        {error && <p className="chat-msg is-error" role="alert">
          {t[error]} <a href={t.formHref}>{t.form}</a> {t.or} <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
        </p>}
        <div ref={end} />
      </div>
      <form className="chat-form" onSubmit={send}>
        <textarea
          ref={field} rows={1} value={input} maxLength={MAX_CHAT_MESSAGE_CHARS} placeholder={t.placeholder} aria-label={t.placeholder}
          onChange={event => setInput(event.target.value)}
          onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); void send(); } }}
        />
        <button type="submit" aria-label={t.send} disabled={busy || !input.trim()}><PaperPlaneRightIcon size={20} weight="fill" aria-hidden="true" /></button>
      </form>
      <p className="chat-note">{t.note} <a href={t.privacyHref}>{t.privacy}</a></p>
    </aside>}
  </>;
}
