// Sitemap of the site. Every address is listed with its versions in the other languages.
import type { APIRoute } from 'astro';
import { LANGS } from '../config/site.ts';
import { absolute, alternates, routePath } from '../config/routes.ts';
import { sitemapEntries } from '../lib/sitemap.ts';

const xml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];
  for (const entry of await sitemapEntries()) {
    const versions = alternates(entry.route);
    lines.push('  <url>');
    lines.push(`    <loc>${xml(absolute(routePath(entry.route)))}</loc>`);
    for (const version of versions) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${LANGS[version.lang].hreflang}" href="${xml(absolute(version.path))}"/>`);
    }
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(absolute(versions[0].path))}"/>`);
    if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    lines.push('  </url>');
  }
  lines.push('</urlset>', '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
