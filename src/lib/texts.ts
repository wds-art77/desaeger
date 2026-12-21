// Texts of the pages.
//
// Every page has one JSON file per language in src/content/pages/<language>/<page>.json.
// The texts come from the live site, unchanged. A text with a variable part uses a placeholder
// in braces, for example "{n} min de lecture", filled in with fill().

import type { Lang } from '../config/site.ts';

const files = import.meta.glob<Record<string, any>>('../content/pages/*/*.json', { eager: true, import: 'default' });

/** Texts of one page in one language. Fails the build when the file is missing. */
export function texts<T = Record<string, any>>(page: string, lang: Lang): T {
  const key = `../content/pages/${lang}/${page}.json`;
  const found = files[key];
  if (!found) throw new Error(`Missing texts: src/content/pages/${lang}/${page}.json`);
  return found as T;
}

/** Replaces {name} placeholders. Fails the build when a value is missing. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    if (!(name in values)) throw new Error(`No value for {${name}} in "${template}"`);
    return String(values[name]);
  });
}
