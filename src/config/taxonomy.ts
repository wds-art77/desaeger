// Themes and jurisdictions of the fiches, with their labels on the live site.
// The order of the themes is the order of the dossiers page.

import type { Lang } from './site.ts';

export const CATEGORIES = [
  'penal',
  'procedure',
  'droits',
  'juridictions',
  'peines',
  'special',
  'international',
  'victimes',
  'jeunesse',
  'criminologie',
  'penitentiaire',
  'alternatives',
  'affaires',
  'lois',
  'pratique',
  'comparaison',
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, Record<Lang, string>> = {
  penal: { fr: 'Infractions', nl: 'Misdrijven', en: 'Offences' },
  procedure: { fr: 'Procédure pénale', nl: 'Strafprocedure', en: 'Criminal procedure' },
  droits: { fr: 'Droits de la défense', nl: 'Rechten van verdediging', en: 'Rights of the defence' },
  juridictions: { fr: 'Juridictions', nl: 'Hoven en rechtbanken', en: 'Courts' },
  peines: { fr: 'Peines', nl: 'Straffen', en: 'Sentences' },
  special: { fr: 'Droit pénal spécial', nl: 'Bijzonder strafrecht', en: 'Special criminal law' },
  international: {
    fr: 'Droit pénal international et européen',
    nl: 'Internationaal en Europees strafrecht',
    en: 'International and European criminal law',
  },
  victimes: { fr: 'Victimes', nl: 'Slachtoffers', en: 'Victims' },
  jeunesse: { fr: 'Droit de la jeunesse', nl: 'Jeugdrecht', en: 'Youth justice' },
  criminologie: {
    fr: 'Expertises et preuve scientifique',
    nl: 'Deskundigenonderzoek en forensisch bewijs',
    en: 'Expert and forensic evidence',
  },
  penitentiaire: { fr: 'Droit pénitentiaire', nl: 'Penitentiair recht', en: 'Prison law' },
  alternatives: { fr: 'Alternatives aux poursuites', nl: 'Alternatieven voor vervolging', en: 'Alternatives to prosecution' },
  affaires: { fr: 'Droit pénal des affaires', nl: 'Ondernemingsstrafrecht', en: 'Corporate criminal law' },
  lois: { fr: 'Réformes et lois récentes', nl: 'Hervormingen en recente wetgeving', en: 'Reforms and recent legislation' },
  pratique: { fr: 'Guides pratiques', nl: 'Praktische gidsen', en: 'Practical guides' },
  comparaison: { fr: 'Comparaisons Belgique / France', nl: 'Vergelijking België / Frankrijk', en: 'Belgium / France compared' },
};

export const JURIDICTIONS = ['Belgique', 'France', 'Belgique et France'] as const;
export type Juridiction = (typeof JURIDICTIONS)[number];

export const JURIDICTION_LABELS: Record<Juridiction, Record<Lang, string>> = {
  Belgique: { fr: 'Belgique', nl: 'België', en: 'Belgium' },
  France: { fr: 'France', nl: 'Frankrijk', en: 'France' },
  'Belgique et France': { fr: 'Belgique et France', nl: 'België en Frankrijk', en: 'Belgium and France' },
};

export const categoryLabel = (category: Category, lang: Lang): string => CATEGORY_LABELS[category][lang];
export const juridictionLabel = (juridiction: Juridiction, lang: Lang): string => JURIDICTION_LABELS[juridiction][lang];
