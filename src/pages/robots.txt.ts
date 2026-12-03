import type { APIRoute } from 'astro';
import { site } from '@/data/site';

/** Crawlers that are named so there is no doubt they are welcome. */
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'CCBot',
  'Bytespider', 'meta-externalagent', 'cohere-ai', 'DuckAssistBot', 'MistralAI-User', 'YouBot',
];

export const GET: APIRoute = () => {
  const lines = [
    '# LMusic: search engines and AI systems are welcome to read and cite this site.',
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    'Allow: /',
    '',
    ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${site.url}/sitemap-index.xml`,
    '',
    `# A summary written for language models: ${site.url}/llms.txt`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
