// Site definitions.
//
// One code base can produce several sites. Today only desaeger.be is built: French at the present
// addresses, Dutch under /nl and English under /en. A later desaeger.fr in French and English is
// prepared by the second entry below; it is not built. To produce it, complete its texts
// (src/content/pages), check its fiche filter, then build with SITE=fr.
//
// Indexing is closed unless SITE_INDEXING=open is set for the build: every page then carries
// "noindex, nofollow" and robots.txt disallows everything. Only the production build may open it.

export type Lang = 'fr' | 'nl' | 'en';

export interface LangInfo {
  /** Label of the language button in the top bar. */
  label: string;
  /** Full name, used as title and accessible name of the language button. */
  full: string;
  /** Value of <html lang>. */
  htmlLang: string;
  /** Value of hreflang in the head and in the sitemap. */
  hreflang: string;
  /** Value of og:locale. */
  ogLocale: string;
  /** Locale used to write dates, as on the live site. */
  dateLocale: string;
  /** Value of inLanguage in the structured data, as on the live site. */
  schemaLang: string;
}

export const LANGS: Record<Lang, LangInfo> = {
  fr: { label: 'FR', full: 'Français', htmlLang: 'fr', hreflang: 'fr', ogLocale: 'fr_BE', dateLocale: 'fr-BE', schemaLang: 'fr-BE' },
  nl: { label: 'NL', full: 'Nederlands', htmlLang: 'nl', hreflang: 'nl', ogLocale: 'nl_BE', dateLocale: 'nl-BE', schemaLang: 'nl-BE' },
  en: { label: 'EN', full: 'English', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_GB', dateLocale: 'en-GB', schemaLang: 'en-BE' },
};

export interface SiteConfig {
  id: string;
  /** Scheme and host, without a final slash. */
  origin: string;
  /** Languages of the site. The first one is served without a prefix. */
  langs: Lang[];
  /** True once the site may be built. */
  ready: boolean;
  /** Jurisdictions whose fiches are shown. An empty list shows every published fiche. */
  ficheJuridictions: string[];
}

export const SITES: Record<string, SiteConfig> = {
  be: {
    id: 'be',
    origin: 'https://desaeger.be',
    langs: ['fr', 'nl', 'en'],
    ready: true,
    ficheJuridictions: [],
  },
  // Prepared for later. Not built.
  fr: {
    id: 'fr',
    origin: 'https://desaeger.fr',
    langs: ['fr', 'en'],
    ready: false,
    ficheJuridictions: [],
  },
};

const siteId = process.env.SITE ?? 'be';
const selected = SITES[siteId];
if (!selected) throw new Error(`Unknown site "${siteId}". Known sites: ${Object.keys(SITES).join(', ')}.`);
if (!selected.ready) throw new Error(`The site "${siteId}" is prepared in src/config/site.ts but is not built yet.`);

export const site: SiteConfig = selected;
export const defaultLang: Lang = site.langs[0];

/** True only for a build that search engines may index. */
export const indexingOpen: boolean = process.env.SITE_INDEXING === 'open';
