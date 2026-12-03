# Translating the LMusic website

Each language has two places:

- `src/i18n/<code>.json`: interface strings. Same keys and list lengths as `src/i18n/en.json`.
- `src/content/<collection>/<code>/<file>.md` for `features`, `guides`, `changelog` and `pages`: the same
  file names as `src/content/<collection>/en/`.

Run `node scripts/check-i18n.mjs <code>` until it reports no problems. The build runs it for every language.

## Rules

1. **Translate meaning, not words.** Write the way a native speaker would write a clear product page. Short
   sentences. No marketing filler.
2. **Keep the shape.** Same front matter keys, same number of list items, headings, table rows, bullet points
   and numbered steps. Same links (the part in round brackets) and the same `code spans`.
3. **Do not change** these front matter values: `track`, `accent`, `art`, `published`, `updated`, `time`,
   `minutes`, `related`, `version`, `date`.
4. **Keep placeholders exactly**: `{{version}}`, `{{apkMb}}`, `{{name}}` and the like. Keep HTML tags and their
   `href` values exactly; translate only the text between them.
5. **Keep links as they are in English** (`/features/equalizer/`). The site adds the language prefix itself.
6. **Do not translate names:** LMusic, PixelPlayer, Yuyu, Spaces, Wear OS, Android, Android Auto, Chromecast,
   Material You, MusicBrainz, Cover Art Archive, LRCLIB, Open-Meteo, GitHub, Vercel, APK, MIT, ReplayGain,
   AutoEq, EqualizerAPO, YAMNet, Kotlin, Jetpack Compose, Media3, Bricolage Grotesque, Figtree, Hi-Fi, the
   people and company names, file names, folder paths, commands, and the invented song and artist names.
7. **Menu paths stay in English**, exactly as written, for example **Settings › About › Report a problem**,
   because parts of the app appear in English. You may add a translation in brackets the first time.
8. **Never name a streaming service.** Write the equivalent of "online sources".
9. **Do not add claims.** Nothing about features, prices, privacy or compatibility that the English page does
   not say.
10. **Titles and descriptions have limits.** The page title (`seoTitle`, or `title` when there is no `seoTitle`)
    plus ` | LMusic` must be 30 to 60 characters, with the search term people would type near the start. The
    `description` must be 120 to 160 characters. For Korean and Chinese the limits are 12 to 60 and 50 to 110.
    Every title and description must be unique.
11. `site.appNote` in the JSON file is empty in English. In a translation it must say that parts of the LMusic
    app are translated into this language and the remaining screens appear in English.
12. In `src/content/pages/<code>/home.md`, keep one `<em>…</em>` pair in `title`, around the word for "your".
