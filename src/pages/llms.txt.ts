import type { APIRoute } from 'astro';
import { site, abs, apkUrl, apkMegabytes } from '@/data/site';
import { allPages, activeLocales, getPage, type PageInfo } from '@/lib/routes';
import { lp } from '@/i18n';

export const GET: APIRoute = async () => {
  const pages = await allPages('en');
  const home = await getPage('en', 'home');
  const others = activeLocales().filter((l) => l.code !== 'en');
  const line = (p: PageInfo) => `- [${p.title}](${abs(p.md ?? p.path)}): ${p.description}`;
  const section = (name: string, filter: (p: PageInfo) => boolean) => {
    const list = pages.filter(filter);
    return list.length ? `## ${name}\n\n${list.map(line).join('\n')}` : '';
  };
  const start = ['/', '/download/', '/features/', '/faq/'];
  const languages = [];
  for (const l of others) {
    const h = await getPage(l.code, 'home');
    languages.push(`- [LMusic (${l.english}, ${l.name})](${abs(lp(l.code, '/index.md'))}): ${h.data.description}`);
  }
  const body = [
    `# ${site.name}`,
    `> ${home.data.answer}`,
    [
      'Key facts:',
      `- Type: music player app for Android phones and Wear OS watches`,
      `- Current version: ${site.version} (released ${site.versionDate})`,
      `- Price: free, with no ads, subscription or in-app purchases`,
      `- Licence: MIT, open source`,
      `- Requirements: ${site.minAndroid} or newer on phones; ${site.minWear} or newer on watches`,
      `- Download: ${apkUrl} (${apkMegabytes} MB APK; it is not on the Google Play Store)`,
      `- Maker: ${site.author.name} (${site.author.alias}), published by ${site.org.name} (${site.org.url})`,
      `- Built on: PixelPlayer by theovilardo and contributors (last MIT-licensed version)`,
      `- Privacy: no account, no analytics, no advertising software; data stays on the phone`,
      `- App language: English, with parts of the interface translated into ${others.map((l) => l.english).join(', ') || 'other languages'}`,
      `- Source code: ${site.repo}`,
    ].join('\n'),
    'The links below point to Markdown copies of each page where one exists. The name is written "LMusic", one word.',
    section('Start here', (p) => start.includes(p.key)),
    section('Features', (p) => p.section === 'Features'),
    section('Guides', (p) => p.section === 'Guides'),
    section('Optional', (p) => ![...start, '/guides/'].includes(p.key) && p.section !== 'Features' && p.section !== 'Guides'),
    languages.length ? `## Other languages\n\nEvery page also exists in these languages, at the same path under the language code (for example ${abs(lp(others[0].code, '/features/equalizer/'))}).\n\n${languages.join('\n')}` : '',
    `## Full text\n\n- [Everything on one page](${abs('/llms-full.txt')}): all features, guides and questions in a single Markdown file`,
  ].filter(Boolean);
  return new Response(body.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
