import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ro', 'en'],
  defaultLocale: 'ro',
  // RO stays unprefixed (acl-smartsoftware.ro/servicii) — every RO URL indexed
  // so far must keep working exactly as-is. EN gets the /en prefix.
  localePrefix: 'as-needed',
  // hreflang vine din metadata fiecărei pagini (`localeAlternates`) și din sitemap. Headerul
  // `Link` automat declara o variantă EN și pentru paginile doar-RO (landing-uri), spre un URL
  // care redirecționează.
  alternateLinks: false,
  // Fără redirect după limba browserului: un vizitator RO cu browserul în engleză ajungea
  // pe varianta EN a URL-ului deschis din Google. Limba se schimbă doar din butonul RO/EN.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
