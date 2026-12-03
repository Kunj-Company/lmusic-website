import { facts } from './facts.mjs';

/** Facts about LMusic and this site. Text that is shown to people lives in src/i18n/<language>.json. */
export const site = {
  ...facts,
  license: 'MIT',
  /** Search-engine ownership codes. Leave empty until you have them. */
  verification: { google: '', bing: '' },
  /**
   * Analytics. Nothing loads while both IDs are empty, and when they are set nothing loads until the
   * visitor accepts the consent notice. The IDs can also come from the PUBLIC_GA4_ID and
   * PUBLIC_CLARITY_ID environment variables (for example in Vercel's project settings).
   */
  analytics: {
    /** Google Analytics 4 measurement ID, like G-XXXXXXXXXX. */
    ga4: (import.meta.env.PUBLIC_GA4_ID as string | undefined) ?? '',
    /** Microsoft Clarity project ID, the short code in Clarity's install snippet. */
    clarity: (import.meta.env.PUBLIC_CLARITY_ID as string | undefined) ?? '',
    /** Hosts where analytics may run. Local and preview builds never load it. */
    hosts: ((import.meta.env.PUBLIC_ANALYTICS_HOSTS as string | undefined)?.split(',') ?? ['lmusic.kunj.company', 'lmusic-website.vercel.app']),
  },
  /** IndexNow key. The same value is served at /<key>.txt. */
  indexNowKey: 'b7f2c9d41e8a4c0f9a3d6e5b1c7f8a20',
} as const;

export const apkUrl = `${site.repo}/releases/download/v${site.version}/${site.apkName}`;
export const releasesUrl = `${site.repo}/releases`;
export const issuesUrl = `${site.repo}/issues/new/choose`;
export const apkMegabytes = Math.round(site.apkBytes / 1e6);

export const abs = (path: string) => new URL(path, site.url).href;

/** True when at least one analytics tool is configured. The consent notice exists only then. */
export const analyticsOn = Boolean(site.analytics.ga4 || site.analytics.clarity);
