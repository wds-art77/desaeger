// Imports the public records of the Base44 app into files of this repository.
//
//   node scripts/import-base44.mjs            fetch from the live API, then write the files
//   node scripts/import-base44.mjs --offline  rebuild the files from data/base44-export only
//
// Read only: the script sends GET requests and nothing else.
// The raw answers are kept in data/base44-export so that every text can be compared with its source
// (see scripts/check-content.mjs).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { writeEntry, FICHE_FIELDS, TRADUCTION_FIELDS, PRESSE_FIELDS } from './lib/content-files.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP_ID = '68e4389bda9e89b066012b0b';
const API = `https://desaeger.be/api/apps/${APP_ID}/entities`;
const EXPORT_DIR = path.join(ROOT, 'data', 'base44-export');
const CONTENT_DIR = path.join(ROOT, 'src', 'content');
const offline = process.argv.includes('--offline');

// Node's fetch ignores HTTPS_PROXY in some sandboxes, so the request goes through curl when a proxy is set.
async function getJson(url) {
  if (process.env.HTTPS_PROXY || process.env.https_proxy) {
    const out = execFileSync('curl', ['-sS', '--fail', '--max-time', '180', '-H', `X-App-Id: ${APP_ID}`, url], {
      maxBuffer: 256 * 1024 * 1024,
    });
    return JSON.parse(out.toString('utf8'));
  }
  const res = await fetch(url, { headers: { 'X-App-Id': APP_ID } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

async function listAll(entity) {
  const items = [];
  let cursor = null;
  for (let page = 1; page <= 50; page++) {
    const url = `${API}/${entity}/v2/list?limit=500${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
    const data = await getJson(url);
    if (!data || !Array.isArray(data.items)) throw new Error(`Unexpected answer for ${entity}`);
    items.push(...data.items);
    if (!data.has_more) return items;
    cursor = data.next_cursor;
    if (!cursor) throw new Error(`${entity}: has_more without next_cursor`);
  }
  throw new Error(`${entity}: more than 50 pages, stopping`);
}

function stableSort(items, key) {
  return [...items].sort((a, b) => String(key(a)).localeCompare(String(key(b)), 'en'));
}

function readExport(entity) {
  return JSON.parse(fs.readFileSync(path.join(EXPORT_DIR, `${entity}.json`), 'utf8'));
}

function writeExport(entity, items) {
  fs.mkdirSync(EXPORT_DIR, { recursive: true });
  fs.writeFileSync(path.join(EXPORT_DIR, `${entity}.json`), JSON.stringify(items, null, 2) + '\n');
}

function resetDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function assertUnique(items, key, label) {
  const seen = new Set();
  for (const item of items) {
    const k = key(item);
    if (seen.has(k)) throw new Error(`${label}: duplicate ${k}`);
    seen.add(k);
  }
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

let articles, traductions, presse;
if (offline) {
  articles = readExport('Article');
  traductions = readExport('ArticleTraduction');
  presse = readExport('PresseArticle');
} else {
  articles = stableSort(await listAll('Article'), (a) => a.slug);
  traductions = stableSort(await listAll('ArticleTraduction'), (t) => `${t.slug}:${t.langue}`);
  presse = stableSort(await listAll('PresseArticle'), (p) => `${p.date_publication}:${p.id}`);
  writeExport('Article', articles);
  writeExport('ArticleTraduction', traductions);
  writeExport('PresseArticle', presse);
  fs.writeFileSync(
    path.join(EXPORT_DIR, 'README.md'),
    [
      '# Base44 export',
      '',
      'Raw answers of the public Base44 API of desaeger.be, as fetched by `npm run import`.',
      'They are the reference for `npm run check:content`, which proves that every text in `src/content` equals its source.',
      '',
      `Last import: ${new Date().toISOString().slice(0, 10)}`,
      '',
    ].join('\n'),
  );
}

assertUnique(articles, (a) => a.slug, 'Article');
assertUnique(traductions, (t) => `${t.slug}:${t.langue}`, 'ArticleTraduction');
for (const a of articles) if (!SLUG.test(a.slug)) throw new Error(`Article: unexpected slug ${a.slug}`);
for (const t of traductions) {
  if (!SLUG.test(t.slug)) throw new Error(`ArticleTraduction: unexpected slug ${t.slug}`);
  if (!['nl', 'en'].includes(t.langue)) throw new Error(`ArticleTraduction: unexpected langue ${t.langue}`);
}
// The file name of a press item is made of its date and its id: both are checked before a file is written.
for (const p of presse) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date_publication)) throw new Error(`PresseArticle: unexpected date_publication ${p.date_publication}`);
  if (!/^[a-f0-9]{24}$/.test(p.id)) throw new Error(`PresseArticle: unexpected id ${p.id}`);
}

resetDir(path.join(CONTENT_DIR, 'fiches'));
for (const a of articles) {
  writeEntry(path.join(CONTENT_DIR, 'fiches', 'fr', `${a.slug}.md`), a, FICHE_FIELDS, 'contenu_md');
}
for (const t of traductions) {
  writeEntry(path.join(CONTENT_DIR, 'fiches', t.langue, `${t.slug}.md`), t, TRADUCTION_FIELDS, 'contenu_md');
}
resetDir(path.join(CONTENT_DIR, 'presse'));
for (const p of presse) {
  writeEntry(path.join(CONTENT_DIR, 'presse', `${p.date_publication}-${p.id}.md`), p, PRESSE_FIELDS, 'resume');
}

const published = articles.filter((a) => a.retiree === false && a.statut !== 'archive');
console.log(
  `${offline ? 'Rebuilt from export' : 'Imported'}: ${articles.length} fiches (${published.length} published), ` +
    `${traductions.length} translations, ${presse.length} press items.`,
);
