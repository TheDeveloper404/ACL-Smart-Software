'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';

// Hero Acasă: un editor scrie codul unui portal de programări, iar alături aplicația se construiește
// bucată cu bucată, apoi build + deploy. Exemplu ilustrativ (fără clienți, cifre sau URL-uri reale).
// Avansează doar cât e vizibil și nu e pe pauză; la reduce-motion rămâne starea finală, statică.

type Token = [kind: 'kw' | 'fn' | 'tag' | 'attr' | 'str' | 'txt', text: string];
type Line = { indent: number; tokens: Token[] };

const COPY = {
  ro: {
    file: 'PortalProgramari.tsx', app: 'portal-programari', title: 'Programări', search: 'Caută client…',
    rows: [['Client A', 'Joi 10:00', 'Confirmată'], ['Client B', 'Joi 11:30', 'În așteptare'], ['Client C', 'Vin 09:00', 'Confirmată']],
    button: '+ Programare nouă', editing: 'se scrie codul…', build: 'build', deploy: 'deploy', live: 'live',
    pause: 'Pauză', play: 'Pornește', note: 'Exemplu ilustrativ',
    summary: 'Exemplu ilustrativ: scriem codul unui portal de programări, iar aplicația se construiește și se publică.',
    component: 'PortalProgramari', hook: 'useProgramari', data: 'programari', buttonCode: 'Programare nouă',
  },
  en: {
    file: 'AppointmentsPortal.tsx', app: 'appointments-portal', title: 'Appointments', search: 'Search client…',
    rows: [['Client A', 'Thu 10:00', 'Confirmed'], ['Client B', 'Thu 11:30', 'Pending'], ['Client C', 'Fri 09:00', 'Confirmed']],
    button: '+ New appointment', editing: 'writing code…', build: 'build', deploy: 'deploy', live: 'live',
    pause: 'Pause', play: 'Play', note: 'Illustrative example',
    summary: 'Illustrative example: we write the code for an appointments portal while the app builds and ships.',
    component: 'AppointmentsPortal', hook: 'useAppointments', data: 'appointments', buttonCode: 'New appointment',
  },
};

function code(t: typeof COPY.ro): Line[] {
  return [
    { indent: 0, tokens: [['kw', 'export default function '], ['fn', t.component], ['txt', '() {']] },
    { indent: 1, tokens: [['kw', 'const '], ['txt', `${t.data} = `], ['fn', t.hook], ['txt', '();']] },
    { indent: 1, tokens: [['kw', 'return '], ['txt', '(']] },
    { indent: 2, tokens: [['tag', '<Layout '], ['attr', 'title'], ['txt', '='], ['str', `"${t.title}"`], ['tag', '>']] },
    { indent: 3, tokens: [['tag', '<Search '], ['attr', 'placeholder'], ['txt', '='], ['str', `"${t.search}"`], ['tag', ' />']] },
    { indent: 3, tokens: [['tag', '<Table '], ['attr', 'rows'], ['txt', `={${t.data}}`], ['tag', ' />']] },
    { indent: 3, tokens: [['tag', '<Button>'], ['txt', t.buttonCode], ['tag', '</Button>']] },
    { indent: 2, tokens: [['tag', '</Layout>']] },
    { indent: 1, tokens: [['txt', ');']] },
    { indent: 0, tokens: [['txt', '}']] },
  ];
}

const LINES = 10;
const FINAL = LINES + 2; // + build + deploy
// Rândul după care apare fiecare parte a aplicației (număr de rânduri scrise).
const SHOW = { header: 4, search: 5, table: 6, button: 7 };
const LINE_MS = 650, STATUS_MS = 900, HOLD_MS = 3200;

function subscribeReduced(listener: () => void) {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new MutationObserver(listener);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-reduce-motion'] });
  query.addEventListener('change', listener);
  return () => { observer.disconnect(); query.removeEventListener('change', listener); };
}
const reducedSnapshot = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.dataset.reduceMotion === 'true';
const reducedServer = () => true;

function Part({ show, children, className }: { show: boolean; children: ReactNode; className: string }) {
  return <div className={`ctp-part ${className}${show ? ' is-shown' : ''}`}>{children}</div>;
}

export default function CodeToApp({ locale }: { locale: string }) {
  const t = locale === 'en' ? COPY.en : COPY.ro;
  const lines = code(t);
  const [step, setStep] = useState(FINAL);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const started = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, reducedSnapshot, reducedServer);
  const animating = playing && visible && !reduced;
  const shown = reduced ? FINAL : step;

  useEffect(() => {
    const element = root.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      // Prima apariție pornește de la zero (SSR arată starea finală).
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        if (!reducedSnapshot()) setStep(0);
      }
    }, { threshold: .2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animating) return;
    const delay = step < LINES ? LINE_MS : step < FINAL ? STATUS_MS : HOLD_MS;
    const timer = setTimeout(() => setStep(step < FINAL ? step + 1 : 0), delay);
    return () => clearTimeout(timer);
  }, [animating, step]);

  function toggle() {
    if (!playing && step >= FINAL) setStep(0);
    setPlaying(!playing);
  }

  const status = shown < LINES ? 'editing' : shown === LINES ? 'building' : shown === LINES + 1 ? 'deploying' : 'live';
  return (
    <div className="code-to-app" ref={root}>
      <p className="visually-hidden">{t.summary}</p>
      <div className="ctp-window" aria-hidden="true">
        <div className="terminal-bar ctp-bar">
          <span className="terminal-dots"><i /><i /><i /></span>
          <span className="terminal-title">{t.file}</span>
          <span className={`ctp-live${status === 'live' ? ' is-live' : ''}`}>{status === 'live' ? t.live : '…'}</span>
        </div>
        <div className="ctp-panes">
          <ol className="ctp-editor">
            {lines.map((line, index) => {
              const text = line.tokens.map(([, value]) => value).join('');
              const state = index < shown ? 'done' : index === shown && !reduced ? 'typing' : 'pending';
              return (
                <li key={index} className={`ctp-line is-${state}`} style={{ '--chars': text.length + line.indent * 2 } as CSSProperties}>
                  <span className="ctp-code">{'  '.repeat(line.indent)}{line.tokens.map(([kind, value], i) => <span key={i} className={`tk-${kind}`}>{value}</span>)}</span>
                </li>
              );
            })}
          </ol>
          <div className="ctp-app">
            <Part show={shown >= SHOW.header} className="ctp-app-bar"><span className="ctp-app-dot" /><strong>{t.title}</strong><span className="ctp-app-url">{t.app}</span></Part>
            <Part show={shown >= SHOW.search} className="ctp-app-search">{t.search}</Part>
            <Part show={shown >= SHOW.table} className="ctp-app-table">
              {t.rows.map(([name, time, state], index) => (
                <div key={name} className="ctp-row" style={{ transitionDelay: `${index * 120}ms` }}>
                  <span>{name}</span><span>{time}</span><span className={`ctp-chip${index === 1 ? ' is-pending' : ''}`}>{state}</span>
                </div>
              ))}
            </Part>
            <Part show={shown >= SHOW.button} className="ctp-app-button">{t.button}</Part>
          </div>
        </div>
        <div className="ctp-status">
          <span className={`ctp-step${shown >= LINES ? ' is-on' : ''}${status === 'building' ? ' is-running' : ''}`}>$ npm run {t.build}{shown > LINES ? ' ✓' : ''}</span>
          <span className={`ctp-step${shown >= LINES + 1 ? ' is-on' : ''}${status === 'deploying' ? ' is-running' : ''}`}>$ {t.deploy}{shown > LINES + 1 ? ' ✓' : ''}</span>
          {status === 'editing' && <span className="ctp-step is-on">{t.editing}</span>}
        </div>
      </div>
      <div className="ctp-foot">
        <span className="ctp-note">{t.note}</span>
        {!reduced && <button type="button" className="ctp-toggle" onClick={toggle}><span aria-hidden="true">{playing ? '❚❚' : '▶'}</span> {playing ? t.pause : t.play}</button>}
      </div>
    </div>
  );
}
