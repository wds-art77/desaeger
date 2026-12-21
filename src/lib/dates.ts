// Dates, written as the live site writes them (Intl, long month, no weekday).

import { LANGS, type Lang } from '../config/site.ts';

/** "2026-12-20" becomes "20 décembre 2026", "20 december 2026" or "20 December 2026". */
export function longDate(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  // The stored dates carry no time. UTC keeps the day stable wherever the build runs.
  return new Intl.DateTimeFormat(LANGS[lang].dateLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}
