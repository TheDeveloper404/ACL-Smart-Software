import type { MetadataRoute } from 'next';
import { SERVICES } from '@/data';
import { LANDINGS } from '@/data/landings';
import { CONNECT_SLUG } from '@/data/connect';
import { BASE } from '@/lib/seo';
import { packageDetailPath } from '@/lib/offer';

const SITE_LAUNCH = new Date('2026-10-20');
// Ultima modificare de conținut (2026-12-14): prețuri în lei, pachete noi și prețuri pentru toate pachetele
// (în afară de MVP), întrebări pe pagina pachetului, banda pentru aplicațiile făcute cu AI, Despre noi cu fondatorul.
const CONTENT_UPDATE = new Date('2026-12-14');

/**
 * Pentru fiecare path tradus (RO + EN), generăm DOUĂ intrări — una per limbă — fiecare cu
 * `alternates.languages` reciproc. E convenția standard pt. hreflang în sitemap: fiecare
 * variantă își declară pe sine + toate celelalte, nu doar limba implicită le declară pe ele.
 */
function bilingualEntry(
  path: string,
  meta: { changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number },
  lastModified: Date = SITE_LAUNCH
): MetadataRoute.Sitemap {
  const roUrl = `${BASE}${path}`;
  const enUrl = `${BASE}/en${path}`;
  const languages = { ro: roUrl, en: enUrl, 'x-default': roUrl };
  return [
    { url: roUrl, lastModified, alternates: { languages }, ...meta },
    { url: enUrl, lastModified, alternates: { languages }, ...meta },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const bilingualRoutes: MetadataRoute.Sitemap = [
    ...bilingualEntry('', { changeFrequency: 'weekly', priority: 1.0 }, CONTENT_UPDATE),
    ...bilingualEntry('/despre-noi', { changeFrequency: 'monthly', priority: 0.7 }, CONTENT_UPDATE),
    ...bilingualEntry('/servicii', { changeFrequency: 'monthly', priority: 0.9 }, CONTENT_UPDATE),
    ...bilingualEntry('/portofoliu', { changeFrequency: 'monthly', priority: 0.8 }),
    ...bilingualEntry('/intrebari-frecvente', { changeFrequency: 'monthly', priority: 0.7 }, CONTENT_UPDATE),
    ...bilingualEntry(`/servicii/${CONNECT_SLUG}`, { changeFrequency: 'monthly', priority: 0.9 }, CONTENT_UPDATE),
    ...SERVICES.flatMap((s) => bilingualEntry(`/servicii/${s.slug}`, { changeFrequency: 'monthly', priority: 0.85 }, CONTENT_UPDATE)),
    // Paginile separate ale pachetelor (2026-12-06); `integration` are /servicii/connect.
    ...SERVICES.flatMap((s) => s.packages.flatMap(pkg => {
      const path = packageDetailPath(s.slug, pkg.id);
      return path ? bilingualEntry(path, { changeFrequency: 'monthly', priority: 0.8 }, CONTENT_UPDATE) : [];
    })),
  ];

  // Landing-urile există doar în RO: fără `alternates`, ca să nu promitem o variantă EN.
  const roOnlyRoutes: MetadataRoute.Sitemap = LANDINGS.map(l => ({
    url: `${BASE}/servicii/${l.slug}`, lastModified: CONTENT_UPDATE, changeFrequency: 'monthly', priority: 0.85,
  }));

  // Paginile legale au `noindex` (LEGAL_ROBOTS), deci nu intră în sitemap.
  return [...bilingualRoutes, ...roOnlyRoutes];
}
