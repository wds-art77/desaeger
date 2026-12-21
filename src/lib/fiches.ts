// The fiches: which ones are published, their translations and their old addresses.
//
// Publishing rule: a fiche is published when "retiree" is false and "statut" is not "archive".
// An archived fiche with "redirect_vers" redirects to that fiche. A retired fiche shows the
// notice of the live site and is closed to search engines.

import { getCollection, type CollectionEntry } from 'astro:content';
import { site, type Lang } from '../config/site.ts';
import { CATEGORIES, type Category } from '../config/taxonomy.ts';
import { applyPublishingRule } from './fiche-rules.ts';
import { sourceLink, type SourceLink } from './references.ts';

export type Fiche = CollectionEntry<'fiches'>['data'];
export type Traduction = CollectionEntry<'traductions'>['data'];

export interface FicheIndex {
  /** Published fiches, in the order of the live site (id_origine). */
  published: Fiche[];
  /** Retired fiches: the address shows a notice. */
  retired: Fiche[];
  /** Archived fiches that redirect to another fiche. */
  redirects: { from: string; to: string; id_origine: number }[];
  bySlug: Map<string, Fiche>;
  byCategory: Map<Category, Fiche[]>;
  traduction: (slug: string, lang: Lang) => Traduction | null;
}

let cache: Promise<FicheIndex> | undefined;

export function ficheIndex(): Promise<FicheIndex> {
  return (cache ??= build());
}

async function build(): Promise<FicheIndex> {
  const all = (await getCollection('fiches')).map((entry) => entry.data);
  const traductions = new Map((await getCollection('traductions')).map((entry) => [`${entry.data.langue}/${entry.data.slug}`, entry.data]));

  const { published, retired, redirects } = applyPublishingRule(all, site.ficheJuridictions);
  const bySlug = new Map(published.map((fiche) => [fiche.slug, fiche]));

  const byCategory = new Map<Category, Fiche[]>(CATEGORIES.map((category) => [category, []]));
  for (const fiche of published) byCategory.get(fiche.categorie)!.push(fiche);

  return {
    published,
    retired,
    redirects,
    bySlug,
    byCategory,
    traduction: (slug, lang) => (lang === 'fr' ? null : (traductions.get(`${lang}/${slug}`) ?? null)),
  };
}

export interface LocalFiche {
  fiche: Fiche;
  titre: string;
  chapo: string;
  description: string;
  essentiel: string[];
  avant_titre: string;
  avant: string[];
  apres: string[];
  contenu_md: string;
  references: { text: string; link: SourceLink | null }[];
  /** True when a Dutch or English page has no translation and shows the French text. */
  frenchOnly: boolean;
}

/** A fiche in one language. Each part falls back to the French text when it is not translated, as on the live site. */
export function localize(fiche: Fiche, traduction: Traduction | null, lang: Lang): LocalFiche {
  const t = traduction;
  return {
    fiche,
    titre: t?.titre || fiche.titre,
    chapo: t?.chapo || fiche.chapo,
    description: t?.description || fiche.description,
    essentiel: t?.essentiel?.length ? t.essentiel : fiche.essentiel,
    avant_titre: t?.avant_titre || fiche.avant_titre,
    avant: t?.avant?.length ? t.avant : fiche.avant,
    apres: t?.apres?.length ? t.apres : fiche.apres,
    contenu_md: t?.contenu_md || fiche.contenu_md,
    // The link is always worked out from the French reference; the text shown is the translation when there is one.
    references: fiche.references.map((reference, index) => ({ text: t?.references?.[index] || reference, link: sourceLink(reference) })),
    frenchOnly: lang !== 'fr' && !t,
  };
}

/** Title and introduction of a fiche for lists, in one language. */
export function listTitle(index: FicheIndex, fiche: Fiche, lang: Lang): { titre: string; chapo: string } {
  const t = index.traduction(fiche.slug, lang);
  return { titre: t?.titre || fiche.titre, chapo: t?.chapo || fiche.chapo };
}
