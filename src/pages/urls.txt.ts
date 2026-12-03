import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { allPages } from '@/lib/routes';

/** Every indexable URL, most important first. For URL inspection and IndexNow. */
export const GET: APIRoute = async () => {
  const pages = (await allPages()).sort((a, b) => b.priority - a.priority);
  return new Response(pages.map((p) => abs(p.path)).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
};
