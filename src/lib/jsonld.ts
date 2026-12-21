// Structured data of the fiche pages, as on the live site.

import { LANGS, site, type Lang } from '../config/site.ts';
import { absolute, pagePath } from '../config/routes.ts';

const ORGANIZATION_ID = `${site.origin}/#organization`;
const PERSON_ID = `${site.origin}/#werner-edouard-de-saeger`;

export interface FicheGraphInput {
  title: string;
  description: string;
  url: string;
  section: string;
  sectionUrl: string;
  jurisdiction: string;
  lang: Lang;
  dateModified: string | null;
  /** Names of the first two breadcrumb steps, in the language of the page. */
  homeName: string;
  resourcesName: string;
}

export function ficheGraph(input: FicheGraphInput): unknown {
  const { title, description, url, section, sectionUrl, jurisdiction, lang, dateModified } = input;
  const inLanguage = LANGS[lang].schemaLang;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': ORGANIZATION_ID,
        name: 'Cabinet de Saeger',
        alternateName: 'Advocatenkantoor de Saeger',
        url: site.origin,
        telephone: '+3242684669',
        email: 'info@desaeger.be',
        address: [
          { '@type': 'PostalAddress', streetAddress: 'Place Sainte-Véronique 10', addressLocality: 'Liège', postalCode: '4000', addressCountry: 'BE' },
          { '@type': 'PostalAddress', streetAddress: '11, Boulevard de Sébastopol', addressLocality: 'Paris', postalCode: '75001', addressCountry: 'FR' },
        ],
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Werner-Édouard de Saeger van Nattenhaesdonck',
        jobTitle: 'Avocat aux barreaux de Liège-Huy et de Paris',
        url: absolute(pagePath('about', lang)),
        worksFor: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage,
        isPartOf: { '@id': `${site.origin}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: title,
        description,
        inLanguage,
        url,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        articleSection: section,
        about: { '@type': 'Thing', name: jurisdiction },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
        ...(dateModified ? { dateModified } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: input.homeName, item: absolute(pagePath('home', lang)) },
          { '@type': 'ListItem', position: 2, name: input.resourcesName, item: absolute(pagePath('resources', lang)) },
          { '@type': 'ListItem', position: 3, name: section, item: sectionUrl },
          { '@type': 'ListItem', position: 4, name: title, item: url },
        ],
      },
    ],
  };
}
