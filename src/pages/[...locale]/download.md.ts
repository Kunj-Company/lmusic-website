import type { APIRoute } from 'astro';
import { getPage, localePaths } from '@/lib/routes';
import { mdResponse, faqMd, pageMd, downloadLine } from '@/lib/markdown';
import { ui, tx } from '@/i18n';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) => {
  const locale = props.locale as string;
  const t = ui(locale);
  const page = await getPage(locale, 'download');
  const faqs = t.faq.groups[1].items.map((x) => ({ q: x.q, a: tx(locale, x.a) }));
  const withFaq = { body: `${page.body}\n\n## ${t.download.faqTitle}\n\n${faqMd(faqs)}`, data: page.data };
  return mdResponse(pageMd(locale, '/download/', withFaq, [downloadLine(locale), `SHA-256: \`{{sha256}}\``.replace('{{sha256}}', tx(locale, '{{sha256}}'))]));
};
