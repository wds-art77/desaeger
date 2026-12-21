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

The host runs `npm run build`, as written in `vercel.json`. To open the real site, on the day of the switch
and before the DNS records of `desaeger.be` are changed:

1. set the environment variable `SITE_INDEXING=open` for the production environment of the host project
   only, and redeploy the latest production deployment, since a variable applies to the next build;
2. check that the production pages carry `index, follow`, for example
   `curl -s https://desaeger.vercel.app/about`, where the header still closes them to search engines;
3. then point `desaeger.be` to the host.

In the other order, `desaeger.be` would serve pages closed to search engines between the DNS change and the
new build. Leave the variable unset for previews. Changing the build command in `vercel.json` instead makes
the build check fail, since that file is generated.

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

Titles, descriptions and structured data are those of the live site, except the texts that replace the
excluded wording (see Wording) and the other differences listed in section 13 of
`docs/rapport-migration.md`. The sitemap lists the French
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
and the build fails if one of them appears in any file of the result. The texts the firm chose instead are
in `src/content/pages/<language>/home.json` (first sentence of the description and of the hero text, text
of the second item of the "why" list) and in `src/config/site.ts` (firm description in the structured
data).

## Forms

The two forms of the former site sent their data to Base44. The firm chose two services to replace them,
both on their free plan. The free plan of Form.taxi takes 40 requests a month; above that, Form.taxi keeps
the requests but shows their content only after an upgrade. With the 30-day retention set in its panel,
those requests are deleted 30 days after they arrive, like the others, so the upgrade must come within that
time to read them. Requests it files as spam do not count.

- The contact form sends its data to Form.taxi, a form service hosted in Germany. It is a plain HTML form,
  with no script. Form.taxi sends each request that its spam filter accepts by e-mail to the addresses set
  in its dashboard, then brings the visitor back to the contact page at an anchor (`#demande-envoyee`,
  `#aanvraag-verzonden`, `#request-sent`) that shows the confirmation of the former site and moves the
  keyboard focus to it. Hidden fields set the subject of the e-mail (`_subject`, which names the host of
  the site and the language of the page), the return address (`_next`), the language of the messages
  Form.taxi shows itself (`_lang`) and a trap for robots (`_gotcha`, which works once it is switched on
  under that name in the spam settings of Form.taxi). The field `email` gives the reply address. The
  message is limited to 9,000 characters: Form.taxi passes on at most 10,000 characters per field, and a
  browser counts a line break as one character but sends two. A line under the message
  asks the visitor to put no sensitive data in the form, about themselves or anyone else: the processing
  agreement of Form.taxi excludes the special categories of data of article 9 of the GDPR and asks its
  customers to say so on their forms. The case type field and the message point to that line.
- The booking page links to two Zeeg booking pages, one per office. Zeeg, hosted in Germany with a backup
  in the Netherlands, its pages served through Cloudflare, shows the free times of the firm's calendar,
  takes the booking and sends the confirmation e-mail, with links to cancel or move the appointment. The
  site loads no Zeeg script. Zeeg shows a booking page, and sends its confirmation e-mail, in the one
  language set on the page, so the Dutch and English booking pages of the site name that language.

The addresses that the two services give go in `src/config/site.ts`, under `forms`:

```ts
forms: {
  contact: 'https://form.taxi/s/<form code>',
  booking: { liege: 'https://zeeg.me/<user>/<page>', paris: 'https://zeeg.me/<user>/<page>', lang: 'fr' },
},
```

`lang` is the language set on both Zeeg pages. The build stops when an address is not an `https` address of
`form.taxi` (`/s/<code>`) or `zeeg.me` (`/<user>/<page>`), when only one office has a booking address, when
both offices have the same one, or when `lang` is not a language of the site. While an address is `null`, its form is drawn as on the former site with its fields switched off, and a
notice gives the telephone numbers and e-mail addresses of the Liège and Paris offices as links
(`src/components/FormNotice.astro`).

The privacy policy (`src/content/pages/<language>/privacy.json`) names the host and the two services, with
the place where each keeps the data and how long the requests are kept. A passage about a service is
written `{ "service": "contact", "text": "..." }` (or `"booking"`, or both in a list) instead of a plain
text, and appears only while that service has its address in `src/config/site.ts`, so the policy never
describes a service the site does not use (`src/views/ViePrivee.astro`). Change the policy when a service
or one of its settings changes. The settings to make in the dashboards of Form.taxi and Zeeg, before their
addresses go in `src/config/site.ts`, are listed in section 15 of `docs/rapport-migration.md`.

## A second site later

`src/config/site.ts` describes a second site, `desaeger.fr`, in French and English. It is prepared, not
built: selecting it stops the build with a message. The firm decided to finish `desaeger.be` first and
to work on `desaeger.fr` afterwards. For now, `desaeger.fr` stays on the Base44 app, which must stay in
service as long as `desaeger.fr` points to it: the requests and bookings made on `desaeger.fr` still
arrive there. To produce the second site later:

1. Write its firm data (`firm` in `src/config/site.ts`, used by the structured data of every page) and
   check its locales (`langOverrides`: French locales such as `fr_FR` replace the Belgian ones; to be
   confirmed with the firm).
2. Review the texts. Those of `src/content/pages` are shared by language, and some speak of the Belgian
   site (the llms texts name the Dutch version, for example). Give it its own form addresses (`forms`):
   the subject of each contact e-mail names the host of the site, so the requests of the two sites can be
   told apart even if they share a Form.taxi form.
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
