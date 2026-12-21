// The entries of the sitemap, in the order of the sitemap of the live site:
// the pages, the fiches, then the dossiers page and its themes in alphabetical order.
// Each language of the site gets the same list at its own addresses.

import { site, type Lang } from '../config/site.ts';
import { PAGES, PAGE_IDS, SITEMAP_DOSSIER, SITEMAP_FICHE, type Route } from '../config/routes.ts';
import { CATEGORIES } from '../config/taxonomy.ts';
import { ficheIndex } from './fiches.ts';

export interface SitemapEntry {
  route: Route;
  /** Day of the last change (YYYY-MM-DD). Only the fiches have one, as on the live site. */
  lastmod?: string;
  changefreq: string;
  priority: string;
}

const day = (value: string | null | undefined) => (value ? value.slice(0, 10) : '');
const latest = (...days: string[]) => days.filter(Boolean).sort().at(-1);

export async function sitemapEntries(): Promise<SitemapEntry[]> {
  const index = await ficheIndex();
  const entries: SitemapEntry[] = [];
  for (const lang of site.langs) {
    for (const id of PAGE_IDS) {
      if (id === 'dossiers') continue;
      entries.push({ route: { kind: 'page', id, lang }, changefreq: PAGES[id].changefreq, priority: PAGES[id].priority });
    }
    for (const fiche of index.published) {
      const traduction = index.traduction(fiche.slug, lang as Lang);
      entries.push({
        route: { kind: 'fiche', slug: fiche.slug, lang },
        lastmod: latest(day(fiche.updated_date), day(fiche.date_mise_a_jour), day(fiche.date_validation), day(traduction?.updated_date)),
        ...SITEMAP_FICHE,
      });
    }
    entries.push({ route: { kind: 'page', id: 'dossiers', lang }, changefreq: PAGES.dossiers.changefreq, priority: PAGES.dossiers.priority });
    // A theme without a published fiche is closed to search engines (see the dossier view), so it is not listed.
    for (const theme of [...CATEGORIES].sort()) {
      if (index.byCategory.get(theme)?.length) entries.push({ route: { kind: 'dossier', theme, lang }, ...SITEMAP_DOSSIER });
    }
  }
  return entries;
}
