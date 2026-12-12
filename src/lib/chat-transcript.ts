// Fiecare intrebare a unui vizitator catre Smarty, cu raspunsul, ajunge pe Slack (canalul `SLACK_CHAT_CHANNEL`,
// botul din `SLACK_BOT_TOKEN`, ca in `slack-alert.ts`): proprietarul vede ce se intreaba si unde raspunde Smarty slab.
// Emailurile si numerele de telefon sunt mascate inainte de trimitere. Mesajele botului se sterg dupa 90 de zile
// (`src/app/api/smarty-cleanup/route.ts`), cum scrie in politica de confidentialitate, sectiunea 10.
// Nu arunca niciodata; fara token sau canal nu face nimic (local, teste).

type Env = Record<string, string | undefined>;

const EMAIL = /[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}/gi;
// 9+ cifre, cu spatii, puncte, cratime sau paranteze intre ele (ex. +40 758 154 490, 0758.154.490).
const PHONE = /\+?\d(?:[\s.\-()]*\d){8,}/g;

export function maskPersonalData(text: string): string {
  return text.replace(EMAIL, '[email]').replace(PHONE, '[telefon]');
}

/** Slack interpreteaza `<...>` (mentiuni ca `<!channel>`, linkuri ascunse): textul vizitatorului ramane text. */
export function escapeSlack(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export type ChatExchange = {
  locale: 'ro' | 'en';
  cid: string | null;
  question: string;
  answer: string;
  /** Fluxul s-a oprit inainte de final (eroare sau vizitatorul a inchis pagina). */
  interrupted: boolean;
};

export function formatExchange(exchange: ChatExchange): string {
  const clean = (text: string) => escapeSlack(maskPersonalData(text.trim()));
  const head = `:speech_balloon: *Smarty* · conv \`${exchange.cid ?? 'fara-id'}\` · ${exchange.locale.toUpperCase()}`;
  const answer = exchange.answer.trim() ? clean(exchange.answer) : '_(fara raspuns)_';
  return `${head}\n*Vizitator:* ${clean(exchange.question)}\n*Smarty:* ${answer}${exchange.interrupted ? ' _(intrerupt)_' : ''}`;
}

export async function postChatExchange(exchange: ChatExchange, env: Env = process.env): Promise<void> {
  const token = env.SLACK_BOT_TOKEN;
  const channel = env.SLACK_CHAT_CHANNEL;
  if (!token || !channel) return;
  try {
    const res = await fetch('https://slack.com/api/chat.postMessage', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ channel, text: formatExchange(exchange), unfurl_links: false, unfurl_media: false }),
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    // Fara continutul conversatiei in loguri: doar codul de eroare Slack.
    if (!data.ok) console.error(`[chat-transcript] Slack a refuzat mesajul (${data.error})`);
  } catch (error) {
    console.error(`[chat-transcript] trimiterea a esuat (${error instanceof Error ? error.name : 'UNKNOWN'})`);
  }
}

export const RETENTION_DAYS = 90;
/** Cate mesaje sterge o rulare; restul raman pentru rularea de a doua zi (limitele Slack pe `chat.delete`). */
export const MAX_DELETES_PER_RUN = 200;

type SlackResponse = { ok: boolean; error?: string; bot_id?: string; messages?: { ts: string; bot_id?: string }[]; response_metadata?: { next_cursor?: string } };

async function slackCall(method: string, token: string, params: Record<string, string>): Promise<SlackResponse> {
  const res = await fetch(`https://slack.com/api/${method}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params).toString(),
    signal: AbortSignal.timeout(10_000),
  });
  return (await res.json()) as SlackResponse;
}

/**
 * Sterge din canalul Smarty mesajele botului mai vechi de RETENTION_DAYS zile (politica, sectiunea 10).
 * Sterge doar mesajele trimise de acest bot, nu si ce scrie altcineva in canal. Canalul #acl-smarty e privat: botul are nevoie de scope-ul `groups:history`.
 */
export async function deleteOldExchanges(env: Env = process.env, now = Date.now()): Promise<{ deleted: number; error?: string }> {
  const token = env.SLACK_BOT_TOKEN;
  const channel = env.SLACK_CHAT_CHANNEL;
  if (!token || !channel) return { deleted: 0, error: 'not_configured' };

  const me = await slackCall('auth.test', token, {});
  if (!me.ok || !me.bot_id) return { deleted: 0, error: me.error ?? 'no_bot_id' };

  const latest = String(Math.floor((now - RETENTION_DAYS * 24 * 60 * 60 * 1000) / 1000));
  let deleted = 0;
  let cursor = '';
  do {
    const page = await slackCall('conversations.history', token, { channel, latest, limit: '200', ...(cursor ? { cursor } : {}) });
    if (!page.ok) return { deleted, error: page.error };
    for (const message of page.messages ?? []) {
      if (message.bot_id !== me.bot_id) continue;
      if (deleted >= MAX_DELETES_PER_RUN) return { deleted };
      const result = await slackCall('chat.delete', token, { channel, ts: message.ts });
      if (!result.ok) return { deleted, error: result.error };
      deleted++;
    }
    cursor = page.response_metadata?.next_cursor ?? '';
  } while (cursor);
  return { deleted };
}
