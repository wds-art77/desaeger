// Local server for the built site (dist). It answers like the host does:
// addresses without .html, the redirects and rewrites of the host configuration, the 404 page.
// Run with: npm run preview [port]

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { DIST, redirects, rewrites } from './lib/site-data.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
};

function matchRedirect(pathname, query, rules) {
  for (const rule of rules) {
    if (rule.query && !Object.entries(rule.query).every(([key, value]) => query.get(key) === value)) continue;
    if (!rule.source.includes(':')) {
      if (rule.source === pathname) return rule.destination;
      continue;
    }
    const names = [];
    const pattern = rule.source.replace(/:(\w+)/g, (_, name) => (names.push(name), '([^/]+)'));
    const found = pathname.match(new RegExp(`^${pattern}$`));
    if (found) return names.reduce((dest, name, i) => dest.replace(`:${name}`, found[i + 1]), rule.destination);
  }
  return null;
}

function fileFor(pathname) {
  const clean = path.posix.normalize(pathname);
  if (clean.includes('..')) return null;
  const candidates = clean === '/' ? ['/index.html'] : path.extname(clean) ? [clean] : [`${clean}.html`];
  for (const candidate of candidates) {
    const file = path.join(DIST, candidate);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
      // The file system of a Mac or a Windows machine ignores case. The host does not.
      const real = fs.realpathSync.native(file);
      if (path.relative(DIST, real) === path.relative(DIST, file)) return file;
    }
  }
  return null;
}

export function createServer() {
  const redirectRules = redirects();
  const rewriteRules = rewrites();
  return http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);

    const send = (status, file, headers = {}) => {
      response.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', ...headers });
      fs.createReadStream(file).pipe(response);
    };
    const redirect = (location) => {
      response.writeHead(308, { Location: location });
      response.end();
    };

    const target = matchRedirect(pathname, url.searchParams, redirectRules);
    if (target) return redirect(target);
    if (pathname.length > 1 && pathname.endsWith('/')) return redirect(pathname.slice(0, -1) + url.search);
    if (pathname.endsWith('.html')) return redirect((pathname === '/index.html' ? '/' : pathname.slice(0, -5)) + url.search);
    const rewritten = rewriteRules.find((rule) => rule.source === pathname);
    if (rewritten) pathname = rewritten.destination;

    const file = fileFor(pathname);
    if (file) return send(200, file);
    const notFound = path.join(DIST, '404.html');
    if (fs.existsSync(notFound)) return send(404, notFound);
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.argv[2] ?? 4321);
  createServer().listen(port, () => console.log(`Serving dist at http://localhost:${port}`));
}
