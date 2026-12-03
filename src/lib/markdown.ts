import { site, abs } from '@/data/site';
import { lp, tx, ui, type Locale } from '@/i18n';
import type { QA } from '@/lib/schema';

/** Markdown copies of pages, for AI systems and anyone who prefers plain text. */
export const mdResponse = (body: string) =>
  new Response(body.trim() + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

/** Fills placeholders and turns internal links into full links in the page's language. */
export const mdBody = (locale: Locale, md: string) =>
  tx(locale, md).replace(/\]\((\/[^)]*)\)/g, (_, p) => `](${abs(/\.[a-z0-9]+$/i.test(p.split('#')[0]) ? p : lp(locale, p))})`);

export const faqMd = (items: QA[]) => items.map((i) => `### ${i.q}\n\n${i.a}`).join('\n\n');

export const footerMd = (locale: Locale, path: string, updated: Date) => {
  const t = ui(locale).md;
  return `---\n\n${t.source}: ${abs(lp(locale, path))}\n${t.updated}: ${updated.toISOString().slice(0, 10)}\nLMusic ${site.version} · ${site.url}`;
};

export const downloadLine = (locale: Locale) =>
  tx(locale, `${ui(locale).md.download}: {{apkUrl}} (${site.version}, {{apkMb}} MB, {{minAndroid}}+)`);

export function featureMd(locale: Locale, f: { slug: string; body: string; data: any }) {
  const d = f.data;
  const t = ui(locale);
  return [
    `# ${d.title}`,
    `> ${d.answer}`,
    d.facts.map((x: any) => `- **${x.label}:** ${x.value}`).join('\n'),
    mdBody(locale, f.body),
    `## ${tx(locale, t.doc.questionsAbout, { name: d.short })}`,
    faqMd(d.faqs),
    footerMd(locale, `/features/${f.slug}/`, d.updated),
  ].join('\n\n');
}

export function guideMd(locale: Locale, g: { slug: string; body: string; data: any }) {
  const d = g.data;
  const t = ui(locale);
  const parts = [
    `# ${d.title}`,
    `> ${d.answer}`,
    tx(locale, t.md.time, { n: d.minutes }),
    `## ${t.doc.whatYouNeed}\n\n${d.needs.map((n: string) => `- ${n}`).join('\n')}`,
    `## ${t.doc.steps}\n\n${d.steps.map((s: any, i: number) => `${i + 1}. **${s.name}.** ${s.text}`).join('\n')}`,
    mdBody(locale, g.body),
  ];
  if (d.faqs.length) parts.push(`## ${t.doc.commonQuestions}`, faqMd(d.faqs));
  parts.push(footerMd(locale, `/guides/${g.slug}/`, d.updated));
  return parts.join('\n\n');
}

/** A one-off page (download, compare, FAQ intro and so on) as Markdown. */
export function pageMd(locale: Locale, key: string, p: { body: string; data: any }, extra: string[] = []) {
  const d = p.data;
  const parts = [`# ${tx(locale, d.title).replace(/<[^>]+>/g, '')}`];
  if (d.answer) parts.push(`> ${tx(locale, d.answer)}`);
  parts.push(...extra);
  if (p.body.trim()) parts.push(mdBody(locale, p.body));
  if (d.faqs?.length) parts.push(`## ${ui(locale).doc.questions}`, faqMd(d.faqs));
  parts.push(footerMd(locale, key, d.updated));
  return parts.filter(Boolean).join('\n\n');
}
