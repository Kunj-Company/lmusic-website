import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { allPages, activeLocales } from '@/lib/routes';

/** Every indexable URL. English first, most important pages first. For URL inspection and IndexNow. */
export const GET: APIRoute = async () => {
  const lists = await Promise.all(activeLocales().map((l) => allPages(l.code)));
  const urls = lists.flatMap((pages) => [...pages].sort((a, b) => b.priority - a.priority).map((p) => abs(p.path)));
  return new Response(urls.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
