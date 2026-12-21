// Proves that the content files equal the Base44 export, field by field and character by character.
// Run with: npm run check:content

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readEntry } from './lib/content-files.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPORT_DIR = path.join(ROOT, 'data', 'base44-export');
const CONTENT_DIR = path.join(ROOT, 'src', 'content');

const readExport = (entity) => JSON.parse(fs.readFileSync(path.join(EXPORT_DIR, `${entity}.json`), 'utf8'));

function same(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((v, i) => same(v, b[i]));
  if (typeof a === 'object') {
    const ka = Object.keys(a).sort();
    const kb = Object.keys(b).sort();
    return same(ka, kb) && ka.every((k) => same(a[k], b[k]));
  }
  return false;
}

const problems = [];
let compared = 0;

function compare(label, record, file, bodyField) {
  if (!fs.existsSync(file)) {
    problems.push(`${label}: file missing (${path.relative(ROOT, file)})`);
    return;
  }
  const fromFile = readEntry(file, bodyField);
  for (const key of new Set([...Object.keys(record), ...Object.keys(fromFile)])) {
    if (!same(record[key], fromFile[key])) problems.push(`${label}: field ${key} differs`);
  }
  compared++;
}

const articles = readExport('Article');
const traductions = readExport('ArticleTraduction');
const presse = readExport('PresseArticle');

for (const a of articles) compare(`fiche fr/${a.slug}`, a, path.join(CONTENT_DIR, 'fiches', 'fr', `${a.slug}.md`), 'contenu_md');
for (const t of traductions) {
  compare(`fiche ${t.langue}/${t.slug}`, t, path.join(CONTENT_DIR, 'fiches', t.langue, `${t.slug}.md`), 'contenu_md');
}
for (const p of presse) {
  compare(`presse ${p.id}`, p, path.join(CONTENT_DIR, 'presse', `${p.date_publication}-${p.id}.md`), 'resume');
}

// No file without a record.
const expected = new Set([
  ...articles.map((a) => `fiches/fr/${a.slug}.md`),
  ...traductions.map((t) => `fiches/${t.langue}/${t.slug}.md`),
  ...presse.map((p) => `presse/${p.date_publication}-${p.id}.md`),
]);
for (const dir of ['fiches/fr', 'fiches/nl', 'fiches/en', 'presse']) {
  const abs = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(abs)) continue;
  for (const name of fs.readdirSync(abs)) {
    if (!expected.has(`${dir}/${name}`)) problems.push(`${dir}/${name}: file without a record in the export`);
  }
}

if (problems.length) {
  console.error(`${problems.length} difference(s) between the content files and the export:`);
  for (const p of problems.slice(0, 50)) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`Content check passed: ${compared} files equal their source record.`);
