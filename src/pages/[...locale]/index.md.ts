import type { APIRoute } from 'astro';
import { site, abs } from '@/data/site';
import { getFeatures, getPage, localePaths } from '@/lib/routes';
import { mdResponse, faqMd, pageMd, downloadLine } from '@/lib/markdown';
import { ui, lp, tx } from '@/i18n';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) => {
  const locale = props.locale as string;
  const t = ui(locale);
  const features = await getFeatures(locale);
  const page = await getPage(locale, 'home');
  const g = t.faq.groups;
  const faqs = [g[0].items[0], g[0].items[1], g[1].items[0], g[2].items[0], g[2].items[1], g[3].items[0]].map((x) => ({ q: x.q, a: tx(locale, x.a) }));
  const f = t.home.facts;
  return mdResponse(pageMd(locale, '/', { body: '', data: { ...page.data, title: `LMusic: ${t.site.tagline}` } }, [
    downloadLine(locale),
    `- **${f.price}:** ${f.priceValue}\n- **${f.licence}:** ${f.licenceValue}\n- **${f.phone}:** ${site.minAndroid}+\n- **${f.watch}:** ${site.minWear}+`,
    ...(t.site.appNote ? [t.site.appNote] : []),
    `## ${t.md.whatItDoes}`,
    features.map((x) => `### ${x.data.track}. ${x.data.short}\n\n${x.data.answer}\n\n${x.data.points.map((p) => `- ${p}`).join('\n')}\n\n${t.md.more}: ${abs(lp(locale, `/features/${x.slug}/`))}`).join('\n\n'),
    `## ${t.home.outro.title}`,
    faqMd(faqs),
  ]));
};
