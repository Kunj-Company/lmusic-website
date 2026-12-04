import type { APIRoute } from 'astro';
import { site, apkUrl, apkMegabytes } from '@/data/site';
import { getFeatures, getGuides, getChangelog, getPage } from '@/lib/routes';
import { featureMd, guideMd, faqMd, mdBody } from '@/lib/markdown';
import { ui, tx } from '@/i18n';

/** The whole English site as one Markdown document. */
export const GET: APIRoute = async () => {
  const [features, guides, changelog, home, compare] = await Promise.all([getFeatures('en'), getGuides('en'), getChangelog('en'), getPage('en', 'home'), getPage('en', 'compare')]);
  const demote = (md: string) => md.replace(/^(#{1,5}) /gm, '#$1 ').replace(/^---\n\n.*\n.*\n.*$/m, '').trim();
  const body = [
    `# ${site.name}: complete reference`,
    `> ${home.data.answer}`,
    `Version ${site.version}, released ${site.versionDate}. Free, MIT licence. ${site.minAndroid} or newer; ${site.minWear} or newer. Download: ${apkUrl} (${apkMegabytes} MB). Made by ${site.author.name}, published by ${site.org.name} (${site.org.url}). Website: ${site.url}`,
    '# Features',
    ...features.map((f) => demote(featureMd('en', f))),
    '# Guides',
    ...guides.map((g) => demote(guideMd('en', g))),
    '# Frequently asked questions',
    ...ui('en').faq.groups.map((g) => `## ${g.title}\n\n${faqMd(g.items.map((x) => ({ q: x.q, a: tx('en', x.a) })))}`),
    '# LMusic vs PixelPlayer',
    `> ${compare.data.answer}`,
    demote(mdBody('en', compare.body)),
    '# Release history',
    ...changelog.map((r) => `## ${r.data.version} (${r.data.date.toISOString().slice(0, 10)}): ${r.data.title}\n\n${r.data.summary}`),
  ];
  return new Response(body.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
