import type { APIRoute } from 'astro';
import { faqGroups } from '@/data/faq';
import { getFeatures, PAGE_DATES } from '@/lib/routes';
import { mdResponse, faqMd, footerMd } from '@/lib/markdown';

export const GET: APIRoute = async () => {
  const features = await getFeatures();
  return mdResponse([
    '# LMusic: frequently asked questions',
    ...faqGroups.map((g) => `## ${g.title}\n\n${faqMd(g.items)}`),
    ...features.map((f) => `## ${f.data.short}\n\n${faqMd(f.data.faqs)}`),
    footerMd('/faq/', PAGE_DATES.faq),
  ].join('\n\n'));
};
