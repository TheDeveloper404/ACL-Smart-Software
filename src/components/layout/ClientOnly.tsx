'use client';
import dynamic from 'next/dynamic';

const ThemePanel = dynamic(() => import('./ThemePanel'), { ssr: false });
const CookieBanner = dynamic(() => import('./CookieBanner'), { ssr: false });
const ChatAssistant = dynamic(() => import('./ChatAssistant'), { ssr: false });

// Asistentul AI apare doar cu NEXT_PUBLIC_AI_CHAT_ENABLED=1 (lansare controlata).
// Flag de sters dupa lansare, pana la 2027-01-31.
const CHAT_ENABLED = process.env.NEXT_PUBLIC_AI_CHAT_ENABLED === '1';

export default function ClientOnly() {
  return (
    <>
      <ThemePanel showWhatsApp={!CHAT_ENABLED} />
      {CHAT_ENABLED && <ChatAssistant />}
      <CookieBanner />
    </>
  );
}
