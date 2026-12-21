// Head data of a page and the structured data shared by all pages.

import { site } from '../config/site.ts';
import { absolute, pagePath, routePath, type PageId, type Route } from '../config/routes.ts';

export interface Seo {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  /** Structured data of the page itself. */
  jsonLd?: unknown;
  /** Set to keep a page out of search engines, for example a notice page. */
  robots?: string;
}

export const OG_IMAGE_PATH = '/images/logo.png';
export const SITE_NAME = 'Cabinet de Saeger';

/** JSON for a script element. "<" is escaped so that no text can close the element. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** WebSite and Organization, as the live site declares them on every page. */
export function shellJsonLd(): unknown[] {
  return [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Cabinet d’avocats de Saeger', url: site.origin },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Cabinet d’avocats de Saeger',
      url: site.origin,
      logo: `${site.origin}${OG_IMAGE_PATH}`,
    },
  ];
}

/**
 * The firm, as the live site declares it on every page. Its data is in the site definition
 * (src/config/site.ts), since a second site may describe the firm differently.
 */
export function firmJsonLd(): unknown {
  if (!site.firm) throw new Error(`The firm data of the site "${site.id}" is not written yet (src/config/site.ts).`);
  const { name, alternateName, ...rest } = site.firm;
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${site.origin}/#organization`,
    name,
    alternateName,
    url: site.origin,
    ...rest,
  };
}

// Names that the live site gives to the pages in its breadcrumb data. They are the page names of the
// former builder, kept unchanged so that search engines read the same data as before.
const BREADCRUMB_NAMES: Record<Exclude<PageId, 'home'>, string> = {
  about: 'About',
  practice: 'Practice Areas',
  fees: 'Honoraires',
  resources: 'Ressources',
  press: 'Presse',
  faq: 'FAQ',
  appointment: 'Rendez Vous',
  contact: 'Contact',
  privacy: 'Vie Privee',
  terms: 'Conditions Utilisation',
  dossiers: 'Dossiers',
};

/**
 * The breadcrumb that the live site declares on every page except the home page:
 * "Home", then the section, then the page. Addresses are those of the language of the page.
 */
export function shellBreadcrumb(route: Route): unknown | null {
  if (route.kind === 'page' && route.id === 'home') return null;
  const lang = route.lang;
  const steps: { name: string; path: string }[] = [{ name: 'Home', path: pagePath('home', lang) }];
  if (route.kind === 'page') {
    steps.push({ name: BREADCRUMB_NAMES[route.id as Exclude<PageId, 'home'>], path: routePath(route) });
  } else if (route.kind === 'dossier') {
    steps.push({ name: BREADCRUMB_NAMES.dossiers, path: pagePath('dossiers', lang) });
    steps.push({ name: 'Dossier', path: routePath(route) });
  } else {
    steps.push({ name: BREADCRUMB_NAMES.resources, path: pagePath('resources', lang) });
    steps.push({ name: 'Article', path: routePath(route) });
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: steps.map((step, index) => ({ '@type': 'ListItem', position: index + 1, name: step.name, item: absolute(step.path) })),
  };
}
