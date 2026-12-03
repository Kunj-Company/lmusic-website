import type { APIRoute } from 'astro';
import { getFeatures } from '@/lib/routes';
import { featureMd, mdResponse } from '@/lib/markdown';

export async function getStaticPaths() {
  return (await getFeatures()).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}
export const GET: APIRoute = ({ props }) => mdResponse(featureMd(props.entry));
