# desaeger.be, static site

The site of the Cabinet de Saeger (Liège and Paris), rebuilt from the Base44 application as a static site.
Every page is a complete HTML file. The content lives in this repository as files. There is no database.

## Why Astro

- Astro writes plain HTML files and sends no JavaScript unless a page asks for it. Here three small inline
  scripts remain: the mobile menu, the search and paging of the fiche index, nothing else.
- Content collections read the fiches from Markdown files and check every field when the site is built.
- One route file decides every address, so the capital R of `/Ressources` and the other addresses of the
  live site are kept exactly.
- The styles are the Tailwind 3 classes of the live site, compiled once into one stylesheet.

## Commands

Run them at the root of the repository, with Node 22.23.4 or later.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the tools. |
| `npm run dev` | Development server with live reload. |
| `npm run build` | Builds the site into `dist` and checks it. The result is closed to search engines. |
| `npm run build:production` | The same, open to search engines. Only for the real site. |
| `npm run preview` | Serves `dist` locally with the redirects of `vercel.json`. |
| `npm run check:content` | Proves that every text in `src/content` equals its record in `data/base44-export`. |
| `npm run host-config` | Writes `vercel.json` again (redirects follow the content). |
| `npm run import` | Fetches the records from Base44 again and rewrites the content files. Only useful until the switch. |

## Where things are

| Path | Content |
| --- | --- |
| `src/content/fiches/fr` | The fiches in French, one Markdown file each. The lines above the text hold the fields of the fiche. |
| `src/content/fiches/nl`, `src/content/fiches/en` | The Dutch and English versions, by the same file name. |
| `src/content/presse` | The press items. |
| `src/content/pages/<language>` | The texts of the pages, one JSON file per page and language. |
| `src/assets/images`, `public/images` | Logo and photos. No image is loaded from another site. |
| `src/config/site.ts` | The sites and their languages. |
| `src/config/routes.ts` | Every address of the site. |
| `src/config/taxonomy.ts` | Themes and countries of the fiches, with their labels. |
| `src/views` | One file per kind of page. |
| `src/components` | Page frame (head, top bar, menu, footer) and small building blocks. |
| `src/pages` | The single route file, the 404 page, `sitemap.xml`, `robots.txt`, `llms.txt`. |
| `scripts` | Import, checks, host configuration, local server. |
| `data/base44-export` | The records as fetched from Base44, the reference for the content check. |
| `data/live-site` | Sitemap, robots.txt and llms.txt of the live site on the day of the migration. |

## Addresses

French keeps the addresses of the live site: the 324 addresses of its sitemap (296 fiches under
`/ressources/`, 12 pages, 16 theme pages under `/dossiers/`). Dutch and English use the same addresses
under `/nl` and `/en`. Each page names its other language versions (hreflang) and has its own canonical address.

The host redirects, permanently:

- the capitalised addresses of the former menu (`/Home`, `/About`, `/PracticeAreas`, `/RendezVous` and
  the others) to the sitemap address;
- `/ressources` to `/Ressources`;
- a fiche whose record is archived to the fiche named in `redirect_vers`;
- the former addresses `/Article?id=<number>` to the fiche with that number.

`/functions/sitemap`, the sitemap address of the live site, answers with `sitemap.xml`.
These rules are in `vercel.json`, which `npm run host-config` writes from the content.

## Publishing rule for fiches

A fiche is published when `retiree` is false and `statut` is not `archive`.
A fiche with `retiree: true` keeps its address and shows the notice "Fiche en cours de vérification",
closed to search engines. An archived fiche redirects to `redirect_vers`.
The Dutch or English page of a fiche shows the French text for every part that has no translation.

To change a fiche, edit its file in `src/content/fiches/fr` (and its translations), then build.
`npm run check:content` compares the files with the Base44 export, so it only makes sense until the
first change made here.

## Search engines

A build is closed to search engines unless it is made with `npm run build:production`: every page carries
`noindex, nofollow` and `robots.txt` disallows everything. In addition `vercel.json` sends the header
`X-Robots-Tag: noindex, nofollow` on every host other than `desaeger.be`.

Titles, descriptions and structured data are those of the live site. The sitemap lists the French
addresses in the order of the live sitemap, then the Dutch and the English ones.

## Wording

The firm has excluded two wordings of the former site. They are listed in `scripts/check-dist.mjs`,
and the build fails if one of them appears in any file of the result.
The places that await the firm's replacement text are marked in `src/views/Home.astro` and `src/lib/seo.ts`.

## Forms

The contact form and the booking form sent their data to Base44. No replacement is built yet.
Both forms are drawn as before with their fields switched off, and a short notice gives the telephone
number and the e-mail address (`src/components/FormNotice.astro`). Once a service is chosen, remove the
notice and the attributes `data-interim-disabled`.

## A second site later

`src/config/site.ts` describes a second site, `desaeger.fr`, in French and English. It is prepared, not
built: selecting it stops the build with a message. To produce it later, complete its texts, decide which
fiches it shows (`ficheJuridictions`), mark it ready, and build with `SITE=fr`.
