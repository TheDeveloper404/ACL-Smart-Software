import { handleSchedule } from '@vercel/schedules';
import { deleteOldExchanges } from '@/lib/chat-transcript';
import { notifySlack } from '@/lib/slack-alert';

// Rulata zilnic de Vercel Schedules (`vercel.json` → `schedules.smarty-cleanup`, tinta `function`, privata):
// sterge de pe Slack conversatiile cu Smarty mai vechi de 90 de zile, cum promite politica (sectiunea 10).
// O eroare ajunge pe canalul de alerte: daca stergerea nu merge, termenul din politica nu mai e respectat.

export const POST = handleSchedule(async () => {
  const { deleted, error } = await deleteOldExchanges();
  console.log(`Smarty cleanup: ${deleted} mesaje sterse${error ? ` (eroare ${error})` : ''}`);
  if (error) await notifySlack('smarty-cleanup', `stergerea conversatiilor Smarty mai vechi de 90 de zile a esuat (${error})`);
});
