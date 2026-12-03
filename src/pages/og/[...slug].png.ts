import type { APIRoute } from 'astro';
import { allPages, getFeatures } from '@/lib/routes';
import { ogImage, ogSlugFor } from '@/lib/og';
import { site } from '@/data/site';

export async function getStaticPaths() {
  const features = await getFeatures();
  const accents = new Map(features.map((f) => [`/features/${f.id}/`, { accent: f.data.accent, kicker: `Track ${String(f.data.track).padStart(2, '0')} · ${f.data.kicker}` }]));
  const kickers: Record<string, string> = { Main: 'LMusic', Guides: 'Guide', More: 'LMusic', Features: 'Feature' };
  return (await allPages()).map((p) => {
    const extra = accents.get(p.path);
    return {
      params: { slug: ogSlugFor(p.path) },
      props: {
        title: p.path === '/' ? site.tagline : p.title,
        kicker: extra?.kicker ?? (p.path === '/' ? 'Music player for Android' : kickers[p.section]),
        accent: extra?.accent ?? (p.section === 'Guides' ? '#3B82F6' : '#C2410C'),
      },
    };
  });
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props as any)), { headers: { 'Content-Type': 'image/png' } });
