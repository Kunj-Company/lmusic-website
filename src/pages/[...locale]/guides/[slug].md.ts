import type { APIRoute } from 'astro';
import { getGuides, activeLocales } from '@/lib/routes';
import { guideMd, mdResponse } from '@/lib/markdown';

export async function getStaticPaths() {
  const out = [];
  for (const l of activeLocales())
    for (const g of await getGuides(l.code))
      out.push({ params: { locale: l.code === 'en' ? undefined : l.code, slug: g.slug }, props: { locale: l.code, g } });
  return out;
}
export const GET: APIRoute = ({ props }) => mdResponse(guideMd(props.locale, props.g));
