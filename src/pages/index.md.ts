import type { APIRoute } from 'astro';
import { site, abs } from '@/data/site';
import { homeFaqs } from '@/data/faq';
import { getFeatures, PAGE_DATES } from '@/lib/routes';
import { mdResponse, faqMd, footerMd, downloadLine } from '@/lib/markdown';

export const GET: APIRoute = async () => {
  const features = await getFeatures();
  return mdResponse([
    `# ${site.name}: ${site.tagline}`,
    `> ${site.definition}`,
    downloadLine(),
    `- **Price:** Free, no ads\n- **Licence:** MIT, open source\n- **Phone:** ${site.minAndroid} and newer\n- **Watch:** ${site.minWear} and newer\n- **Maker:** ${site.author.name}, ${site.org.name}`,
    `## What LMusic does`,
    features.map((f) => `### ${f.data.track}. ${f.data.short}\n\n${f.data.answer}\n\n${f.data.points.map((p) => `- ${p}`).join('\n')}\n\nMore: ${abs(`/features/${f.id}/`)}`).join('\n\n'),
    `## Quick answers`,
    faqMd(homeFaqs),
    footerMd('/', PAGE_DATES.home),
  ].join('\n\n'));
};
