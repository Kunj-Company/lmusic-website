import type { APIRoute } from 'astro';
import { allPages, getFeatures, activeLocales } from '@/lib/routes';
import { ogImage, ogSlugFor } from '@/lib/og';
import { ui, tx } from '@/i18n';

/** One share image per page and language. Languages our fonts cannot draw get the wordmark instead of a title. */
export async function getStaticPaths() {
  const out = [];
  for (const l of activeLocales()) {
    const t = ui(l.code);
    const features = await getFeatures(l.code);
    const look = new Map(features.map((f) => [`/features/${f.slug}/`, { accent: f.data.accent, kicker: `${tx(l.code, t.doc.track, { n: String(f.data.track).padStart(2, '0') })} · ${f.data.kicker}` }]));
    for (const p of await allPages(l.code)) {
      const extra = look.get(p.key);
      const kicker = extra?.kicker ?? (p.section === 'Guides' ? t.doc.guide : 'LMusic');
      out.push({
        params: { slug: ogSlugFor(p.key, l.code) },
        props: l.latin
          ? { title: p.key === '/' ? t.site.tagline : p.title, kicker, accent: extra?.accent ?? (p.section === 'Guides' ? '#3B82F6' : '#C2410C'), footer: t.site.ogFooter }
          : { title: 'LMusic', kicker: '', accent: extra?.accent ?? (p.section === 'Guides' ? '#3B82F6' : '#C2410C'), footer: '' },
      });
    }
  }
  return out;
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props as any)), { headers: { 'Content-Type': 'image/png' } });
