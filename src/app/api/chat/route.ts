import { isIP } from 'node:net';
import { after, NextResponse } from 'next/server';
import { checkBotId } from 'botid/server';
import { clientIp } from '@/lib/client-ip';
import { ContactInputError, readContactJson } from '@/lib/contact-validation';
import { validateChatInput } from '@/lib/chat-validation';
import { reminderPrompt, systemPrompt } from '@/lib/chat-knowledge';
import { notifySlack } from '@/lib/slack-alert';
import { postChatExchange } from '@/lib/chat-transcript';

// Asistentul AI de pe site: OpenRouter (API OpenAI-compatible), acelasi model de client ca in WhatsappAI
// (`apps/api/src/modules/ai/llm.client.ts`), aici cu `stream: true`. Raspunsul pleaca la browser ca text
// simplu, pe bucati. Plafonul real de cost e limita de credit a cheii `OPENROUTER_API_KEY` din OpenRouter.

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const REQUEST_TIMEOUT_MS = 30_000;
/** Cat asteapta trimiterea pe Slack terminarea raspunsului (peste timeout-ul cererii catre OpenRouter). */
const SLACK_WAIT_MS = REQUEST_TIMEOUT_MS + 5_000;

// Limite in memorie (per instanta Vercel), peste regula Vercel Firewall „Rate limit AI chat”:
// - max 20 de mesaje pe ora per IP (IPv6: per retea /64, pe care un singur client o are de obicei intreaga);
// - max 300 de mesaje pe ora in total: la un atac din multe IP-uri chat-ul se opreste cel mult o ora,
//   nu pana la resetarea lunara a creditului OpenRouter (BotID nu blocheaza, vezi POST).
const rateMap = new Map<string, { count: number; reset: number }>();
const LIMIT = 20;
const GLOBAL_LIMIT = 300;
const WINDOW_MS = 60 * 60 * 1000;
const PRUNE_EVERY_MS = 10 * 60 * 1000;
let globalWindow = { count: 0, reset: 0 };
let nextPrune = 0;

/** Cheia de limitare: IPv4 ca atare, IPv6 redus la prefixul /64. */
function rateKey(ip: string): string {
  const lower = ip.toLowerCase();
  if (isIP(lower) !== 6 || lower.startsWith('::ffff:')) return lower;
  const [head, tail] = lower.split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const groups = tail === undefined ? left : [...left, ...Array(8 - left.length - right.length).fill('0'), ...right];
  return groups.slice(0, 4).map(group => group.replace(/^0+(?=.)/, '')).join(':') + '::/64';
}

function checkRate(ip: string, now = Date.now()): boolean {
  // Intrarile expirate se sterg periodic, ca tabela sa nu creasca la nesfarsit.
  if (now > nextPrune) {
    for (const [key, entry] of rateMap) if (now > entry.reset) rateMap.delete(key);
    nextPrune = now + PRUNE_EVERY_MS;
  }
  if (now > globalWindow.reset) globalWindow = { count: 0, reset: now + WINDOW_MS };
  if (globalWindow.count >= GLOBAL_LIMIT) return false;

  const key = rateKey(ip);
  const entry = rateMap.get(key);
  if (!entry || now > entry.reset) {
    rateMap.set(key, { count: 1, reset: now + WINDOW_MS });
  } else {
    if (entry.count >= LIMIT) return false;
    entry.count++;
  }
  globalWindow.count++;
  return true;
}

type StreamEnd = { answer: string; interrupted: boolean };

/**
 * Scoate textul din fluxul SSE OpenRouter (`data: {...}` pe linie, `data: [DONE]` la final).
 * `onEnd` primeste o singura data raspunsul strans (pentru Slack), si cand fluxul se opreste inainte de final.
 */
function sseToText(body: ReadableStream<Uint8Array>, model: string, onEnd: (end: StreamEnd) => void): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  let ended = false;
  let answer = '';
  let reported = false;
  const report = (interrupted: boolean) => {
    if (reported) return;
    reported = true;
    onEnd({ answer, interrupted });
  };

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        while (true) {
          const newline = buffer.indexOf('\n');
          if (newline === -1) {
            if (ended) { report(false); controller.close(); return; }
            const { done, value } = await reader.read();
            // La sfarsit, si ultima linie fara newline trece prin acelasi parser.
            if (done) { ended = true; buffer += decoder.decode() + '\n'; continue; }
            buffer += decoder.decode(value, { stream: true });
            continue;
          }
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          // Liniile fara `data:` sunt comentarii SSE (ex. `: OPENROUTER PROCESSING`).
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (data === '[DONE]') { report(false); await reader.cancel(); controller.close(); return; }
          const chunk = JSON.parse(data) as { choices?: Array<{ delta?: { content?: string | null } }>; error?: { code?: number | string } };
          if (chunk.error) throw new Error(`stream error code ${chunk.error.code ?? 'unknown'}`);
          const text = chunk.choices?.[0]?.delta?.content;
          if (text) { answer += text; controller.enqueue(encoder.encode(text)); return; }
        }
      } catch (error) {
        report(true);
        // AbortError = vizitatorul a inchis pagina: nu e o defectiune, fara log si alerta.
        if (!(error instanceof Error && error.name === 'AbortError')) {
          // Fara continutul conversatiei in loguri: doar tipul erorii si modelul.
          console.error(`Chat stream failed (${model}):`, error instanceof Error ? error.name : 'UNKNOWN');
          await notifySlack('chat-failed', `asistentul AI s-a oprit in timpul raspunsului (${model})`);
        }
        await reader.cancel().catch(() => {});
        // Eroare, nu inchidere normala: browserul arata mesajul de eroare sub raspunsul partial,
        // in loc sa-l afiseze ca raspuns complet.
        controller.error(error);
      }
    },
    async cancel() {
      report(true);
      await reader.cancel().catch(() => {});
    },
  });
}

/**
 * Cererea vine din pagina noastra? Browserele trimit `Origin` la orice POST din `fetch`.
 * Un script poate falsifica headerul: verificarea opreste doar folosirea din alte site-uri si scripturile simple.
 */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    // Host-ul public vine din `x-forwarded-host` / `host`: Next poate construi `request.url` cu host-ul
    // intern al serverului (`localhost:<port>`, vezi `initURL` in next/dist/server/lib/router-utils/resolve-routes.js).
    // Un proxy poate pune mai multe valori in `x-forwarded-host`: prima e cea a clientului.
    const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0].trim();
    const host = forwarded || request.headers.get('host') || new URL(request.url).host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) {
      console.warn('Chat 403: origin mismatch');
      return NextResponse.json({ error: 'Cerere respinsă.' }, { status: 403 });
    }

    // Vercel BotID doar in log, nu blocheaza: site-ul trece prin proxy-ul Cloudflare inainte de Vercel, iar
    // BotID a marcat ca bot un iPhone real (2026-12-11, logurile din productie). Protectia ramane: Origin,
    // limitele de mai jos, regula Vercel Firewall si limita de credit a cheii OpenRouter.
    const { isBot } = await checkBotId();
    if (isBot) console.warn('Chat: BotID verdict bot (log only)');

    const ip = clientIp(request);
    if (!checkRate(ip)) {
      return NextResponse.json({ error: 'Prea multe mesaje. Încearcă din nou mai târziu.' }, { status: 429 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.AI_CHAT_MODEL;
    if (!apiKey || !model) {
      return NextResponse.json({ error: 'Asistentul nu este disponibil.' }, { status: 503 });
    }

    const input = validateChatInput(await readContactJson(request));
    if (!input) return NextResponse.json({ error: 'Date invalide.' }, { status: 400 });

    const res = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'X-Title': 'ACL site chat',
      },
      body: JSON.stringify({
        model,
        // Reamintirea regulilor vine DUPA istoric (istoricul vine din browser si poate fi falsificat), lipita la
        // ultimul mesaj al vizitatorului: un al doilea mesaj `system` dupa istoric nu e acceptat la fel de toti
        // furnizorii (unii il resping, altii il muta in promptul de sistem de la inceput).
        messages: [
          { role: 'system', content: systemPrompt(input.locale) },
          ...input.messages.slice(0, -1),
          { role: 'user', content: `${input.messages[input.messages.length - 1].content}\n\n${reminderPrompt(input.locale)}` },
        ],
        // Doar furnizori care nu stocheaza si nu se antreneaza pe mesaje (documentatia OpenRouter, provider routing).
        provider: { data_collection: 'deny' },
        stream: true,
        max_tokens: 400,
        temperature: 0.3,
        reasoning: { enabled: false },
      }),
      // Vizitatorul care inchide pagina opreste si generarea (nu platim tokeni pe care nu-i citeste nimeni).
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
    });

    if (!res.ok || !res.body) {
      // Corpul erorii nu ajunge in loguri: unii furnizori citeaza promptul (mesajele vizitatorului).
      await res.body?.cancel().catch(() => {});
      console.error(`OpenRouter HTTP ${res.status} (${model})`);
      if (res.status === 403 || res.status === 402) {
        await notifySlack('chat-budget', `asistentul AI a atins limita de credit OpenRouter (HTTP ${res.status})`);
      } else {
        await notifySlack('chat-failed', `asistentul AI nu a primit raspuns de la OpenRouter (HTTP ${res.status}, ${model})`);
      }
      return NextResponse.json({ error: 'Asistentul nu a putut răspunde.' }, { status: 502 });
    }

    // Schimbul ajunge pe Slack dupa raspuns (`after`), fara sa intarzie chat-ul. Doar ultima intrebare: restul
    // istoricului vine din browser si poate fi falsificat. Daca fluxul nu se termina (ex. functia e oprita),
    // dupa SLACK_WAIT_MS se trimite doar intrebarea, marcata intrerupta.
    let finish: (end: StreamEnd) => void = () => {};
    const ended = new Promise<StreamEnd>(resolve => { finish = resolve; });
    const stream = sseToText(res.body, model, end => finish(end));
    const question = input.messages[input.messages.length - 1].content;
    after(async () => {
      const end = await Promise.race([ended, new Promise<StreamEnd>(resolve => setTimeout(() => resolve({ answer: '', interrupted: true }), SLACK_WAIT_MS))]);
      await postChatExchange({ locale: input.locale, cid: input.cid, question, answer: end.answer, interrupted: end.interrupted });
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    if (err instanceof ContactInputError) {
      return NextResponse.json({ error: err.status === 413 ? 'Mesaj prea mare.' : 'Date invalide.' }, { status: err.status });
    }
    // Vizitatorul a plecat inainte de raspuns: nimeni nu mai asteapta, nu e o defectiune.
    if (err instanceof Error && err.name === 'AbortError') return new Response(null, { status: 499 });
    console.error('Chat error:', err instanceof Error ? err.name : 'UNKNOWN');
    await notifySlack('chat-error', `asistentul AI a dat eroare de server (${err instanceof Error ? err.name : 'UNKNOWN'})`);
    return NextResponse.json({ error: 'Eroare server.' }, { status: 500 });
  }
}
