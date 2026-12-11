import { initBotId } from 'botid/client/core';

// Vercel BotID (Basic): ataseaza headerele de verificare la POST /api/chat, iar ruta respinge scripturile
// si programele automate inainte de orice apel AI. Pornit doar cand asistentul AI e activ.
if (process.env.NEXT_PUBLIC_AI_CHAT_ENABLED === '1') {
  initBotId({ protect: [{ path: '/api/chat', method: 'POST' }] });
}
