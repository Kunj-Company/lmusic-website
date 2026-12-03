import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '@/data/site';
import { LOCALES, lp, tx, isTranslated, type Locale } from '@/i18n';

type Name = 'features' | 'guides' | 'changelog' | 'pages';
export interface Localised<N extends Name> {
  slug: string;
  entry: CollectionEntry<N>;
  data: CollectionEntry<N>['data'];
  body: string;
  translated: boolean;
}

/** Values a translation must not change. They are always read from the English file. */
const FIXED: Record<Name, string[]> = {
  features: ['track', 'accent', 'art', 'published', 'updated'],
  guides: ['time', 'minutes', 'related', 'published', 'updated'],
  changelog: ['version', 'date'],
  pages: ['updated'],
};

const cache = new Map<string, Promise<Localised<any>[]>>();
/** A collection in one language. A file that has no translation yet falls back to English. */
function localised<N extends Name>(name: N, locale: Locale): Promise<Localised<N>[]> {
  const key = `${name}:${locale}`;
  if (!cache.has(key)) {
    cache.set(key, (async () => {
      const all = await getCollection(name);
      const byId = new Map(all.map((e) => [e.id, e]));
      return all
        .filter((e) => e.id.startsWith('en/'))
        .map((base) => {
          const slug = base.id.slice(3);
          const own = byId.get(`${locale}/${slug}`);
          const entry = own ?? base;
          const data = { ...entry.data } as Record<string, unknown>;
          for (const k of FIXED[name]) data[k] = (base.data as Record<string, unknown>)[k];
          return { slug, entry, data, body: entry.body ?? '', translated: Boolean(own) } as Localised<N>;
        });
    })());
  }
  return cache.get(key)! as Promise<Localised<N>[]>;
}

export const getFeatures = async (locale: Locale) =>
  (await localised('features', locale)).sort((a, b) => a.data.track - b.data.track);
export const getGuides = async (locale: Locale) =>
  (await localised('guides', locale)).sort((a, b) => a.slug.localeCompare(b.slug));
export const getChangelog = async (locale: Locale) =>
  (await localised('changelog', locale)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.data.version.localeCompare(a.data.version, 'en', { numeric: true }));
export async function getPage(locale: Locale, slug: string) {
  const page = (await localised('pages', locale)).find((p) => p.slug === slug);
  if (!page) throw new Error(`No page content for "${slug}"`);
  return page;
}

/** Languages that are published: English, plus every language that has its strings file. LM_LOCALES=en,de limits a build to some of them. */
const only = process.env.LM_LOCALES?.split(',');
export const activeLocales = () => LOCALES.filter((l) => isTranslated(l.code) && (!only || only.includes(l.code)));
export const localePaths = () =>
  activeLocales().map((l) => ({ params: { locale: l.code === 'en' ? undefined : l.code }, props: { locale: l.code } }));

export interface PageInfo {
  /** The English path. It identifies the page across languages. */
  key: string;
  path: string;
  locale: Locale;
  title: string;
  description: string;
  lastmod: Date;
  priority: number;
  section: 'Main' | 'Features' | 'Guides' | 'More';
  md?: string;
}

const latest = (dates: Date[]) => new Date(Math.max(...dates.map((x) => x.getTime())));
const ONE_OFF: { slug: string; key: string; priority: number; section: PageInfo['section']; md?: string }[] = [
  { slug: 'home', key: '/', priority: 1, section: 'Main', md: '/index.md' },
  { slug: 'download', key: '/download/', priority: 0.9, section: 'Main', md: '/download.md' },
  { slug: 'features', key: '/features/', priority: 0.9, section: 'Main', md: '/features.md' },
  { slug: 'faq', key: '/faq/', priority: 0.8, section: 'Main', md: '/faq.md' },
  { slug: 'guides', key: '/guides/', priority: 0.7, section: 'Main' },
  { slug: 'compare', key: '/compare/lmusic-vs-pixelplayer/', priority: 0.6, section: 'More', md: '/compare/lmusic-vs-pixelplayer.md' },
  { slug: 'changelog', key: '/changelog/', priority: 0.6, section: 'Main', md: '/changelog.md' },
  { slug: 'about', key: '/about/', priority: 0.5, section: 'More' },
  { slug: 'press', key: '/press/', priority: 0.3, section: 'More' },
  { slug: 'privacy', key: '/privacy/', priority: 0.3, section: 'More' },
];

/** Every indexable page of one language, most important first. */
export async function allPages(locale: Locale): Promise<PageInfo[]> {
  const [features, guides, changelog] = await Promise.all([getFeatures(locale), getGuides(locale), getChangelog(locale)]);
  const dates: Record<string, Date> = {
    home: latest(changelog.map((c) => c.data.date)),
    features: latest(features.map((f) => f.data.updated)),
    guides: latest(guides.map((g) => g.data.updated)),
    changelog: latest(changelog.map((c) => c.data.date)),
    download: new Date(`${site.versionDate}T00:00:00Z`),
  };
  const out: PageInfo[] = [];
  for (const p of ONE_OFF) {
    const page = await getPage(locale, p.slug);
    out.push({
      key: p.key, path: lp(locale, p.key), locale,
      title: tx(locale, page.data.seoTitle), description: tx(locale, page.data.description),
      lastmod: latest([page.data.updated, dates[p.slug] ?? page.data.updated]),
      priority: p.priority, section: p.section, md: p.md && lp(locale, p.md),
    });
    if (p.slug === 'features')
      for (const f of features)
        out.push({ key: `/features/${f.slug}/`, path: lp(locale, `/features/${f.slug}/`), locale, title: f.data.seoTitle ?? f.data.title, description: f.data.description, lastmod: f.data.updated, priority: 0.8, section: 'Features', md: lp(locale, `/features/${f.slug}.md`) });
    if (p.slug === 'guides')
      for (const g of guides)
        out.push({ key: `/guides/${g.slug}/`, path: lp(locale, `/guides/${g.slug}/`), locale, title: g.data.seoTitle ?? g.data.title, description: g.data.description, lastmod: g.data.updated, priority: 0.7, section: 'Guides', md: lp(locale, `/guides/${g.slug}.md`) });
  }
  return out;
}

export const pageInfo = async (locale: Locale, key: string) => (await allPages(locale)).find((p) => p.key === key)!;
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
