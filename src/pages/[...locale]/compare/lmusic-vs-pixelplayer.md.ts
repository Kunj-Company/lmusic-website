import type { APIRoute } from 'astro';
import { getPage, localePaths } from '@/lib/routes';
import { mdResponse, pageMd } from '@/lib/markdown';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) =>
  mdResponse(pageMd(props.locale, '/compare/lmusic-vs-pixelplayer/', await getPage(props.locale, 'compare')));
