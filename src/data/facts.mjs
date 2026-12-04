/** Plain facts about the app and the site. Used by pages and by placeholders such as {{version}} in content. */
export const facts = {
  name: 'LMusic',
  url: 'https://lmusic.kunj.company',
  version: '1.5.3',
  versionDate: '2026-12-03',
  firstReleaseDate: '2026-10-16',
  apkBytes: 81701431,
  apkName: 'LMusic-1.5.3.apk',
  apkSha256: 'bbc28fb14917f2ea024349dee854d12012ff1fb1fdedffb53c5b8b7e5623109d',
  minAndroid: 'Android 13',
  minWear: 'Wear OS 2',
  repo: 'https://github.com/Kunj-Company/LMusic-player',
  siteRepo: 'https://github.com/Kunj-Company/lmusic-website',
  author: { name: 'Abhiram NJ', alias: 'Twilight Abhi', url: 'https://github.com/twilighty-abhi' },
  org: {
    name: 'Kunj Company',
    url: 'https://www.kunj.company/',
    /** The studio's own JSON-LD entity, shared by every Kunj Company site. */
    id: 'https://www.kunj.company/#organization',
    logo: 'https://www.kunj.company/icon-512.png',
    github: 'https://github.com/Kunj-Company',
  },
};

/** Languages the site is published in. English lives at the root; the others under /<code>/. */
export const LOCALES = [
  { code: 'en', tag: 'en', name: 'English', english: 'English', latin: true },
  { code: 'es', tag: 'es', name: 'Español', english: 'Spanish', latin: true },
  { code: 'fr', tag: 'fr', name: 'Français', english: 'French', latin: true },
  { code: 'de', tag: 'de', name: 'Deutsch', english: 'German', latin: true },
  { code: 'it', tag: 'it', name: 'Italiano', english: 'Italian', latin: true },
  { code: 'id', tag: 'id', name: 'Bahasa Indonesia', english: 'Indonesian', latin: true },
  { code: 'nb', tag: 'nb', name: 'Norsk bokmål', english: 'Norwegian', latin: true },
  { code: 'ru', tag: 'ru', name: 'Русский', english: 'Russian', latin: false },
  { code: 'ko', tag: 'ko', name: '한국어', english: 'Korean', latin: false },
  { code: 'zh', tag: 'zh-Hans', name: '简体中文', english: 'Chinese (Simplified)', latin: false },
];

export const localeTag = (code) => LOCALES.find((l) => l.code === code)?.tag ?? 'en';
export const longDateIn = (iso, code) =>
  new Date(`${String(iso).slice(0, 10)}T00:00:00Z`).toLocaleDateString(code === 'en' ? 'en-GB' : localeTag(code), {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });

/** Values that content may use as {{name}}. Dates are written in the page's language. */
export function placeholders(code) {
  const f = facts;
  return {
    version: f.version,
    versionDate: longDateIn(f.versionDate, code),
    firstReleaseDate: longDateIn(f.firstReleaseDate, code),
    apkMb: String(Math.round(f.apkBytes / 1e6)),
    apkName: f.apkName,
    sha256: f.apkSha256,
    minAndroid: f.minAndroid,
    minWear: f.minWear,
    apkUrl: `${f.repo}/releases/download/v${f.version}/${f.apkName}`,
    repo: f.repo,
    repoShort: f.repo.replace('https://', ''),
    issuesUrl: `${f.repo}/issues/new/choose`,
    releasesUrl: `${f.repo}/releases`,
    siteUrl: f.url,
    author: f.author.name,
    alias: f.author.alias,
    authorUrl: f.author.url,
    org: f.org.name,
    orgUrl: f.org.url,
  };
}

export const fill = (text, vars) => String(text).replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
