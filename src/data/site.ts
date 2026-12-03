/** Facts about LMusic and this site. Every page, schema block and feed reads from here. */
export const site = {
  name: 'LMusic',
  url: 'https://lmusic.kunj.company',
  locale: 'en',
  tagline: 'The music player that plays your music first.',
  /** One sentence that defines the product. Reused in schema, llms.txt and meta tags. */
  definition:
    'LMusic is a free, open-source music player for Android 13 and newer, with a companion app for Wear OS. It plays the files on your phone first, has a built-in equalizer, synced lyrics, a tag editor and lifetime listening stats, and can stream from online sources when you ask it to.',
  description:
    'LMusic is a free, open-source music player for Android 13+ and Wear OS. Offline first, with a built-in equalizer, synced lyrics, a tag editor and listening stats.',
  version: '1.5.1',
  versionDate: '2026-12-03',
  firstReleaseDate: '2026-10-16',
  apkBytes: 80190783,
  apkName: 'LMusic-1.5.1.apk',
  apkSha256: '787d1295e10be102c46d8155729c1e3f421d159687bdc8ef46f7d979175c5eaa',
  minAndroid: 'Android 13',
  minWear: 'Wear OS 2',
  license: 'MIT',
  repo: 'https://github.com/Kunj-Company/LMusic-player',
  siteRepo: 'https://github.com/Kunj-Company/lmusic-website',
  author: {
    name: 'Abhiram NJ',
    alias: 'Twilight Abhi',
    url: 'https://github.com/twilighty-abhi',
  },
  org: {
    name: 'Kunj Company',
    url: 'https://kunj.company',
    github: 'https://github.com/Kunj-Company',
  },
  /** Search-engine ownership codes. Leave empty until you have them. */
  verification: {
    google: '',
    bing: '',
  },
  /** IndexNow key. The same value is served at /<key>.txt. */
  indexNowKey: 'b7f2c9d41e8a4c0f9a3d6e5b1c7f8a20',
} as const;

export const apkUrl = `${site.repo}/releases/download/v${site.version}/${site.apkName}`;
export const releasesUrl = `${site.repo}/releases`;
export const issuesUrl = `${site.repo}/issues/new/choose`;
export const apkMegabytes = Math.round(site.apkBytes / 1e6);

export const abs = (path: string) => new URL(path, site.url).href;
