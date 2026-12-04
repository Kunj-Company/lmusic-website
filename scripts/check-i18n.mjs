// Checks that a translation has the same shape as English.
//   node scripts/check-i18n.mjs            every language that has files
//   node scripts/check-i18n.mjs de fr      only these
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'yaml';
import { LOCALES, facts } from '../src/data/facts.mjs';

const COLLECTIONS = ['features', 'guides', 'changelog', 'pages'];
const FIXED = { features: ['track', 'accent', 'art', 'published', 'updated'], guides: ['time', 'minutes', 'related', 'published', 'updated'], changelog: ['version', 'date'], pages: ['updated'] };
const BANNED = /you\s?tube|yt\s?music|ytmusic|googlevideo|jio|saa?vn|savan|spotify|netease|qq\s?music|qqmusic|telegram|jellyfin|navidrome|subsonic|deezer|tidal|soundcloud|apple music|gaana|wynk/i;
const WIDE = new Set(['ko', 'zh']); // scripts where one character carries more than a letter does
const KEEP = ['LMusic', 'PixelPlayer', 'Wear OS', 'Android', 'MusicBrainz', 'LRCLIB', 'GitHub', 'MIT'];

const read = (p) => fs.readFileSync(p, 'utf8');
const placeholders = (s) => [...String(s).matchAll(/\{\{\w+\}\}/g)].map((m) => m[0]).sort().join(' ');
const tags = (s) => [...String(s).matchAll(/<\/?[a-z][^>]*>/g)].map((m) => m[0].replace(/href="[^"]*"/, (h) => h)).sort().join(' ');

function frontmatter(file) {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(read(file));
  if (!m) throw new Error('no front matter');
  return { data: yaml.parse(m[1]), body: m[2] };
}

function compare(en, tr, where, out, locale) {
  if (Array.isArray(en)) {
    if (!Array.isArray(tr) || tr.length !== en.length) return out.push(`${where}: needs a list of ${en.length} items`);
    return en.forEach((v, i) => compare(v, tr[i], `${where}[${i}]`, out, locale));
  }
  if (en && typeof en === 'object' && !(en instanceof Date)) {
    if (!tr || typeof tr !== 'object') return out.push(`${where}: missing`);
    for (const k of Object.keys(en)) compare(en[k], tr[k], where ? `${where}.${k}` : k, out, locale);
    for (const k of Object.keys(tr)) if (!(k in en)) out.push(`${where}.${k}: key does not exist in English`);
    return;
  }
  if (typeof en === 'string') {
    if (typeof tr !== 'string' || (!tr.trim() && en.trim())) return out.push(`${where}: missing or empty`);
    if (placeholders(en) !== placeholders(tr)) out.push(`${where}: placeholders differ (English has "${placeholders(en)}", this has "${placeholders(tr)}")`);
    if (tags(en) !== tags(tr)) out.push(`${where}: HTML tags or links differ from English`);
    if (BANNED.test(tr)) out.push(`${where}: names a streaming service`);
    if (en === tr && en.length > 40 && !/^https?:/.test(en)) out.push(`${where}: still in English`);
    return;
  }
  if (String(en) !== String(tr)) out.push(`${where}: must stay ${JSON.stringify(en)}`);
}

function bodyShape(md) {
  const lines = md.split('\n');
  return {
    h2: lines.filter((l) => /^## /.test(l)).length,
    h3: lines.filter((l) => /^### /.test(l)).length,
    tableRows: lines.filter((l) => /^\|/.test(l)).length,
    bullets: lines.filter((l) => /^\s*[-*] /.test(l)).length,
    numbered: lines.filter((l) => /^\s*\d+\. /.test(l)).length,
    links: [...md.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]).sort().join(' '),
    code: [...md.matchAll(/`[^`\n]+`/g)].map((m) => m[0]).sort().join(' '),
    placeholders: placeholders(md),
  };
}

function lengths(locale, collection, slug, data, out, where) {
  const wide = WIDE.has(locale);
  const title = data.seoTitle ?? data.title;
  if (collection !== 'changelog') {
    const isHome = collection === 'pages' && slug === 'home';
    const full = String(title).replace(/\{\{version\}\}/g, facts.version).length + (isHome ? 0 : ' | LMusic'.length);
    const [lo, hi] = wide ? [12, 60] : [30, 60];
    if (full < lo || full > hi) out.push(`${where}: the page title is ${full} characters with " | LMusic" added; it must be ${lo} to ${hi}. Shorten or lengthen ${data.seoTitle ? 'seoTitle' : 'title'}`);
    const d = String(data.description).replace(/\{\{version\}\}/g, facts.version).length;
    const [dl, dh] = wide ? [50, 110] : [120, 160];
    if (d < dl || d > dh) out.push(`${where}: description is ${d} characters; it must be ${dl} to ${dh}`);
  }
}

const asked = process.argv.slice(2);
const codes = LOCALES.map((l) => l.code).filter((c) => c !== 'en' && (asked.length ? asked.includes(c) : fs.existsSync(`src/i18n/${c}.json`)));
let failed = false;
for (const locale of codes) {
  const out = [];
  const jsonPath = `src/i18n/${locale}.json`;
  if (!fs.existsSync(jsonPath)) out.push(`${jsonPath}: missing`);
  else {
    let tr;
    try { tr = JSON.parse(read(jsonPath)); } catch (e) { out.push(`${jsonPath}: not valid JSON (${e.message})`); }
    if (tr) {
      const en = JSON.parse(read('src/i18n/en.json'));
      compare(en, tr, '', out.map ? out : out, locale);
      if (!tr.site?.appNote?.trim()) out.push('site.appNote: must say that the app is only partly translated into this language');
      for (const word of KEEP) if (JSON.stringify(en).includes(word) && !JSON.stringify(tr).includes(word)) out.push(`${jsonPath}: the name "${word}" must be kept as it is`);
    }
  }
  const titles = new Map();
  const descriptions = new Map();
  for (const collection of COLLECTIONS) {
    const dir = `src/content/${collection}`;
    for (const file of fs.readdirSync(`${dir}/en`).filter((f) => f.endsWith('.md'))) {
      const where = `${dir}/${locale}/${file}`;
      if (!fs.existsSync(where)) { out.push(`${where}: missing`); continue; }
      let en, tr;
      try { en = frontmatter(`${dir}/en/${file}`); tr = frontmatter(where); } catch (e) { out.push(`${where}: ${e.message}`); continue; }
      const before = out.length;
      const fixed = Object.fromEntries(FIXED[collection].map((k) => [k, en.data[k]]));
      const enText = { ...en.data }, trText = { ...tr.data };
      for (const k of FIXED[collection]) {
        if (JSON.stringify(tr.data[k]) !== JSON.stringify(fixed[k])) out.push(`${where}: "${k}" must stay exactly as in English`);
        delete enText[k]; delete trText[k];
      }
      compare(enText, trText, where, out, locale);
      const a = bodyShape(en.body), b = bodyShape(tr.body);
      for (const k of Object.keys(a)) if (a[k] !== b[k]) out.push(`${where}: body ${k} differ from English (English: ${JSON.stringify(a[k]).slice(0, 160)}; this: ${JSON.stringify(b[k]).slice(0, 160)})`);
      if (BANNED.test(tr.body)) out.push(`${where}: names a streaming service`);
      if (en.body.trim().length > 200 && en.body === tr.body) out.push(`${where}: body is still in English`);
      lengths(locale, collection, file.replace('.md', ''), tr.data, out, where);
      if (collection !== 'changelog') {
        const t = tr.data.seoTitle ?? tr.data.title, d = tr.data.description;
        if (titles.has(t)) out.push(`${where}: same title as ${titles.get(t)}`);
        if (descriptions.has(d)) out.push(`${where}: same description as ${descriptions.get(d)}`);
        titles.set(t, file); descriptions.set(d, file);
      }
      void before;
    }
  }
  if (out.length) {
    failed = true;
    console.error(`\n${locale}: ${out.length} problem(s)\n` + out.map((p) => '  - ' + p).join('\n'));
  } else console.log(`${locale}: translation matches English (shape, placeholders, links, lengths).`);
}
if (!codes.length) console.log('No translations found.');
process.exit(failed ? 1 : 0);
