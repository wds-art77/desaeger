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
 * The firm, as the live site declares it on every page.
 *
 * Wording: the description of the live site names a specialisation. The firm has excluded those
 * words (see the list in scripts/check-dist.mjs); they are left out here until the firm supplies
 * its replacement text.
 */
export function firmJsonLd(): unknown {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${site.origin}/#organization`,
    name: 'Cabinet de Saeger',
    alternateName: 'Advocatenkantoor de Saeger',
    url: site.origin,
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
