import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { allPages, activeLocales } from '@/lib/routes';
import { ogSlugFor } from '@/lib/og';
import { lp } from '@/i18n';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Every indexable page in every language, with its last-changed date, its other-language versions and its share image. */
export const GET: APIRoute = async () => {
  const locales = activeLocales();
  const pages = (await Promise.all(locales.map((l) => allPages(l.code)))).flat();
  const urls = pages
    .map((p) => {
      const alternates = [
        ...locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.tag}" href="${abs(lp(l.code, p.key))}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.key)}"/>`,
      ].join('\n');
      return `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${p.lastmod.toISOString()}</lastmod>
${alternates}
    <image:image>
      <image:loc>${abs(`/og/${ogSlugFor(p.key, p.locale)}.png`)}</image:loc>
      <image:title>${esc(p.title)}</image:title>
    </image:image>
  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
