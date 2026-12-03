import type { APIRoute } from 'astro';
import { getChangelog } from '@/lib/routes';
import { mdResponse, footerMd } from '@/lib/markdown';

export const GET: APIRoute = async () => {
  const releases = await getChangelog();
  return mdResponse([
    '# LMusic changelog',
    ...releases.map((r) => `## ${r.data.version} (${r.data.date.toISOString().slice(0, 10)}): ${r.data.title}\n\n${r.data.summary}\n\n${r.body ?? ''}`),
    footerMd('/changelog/', releases[0].data.date),
  ].join('\n\n'));
};
