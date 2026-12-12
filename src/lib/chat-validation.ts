import type { ChatLocale } from './chat-knowledge';

// Validarea cererii catre `/api/chat`. Citirea corpului (cu limita de bytes) refoloseste
// `readContactJson` din `contact-validation.ts`.

export const MAX_CHAT_MESSAGES = 12;
/** Mesajul scris de vizitator. */
export const MAX_CHAT_MESSAGE_CHARS = 1000;
/** Raspunsurile asistentului intorc in istoric si pot depasi 1000 de caractere (`max_tokens` 400). */
export const MAX_CHAT_ASSISTANT_CHARS = 4000;

export type ChatMessage = { role: 'user' | 'assistant'; content: string };
/** `cid`: id-ul conversatiei din browser (8 caractere), doar pentru gruparea mesajelor pe Slack. */
export type ChatRequest = { locale: ChatLocale; messages: ChatMessage[]; cid: string | null };

const CID_PATTERN = /^[a-z0-9]{8}$/;

export function validateChatInput(input: unknown): ChatRequest | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const { locale, messages, cid } = input as Record<string, unknown>;
  if (locale !== 'ro' && locale !== 'en') return null;
  // Istoric lung = cost mai mare per cerere: clientul trimite doar ultimele MAX_CHAT_MESSAGES.
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_CHAT_MESSAGES) return null;

  const valid: ChatMessage[] = [];
  for (const message of messages) {
    if (!message || typeof message !== 'object' || Array.isArray(message)) return null;
    const { role, content } = message as Record<string, unknown>;
    // Rolul `system` e doar al nostru: un mesaj de sistem trimis de client e respins.
    if (role !== 'user' && role !== 'assistant') return null;
    const max = role === 'user' ? MAX_CHAT_MESSAGE_CHARS : MAX_CHAT_ASSISTANT_CHARS;
    if (typeof content !== 'string' || !content.trim() || content.length > max) return null;
    valid.push({ role, content: content.trim() });
  }

  if (valid[valid.length - 1].role !== 'user') return null;
  // Un `cid` lipsa sau invalid nu respinge cererea: doar nu grupeaza mesajul pe Slack.
  return { locale, messages: valid, cid: typeof cid === 'string' && CID_PATTERN.test(cid) ? cid : null };
}
