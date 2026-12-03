import type { APIRoute } from 'astro';
import { getGuides } from '@/lib/routes';
import { guideMd, mdResponse } from '@/lib/markdown';

export async function getStaticPaths() {
  return (await getGuides()).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}
export const GET: APIRoute = ({ props }) => mdResponse(guideMd(props.entry));
