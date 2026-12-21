// Every address that the build writes, in every language of the site.

import { site } from '../config/site.ts';
import { PAGE_IDS, type Route } from '../config/routes.ts';
import { CATEGORIES } from '../config/taxonomy.ts';
import { ficheIndex } from './fiches.ts';

export async function allRoutes(): Promise<Route[]> {
  const index = await ficheIndex();
  const routes: Route[] = [];
  for (const lang of site.langs) {
    for (const id of PAGE_IDS) routes.push({ kind: 'page', id, lang });
    for (const theme of CATEGORIES) routes.push({ kind: 'dossier', theme, lang });
    for (const fiche of index.published) routes.push({ kind: 'fiche', slug: fiche.slug, lang });
    for (const fiche of index.retired) routes.push({ kind: 'retired', slug: fiche.slug, lang });
  }
  return routes;
}
