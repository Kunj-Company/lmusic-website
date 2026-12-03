import type { APIRoute } from 'astro';
import { getFeatures, getPage, localePaths } from '@/lib/routes';
import { mdResponse, faqMd, pageMd } from '@/lib/markdown';
import { ui, tx } from '@/i18n';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) => {
  const locale = props.locale as string;
  const features = await getFeatures(locale);
  return mdResponse(pageMd(locale, '/faq/', await getPage(locale, 'faq'), [
    ...ui(locale).faq.groups.map((g) => `## ${g.title}\n\n${faqMd(g.items.map((x) => ({ q: x.q, a: tx(locale, x.a) })))}`),
    ...features.map((f) => `## ${f.data.short}\n\n${faqMd(f.data.faqs)}`),
  ]));
};
