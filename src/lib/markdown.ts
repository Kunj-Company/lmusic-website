import { site, abs, apkUrl, apkMegabytes } from '@/data/site';
import type { QA } from '@/data/faq';

/** Markdown copies of pages, for AI systems and anyone who prefers plain text. */
export const mdResponse = (body: string) =>
  new Response(body.trim() + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

export const absLinks = (md: string) => md.replace(/\]\((\/[^)]*)\)/g, (_, p) => `](${abs(p)})`);

export const faqMd = (items: QA[]) => items.map((i) => `### ${i.q}\n\n${i.a}`).join('\n\n');

export const footerMd = (path: string, updated: Date) =>
  `---\n\nSource: ${abs(path)}\nLast updated: ${updated.toISOString().slice(0, 10)}\nLMusic ${site.version} · ${site.url}`;

export const downloadLine = () =>
  `Download: ${apkUrl} (version ${site.version}, ${apkMegabytes} MB, ${site.minAndroid} or newer, free)`;

export function featureMd(f: { id: string; body?: string; data: any }) {
  const d = f.data;
  return [
    `# ${d.title}`,
    `> ${d.answer}`,
    d.facts.map((x: any) => `- **${x.label}:** ${x.value}`).join('\n'),
    absLinks(f.body ?? ''),
    `## Questions about ${d.short.toLowerCase()}`,
    faqMd(d.faqs),
    footerMd(`/features/${f.id}/`, d.updated),
  ].join('\n\n');
}

export function guideMd(g: { id: string; body?: string; data: any }) {
  const d = g.data;
  const parts = [
    `# ${d.title}`,
    `> ${d.answer}`,
    `Time: about ${d.minutes} minutes.`,
    `## What you need\n\n${d.needs.map((n: string) => `- ${n}`).join('\n')}`,
    `## Steps\n\n${d.steps.map((s: any, i: number) => `${i + 1}. **${s.name}.** ${s.text}`).join('\n')}`,
    absLinks(g.body ?? ''),
  ];
  if (d.faqs.length) parts.push(`## Common questions`, faqMd(d.faqs));
  parts.push(footerMd(`/guides/${g.id}/`, d.updated));
  return parts.join('\n\n');
}
