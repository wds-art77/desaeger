// Content collections.
//
// The fiches and the press items are Markdown files with YAML front matter (src/content). They are
// read with the same strict reader that the import and the content check use, so that every text
// reaches the pages exactly as it stands in the files.

import fs from 'node:fs';
import path from 'node:path';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { readEntry } from '../scripts/lib/content-files.mjs';
import { CATEGORIES, JURIDICTIONS } from './config/taxonomy.ts';

const CONTENT_DIR = path.resolve('src/content');

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const lines = z.array(z.string());

function readDir(dir: string, bodyField: string) {
  const full = path.join(CONTENT_DIR, dir);
  return fs
    .readdirSync(full)
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => ({ name: name.slice(0, -3), record: readEntry(path.join(full, name), bodyField) as Record<string, unknown> }));
}

// The record id of Base44 is kept in the files. In the collection it is named base44_id,
// because "id" is the name of the entry itself.
function entry(id: string, record: Record<string, unknown>) {
  const { id: base44_id, ...rest } = record;
  return { ...rest, base44_id, id };
}

const fiches = defineCollection({
  loader: async () =>
    readDir('fiches/fr', 'contenu_md').map(({ name, record }) => {
      if (record.slug !== name) throw new Error(`fiches/fr/${name}.md: the slug in the file is "${record.slug}"`);
      return entry(name, record);
    }),
  schema: z.object({
    slug,
    titre: z.string().min(1),
    description: z.string(),
    chapo: z.string(),
    categorie: z.enum(CATEGORIES),
    juridiction: z.enum(JURIDICTIONS),
    essentiel: lines,
    avant_titre: z.string(),
    avant: lines,
    apres: lines,
    references: lines,
    ancien_droit: z.boolean(),
    retiree: z.boolean(),
    statut: z.enum(['a_verifier', 'en_revision', 'valide', 'archive']),
    redirect_vers: slug.nullable(),
    temps_lecture_min: z.number().int().positive(),
    date_mise_a_jour: isoDate.nullable(),
    date_validation: isoDate.nullable(),
    valide_par: z.string().nullable(),
    traduit_nl: z.boolean().optional(),
    traduit_en: z.boolean().optional(),
    traduction_statut: z.string().optional(),
    traduction_note: z.string().optional(),
    id_origine: z.number().int(),
    base44_id: z.string(),
    created_date: z.string(),
    updated_date: z.string(),
    created_by_id: z.string(),
    is_sample: z.boolean(),
    contenu_md: z.string(),
  }),
});

const traductions = defineCollection({
  loader: async () =>
    (['nl', 'en'] as const).flatMap((langue) =>
      readDir(`fiches/${langue}`, 'contenu_md').map(({ name, record }) => {
        if (record.slug !== name) throw new Error(`fiches/${langue}/${name}.md: the slug in the file is "${record.slug}"`);
        if (record.langue !== langue) throw new Error(`fiches/${langue}/${name}.md: the language in the file is "${record.langue}"`);
        return entry(`${langue}/${name}`, record);
      }),
    ),
  schema: z.object({
    slug,
    langue: z.enum(['nl', 'en']),
    titre: z.string(),
    description: z.string(),
    chapo: z.string(),
    essentiel: lines,
    avant_titre: z.string(),
    avant: lines,
    apres: lines,
    references: lines,
    statut: z.string(),
    date_traduction: z.string(),
    base44_id: z.string(),
    created_date: z.string(),
    updated_date: z.string(),
    created_by_id: z.string(),
    is_sample: z.boolean(),
    contenu_md: z.string(),
  }),
});

const presse = defineCollection({
  loader: async () => readDir('presse', 'resume').map(({ name, record }) => entry(name, record)),
  schema: z.object({
    titre: z.string().min(1),
    media: z.string(),
    date_publication: isoDate,
    affaire: z.string(),
    // The press page shows the link only when there is one, as on the live site. Only web addresses are
    // accepted: a "javascript:" address would run in the page.
    url: z
      .string()
      .url()
      .refine((url) => /^https?:\/\//i.test(url), 'The press link must start with http:// or https://')
      .or(z.literal(''))
      .nullable()
      .optional(),
    langue: z.string(),
    vedette: z.boolean(),
    base44_id: z.string(),
    created_date: z.string(),
    updated_date: z.string(),
    created_by_id: z.string(),
    is_sample: z.boolean(),
    resume: z.string().nullable(),
  }),
});

export const collections = { fiches, traductions, presse };
