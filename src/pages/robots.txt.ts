// robots.txt. A build is closed to search engines unless it is the production build
// (SITE_INDEXING=open, see src/config/site.ts).
import type { APIRoute } from 'astro';
import { indexingOpen, site } from '../config/site.ts';

export const GET: APIRoute = () => {
  const lines = indexingOpen
    ? ['User-agent: *', 'Allow: /', '', `Sitemap: ${site.origin}/sitemap.xml`]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
