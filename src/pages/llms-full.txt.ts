import type { APIRoute } from 'astro';
import { site, apkUrl, apkMegabytes } from '@/data/site';
import { faqGroups } from '@/data/faq';
import { compareRows } from '@/data/compare';
import { getFeatures, getGuides, getChangelog } from '@/lib/routes';
import { featureMd, guideMd, faqMd } from '@/lib/markdown';

/** The whole site as one Markdown document. */
export const GET: APIRoute = async () => {
  const [features, guides, changelog] = await Promise.all([getFeatures(), getGuides(), getChangelog()]);
  const demote = (md: string) => md.replace(/^(#{1,5}) /gm, '#$1 ').replace(/^---\n\nSource:.*\n.*\n.*$/m, '').trim();
  const body = [
    `# ${site.name}: complete reference`,
    `> ${site.definition}`,
    `Version ${site.version}, released ${site.versionDate}. Free, MIT licence. ${site.minAndroid} or newer; ${site.minWear} or newer. Download: ${apkUrl} (${apkMegabytes} MB). Made by ${site.author.name}, published by ${site.org.name}. Website: ${site.url}`,
    '# Features',
    ...features.map((f) => demote(featureMd(f))),
    '# Guides',
    ...guides.map((g) => demote(guideMd(g))),
    '# Frequently asked questions',
    ...faqGroups.map((g) => `## ${g.title}\n\n${faqMd(g.items)}`),
    '# LMusic vs PixelPlayer',
    `| Area | PixelPlayer (the version LMusic started from) | LMusic 1.5 |\n|---|---|---|\n${compareRows.map((r) => `| ${r.area} | ${r.pixel} | ${r.lmusic} |`).join('\n')}`,
    '# Release history',
    ...changelog.map((r) => `## ${r.data.version} (${r.data.date.toISOString().slice(0, 10)}): ${r.data.title}\n\n${r.data.summary}`),
  ];
  return new Response(body.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
