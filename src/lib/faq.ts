import { FAQ, type FaqTopic } from '../data/faq';

export type FaqGroup = FaqTopic;

/** Grupurile paginii „Întrebări frecvente”, pe teme (sursa unică: `src/data/faq.ts`, decizie proprietar 2026-12-07). */
export function getFaqGroups(locale: string): FaqGroup[] {
  return FAQ[locale === 'en' ? 'en' : 'ro'];
}
