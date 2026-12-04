// Checks the built site before it ships. Run by `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { facts, LOCALES } from '../src/data/facts.mjs';

const dist = path.resolve('dist');
const SITE = facts.url;
const problems = [];
const add = (file, text) => problems.push(`${file}: ${text}`);

// Names of streaming services must never appear anywhere on the site.
const BANNED = /you\s?tube|yt\s?music|ytmusic|googlevideo|jio|saa?vn|savan|spotify|netease|qq\s?music|qqmusic|telegram|jellyfin|navidrome|subsonic|deezer|tidal|soundcloud|apple music|gaana|wynk/i;
const WIDE = new Set(['ko', 'zh-Hans']);
const TAGS = new Map(LOCALES.map((l) => [l.tag, l.code]));
const decode = (s) => s?.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.prerender') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
})(dist);
const rel = (f) => path.relative(dist, f);
const ANALYTICS_TOOLS = /google analytics|\bclarity\b|microsoft|\bgtag\b|tag manager|vercel/i;

for (const file of files.filter((f) => /\.(md|txt)$/.test(f))) {
  const hit = fs.readFileSync(file, 'utf8').match(ANALYTICS_TOOLS);
  if (hit) add(rel(file), `names a tool or service the site runs on ("${hit[0]}")`);
}

for (const file of files.filter((f) => /\.(html|txt|xml|md|json|webmanifest|js|css)$/.test(f))) {
  const text = fs.readFileSync(file, 'utf8');
  const hit = text.match(BANNED);
  if (hit) add(rel(file), `names a streaming service ("${hit[0]}") near "…${text.slice(Math.max(0, hit.index - 40), hit.index + 40).replace(/\s+/g, ' ')}…"`);
}
for (const file of files) if (BANNED.test(path.basename(file))) add(rel(file), 'file name names a streaming service');

const pages = files.filter((f) => f.endsWith('.html'));
const known = new Set(files.map((f) => '/' + rel(f).replace(/index\.html$/, '')));
const titles = new Map();
const descriptions = new Map();
const alternates = new Map(); // url -> Map(hreflang -> href)
const ENGLISH = /\b(the|and|with|your|you|that|this|from|is|are|of|for|when|which|have|has)\b/gi;

for (const file of pages) {
  const name = rel(file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = name === '404.html';
  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1]);
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1]);
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const url = SITE + '/' + name.replace(/index\.html$/, '');
  const wide = WIDE.has(lang);
  if (!lang || !TAGS.has(lang)) add(name, `unknown or missing <html lang> (${lang})`);
  if (!title) add(name, 'no <title>');
  else if (!is404) {
    const [lo, hi] = wide ? [12, 60] : [30, 60];
    if (title.length < lo || title.length > hi) add(name, `title is ${title.length} characters (${lo} to ${hi}): "${title}"`);
  }
  if (!desc) add(name, 'no meta description');
  else if (!is404) {
    const [lo, hi] = wide ? [50, 110] : [120, 160];
    if (desc.length < lo || desc.length > hi) add(name, `description is ${desc.length} characters (${lo} to ${hi})`);
  }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) add(name, 'needs exactly one <h1>');
  // Visible text only: the phone drawing keeps a {{n}} template in an attribute for its script.
  const visible = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  const raw = visible.match(/\{\{\w+\}\}/);
  if (raw) add(name, `unfilled placeholder ${raw[0]}`);
  // The site never names the analytics tools or its host (owner's decision, 2026-12-04).
  const tool = visible.match(ANALYTICS_TOOLS);
  if (tool) add(name, `names a tool or service the site runs on ("${tool[0]}")`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) add(name, '<img> without alt');
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    if (m[1].startsWith('/_astro/')) continue;
    if (!known.has(m[1])) add(name, `broken internal link ${m[1]}`);
  }
  if (is404) continue;

  if (canonical !== url) add(name, `canonical is ${canonical}, expected ${url}`);
  if (titles.has(title)) add(name, `same title as ${titles.get(title)}`);
  if (descriptions.has(desc)) add(name, `same description as ${descriptions.get(desc)}`);
  titles.set(title, name);
  descriptions.set(desc, name);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) add(name, 'no structured data');
  for (const b of blocks) {
    try {
      const data = JSON.parse(b[1]);
      for (const node of data['@graph'] ?? []) if (node.inLanguage && node.inLanguage !== lang) add(name, `structured data says ${node.inLanguage}, page is ${lang}`);
    } catch { add(name, 'structured data is not valid JSON'); }
  }

  const links = new Map([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
  alternates.set(url, links);
  if (links.get(lang) !== url) add(name, `hreflang "${lang}" must point at the page itself`);
  if (!links.has('x-default')) add(name, 'no x-default hreflang');

  // A translated page must not carry English sentences.
  if (lang !== 'en') {
    const main = decode((html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '').replace(/<(script|style|code|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));
    const words = main.split(/\s+/);
    for (let i = 0; i + 12 <= words.length; i++) {
      const window = words.slice(i, i + 12).join(' ');
      if ((window.match(ENGLISH) || []).length >= 5) { add(name, `English text in a ${lang} page: "${window}"`); break; }
    }
  }
}

// hreflang must be reciprocal: every page a page points at must point back with the same set.
for (const [url, links] of alternates) {
  const mine = [...links].map(([k, v]) => `${k}=${v}`).sort().join('|');
  for (const [tag, href] of links) {
    const other = alternates.get(href);
    if (!other) { add(url.replace(SITE, ''), `hreflang ${tag} points at ${href}, which is not a built page`); continue; }
    if ([...other].map(([k, v]) => `${k}=${v}`).sort().join('|') !== mine) add(url.replace(SITE, ''), `hreflang set differs from ${href}`);
  }
}

// The sitemap must list every indexable page, and nothing else.
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const url of alternates.keys()) if (!listed.has(url)) add(url.replace(SITE, ''), 'not in sitemap.xml');
for (const url of listed) if (!alternates.has(url)) add('sitemap.xml', `lists ${url}, which was not built`);
for (const needed of ['robots.txt', 'llms.txt', 'llms-full.txt', 'sitemap-index.xml', 'rss.xml', 'urls.txt', '404.html']) {
  if (!fs.existsSync(path.join(dist, needed))) add(needed, 'missing');
}

if (problems.length) {
  console.error(`\nSite check failed (${problems.length}):\n` + problems.slice(0, 80).map((p) => '  - ' + p).join('\n') + (problems.length > 80 ? `\n  … and ${problems.length - 80} more` : '') + '\n');
  process.exit(1);
}
const langs = new Set([...alternates.values()].flatMap((l) => [...l.keys()]).filter((k) => k !== 'x-default'));
console.log(`Site check passed: ${alternates.size} pages in ${langs.size} language(s), all in the sitemap, hreflang reciprocal, no streaming service named.`);
