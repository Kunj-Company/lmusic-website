import { facts } from './facts.mjs';

/** Facts about LMusic and this site. Text that is shown to people lives in src/i18n/<language>.json. */
export const site = {
  ...facts,
  license: 'MIT',
  /** Search-engine ownership codes. Leave empty until you have them. */
  verification: { google: '', bing: '' },
  /** IndexNow key. The same value is served at /<key>.txt. */
  indexNowKey: 'b7f2c9d41e8a4c0f9a3d6e5b1c7f8a20',
} as const;

export const apkUrl = `${site.repo}/releases/download/v${site.version}/${site.apkName}`;
export const releasesUrl = `${site.repo}/releases`;
export const issuesUrl = `${site.repo}/issues/new/choose`;
export const apkMegabytes = Math.round(site.apkBytes / 1e6);

export const abs = (path: string) => new URL(path, site.url).href;
