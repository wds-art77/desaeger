// Reading and writing of the content files: YAML front matter, then the text.
//
// File layout, kept strict so that a record can be rebuilt exactly from its file:
//
//   ---\n
//   <YAML>\n
//   ---\n
//   <body, unchanged>\n        (one newline is added after the body and removed again on reading)

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

// Front matter fields, in the order they are written. The body field is listed apart.
export const FICHE_FIELDS = [
  'slug',
  'titre',
  'description',
  'chapo',
  'categorie',
  'juridiction',
  'essentiel',
  'avant_titre',
  'avant',
  'apres',
  'references',
  'ancien_droit',
  'retiree',
  'statut',
  'redirect_vers',
  'temps_lecture_min',
  'date_mise_a_jour',
  'date_validation',
  'valide_par',
  'traduit_nl',
  'traduit_en',
  'traduction_statut',
  'traduction_note',
  'id_origine',
  'id',
  'created_date',
  'updated_date',
  'created_by_id',
  'is_sample',
];

export const TRADUCTION_FIELDS = [
  'slug',
  'langue',
  'titre',
  'description',
  'chapo',
  'essentiel',
  'avant_titre',
  'avant',
  'apres',
  'references',
  'statut',
  'date_traduction',
  'id',
  'created_date',
  'updated_date',
  'created_by_id',
  'is_sample',
];

export const PRESSE_FIELDS = [
  'titre',
  'media',
  'date_publication',
  'affaire',
  'url',
  'langue',
  'vedette',
  'id',
  'created_date',
  'updated_date',
  'created_by_id',
  'is_sample',
];

export function serializeEntry(record, fields, bodyField) {
  const known = new Set([...fields, bodyField]);
  const unknown = Object.keys(record).filter((k) => !known.has(k));
  if (unknown.length) throw new Error(`Unknown field(s) ${unknown.join(', ')} in record ${record.slug ?? record.id}`);
  const data = {};
  for (const f of fields) if (f in record) data[f] = record[f];
  const body = record[bodyField];
  if (body !== undefined && body !== null && typeof body !== 'string') {
    throw new Error(`Field ${bodyField} is not text in record ${record.slug ?? record.id}`);
  }
  if (body === null) data[`${bodyField}_null`] = true;
  // lineWidth 0 keeps every string on one line, so that no text is folded or rewrapped.
  // YAML 1.1 rules make the writer quote every string that an older parser could read as a date,
  // a number or a boolean, so that the files mean the same to every YAML reader.
  const yaml = YAML.stringify(data, { lineWidth: 0, version: '1.1' });
  return `---\n${yaml}---\n${body ?? ''}\n`;
}

export function parseEntry(text, bodyField) {
  if (!text.startsWith('---\n')) throw new Error('Missing front matter');
  const end = text.indexOf('\n---\n', 3);
  if (end === -1) throw new Error('Unclosed front matter');
  const data = YAML.parse(text.slice(4, end + 1), { version: '1.1' }) ?? {};
  let body = text.slice(end + 5);
  if (!body.endsWith('\n')) throw new Error('Missing final newline');
  body = body.slice(0, -1);
  if (data[`${bodyField}_null`]) {
    delete data[`${bodyField}_null`];
    data[bodyField] = null;
  } else {
    data[bodyField] = body;
  }
  return data;
}

export function writeEntry(file, record, fields, bodyField) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, serializeEntry(record, fields, bodyField));
}

export function readEntry(file, bodyField) {
  return parseEntry(fs.readFileSync(file, 'utf8'), bodyField);
}
