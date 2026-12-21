# desaeger.be, static site

The site of the Cabinet de Saeger (Liège and Paris), rebuilt from the Base44 application as a static site.
Every page is a complete HTML file. The content lives in this repository as files. There is no database.

## Why Astro

- Astro writes plain HTML files and sends no JavaScript unless a page asks for it. Two small inline
  scripts remain: one opens the phone menu, the other runs the search, the two filters and the paging
  of the fiche index. Without JavaScript the menu is shown open at the top of the page and every fiche
  stays listed.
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
| `npm run build:production` | The same, open to search engines. Only for the real site (see Search engines). |
| `npm run preview` | Serves `dist` at http://127.0.0.1:4321 with the redirects, rewrites and headers of the host configuration. A port and a host can follow, for example `npm run preview -- 8080 0.0.0.0`. |
| `npm run check:content` | Proves that every fiche file (French, Dutch, English) and every press item equals its record in `data/base44-export`. The page texts in `src/content/pages` have no record and are not part of it. |
| `npm run host-config` | Writes the host configuration again, `vercel.json` for desaeger.be (redirects follow the content). |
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
| `docs` | The migration report and the list of every address and redirect. |
| `data/base44-export` | The records as fetched from Base44, the reference for the content check. |
| `data/live-site` | Sitemap, robots.txt and llms.txt of the live site on the day of the migration. |

## Addresses

French keeps the addresses of the live site: the 324 addresses of its sitemap (296 fiches under
`/ressources/`, 12 pages, 16 theme pages under `/dossiers/`). Dutch and English use the same addresses
under `/nl` and `/en`, except the fiche index, which is `/nl/ressources` and `/en/ressources` in lower case.
Each page names its other language versions (hreflang) and has its own canonical address.

The host redirects, permanently:

- the capitalised addresses of the former menu (`/Home`, `/About`, `/PracticeAreas`, `/RendezVous` and
  the others) to the sitemap address;
- `/ressources` to `/Ressources`, and `/nl/Ressources`, `/en/Ressources` to the lower case index;
- a fiche whose record is archived, in every language, to the fiche named in `redirect_vers`;
- the former addresses `/Article?id=<number>` to the fiche with that number.

`/functions/sitemap`, the sitemap address of the live site, answers with `sitemap.xml`.
These rules are in `vercel.json`, which `npm run host-config` writes from the content. The full list of
addresses and redirects is in `docs/adresses.md`.

## Publishing rule for fiches

A fiche is published when `retiree` is false and `statut` is not `archive`.
A fiche with `retiree: true` keeps its address and shows the notice "Fiche en cours de vérification",
closed to search engines. An archived fiche redirects to `redirect_vers`.
The Dutch or English page of a fiche shows the French text for every part that has no translation.

To change a fiche, edit its file in `src/content/fiches/fr` (and its translations), then build.
`npm run check:content` compares the files with the Base44 export, so it only makes sense until the
first change made here.

## Search engines

A build is closed to search engines unless the variable `SITE_INDEXING=open` is set when it is made, which
`npm run build:production` does: otherwise every page carries `noindex, nofollow` and `robots.txt`
disallows everything. In addition `vercel.json` sends the header `X-Robots-Tag: noindex, nofollow` on every
host other than `desaeger.be`.

The host runs `npm run build`, as written in `vercel.json`. To open the real site on the day of the switch,
set the environment variable `SITE_INDEXING=open` for the production environment of the host project,
once `desaeger.be` points to it, and build again. Leave it unset for previews and test addresses. Changing
the build command in `vercel.json` instead makes the build check fail, since that file is generated.

Astro also reads `.env` files. A `.env` file that sets `SITE_INDEXING=open` would open a build without
anyone asking for it, so the build check compares the result with its own environment, which does not read
`.env` files, and fails when they disagree. To check an open build again on its own, run
`SITE_INDEXING=open npm run check:dist`.

`npm run build:production` uses the shell syntax of Mac and Linux. In the Windows command prompt, run
`set SITE_INDEXING=open` first, then `npm run build`.

`desaeger.be` must stay the primary domain of the host project, with `www.desaeger.be` redirecting to it.
The header `X-Robots-Tag: noindex, nofollow` goes to every other host, `www.desaeger.be` included: if
`www` became the primary domain, every page would be closed to search engines. After the switch, check
that `curl -sI https://desaeger.be/about` shows no `x-robots-tag` and that the page carries `index, follow`.

Titles, descriptions and structured data are those of the live site. The sitemap lists the French
addresses in the order of the live sitemap, then the Dutch and the English ones.

## Headers

`vercel.json` also sends the security headers of the live site on every address:
`Content-Security-Policy: frame-ancestors 'self'` (no other site may show the pages in a frame),
`X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`. Vercel adds
`Strict-Transport-Security` itself. Files in `/_astro` carry a fingerprint in their name and are cached
for a year.

## Build telemetry

Astro can send anonymous usage data when it runs. `astro.config.mjs` switches it off by setting
`ASTRO_TELEMETRY_DISABLED`, for the development server and for every build, the host's included.

## Wording

The firm has excluded two wordings of the former site. They are listed in `scripts/check-dist.mjs`,
and the build fails if one of them appears in any file of the result.
The places that await the firm's replacement text are marked in `src/views/Home.astro` (home page texts)
and `src/config/site.ts` (firm description in the structured data).

## Forms

The contact form and the booking form sent their data to Base44. No replacement is built yet.
Both forms are drawn as before with their fields switched off, and a short notice gives the telephone
numbers and e-mail addresses of the Liège and Paris offices as links (`src/components/FormNotice.astro`).
Once a service is chosen, remove the notice and the attributes `data-interim-disabled`.

## A second site later

`src/config/site.ts` describes a second site, `desaeger.fr`, in French and English. It is prepared, not
built: selecting it stops the build with a message. To produce it later:

1. Write its firm data (`firm` in `src/config/site.ts`, used by the structured data of every page) and
   check its locales (`langOverrides`: French locales such as `fr_FR` replace the Belgian ones; to be
   confirmed with the firm).
2. Review the texts. Those of `src/content/pages` are shared by language, and some speak of the Belgian
   site (the llms texts name the Dutch version, for example).
3. Decide which fiches it shows (`ficheJuridictions`). An archived fiche whose target is left out has no
   redirect on that site. Without a filter, a trial build of this site passed its build check (661 pages).
   With the French jurisdictions only (France, Belgique et France), it built 209 pages and the build check
   reported 14 problems that need a decision: some fiche texts link to a Belgian fiche that the filter
   leaves out, and four themes without a fiche show the notice of the live site, which has no main heading.
4. Mark it ready, then run `SITE=fr npm run host-config`, which writes `hosts/fr/vercel.json`, and
   `SITE=fr npm run build`.
5. Set up its host project. This step has not been tried yet. Vercel reads `vercel.json` only at the root
   of the project's Root Directory, and the build writes `dist` at the root of the repository, so
   `hosts/fr/vercel.json` cannot serve as it is. One way is a single `vercel.ts` at the root, which Vercel
   runs at build time, returning the configuration of the site named by an environment variable set in
   each host project. Decide this when the second site is built.

The build check compares a site with the sitemap of a former site only when `formerSitemapFile` names one,
which is the case for desaeger.be alone.
