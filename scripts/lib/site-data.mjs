// What the scripts need to know about the site: its addresses and its fiches.
// The route table and the publishing rule are the ones the pages use (src/config, src/lib).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readEntry } from './content-files.mjs';
import { site } from '../../src/config/site.ts';
import { PAGES, PAGE_IDS, pagePath, fichePath, dossierPath } from '../../src/config/routes.ts';
import { CATEGORIES } from '../../src/config/taxonomy.ts';
import { applyPublishingRule } from '../../src/lib/fiche-rules.ts';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIST = path.join(ROOT, 'dist');

export function readFiches() {
  const dir = path.join(ROOT, 'src', 'content', 'fiches', 'fr');
  const all = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => readEntry(path.join(dir, name), 'contenu_md'));
  return { all, ...applyPublishingRule(all, site.ficheJuridictions) };
}

/** Every address the build must write, per language. */
export function expectedAddresses() {
  const { published, retired } = readFiches();
  const list = [];
  for (const lang of site.langs) {
    for (const id of PAGE_IDS) list.push({ lang, kind: 'page', id, path: pagePath(id, lang) });
    for (const theme of CATEGORIES) list.push({ lang, kind: 'dossier', theme, path: dossierPath(theme, lang) });
    for (const fiche of published) list.push({ lang, kind: 'fiche', slug: fiche.slug, path: fichePath(fiche.slug, lang) });
    for (const fiche of retired) list.push({ lang, kind: 'retired', slug: fiche.slug, path: fichePath(fiche.slug, lang) });
  }
  return list;
}

/**
 * Redirects served by the host.
 *
 * 1. The capitalised addresses of the menu of the live site, to the sitemap address.
 * 2. In the other languages, the address of a page written as in the first language
 *    (/nl/Ressources), to the address of that language (/nl/ressources).
 * 3. The archived fiches, in every language, to the fiche named in redirect_vers.
 * 4. The former addresses /Article?id=<number>, to the fiche with that id_origine.
 */
export function redirects() {
  const { published, retired, redirects: archived } = readFiches();
  const lang = site.langs[0];
  const list = [];
  for (const id of PAGE_IDS) {
    for (const alias of PAGES[id].aliases) list.push({ source: alias, destination: pagePath(id, lang) });
  }
  list.push({ source: '/Ressources/:slug', destination: '/ressources/:slug' });
  list.push({ source: '/Dossiers/:theme', destination: '/dossiers/:theme' });
  for (const other of site.langs.slice(1)) {
    for (const id of PAGE_IDS) {
      const asFirst = `/${other}${PAGES[id].path === '/' ? '' : PAGES[id].path}`;
      if (asFirst !== pagePath(id, other)) list.push({ source: asFirst, destination: pagePath(id, other) });
    }
  }
  for (const each of site.langs) {
    for (const { from, to } of archived) list.push({ source: fichePath(from, each), destination: fichePath(to, each) });
  }
  const byId = new Map();
  for (const fiche of [...published, ...retired]) byId.set(fiche.id_origine, fichePath(fiche.slug, lang));
  for (const { to, id_origine } of archived) byId.set(id_origine, fichePath(to, lang));
  for (const [id, destination] of [...byId.entries()].sort((a, b) => a[0] - b[0])) {
    list.push({ source: '/Article', query: { id: String(id) }, destination });
  }
  return list;
}

/** Addresses that answer with the content of another file. */
export function rewrites() {
  // The sitemap of the live site is at /functions/sitemap. That address keeps answering.
  return [{ source: '/functions/sitemap', destination: '/sitemap.xml' }];
}
