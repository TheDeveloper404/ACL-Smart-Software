import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import { withBotId } from 'botid/next/config';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // `www` → apex. Ambele variante răspundeau cu 200, iar Google raporta duplicatele
      // ca "Pagină alternativă cu etichetă canonică corespunzătoare". Canonical-ul le plia
      // deja corect, dar redirectul elimină ambiguitatea la sursă.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.acl-smartsoftware.ro' }],
        destination: 'https://acl-smartsoftware.ro/:path*',
        permanent: true,
      },
      // RO e neprefixat (`localePrefix: 'as-needed'`); next-intl redirecționa `/ro/*` cu 307
      // (temporar). Redirect permanent, ca Google să consolideze semnalele pe URL-ul fără prefix.
      { source: '/ro', destination: '/', permanent: true },
      { source: '/ro/:path*', destination: '/:path*', permanent: true },
      // Pagini scoase din site, dar rămase în indexul Google (raportate ca 404).
      // Le trimitem spre cel mai apropiat conținut relevant ca să nu pierdem semnalele.
      {
        source: '/echipa',
        destination: '/',
        permanent: true,
      },
      {
        source: '/cariere',
        destination: '/',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/#contact',
        permanent: true,
      },
      // Secțiunea `/insights` ștearsă (RO + EN). Articolele rămân în indexul Google — le
      // pliem 301 spre homepage ca să nu dea 404.
      { source: '/insights', destination: '/', permanent: true },
      { source: '/insights/:slug*', destination: '/', permanent: true },
      { source: '/en/insights', destination: '/en', permanent: true },
      { source: '/en/insights/:slug*', destination: '/en', permanent: true },
      // Conținutul ghidurilor a fost mutat în paginile pachetelor.
      ...[
        { guide: '', path: '/servicii' },
        { guide: '/cat-costa-un-site-de-prezentare', path: '/servicii/produse/site-de-prezentare' },
        { guide: '/cat-costa-un-magazin-online', path: '/servicii/produse/magazin-online' },
        { guide: '/cat-costa-o-aplicatie-web-sau-un-portal', path: '/servicii/produse/aplicatie-web-portal' },
        { guide: '/cat-costa-un-asistent-ai-pentru-firma', path: '/servicii/ai/asistent-ai-programari' },
        { guide: '/cat-costa-automatizarea-intre-aplicatii', path: '/servicii/connect' },
        { guide: '/cat-costa-mentenanta-unei-aplicatii-web', path: '/servicii/consultanta/mentenanta' },
        { guide: '/aplicatie-facuta-cu-ai-este-sigura', path: '/servicii/consultanta/verificare-aplicatie-ai' },
      ].map(({ guide, path }) => ({ source: `/ghiduri${guide}`, destination: path, permanent: true })),
      // Paginile de categorie au fost scoase (proprietar, 2026-12-14): pachetele sunt pe /servicii, fiecare categorie cu ancora ei.
      ...['ai', 'produse', 'consultanta'].flatMap(slug => [
        { source: `/servicii/${slug}`, destination: `/servicii#solution-${slug}`, permanent: true },
        { source: `/en/servicii/${slug}`, destination: `/en/servicii#solution-${slug}`, permanent: true },
      ]),
      { source: '/servicii/infrastructura', destination: '/servicii#solution-ai', permanent: true },
      { source: '/en/servicii/infrastructura', destination: '/en/servicii#solution-ai', permanent: true },
      // Restructurare servicii: 8 pagini individuale → 4 arii cu pachete productizate.
      // Vechile slug-uri rămân în indexul Google; le pliem 301 spre aria corespunzătoare
      // (RO neprefixat + varianta /en).
      ...[
        { from: 'aplicatii-mobile', to: 'produse' },
        { from: 'ai-ml', to: 'ai' },
        { from: 'cloud-devops', to: 'ai' },
        { from: 'consultanta-it', to: 'consultanta' },
      ].flatMap(({ from, to }) => [
        { source: `/servicii/${from}`, destination: `/servicii#solution-${to}`, permanent: true },
        { source: `/en/servicii/${from}`, destination: `/en/servicii#solution-${to}`, permanent: true },
      ]),
      // Slug-uri istorice redevenite pagini RO dedicate (src/data/landings.ts). `aplicatii-web`
      // are aceeași intenție ca `software-custom`. Landing-urile sunt doar RO: variantele /en
      // rămân pliate pe aria EN corespunzătoare.
      { source: '/servicii/aplicatii-web', destination: '/servicii/software-custom', permanent: true },
      ...[
        { from: 'software-custom', to: 'produse' },
        { from: 'aplicatii-web', to: 'produse' },
        { from: 'integrari-api', to: 'ai' },
        { from: 'mentenanta-suport', to: 'consultanta' },
      ].map(({ from, to }) => ({ source: `/en/servicii/${from}`, destination: `/en/servicii#solution-${to}`, permanent: true })),
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
// withBotId adauga rewrite-urile spre serviciul Vercel BotID (/149e9513-…/…). Fara ele, verificarea din browser
// ajungea la paginile Next (raspuns HTML) si fiecare mesaj catre Smarty esua (2026-12-11, verificat in productie).
export default withBotId(withNextIntl(nextConfig));
