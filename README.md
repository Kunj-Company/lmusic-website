# LMusic website

The website for [LMusic](https://github.com/Kunj-Company/LMusic-player), a free and open-source
music player for Android and Wear OS. Live at <https://lmusic.kunj.company>.

It is a static site built with [Astro](https://astro.build). Every page is plain HTML, so search
engines and AI crawlers read all of it without running JavaScript. The interactive parts (the page
player, the equalizer, the watch) are small scripts layered on top.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds into dist/ and runs the site check
npm run preview    # serves dist/
```

Astro needs Node 22.23.4 or newer. The project installs its own copy of Node as a dev dependency,
so the `npm run` commands work even when the system Node is slightly older.

## Where things are

| Path | What it holds |
|---|---|
| `src/data/facts.mjs` | The site address, app version, APK size and checksum, links, and the list of languages |
| `src/data/site.ts` | Search-engine verification codes and the IndexNow key |
| `src/i18n/<language>.json` | Interface text, the general FAQ and the home page demos |
| `src/content/features/<language>/` | One Markdown file per feature (the ten "tracks") |
| `src/content/guides/<language>/` | Step-by-step guides |
| `src/content/changelog/<language>/` | One file per release |
| `src/content/pages/<language>/` | Home, download, FAQ, comparison, about, privacy and press text |
| `src/pages/[...locale]/` | Page templates. English is served at the root, other languages under `/<code>/` |
| `src/scripts/` | The page player, the lofi loop (Web Audio) and the home page demos |
| `src/lib/schema.ts` | Structured data (JSON-LD) |
| `src/lib/routes.ts` | The list of every page, used by the sitemap, `llms.txt` and `urls.txt` |
| `scripts/check-i18n.mjs` | Checks each translation against English before the build |
| `scripts/check-site.mjs` | Checks the built site after the build |

Content may use placeholders such as `{{version}}`, `{{apkMb}}` and `{{versionDate}}`. They are filled
from `facts.mjs`, with dates written in the page's language.

## Languages

The site is published in English, Spanish, French, German, Italian, Indonesian, Norwegian, Russian,
Korean and Simplified Chinese. Every page links to its other-language versions with `hreflang`, in the
page head and in the sitemap, and the footer has a language switcher. There are no redirects by
browser language or location.

A language is published when `src/i18n/<code>.json` exists. Rules for translators are in
[TRANSLATING.md](TRANSLATING.md). When English content changes, change the same file in every
language; `npm run check:i18n` reports where the shape, links or placeholders no longer match.
`LM_LOCALES=en,de npm run build` builds only some languages.

The app itself is only partly translated, so every translated page says that remaining screens
appear in English. Keep that note (`site.appNote`) until the app's translations are complete.

## Releasing a new app version

1. In `src/data/facts.mjs`, update `version`, `versionDate`, `apkBytes`, `apkName` and `apkSha256`
   (`shasum -a 256 LMusic-X.Y.Z.apk`).
2. Add `src/content/changelog/en/X.Y.Z.md` and its translations. Write the notes for this site; do
   not paste the GitHub release notes unchanged (see the rule below).
3. Update the feature pages the release changes, and set their `updated` date.
4. `npm run build`, then deploy.

## Content rules

- **No streaming service is named anywhere on the site.** Write "online sources". The build fails
  if a service name appears in any built file (`scripts/check-site.mjs`).
- Start each page with a direct answer of 40 to 60 words. Use questions as headings.
- State facts with numbers ("a play counts after 30 seconds").
- Change a page's `updated` date only when its content really changes. The sitemap reports it.
- The songs, artists and lyrics in the demos are invented. Do not use real ones.

## What the build produces for search and AI

| File | Purpose |
|---|---|
| `/sitemap-index.xml`, `/sitemap.xml` | Every indexable page with its real last-changed date |
| `/robots.txt` | Allows search and AI crawlers and points to the sitemap |
| `/llms.txt`, `/llms-full.txt` | A summary and the full text for language models |
| `/<page>.md` | A Markdown copy of each main page |
| `/rss.xml` | Release feed |
| `/urls.txt` | Every URL, most important first, for manual submission |
| `/og/*.png` | A share image per page |

The site check (`npm run check`) verifies titles, descriptions, canonical URLs, one `<h1>` per
page, valid structured data, image alt text, internal links, reciprocal `hreflang`, leftover English
on translated pages and that the sitemap matches the pages.

## Deploying

The site deploys to Vercel as a static Astro project; `vercel.json` sets headers and trailing
slashes. To move to another domain, change `url` in `src/data/facts.mjs` and the address in
`scripts/indexnow.mjs`.

## Getting indexed

1. Add the site to Google Search Console and Bing Webmaster Tools. Put the verification codes in
   `verification` in `src/data/site.ts` and deploy (or verify by DNS).
2. Submit `https://lmusic.kunj.company/sitemap-index.xml` in both.
3. In Search Console, use URL inspection on the pages in `/urls.txt`, from the top.
4. Run `npm run indexnow` after each production deploy to notify Bing and other IndexNow engines.

## Licence

MIT. The LMusic name and icon belong to the LMusic project.
