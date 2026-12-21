// Checks the built site (dist). Run after every build: npm run build does it.
//
// 1. Every address of the former sitemap of the site (formerSitemapFile in src/config/site.ts) has its
//    page, and so has every address of the route table in every language. No other page is written.
// 2. The wording that the firm has excluded appears nowhere.
// 3. Nothing is loaded from the former platform: no Base44, Supabase or Unsplash address.
// 4. Every page has a title, a description, one main heading, its own canonical address and
//    language links that answer each other.
// 5. Every internal link leads to a page, a file or a known redirect.
// 6. A build that is not the production build is closed to search engines. The build must be closed or
//    open as this check's own environment says (SITE_INDEXING): Astro also reads .env files, which plain
//    node does not, so a .env file that opened a build makes this check fail.
// 7. The sitemap lists every page once, in the order of the former sitemap for the first language.
// 8. The host configuration (vercel.json for desaeger.be) is up to date with the content.

import fs from 'node:fs';
import path from 'node:path';
import { DIST, ROOT, expectedAddresses, readFiches, redirects, rewrites } from './lib/site-data.mjs';
import { HOST_CONFIG_FILE, hostConfigText } from './host-config.mjs';
import { indexingOpen, site } from '../src/config/site.ts';

// Words the firm does not want on the site, in the three languages. Matching ignores case.
const EXCLUDED_WORDING = [
  'taux de succès exceptionnel',
  'uitzonderlijk succespercentage',
  'exceptional success rate',
  'spécialisé en droit pénal',
  'spécialisée en droit pénal',
  'gespecialiseerd in strafrecht',
  'specialising in criminal law',
  'specializing in criminal law',
];
const FORMER_HOSTS = ['base44', 'supabase', 'unsplash.com'];

const errors = [];
const fail = (message) => errors.push(message);

if (!fs.existsSync(DIST)) {
  console.error('No dist folder. Run "npm run build" first.');
  process.exit(1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}
const files = walk(DIST);
const relative = (file) => path.relative(DIST, file).split(path.sep).join('/');
const fileSet = new Set(files.map(relative));

// The file that the host serves for an address ("/about" is dist/about.html, "/" is dist/index.html).
const fileOf = (address) => (address === '/' ? 'index.html' : `${address.slice(1)}.html`);
const addressOf = (file) => (file === 'index.html' ? '/' : `/${file.slice(0, -'.html'.length)}`);
const decode = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

// 1. Addresses
const expected = expectedAddresses();
const expectedFiles = new Map(expected.map((entry) => [fileOf(entry.path), entry]));
for (const [file, entry] of expectedFiles) if (!fileSet.has(file)) fail(`Missing page: ${entry.path} (${file})`);

// A site that replaces a former one keeps every address of the former sitemap. A new site has no such list.
const liveList = site.formerSitemapFile
  ? fs
      .readFileSync(path.join(ROOT, site.formerSitemapFile), 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((address) => new URL(address).pathname)
  : [];
for (const address of liveList) if (!fileSet.has(fileOf(address))) fail(`An address of the live sitemap has no page: ${address}`);

const htmlFiles = [...fileSet].filter((file) => file.endsWith('.html')).sort();
for (const file of htmlFiles) if (!expectedFiles.has(file) && file !== '404.html') fail(`Unexpected page: ${file}`);

// 2 and 3. Wording and former hosts, in every text file of the build
const TEXT_FILE = /\.(html|txt|xml|json|js|css|svg|webmanifest)$/;
for (const file of files) {
  if (!TEXT_FILE.test(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  const lower = text.toLowerCase();
  for (const words of EXCLUDED_WORDING) if (lower.includes(words.toLowerCase())) fail(`Excluded wording "${words}" in ${relative(file)}`);
  for (const host of FORMER_HOSTS) if (lower.includes(host)) fail(`Address of a former host ("${host}") in ${relative(file)}`);
}

// 4 to 6. Head, links and indexing of every page
const closed = /^Disallow: \/$/m.test(fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8'));
if (closed === indexingOpen) {
  fail(
    indexingOpen
      ? 'The build is closed to search engines, but SITE_INDEXING=open is set for this check.'
      : 'The build is open to search engines, but SITE_INDEXING=open is not set for this check. A .env file may have opened it. To check a production build on its own, run: SITE_INDEXING=open npm run check:dist',
  );
}
const redirectSources = redirects().map((rule) => new RegExp('^' + rule.source.replace(/:[a-z]+/g, '[^/]+') + '$'));
const rewriteSources = new Set(rewrites().map((rule) => rule.source));
const known = (pathname) =>
  fileSet.has(fileOf(pathname)) || fileSet.has(pathname.slice(1)) || rewriteSources.has(pathname) || redirectSources.some((source) => source.test(pathname));

const pages = new Map();
for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(DIST, file), 'utf8');
  const head = html.slice(0, html.indexOf('</head>'));
  const one = (pattern) => (head.match(pattern) || [])[1];
  const page = {
    file,
    address: addressOf(file),
    title: one(/<title>([^<]*)<\/title>/),
    description: one(/<meta name="description" content="([^"]*)"/),
    robots: one(/<meta name="robots" content="([^"]*)"/),
    canonical: one(/<link rel="canonical" href="([^"]*)"/),
    alternates: [...head.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((match) => ({ hreflang: match[1], href: match[2] })),
    h1: (html.match(/<h1[\s>]/g) || []).length,
    links: [...html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)].map((match) => decode(match[1])),
    images: [...html.matchAll(/<img\s[^>]*?src="([^"]*)"/g)].map((match) => decode(match[1])),
  };
  pages.set(page.address, page);

  if (!page.title) fail(`${file}: no title`);
  if (!page.description) fail(`${file}: no description`);
  if (page.h1 !== 1) fail(`${file}: ${page.h1} main headings (h1), expected 1`);
  if (!/noindex/.test(page.robots ?? '') && closed) fail(`${file}: open to search engines in a closed build`);
  for (const src of page.images) if (!src.startsWith('/')) fail(`${file}: image not served by the site: ${src}`);
  for (const href of page.links) {
    if (!href.startsWith('/')) continue;
    const pathname = href.split(/[?#]/)[0];
    if (!known(pathname)) fail(`${file}: link to an address that does not exist: ${href}`);
  }

  if (file === '404.html') continue;
  const own = `${site.origin}${page.address}`;
  if (page.canonical !== own) fail(`${file}: canonical is ${page.canonical}, expected ${own}`);
  const entry = expectedFiles.get(file);
  const retired = entry?.kind === 'retired';
  if (!closed && retired && !/noindex/.test(page.robots ?? '')) fail(`${file}: a notice page must stay out of search engines`);
  if (!closed && !retired && /noindex/.test(page.robots ?? '')) fail(`${file}: closed to search engines in the production build`);
}

// Language links: each page names every language, itself included, and the pages named name it back.
for (const page of pages.values()) {
  if (page.file === '404.html') continue;
  const langs = page.alternates.filter((link) => link.hreflang !== 'x-default');
  if (langs.length !== site.langs.length) fail(`${page.file}: ${langs.length} language links, expected ${site.langs.length}`);
  if (!page.alternates.some((link) => link.hreflang === 'x-default')) fail(`${page.file}: no x-default language link`);
  if (!langs.some((link) => link.href === `${site.origin}${page.address}`)) fail(`${page.file}: does not name itself among its language links`);
  const signature = langs.map((link) => `${link.hreflang} ${link.href}`).join('|');
  for (const link of langs) {
    const other = pages.get(new URL(link.href).pathname);
    if (!other) fail(`${page.file}: language link to a page that does not exist: ${link.href}`);
    else if (other.alternates.filter((l) => l.hreflang !== 'x-default').map((l) => `${l.hreflang} ${l.href}`).join('|') !== signature)
      fail(`${page.file}: language links differ from those of ${other.file}`);
  }
}

// 7. Sitemap
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => decode(match[1]));
// A theme without a published fiche keeps its page, closed to search engines, and is not listed.
const themesWithFiches = new Set(readFiches().published.map((fiche) => fiche.categorie));
const published = expected
  .filter((entry) => entry.kind !== 'retired' && (entry.kind !== 'dossier' || themesWithFiches.has(entry.theme)))
  .map((entry) => `${site.origin}${entry.path}`);
if (new Set(locs).size !== locs.length) fail('sitemap.xml lists an address twice');
for (const address of published) if (!locs.includes(address)) fail(`sitemap.xml lacks ${address}`);
for (const loc of locs) if (!published.includes(loc)) fail(`sitemap.xml lists an address that is not a published page: ${loc}`);
const liveOrder = liveList.map((pathname) => `${site.origin}${pathname}`);
if (JSON.stringify(locs.slice(0, liveOrder.length)) !== JSON.stringify(liveOrder)) {
  fail('sitemap.xml: the French addresses are not those of the live sitemap, in its order');
}

// 8. Host configuration
if (!fs.existsSync(HOST_CONFIG_FILE) || fs.readFileSync(HOST_CONFIG_FILE, 'utf8') !== hostConfigText()) {
  fail(`${site.hostConfigFile} is out of date. Run "npm run host-config".`);
}

if (errors.length) {
  console.error(`Build check failed: ${errors.length} problem(s).`);
  for (const message of errors.slice(0, 60)) console.error(`  ${message}`);
  if (errors.length > 60) console.error(`  and ${errors.length - 60} more`);
  process.exit(1);
}
console.log(
  `Build check passed: ${htmlFiles.length} pages (${liveList.length ? `${liveList.length} addresses of the live sitemap, ` : ''}${site.langs.length} languages), ` +
    `${locs.length} sitemap entries, ${closed ? 'closed to' : 'open to'} search engines.`,
);
