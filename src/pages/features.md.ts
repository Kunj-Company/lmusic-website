import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { getFeatures } from '@/lib/routes';
import { mdResponse, footerMd } from '@/lib/markdown';

export const GET: APIRoute = async () => {
  const features = await getFeatures();
  const updated = new Date(Math.max(...features.map((f) => f.data.updated.getTime())));
  return mdResponse([
    '# LMusic features',
    '> LMusic is an offline-first music player for Android and Wear OS. These are its main features.',
    features.map((f) => `## ${f.data.short}\n\n${f.data.answer}\n\n${f.data.facts.map((x) => `- **${x.label}:** ${x.value}`).join('\n')}\n\nFull page: ${abs(`/features/${f.id}/`)}`).join('\n\n'),
    footerMd('/features/', updated),
  ].join('\n\n'));
};
