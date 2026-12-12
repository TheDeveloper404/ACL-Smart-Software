'use client';

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { PaperPlaneRightIcon } from '@phosphor-icons/react/dist/ssr/PaperPlaneRight';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { MAX_CHAT_ASSISTANT_CHARS, MAX_CHAT_MESSAGES, MAX_CHAT_MESSAGE_CHARS, type ChatMessage } from '@/lib/chat-validation';
import { hasDecided, subscribeConsent } from '@/lib/consent';

// Asistentul AI de pe site (v1): raspunde din continutul site-ului prin `/api/chat`.
// Conversatia sta in `sessionStorage` (cheia `acl-smarty-v1`), scrisa doar dupa primul mesaj trimis: ramane la
// reincarcare si la schimbarea paginii, dispare la inchiderea tab-ului. Fara localStorage, fara cookie.
// Smarty sta in coloana din dreapta-jos, in locul butonului WhatsApp (WhatsApp ramane in antetul ferestrei).
// Intampinare: o data la incarcarea site-ului, la 5 s dupa alegerea privind cookie-urile, langa buton
// apare un card care se scrie litera cu litera si se strange la loc dupa 10 s.

const STORAGE_KEY = 'acl-smarty-v1';
const STORED_MESSAGES = 30;

type StoredChat = { id: string; messages: ChatMessage[] };

/** Conversatia salvata in tab; orice valoare stricata sau un browser care blocheaza stocarea = conversatie noua. */
function loadChat(): StoredChat | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<StoredChat>;
    if (typeof data.id !== 'string' || !/^[a-z0-9]{8}$/.test(data.id) || !Array.isArray(data.messages)) return null;
    const messages = data.messages.filter((m): m is ChatMessage => !!m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string');
    return { id: data.id, messages: messages.slice(-STORED_MESSAGES) };
  } catch {
    return null;
  }
}

function saveChat(chat: StoredChat) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ id: chat.id, messages: chat.messages.slice(-STORED_MESSAGES) }));
  } catch {
    // Safari privat sau stocare plina: conversatia ramane doar in pagina, ca inainte.
  }
}

function newChatId(): string {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 8);
}

const GREET_DELAY_MS = 5_000;
const GREET_VISIBLE_MS = 10_000;
const TYPE_STEP_MS = 30;

const COPY = {
  ro: {
    open: 'Deschide Smarty, asistentul AI', title: 'Smarty', subtitle: 'asistent AI', close: 'Închide', whatsapp: 'Scrie-ne pe WhatsApp',
    greet: 'Salut! Sunt Smarty. Ai o întrebare despre prețuri sau pachete?', ask: 'Întreabă-l pe Smarty', dismissGreet: 'Ascunde mesajul',
    welcome: 'Salut! Sunt Smarty, asistentul AI al ACL Smart Software. Te ajut cu informații despre servicii, pachete și prețuri. Ce vrei să afli?',
    placeholder: 'Scrie o întrebare…', send: 'Trimite',
    note: 'Răspunsuri generate de AI. Nu scrie date personale.', privacy: 'Confidențialitate', privacyHref: '/politica-confidentialitate',
    failed: 'Asistentul nu poate răspunde acum. Scrie-ne prin', rate: 'Ai trimis multe mesaje. Încearcă mai târziu sau scrie-ne prin',
    form: 'formular', formHref: '/#contact', or: 'sau pe',
  },
  en: {
    open: 'Open Smarty, the AI assistant', title: 'Smarty', subtitle: 'AI assistant', close: 'Close', whatsapp: 'Message us on WhatsApp',
    greet: "Hi! I'm Smarty. Any questions about prices or packages?", ask: 'Ask Smarty', dismissGreet: 'Hide the message',
    welcome: "Hi! I'm Smarty, the AI assistant of ACL Smart Software. I can help with services, packages and prices. What would you like to know?",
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

// Smarty: monitor pixel art 16x16 cu fata `>_`, desenat pentru site. Ochii, `>` si cursorul sunt straturi
// separate, animate din CSS dupa stare: repaus (se leagana, clipeste, cursorul palpaie), gandeste (cat
// asteapta raspunsul), vorbeste (cat curge raspunsul), salut (la intampinare). Fara miscare cu miscare redusa.
type SmartyState = 'idle' | 'thinking' | 'talking' | 'happy';
const SMARTY_COLORS: Record<string, string> = { D: '#101214', G: '#aeb7c2', H: '#e3e8ee', S: '#5d6671' };
const SMARTY_BODY: [number, number, number, string][] = [[2,1,12,'G'],[1,2,1,'G'],[2,2,1,'H'],[3,2,10,'D'],[13,2,2,'G'],[1,3,1,'G'],[2,3,12,'D'],[14,3,1,'G'],[1,4,1,'G'],[2,4,2,'D'],[6,4,4,'D'],[12,4,2,'D'],[14,4,1,'G'],[1,5,1,'G'],[2,5,2,'D'],[6,5,4,'D'],[12,5,2,'D'],[14,5,1,'G'],[1,6,1,'G'],[2,6,12,'D'],[14,6,1,'G'],[1,7,1,'G'],[2,7,4,'D'],[7,7,7,'D'],[14,7,1,'G'],[1,8,1,'G'],[2,8,5,'D'],[8,8,6,'D'],[14,8,1,'G'],[1,9,1,'G'],[2,9,4,'D'],[7,9,2,'D'],[12,9,2,'D'],[14,9,1,'G'],[1,10,2,'G'],[3,10,10,'D'],[13,10,2,'G'],[2,11,12,'G'],[6,12,4,'S'],[4,13,8,'S'],[4,14,1,'S'],[11,14,1,'S'],[3,15,2,'S'],[11,15,2,'S']];
const SMARTY_EYES: [number, number, number][] = [[4,4,2],[10,4,2],[4,5,2],[10,5,2]];
const SMARTY_PROMPT: [number, number, number][] = [[6,7,1],[7,8,1],[6,9,1]];
const SMARTY_CURSOR: [number, number, number][] = [[9,9,3]];
const SMARTY_GLOW = '#c6f24e';

function pixels(list: [number, number, number][], fill: string) {
  return list.map(([x, y, w]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />);
}

function Smarty({ size, state = 'idle' }: { size: number; state?: SmartyState }) {
  return (
    <svg className="smarty" data-state={state} width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <g className="smarty-bot">
        {SMARTY_BODY.map(([x, y, w, c]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={SMARTY_COLORS[c]} />)}
        <g className="smarty-eyes">{pixels(SMARTY_EYES, SMARTY_GLOW)}</g>
        <g className="smarty-prompt">{pixels(SMARTY_PROMPT, SMARTY_GLOW)}</g>
        <g className="smarty-cursor">{pixels(SMARTY_CURSOR, SMARTY_GLOW)}</g>
      </g>
    </svg>
  );
}

/** Href-ul unui link [text](adresa) din raspuns: doar spre site-ul nostru, WhatsApp-ul nostru sau emailul nostru. */
function safeHref(url: string): string | null {
  if (/^https:\/\/acl-smartsoftware\.ro(?:[/?#][^\s]*)?$/.test(url)) return url;
  if (/^https:\/\/wa\.me\/40758154490(?:[?#][^\s]*)?$/.test(url)) return url;
  if (url === 'mailto:office@acl-smartsoftware.ro') return url;
  return null;
}

function link(href: string, label: string, key: string) {
  const external = href.startsWith(WHATSAPP);
  return <a key={key} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>;
}

/** Adresele goale ale noastre devin linkuri; restul ramane text. */
function bareLinks(text: string, prefix: string): ReactNode[] {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={`${prefix}-${i}`}>{part}</Fragment>;
    const href = part.startsWith('office@') ? `mailto:${part}` : part.replace(/[.,;:!?]+$/, '');
    return link(href, part, `${prefix}-${i}`);
  });
}

// Linkuri cu text, scrise de model ca [text](adresa). Adresa nepermisa nu devine link: ramane doar textul.
const MD_LINK = /\[([^\]\n]{1,80})\]\(([^)\s]+)\)/g;

export function withLinks(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const match of text.matchAll(MD_LINK)) {
    out.push(...bareLinks(text.slice(last, match.index), `t${n}`));
    const href = safeHref(match[2]);
    out.push(href ? link(href, match[1], `m${n}`) : <Fragment key={`m${n}`}>{match[1]}</Fragment>);
    last = match.index + match[0].length;
    n++;
  }
  out.push(...bareLinks(text.slice(last), `t${n}`));
  return out;
}

export default function ChatAssistant() {
  const locale = useLocale() === 'en' ? 'en' : 'ro';
  const t = COPY[locale];
  const [open, setOpen] = useState(false);
  // Componenta e incarcata doar in browser (`ssr: false` in ClientOnly.tsx): conversatia din tab se citeste direct.
  const [stored] = useState(loadChat);
  const [messages, setMessages] = useState<ChatMessage[]>(() => stored?.messages ?? []);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'waiting' | 'streaming'>('idle');
  const [error, setError] = useState<'failed' | 'rate' | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const chatId = useRef<string | null>(stored?.id ?? null);
  const [greet, setGreet] = useState<'waiting' | 'shown' | 'done'>('waiting');
  const [typed, setTyped] = useState(0);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);

  // Pe telefon, cat chat-ul e deschis, pagina din spate nu se mai deruleaza.
  useEffect(() => {
    if (!open || !window.matchMedia('(max-width: 640px)').matches) return;
    document.documentElement.classList.add('chat-lock');
    return () => document.documentElement.classList.remove('chat-lock');
  }, [open]);

  // Pe telefon (ecran tactil) focusul merge pe fereastra, nu pe camp: tastatura si saltul iOS spre camp
  // apar doar cand vizitatorul atinge campul. Pe desktop, focus direct in camp.
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia('(pointer: fine)').matches) field.current?.focus();
    else panel.current?.focus();
  }, [open]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [messages, status, error]);
  useEffect(() => () => request.current?.abort(), []);

  // Se salveaza doar cand nu se mai scrie raspunsul, nu la fiecare bucata din flux.
  useEffect(() => {
    if (status !== 'idle' || !chatId.current || !messages.length) return;
    saveChat({ id: chatId.current, messages });
  }, [messages, status]);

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
    chatId.current ??= newChatId();
    const cid = chatId.current;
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
        body: JSON.stringify({ locale, cid, messages: history.slice(-MAX_CHAT_MESSAGES).map(m => m.role === 'assistant' ? { ...m, content: m.content.slice(0, MAX_CHAT_ASSISTANT_CHARS) } : m) }),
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
    <button type="button" ref={toggle} className="chat-btn" hidden={open} aria-label={t.open} aria-expanded={open} aria-controls="chat-panel" onClick={openChat}>
      <Smarty size={34} />
    </button>
    <p className="visually-hidden" role="status">{greeting ? t.greet : ''}</p>
    {greeting && <div className={`chat-greet${still ? ' is-still' : ''}`} onMouseEnter={() => setHeld(true)} onFocus={() => setHeld(true)}>
      <p className="chat-greet-text" aria-hidden="true">
        <Smarty size={30} state="happy" />
        <span>{shownGreet}{!still && typed < t.greet.length && <span className="chat-dot" />}</span>
      </p>
      <div className="chat-greet-actions">
        <button type="button" className="chat-greet-ask" onClick={openChat}>{t.ask}</button>
        <button type="button" className="chat-greet-close" aria-label={t.dismissGreet} onClick={hideGreet}><XIcon size={18} aria-hidden="true" /></button>
      </div>
    </div>}
    {open && <div className="chat-backdrop" aria-hidden="true" onClick={dismiss} />}
    {open && <aside ref={panel} tabIndex={-1} id="chat-panel" className="chat-panel" role="dialog" aria-label={t.title} onKeyDown={event => { if (event.key === 'Escape') dismiss(); }}>
      <div className="chat-header">
        <span className="chat-title"><Smarty size={32} state={status === 'waiting' ? 'thinking' : status === 'streaming' ? 'talking' : 'idle'} /><span><strong>{t.title}</strong><small>{t.subtitle}</small></span></span>
        <span className="chat-header-actions">
          <a className="chat-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp}><WhatsappLogoIcon size={18} weight="fill" aria-hidden="true" /><span>WhatsApp</span></a>
          <button type="button" aria-label={t.close} onClick={dismiss}><XIcon size={20} aria-hidden="true" /></button>
        </span>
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
        <div className="chat-input">
          <textarea
            ref={field} rows={1} value={input} maxLength={MAX_CHAT_MESSAGE_CHARS} placeholder={t.placeholder} aria-label={t.placeholder}
            onChange={event => setInput(event.target.value)}
            onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); void send(); } }}
          />
          <button type="submit" aria-label={t.send} disabled={busy || !input.trim()}><PaperPlaneRightIcon size={20} weight="fill" aria-hidden="true" /></button>
        </div>
      </form>
      <p className="chat-note">{t.note} <a href={t.privacyHref}>{t.privacy}</a></p>
    </aside>}
  </>;
}
