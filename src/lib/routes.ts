import { getCollection } from 'astro:content';
import { site } from '@/data/site';

export interface PageInfo {
  path: string;
  title: string;
  description: string;
  lastmod: Date;
  priority: number;
  section: 'Main' | 'Features' | 'Guides' | 'More';
  /** Path of a Markdown copy of the page, when there is one. */
  md?: string;
}

const d = (s: string) => new Date(`${s}T00:00:00Z`);

/** Dates of the last real change to each hand-built page. Update when the page's content changes. */
export const PAGE_DATES = {
  home: d('2026-12-03'),
  download: d(site.versionDate),
  faq: d('2026-12-03'),
  compare: d('2026-12-03'),
  about: d('2026-12-03'),
  privacy: d('2026-12-03'),
  press: d('2026-12-03'),
};

const latest = (dates: Date[]) => new Date(Math.max(...dates.map((x) => x.getTime())));

export async function getFeatures() {
  return (await getCollection('features')).sort((a, b) => a.data.track - b.data.track);
}
export async function getGuides() {
  return (await getCollection('guides')).sort((a, b) => a.data.title.localeCompare(b.data.title));
}
export async function getChangelog() {
  return (await getCollection('changelog')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || b.data.version.localeCompare(a.data.version, 'en', { numeric: true }),
  );
}

/** Every indexable page, in the order they should be submitted to search engines. */
export async function allPages(): Promise<PageInfo[]> {
  const features = await getFeatures();
  const guides = await getGuides();
  const changelog = await getChangelog();
  const featuresDate = latest(features.map((f) => f.data.updated));
  const guidesDate = latest(guides.map((g) => g.data.updated));
  const changelogDate = latest(changelog.map((c) => c.data.date));

  return [
    { path: '/', title: `${site.name}: ${site.tagline}`, description: site.description, lastmod: latest([PAGE_DATES.home, changelogDate]), priority: 1, section: 'Main', md: '/index.md' },
    { path: '/download/', title: 'Download LMusic for Android', description: `Download the LMusic ${site.version} APK for Android 13 and newer. A free, open-source music player with no account, plus install steps and the checksum.`, lastmod: PAGE_DATES.download, priority: 0.9, section: 'Main', md: '/download.md' },
    { path: '/features/', title: 'LMusic features', description: 'Everything LMusic does: offline library, built-in equalizer, synced lyrics, tag editor, listening stats, Spaces, a Wear OS app and backups.', lastmod: featuresDate, priority: 0.9, section: 'Main', md: '/features.md' },
    ...features.map((f): PageInfo => ({ path: `/features/${f.id}/`, title: f.data.title, description: f.data.description, lastmod: f.data.updated, priority: 0.8, section: 'Features', md: `/features/${f.id}.md` })),
    { path: '/faq/', title: 'LMusic FAQ', description: 'Answers to common questions about LMusic, the free Android music player: price, privacy, installing the APK, supported devices and features.', lastmod: PAGE_DATES.faq, priority: 0.8, section: 'Main', md: '/faq.md' },
    { path: '/guides/', title: 'LMusic guides', description: 'Step-by-step guides for LMusic: installing the APK, tuning the equalizer, saving playlists to a watch, fixing tags and moving phones.', lastmod: guidesDate, priority: 0.7, section: 'Main' },
    ...guides.map((g): PageInfo => ({ path: `/guides/${g.id}/`, title: g.data.title, description: g.data.description, lastmod: g.data.updated, priority: 0.7, section: 'Guides', md: `/guides/${g.id}.md` })),
    { path: '/compare/lmusic-vs-pixelplayer/', title: 'LMusic vs PixelPlayer', description: 'LMusic vs PixelPlayer: what LMusic adds to the open-source Android player it is built on, what stayed the same and which one to choose.', lastmod: PAGE_DATES.compare, priority: 0.6, section: 'More', md: '/compare/lmusic-vs-pixelplayer.md' },
    { path: '/changelog/', title: 'LMusic changelog', description: 'Every LMusic release with its date and what changed, from version 1.0.0 to the latest. Updates install over the app and keep your data.', lastmod: changelogDate, priority: 0.6, section: 'Main', md: '/changelog.md' },
    { path: '/about/', title: 'About LMusic', description: 'LMusic is made by Abhiram NJ and published by Kunj Company. Why it exists, what it is built on and the rules it follows.', lastmod: PAGE_DATES.about, priority: 0.5, section: 'More' },
    { path: '/press/', title: 'LMusic press kit', description: 'The LMusic press kit: app icon, brand colours, key facts and ready-to-use one-line and one-paragraph descriptions of the Android music player.', lastmod: PAGE_DATES.press, priority: 0.3, section: 'More' },
    { path: '/privacy/', title: 'LMusic privacy', description: 'LMusic has no account, analytics or ads. See exactly when the app goes online, why it asks for each permission and what this site collects.', lastmod: PAGE_DATES.privacy, priority: 0.3, section: 'More' },
  ];
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export const longDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
