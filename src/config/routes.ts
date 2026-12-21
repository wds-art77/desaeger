// Addresses of the site.
//
// French keeps the addresses of the live site exactly, including the capital R of /Ressources.
// Dutch and English use the same segments under /nl and /en, in lower case.
// The capitalised addresses used by the menu of the live site are redirected (see redirects below).

import { defaultLang, site, type Lang } from './site.ts';

export type PageId =
  | 'home'
  | 'about'
  | 'practice'
  | 'fees'
  | 'resources'
  | 'press'
  | 'faq'
  | 'appointment'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'dossiers';

interface PageDef {
  /** Address in the default language, as in the sitemap of the live site. */
  path: string;
  /** Address segment in the other languages when it differs from `path`. */
  otherLangPath?: string;
  /**
   * Addresses that redirect to `path`: the capitalised addresses of the menu of the live site and,
   * where it differs from `path`, the same address in lower case (the live site ignored case).
   */
  aliases: string[];
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

// Order, change frequency and priority as in the sitemap of the live site.
export const PAGES: Record<PageId, PageDef> = {
  home: { path: '/', aliases: ['/Home', '/home'], changefreq: 'weekly', priority: '1.0' },
  about: { path: '/about', aliases: ['/About'], changefreq: 'monthly', priority: '0.8' },
  practice: { path: '/practice-areas', aliases: ['/PracticeAreas', '/practiceareas'], changefreq: 'monthly', priority: '0.9' },
  fees: { path: '/honoraires', aliases: ['/Honoraires'], changefreq: 'monthly', priority: '0.8' },
  resources: { path: '/Ressources', otherLangPath: '/ressources', aliases: ['/ressources'], changefreq: 'weekly', priority: '0.7' },
  press: { path: '/presse', aliases: ['/Presse'], changefreq: 'weekly', priority: '0.6' },
  faq: { path: '/faq', aliases: ['/FAQ'], changefreq: 'monthly', priority: '0.7' },
  appointment: { path: '/rendez-vous', aliases: ['/RendezVous', '/rendezvous'], changefreq: 'monthly', priority: '0.9' },
  contact: { path: '/contact', aliases: ['/Contact'], changefreq: 'monthly', priority: '0.8' },
  privacy: { path: '/vie-privee', aliases: ['/ViePrivee', '/vieprivee'], changefreq: 'yearly', priority: '0.3' },
  terms: { path: '/conditions-utilisation', aliases: ['/ConditionsUtilisation', '/conditionsutilisation'], changefreq: 'yearly', priority: '0.3' },
  dossiers: { path: '/dossiers', aliases: ['/Dossiers'], changefreq: 'monthly', priority: '0.7' },
};

export const PAGE_IDS = Object.keys(PAGES) as PageId[];

/** Pages of the menu, in the order of the live site. */
export const NAV: { id: PageId; key: string }[] = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'practice', key: 'practice' },
  { id: 'fees', key: 'fees' },
  { id: 'resources', key: 'resources' },
  { id: 'press', key: 'press' },
  { id: 'faq', key: 'faq' },
  { id: 'appointment', key: 'appointment' },
  { id: 'contact', key: 'contact' },
];

export const FICHE_BASE = '/ressources';
export const DOSSIER_BASE = '/dossiers';
export const SITEMAP_FICHE = { changefreq: 'monthly', priority: '0.6' } as const;
export const SITEMAP_DOSSIER = { changefreq: 'monthly', priority: '0.6' } as const;

const prefix = (lang: Lang) => (lang === defaultLang ? '' : `/${lang}`);

export function pagePath(id: PageId, lang: Lang): string {
  const def = PAGES[id];
  if (lang === defaultLang) return def.path;
  const tail = def.otherLangPath ?? def.path;
  return tail === '/' ? `/${lang}` : `/${lang}${tail}`;
}

export function fichePath(slug: string, lang: Lang): string {
  return `${prefix(lang)}${FICHE_BASE}/${slug}`;
}

export function dossierPath(theme: string, lang: Lang): string {
  return `${prefix(lang)}${DOSSIER_BASE}/${theme}`;
}

/** Absolute address of a path of this site. */
export function absolute(path: string): string {
  return `${site.origin}${path === '/' ? '/' : path}`;
}

/** What a built address shows. */
export type Route =
  | { kind: 'page'; id: PageId; lang: Lang }
  | { kind: 'fiche'; slug: string; lang: Lang }
  | { kind: 'retired'; slug: string; lang: Lang }
  | { kind: 'dossier'; theme: string; lang: Lang };

export function routePath(route: Route, lang: Lang = route.lang): string {
  switch (route.kind) {
    case 'page':
      return pagePath(route.id, lang);
    case 'fiche':
    case 'retired':
      return fichePath(route.slug, lang);
    case 'dossier':
      return dossierPath(route.theme, lang);
  }
}

/** The same content in every language of the site, for hreflang links and the language buttons. */
export function alternates(route: Route): { lang: Lang; path: string }[] {
  return site.langs.map((lang) => ({ lang, path: routePath(route, lang) }));
}
