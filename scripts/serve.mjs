// Local server for the built site (dist). It answers like the host does: addresses without .html, the
// redirects, rewrites and headers of the host configuration (scripts/host-config.mjs), the 404 page.
// Redirects keep the query string, as on the host.
// Run with: npm run preview [port] [host]. It listens on 127.0.0.1 unless another host is given.

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { DIST, redirects, rewrites } from './lib/site-data.mjs';
import { hostConfig } from './host-config.mjs';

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

// The header rules of the host configuration. A source such as "/(.*)" is a regular expression on the path;
// a host condition is a regular expression on the whole host name, without the port.
function headersFor(pathname, hostname, rules) {
  const headers = {};
  for (const rule of rules) {
    if (!new RegExp(`^${rule.source}$`).test(pathname)) continue;
    const hostIs = (condition) => condition.type === 'host' && new RegExp(`^${condition.value}$`, 'i').test(hostname);
    if (rule.has && !rule.has.every(hostIs)) continue;
    if (rule.missing && rule.missing.some(hostIs)) continue;
    for (const { key, value } of rule.headers) headers[key] = value;
  }
  return headers;
}

function fileFor(pathname) {
  const clean = path.posix.normalize(pathname);
  if (clean.includes('..') || clean.includes('\0')) return null;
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
  const headerRules = hostConfig().headers;
  return http.createServer((request, response) => {
    // Several slashes or backslashes at the start would make the address name another host. A malformed
    // address or percent-encoding gets 400 instead of stopping the server.
    let url;
    let pathname;
    try {
      url = new URL(request.url.replace(/^[/\\]+/, '/'), 'http://localhost');
      pathname = decodeURIComponent(url.pathname);
    } catch {
      response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return response.end('Bad request');
    }
    const hostname = (request.headers.host ?? '').replace(/:\d+$/, '');

    const send = (status, file) => {
      response.writeHead(status, {
        'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream',
        ...headersFor(url.pathname, hostname, headerRules),
      });
      // A file removed while it is read (during a new build) ends this answer, not the server.
      fs.createReadStream(file).on('error', () => response.destroy()).pipe(response);
    };
    // The address stays encoded (url.pathname), so that it holds no character that a header refuses.
    const redirect = (location) => {
      response.writeHead(308, { Location: location.replace(/^[/\\]+/, '/') });
      response.end();
    };

    const target = matchRedirect(url.pathname, url.searchParams, redirectRules);
    if (target) return redirect(target.includes('?') ? target : target + url.search);
    if (url.pathname.length > 1 && url.pathname.endsWith('/')) return redirect(url.pathname.slice(0, -1) + url.search);
    if (url.pathname.endsWith('.html')) return redirect((url.pathname === '/index.html' ? '/' : url.pathname.slice(0, -5)) + url.search);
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
  const host = process.argv[3] ?? '127.0.0.1';
  createServer().listen(port, host, () => console.log(`Serving dist at http://${host}:${port}`));
}
