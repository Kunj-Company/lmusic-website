import type { APIRoute } from 'astro';
import { site } from '@/data/site';
import { getPage } from '@/lib/routes';

export const GET: APIRoute = async () =>
  new Response(
    JSON.stringify({
      name: site.name,
      short_name: site.name,
      description: (await getPage('en', 'home')).data.description,
      start_url: '/',
      display: 'browser',
      background_color: '#fafaf9',
      theme_color: '#18181b',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } },
  );
