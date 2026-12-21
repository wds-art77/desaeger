// Link to an official source for a reference text of a fiche.
// Same rules as the live site: the source is chosen from the wording of the French reference.

const clean = (value: string | null | undefined): string =>
  String(value || '')
    .replace(/[«»"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const short = (value: string): string => clean(value).slice(0, 120);

const caseName = (value: string): string => {
  const match = clean(value).match(/([A-ZÀ-Ÿ][\wÀ-ÿ'’.-]+)\s+c\.\s+([A-ZÀ-Ÿ][\wÀ-ÿ'’.-]+)/);
  return match ? `${match[1]} c. ${match[2]}` : short(value);
};

const SOURCES = {
  hudoc: {
    label: 'HUDOC',
    href: (text: string) => `https://hudoc.echr.coe.int/fre#${encodeURIComponent(JSON.stringify({ fulltext: [caseName(text)] }))}`,
  },
  eurlex: {
    label: 'EUR-Lex',
    href: (text: string) => `https://eur-lex.europa.eu/search.html?text=${encodeURIComponent(short(text))}&scope=EURLEX&type=quick&lang=fr`,
  },
  legifrance: {
    label: 'Légifrance',
    href: (text: string) => `https://www.legifrance.gouv.fr/search/all?query=${encodeURIComponent(short(text))}`,
  },
  justel: {
    label: 'Justel',
    href: (text: string) => `https://www.ejustice.just.fgov.be/cgi_loi/rech.pl?language=fr&la=F&wrd=${encodeURIComponent(short(text))}`,
  },
} as const;

const HUDOC = /cedh|cour européenne des droits de l'homme|hudoc|strasbourg|convention européenne des droits de l'homme/i;
const EURLEX = /directive|règlement|décision-cadre|celex|union européenne|parlement européen|conseil de l'union|traité sur/i;
const JUSTEL = /belgique|belge|justel|moniteur|ejustice|cour constitutionnelle|titre préliminaire/i;
const LEGIFRANCE = /français|française|france|légifrance|code de commerce|loi n°|décret n°|article L\.|article R\./i;
const NO_SOURCE = /^(spf|service public fédéral|ministère|parquet|observatoire|institut)/i;

export interface SourceLink {
  source: string;
  href: string;
}

export function sourceLink(reference: string): SourceLink | null {
  const text = clean(reference);
  if (!text || NO_SOURCE.test(text)) return null;
  let key: keyof typeof SOURCES = 'justel';
  if (HUDOC.test(text)) key = 'hudoc';
  else if (EURLEX.test(text)) key = 'eurlex';
  else if (JUSTEL.test(text)) key = 'justel';
  else if (LEGIFRANCE.test(text)) key = 'legifrance';
  return { source: SOURCES[key].label, href: SOURCES[key].href(text) };
}
