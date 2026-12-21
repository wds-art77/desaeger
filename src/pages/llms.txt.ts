// llms.txt: a short description of the site for language models, as on the live site.
// The texts are in src/content/pages/fr/llms.json, the addresses come from the route table and
// the list of themes from the themes of the fiches.
import type { APIRoute } from 'astro';
import { defaultLang, site } from '../config/site.ts';
import { absolute, pagePath, type PageId } from '../config/routes.ts';
import { CATEGORIES, categoryLabel } from '../config/taxonomy.ts';
import { texts } from '../lib/texts.ts';

interface Entry {
  page: PageId;
  name: string;
  text?: string;
}

export const GET: APIRoute = () => {
  const lang = defaultLang;
  const t = texts('llms', lang);
  const line = (name: string, address: string, text?: string) => `- [${name}](${address})${text ? `: ${text}` : ''}`;
  const pageLine = (entry: Entry) => line(entry.name, absolute(pagePath(entry.page, lang)), entry.text);
  // Theme names as in running text: the first letter in lower case.
  const themes = CATEGORIES.map((category) => categoryLabel(category, lang)).map((label) => label.charAt(0).toLowerCase() + label.slice(1));
  const others = (t.languages as { lang: string; name: string; text: string }[]).filter((entry) => site.langs.includes(entry.lang as never));

  const lines = [
    `# ${t.title}`,
    '',
    `> ${t.summary}`,
    '',
    `## ${t.pages_title}`,
    '',
    ...(t.pages as Entry[]).map(pageLine),
    '',
    `## ${t.resources_title}`,
    '',
    pageLine(t.resources as Entry),
    line(t.sitemap.name, `${site.origin}/sitemap.xml`, t.sitemap.text),
    '',
    `${t.themes_intro}${themes.join(', ')}.`,
    '',
    t.disclaimer,
    '',
    ...(others.length
      ? [`## ${t.languages_title}`, '', ...others.map((entry) => line(entry.name, absolute(pagePath('home', entry.lang as never)), entry.text)), '']
      : []),
    `## ${t.legal_title}`,
    '',
    ...(t.legal as Entry[]).map(pageLine),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
