import type { APIRoute } from 'astro';
import { site, abs } from '@/data/site';
import { getChangelog } from '@/lib/routes';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const releases = await getChangelog('en');
  const items = releases
    .map((r) => {
      const url = `${abs('/changelog/')}#v${r.data.version}`;
      return `    <item>
      <title>${esc(`LMusic ${r.data.version}: ${r.data.title}`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${r.data.date.toUTCString()}</pubDate>
      <description>${esc(r.data.summary)}</description>
    </item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>LMusic releases</title>
    <link>${abs('/changelog/')}</link>
    <description>Every release of LMusic, the music player for Android and Wear OS.</description>
    <language>en</language>
    <lastBuildDate>${releases[0].data.date.toUTCString()}</lastBuildDate>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
