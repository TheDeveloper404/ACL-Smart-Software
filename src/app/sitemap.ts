import type { MetadataRoute } from 'next';
import { SERVICES } from '@/data';
import { LANDINGS } from '@/data/landings';
import { CONNECT_SLUG } from '@/data/connect';
import { BASE } from '@/lib/seo';

const SITE_LAUNCH = new Date('2026-10-20');

/**
 * Pentru fiecare path tradus (RO + EN), generăm DOUĂ intrări — una per limbă — fiecare cu
 * `alternates.languages` reciproc. E convenția standard pt. hreflang în sitemap: fiecare
 * variantă își declară pe sine + toate celelalte, nu doar limba implicită le declară pe ele.
 */
function bilingualEntry(
  path: string,
  meta: { changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }
): MetadataRoute.Sitemap {
  const roUrl = `${BASE}${path}`;
  const enUrl = `${BASE}/en${path}`;
  const languages = { ro: roUrl, en: enUrl, 'x-default': roUrl };
  return [
    { url: roUrl, lastModified: SITE_LAUNCH, alternates: { languages }, ...meta },
    { url: enUrl, lastModified: SITE_LAUNCH, alternates: { languages }, ...meta },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const bilingualRoutes: MetadataRoute.Sitemap = [
    ...bilingualEntry('', { changeFrequency: 'weekly', priority: 1.0 }),
    ...bilingualEntry('/despre-noi', { changeFrequency: 'monthly', priority: 0.7 }),
    ...bilingualEntry('/servicii', { changeFrequency: 'monthly', priority: 0.9 }),
    ...bilingualEntry('/portofoliu', { changeFrequency: 'monthly', priority: 0.8 }),
    ...bilingualEntry(`/servicii/${CONNECT_SLUG}`, { changeFrequency: 'monthly', priority: 0.9 }),
    ...SERVICES.flatMap((s) => bilingualEntry(`/servicii/${s.slug}`, { changeFrequency: 'monthly', priority: 0.85 })),
  ];

  // Landing-urile există doar în RO: fără `alternates`, ca să nu promitem o variantă EN.
  const roOnlyRoutes: MetadataRoute.Sitemap = LANDINGS.map(l => ({
    url: `${BASE}/servicii/${l.slug}`, lastModified: new Date('2026-12-02'), changeFrequency: 'monthly', priority: 0.85,
  }));

  const legalRoutes = ['/politica-confidentialitate', '/termeni', '/cookies'].flatMap(path => bilingualEntry(path, { changeFrequency: 'yearly', priority: 0.2 }));
  return [...bilingualRoutes, ...roOnlyRoutes, ...legalRoutes];
}
