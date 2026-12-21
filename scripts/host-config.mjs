// Writes the host configuration of the selected site (vercel.json for desaeger.be): clean addresses,
// redirects, the old sitemap address, the security headers of the live site and the header that keeps
// every host other than the production host out of search engines. Each site has its own file, named in
// src/config/site.ts.
//
// The file is generated because the redirects follow the content (archived fiches, former
// /Article?id= addresses). Run with: npm run host-config. "npm run check" fails when it is stale.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, redirects, rewrites } from './lib/site-data.mjs';
import { site } from '../src/config/site.ts';

export function hostConfig() {
  const host = new URL(site.origin).host;
  return {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    framework: 'astro',
    buildCommand: site.id === 'be' ? 'npm run build' : `SITE=${site.id} npm run build`,
    outputDirectory: 'dist',
    cleanUrls: true,
    trailingSlash: false,
    redirects: redirects().map(({ source, destination, query }) => ({
      source,
      // "eq" asks for the exact value, so that id=1 does not also answer for id=12.
      ...(query ? { has: Object.entries(query).map(([key, value]) => ({ type: 'query', key, value: { eq: value } })) } : {}),
      destination,
      permanent: true,
    })),
    rewrites: rewrites(),
    headers: [
      {
        // The security headers that the live site sends. "frame-ancestors 'self'" lets only the site itself
        // show its pages in a frame (the live site names https://desaeger.be, which is the same on that host).
        // The host adds Strict-Transport-Security itself.
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        // Test addresses and previews stay out of search engines, whatever the build settings.
        source: '/(.*)',
        missing: [{ type: 'host', value: host }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        // Files in /_astro carry a fingerprint in their name and never change.
        source: '/_astro/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ],
  };
}

export const HOST_CONFIG_FILE = path.join(ROOT, site.hostConfigFile);
export const hostConfigText = () => JSON.stringify(hostConfig(), null, 2) + '\n';

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(path.dirname(HOST_CONFIG_FILE), { recursive: true });
  fs.writeFileSync(HOST_CONFIG_FILE, hostConfigText());
  const config = hostConfig();
  console.log(`${site.hostConfigFile} written: ${config.redirects.length} redirects, ${config.rewrites.length} rewrite.`);
}
