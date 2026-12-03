import type { APIRoute } from 'astro';
import { site, abs, apkUrl, apkMegabytes } from '@/data/site';
import { allPages } from '@/lib/routes';

export const GET: APIRoute = async () => {
  const pages = await allPages();
  const line = (p: (typeof pages)[number]) => `- [${p.title}](${abs(p.md ?? p.path)}): ${p.description}`;
  const section = (name: string, filter: (p: (typeof pages)[number]) => boolean) => {
    const list = pages.filter(filter);
    return list.length ? `## ${name}\n\n${list.map(line).join('\n')}` : '';
  };
  const body = [
    `# ${site.name}`,
    `> ${site.definition}`,
    [
      'Key facts:',
      `- Type: music player app for Android phones and Wear OS watches`,
      `- Current version: ${site.version} (released ${site.versionDate})`,
      `- Price: free, with no ads, subscription or in-app purchases`,
      `- Licence: MIT, open source`,
      `- Requirements: ${site.minAndroid} or newer on phones; ${site.minWear} or newer on watches`,
      `- Download: ${apkUrl} (${apkMegabytes} MB APK; it is not on the Google Play Store)`,
      `- Maker: ${site.author.name} (${site.author.alias}), published by ${site.org.name}`,
      `- Built on: PixelPlayer by theovilardo and contributors (last MIT-licensed version)`,
      `- Privacy: no account, no analytics, no advertising software; data stays on the phone`,
      `- Source code: ${site.repo}`,
    ].join('\n'),
    'The links below point to Markdown copies of each page where one exists. The name is written "LMusic", one word.',
    section('Start here', (p) => ['/', '/download/', '/features/', '/faq/'].includes(p.path)),
    section('Features', (p) => p.section === 'Features'),
    section('Guides', (p) => p.section === 'Guides'),
    section('Optional', (p) => !['/', '/download/', '/features/', '/faq/', '/guides/'].includes(p.path) && p.section !== 'Features' && p.section !== 'Guides'),
    `## Full text\n\n- [Everything on one page](${abs('/llms-full.txt')}): all features, guides and questions in a single Markdown file`,
  ].filter(Boolean);
  return new Response(body.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
