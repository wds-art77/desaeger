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
  const published = all
    .filter((fiche) => fiche.retiree === false && fiche.statut !== 'archive' && wanted(fiche))
    .sort((a, b) => a.id_origine - b.id_origine);
  const retired = all.filter((fiche) => fiche.retiree === true && fiche.statut !== 'archive' && wanted(fiche));
  const redirects = all
    .filter((fiche) => fiche.statut === 'archive' && fiche.redirect_vers)
    .map((fiche) => ({ from: fiche.slug, to: fiche.redirect_vers as string, id_origine: fiche.id_origine }));

  const slugs = new Set(published.map((fiche) => fiche.slug));
  for (const { from, to } of redirects) {
    if (!slugs.has(to)) throw new Error(`The fiche "${from}" redirects to "${to}", which is not published.`);
  }
  const ids = new Set<number>();
  for (const fiche of all) {
    if (ids.has(fiche.id_origine)) throw new Error(`Two fiches share id_origine ${fiche.id_origine}.`);
    ids.add(fiche.id_origine);
  }
  return { published, retired, redirects };
}
