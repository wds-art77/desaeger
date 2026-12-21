// Site definitions.
//
// One code base can produce several sites. Today only desaeger.be is built: French at the present
// addresses, Dutch under /nl and English under /en. A later desaeger.fr in French and English is
// prepared by the second entry below; it is not built. The steps to produce it are in the README
// (section "A second site later").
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

// The values of desaeger.be, as on the live site. A site can change some of them (langOverrides below);
// the pages read the result, LANGS, at the end of this file.
const BASE_LANGS: Record<Lang, LangInfo> = {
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
  /**
   * Addresses of the former site that must keep answering, one per line, or null for a new site.
   * The build check compares the pages and the sitemap with this list.
   */
  formerSitemapFile: string | null;
  /** Host configuration written by "npm run host-config", relative to the root of the repository. */
  hostConfigFile: string;
  /**
   * The firm as the structured data of every page declares it (schema.org LegalService), without
   * the fields that the code adds: @context, @type, @id and url. Null until it is written.
   */
  firm: Record<string, unknown> | null;
  /** Language values of this site that differ from those of desaeger.be, for example its locales. */
  langOverrides?: Partial<Record<Lang, Partial<LangInfo>>>;
}

export const SITES: Record<string, SiteConfig> = {
  be: {
    id: 'be',
    origin: 'https://desaeger.be',
    langs: ['fr', 'nl', 'en'],
    ready: true,
    ficheJuridictions: [],
    formerSitemapFile: 'data/live-site/sitemap-addresses.txt',
    hostConfigFile: 'vercel.json',
    // As the live site declares it. Its description named a specialisation; the firm has excluded those
    // words (see the list in scripts/check-dist.mjs), so they are left out until the firm supplies its text.
    firm: {
      name: 'Cabinet de Saeger',
      alternateName: 'Advocatenkantoor de Saeger',
      telephone: '+3242684669',
      email: 'info@desaeger.be',
      address: [
        { '@type': 'PostalAddress', streetAddress: 'Place Sainte-Véronique 10', addressLocality: 'Liège', postalCode: '4000', addressCountry: 'BE' },
        { '@type': 'PostalAddress', streetAddress: '11, Boulevard de Sébastopol', addressLocality: 'Paris', postalCode: '75001', addressCountry: 'FR' },
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      priceRange: '€€€',
      description: "Cabinet d'avocats à Liège et à Paris / Advocatenkantoor te Luik en Parijs.",
      areaServed: { '@type': 'Country', name: 'Belgique' },
      founder: { '@type': 'Person', name: 'Werner-Édouard de Saeger', jobTitle: 'Avocat pénaliste / Strafrechtadvocaat' },
    },
  },
  // Prepared for later. Not built.
  fr: {
    id: 'fr',
    origin: 'https://desaeger.fr',
    langs: ['fr', 'en'],
    ready: false,
    ficheJuridictions: [],
    formerSitemapFile: null,
    hostConfigFile: 'hosts/fr/vercel.json',
    // To be written with the firm before this site is built.
    firm: null,
    // French locales in place of the Belgian ones of desaeger.be. To be confirmed with the firm.
    langOverrides: {
      fr: { ogLocale: 'fr_FR', dateLocale: 'fr-FR', schemaLang: 'fr-FR' },
      en: { schemaLang: 'en' },
    },
  },
};

const siteId = process.env.SITE ?? 'be';
const selected = SITES[siteId];
if (!selected) throw new Error(`Unknown site "${siteId}". Known sites: ${Object.keys(SITES).join(', ')}.`);
if (!selected.ready) throw new Error(`The site "${siteId}" is prepared in src/config/site.ts but is not built yet.`);

export const site: SiteConfig = selected;
export const defaultLang: Lang = site.langs[0];

/** The languages as this site writes them: the values of desaeger.be with the overrides of the site. */
export const LANGS: Record<Lang, LangInfo> = Object.fromEntries(
  (Object.keys(BASE_LANGS) as Lang[]).map((lang) => [lang, { ...BASE_LANGS[lang], ...site.langOverrides?.[lang] }]),
) as Record<Lang, LangInfo>;

/** True only for a build that search engines may index. */
export const indexingOpen: boolean = process.env.SITE_INDEXING === 'open';
