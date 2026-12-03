import type { APIRoute } from 'astro';
import { getChangelog, getPage, localePaths } from '@/lib/routes';
import { mdResponse, pageMd } from '@/lib/markdown';
import { tx } from '@/i18n';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) => {
  const locale = props.locale as string;
  const releases = await getChangelog(locale);
  const page = await getPage(locale, 'changelog');
  const data = { ...page.data, answer: tx(locale, page.data.answer, { releaseCount: releases.length }) };
  return mdResponse(pageMd(locale, '/changelog/', { body: '', data }, releases.map((r) => `## ${r.data.version} (${r.data.date.toISOString().slice(0, 10)}): ${r.data.title}\n\n${r.data.summary}\n\n${r.body}`)));
};
