import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { allPages } from '@/lib/routes';
import { ogSlugFor } from '@/lib/og';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Every indexable page, with the date its content last changed and its share image. */
export const GET: APIRoute = async () => {
  const pages = await allPages();
  const urls = pages
    .map(
      (p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${p.lastmod.toISOString()}</lastmod>
    <image:image>
      <image:loc>${abs(`/og/${ogSlugFor(p.path)}.png`)}</image:loc>
      <image:title>${esc(p.title)}</image:title>
    </image:image>
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
