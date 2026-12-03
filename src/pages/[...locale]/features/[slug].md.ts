import type { APIRoute } from 'astro';
import { getFeatures, activeLocales } from '@/lib/routes';
import { featureMd, mdResponse } from '@/lib/markdown';

export async function getStaticPaths() {
  const out = [];
  for (const l of activeLocales())
    for (const f of await getFeatures(l.code))
      out.push({ params: { locale: l.code === 'en' ? undefined : l.code, slug: f.slug }, props: { locale: l.code, f } });
  return out;
}
export const GET: APIRoute = ({ props }) => mdResponse(featureMd(props.locale, props.f));
