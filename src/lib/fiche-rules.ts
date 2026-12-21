// Publishing rule of the fiches, in one place for the pages and for the scripts.
//
// Published: "retiree" is false and "statut" is not "archive".
// Archived with "redirect_vers": the old address redirects to the fiche named there.
// Retired (and not archived): the address shows a notice, closed to search engines.

export interface FicheRecord {
  slug: string;
  retiree: boolean;
  statut: string;
  redirect_vers: string | null;
  id_origine: number;
  juridiction: string;
}

export interface FicheSets<T extends FicheRecord> {
  /** In the order of the live site: by id_origine. */
  published: T[];
  retired: T[];
  redirects: { from: string; to: string; id_origine: number }[];
}

export function applyPublishingRule<T extends FicheRecord>(all: T[], juridictions: string[] = []): FicheSets<T> {
  const wanted = (fiche: T) => juridictions.length === 0 || juridictions.includes(fiche.juridiction);
  const isPublished = (fiche: T) => fiche.retiree === false && fiche.statut !== 'archive';
  const published = all.filter((fiche) => isPublished(fiche) && wanted(fiche)).sort((a, b) => a.id_origine - b.id_origine);
  const retired = all.filter((fiche) => fiche.retiree === true && fiche.statut !== 'archive' && wanted(fiche));

  // An archived fiche must name a published fiche. A site that leaves out the jurisdiction of that
  // fiche leaves out the redirect too, since the former address has nowhere to lead there.
  const publishedAnywhere = new Set(all.filter(isPublished).map((fiche) => fiche.slug));
  const slugs = new Set(published.map((fiche) => fiche.slug));
  const redirects: FicheSets<T>['redirects'] = [];
  for (const fiche of all) {
    if (fiche.statut !== 'archive' || !fiche.redirect_vers) continue;
    const to = fiche.redirect_vers;
    if (!publishedAnywhere.has(to)) throw new Error(`The fiche "${fiche.slug}" redirects to "${to}", which is not published.`);
    if (slugs.has(to)) redirects.push({ from: fiche.slug, to, id_origine: fiche.id_origine });
  }
  const ids = new Set<number>();
  for (const fiche of all) {
    if (ids.has(fiche.id_origine)) throw new Error(`Two fiches share id_origine ${fiche.id_origine}.`);
    ids.add(fiche.id_origine);
  }
  return { published, retired, redirects };
}
