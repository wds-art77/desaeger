// Writes vercel.json: clean addresses, redirects, the old sitemap address and the header that keeps
// every host other than the production host out of search engines.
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
    buildCommand: 'npm run build',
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

export const HOST_CONFIG_FILE = path.join(ROOT, 'vercel.json');
export const hostConfigText = () => JSON.stringify(hostConfig(), null, 2) + '\n';

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.writeFileSync(HOST_CONFIG_FILE, hostConfigText());
  const config = hostConfig();
  console.log(`vercel.json written: ${config.redirects.length} redirects, ${config.rewrites.length} rewrite.`);
}
