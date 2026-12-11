import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Exclude api, fișiere Next interne și orice cale cu extensie (sitemap.xml, robots.txt,
  // og-image.png etc.) — acestea trebuie să rămână accesibile fără prefix de locale.
  // Calea BotID (/149e9513-…) ramane neatinsa: o rescriu spre Vercel rewrite-urile din `withBotId` (next.config.ts).
  matcher: ['/((?!api|_next|_vercel|149e9513-01fa-4fb0-aad4-566afd725d1b|.*\\..*).*)'],
};
