// Checks the built site before it ships. Run by `npm run build`.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const SITE = 'https://lmusic.kunj.company';
const problems = [];

// Names of streaming services must never appear anywhere on the site.
const BANNED = /you\s?tube|yt\s?music|ytmusic|googlevideo|jio|saa?vn|savan|spotify|netease|qq\s?music|qqmusic|telegram|jellyfin|navidrome|subsonic|deezer|tidal|soundcloud|apple music|gaana|wynk/i;

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
})(dist);

const textual = files.filter((f) => /\.(html|txt|xml|md|json|webmanifest|js|css)$/.test(f));
for (const file of textual) {
  const text = fs.readFileSync(file, 'utf8');
  const hit = text.match(BANNED);
  if (hit) {
    const at = text.slice(Math.max(0, hit.index - 40), hit.index + 40).replace(/\s+/g, ' ');
    problems.push(`${path.relative(dist, file)}: names a streaming service ("${hit[0]}") near "…${at}…"`);
  }
}
for (const file of files) {
  if (BANNED.test(path.basename(file))) problems.push(`${path.relative(dist, file)}: file name names a streaming service`);
}

// Every HTML page needs the basics that search and answer engines read.
const pages = files.filter((f) => f.endsWith('.html'));
const titles = new Map();
const descriptions = new Map();
const known = new Set(files.map((f) => '/' + path.relative(dist, f).replace(/index\.html$/, '')));
for (const file of pages) {
  const rel = path.relative(dist, file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!title) problems.push(`${rel}: no <title>`);
  else if (!is404 && (title.length < 30 || title.length > 60)) problems.push(`${rel}: title is ${title.length} characters (30 to 60): "${title}"`);
  if (!desc) problems.push(`${rel}: no meta description`);
  else if (!is404 && (desc.length < 120 || desc.length > 160)) problems.push(`${rel}: description is ${desc.length} characters (120 to 160)`);
  if (!canonical?.startsWith(SITE)) problems.push(`${rel}: canonical is missing or not on ${SITE}`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${rel}: needs exactly one <h1>`);
  if (!is404) {
    if (titles.has(title)) problems.push(`${rel}: same title as ${titles.get(title)}`);
    if (descriptions.has(desc)) problems.push(`${rel}: same description as ${descriptions.get(desc)}`);
    titles.set(title, rel);
    descriptions.set(desc, rel);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (!blocks.length) problems.push(`${rel}: no structured data`);
    for (const b of blocks) {
      try { JSON.parse(b[1]); } catch { problems.push(`${rel}: structured data is not valid JSON`); }
    }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) problems.push(`${rel}: <img> without alt`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const href = m[1];
    if (href.startsWith('/_astro/')) continue;
    if (!known.has(href)) problems.push(`${rel}: broken internal link ${href}`);
  }
}

// The sitemap must list every indexable page, and nothing else.
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !u.includes('/og/')));
for (const file of pages) {
  const rel = path.relative(dist, file);
  if (rel === '404.html') continue;
  const url = SITE + '/' + rel.replace(/index\.html$/, '');
  if (!listed.has(url)) problems.push(`${rel}: not in sitemap.xml`);
}
for (const url of listed) {
  const file = path.join(dist, url.replace(SITE, ''), 'index.html');
  if (!fs.existsSync(file)) problems.push(`sitemap.xml lists ${url}, which was not built`);
}
for (const needed of ['robots.txt', 'llms.txt', 'llms-full.txt', 'sitemap-index.xml', 'rss.xml', 'urls.txt']) {
  if (!fs.existsSync(path.join(dist, needed))) problems.push(`${needed} is missing`);
}

if (problems.length) {
  console.error(`\nSite check failed (${problems.length}):\n` + problems.map((p) => '  - ' + p).join('\n') + '\n');
  process.exit(1);
}
console.log(`Site check passed: ${pages.length} pages, ${listed.size} URLs in the sitemap, no streaming service named.`);
