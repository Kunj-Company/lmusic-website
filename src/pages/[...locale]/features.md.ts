import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { getFeatures, getPage, localePaths } from '@/lib/routes';
import { mdResponse, pageMd } from '@/lib/markdown';
import { ui, lp } from '@/i18n';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) => {
  const locale = props.locale as string;
  const features = await getFeatures(locale);
  return mdResponse(pageMd(locale, '/features/', await getPage(locale, 'features'), [
    features.map((f) => `## ${f.data.short}\n\n${f.data.answer}\n\n${f.data.facts.map((x) => `- **${x.label}:** ${x.value}`).join('\n')}\n\n${ui(locale).md.fullPage}: ${abs(lp(locale, `/features/${f.slug}/`))}`).join('\n\n'),
  ]));
};
