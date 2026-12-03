import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '@/data/site';

/** `/features/equalizer/` -> `features/equalizer`; `/` -> `home`. Other languages are prefixed: `de/features/equalizer`. */
export function ogSlugFor(key: string, locale = 'en'): string {
  const parts = key.split('/').filter(Boolean);
  const slug = !parts.length ? 'home' : parts[0] === 'compare' ? 'compare' : parts.join('/');
  return locale === 'en' ? slug : `${locale}/${slug}`;
}

const font = (pkg: string, file: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
let fonts: any[] | undefined;
let icon: string | undefined;

type Node = { type: string; props: Record<string, any> };
const h = (type: string, style: Record<string, any>, children?: any): Node => ({ type, props: { style, children } });

export async function ogImage(o: { title: string; kicker: string; accent: string; footer: string }): Promise<Buffer> {
  fonts ??= [
    { name: 'Bricolage', data: font('bricolage-grotesque', 'bricolage-grotesque-latin-800-normal.woff'), weight: 800, style: 'normal' },
    { name: 'Figtree', data: font('figtree', 'figtree-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Figtree', data: font('figtree', 'figtree-latin-600-normal.woff'), weight: 600, style: 'normal' },
  ];
  icon ??= `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), 'public/icon-192.png')).toString('base64')}`;
  const size = o.title.length > 52 ? 54 : o.title.length > 34 ? 64 : 84;
  const ring = (d: number, opacity: number): Node =>
    h('div', { position: 'absolute', right: 150 - d / 2, top: 315 - d / 2, width: d, height: d, borderRadius: d, border: '14px solid #fafaf9', opacity });

  const tree = h('div', { width: 1200, height: 630, display: 'flex', background: '#111113', color: '#fafaf9', fontFamily: 'Figtree', position: 'relative' }, [
    h('div', { position: 'absolute', right: 0, top: 0, width: 400, height: 630, background: o.accent, display: 'flex' }),
    ring(560, 0.18), ring(400, 0.32), ring(250, 0.55), ring(110, 0.9),
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 0 64px 72px', width: 740, height: 630 }, [
      h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
        { type: 'img', props: { src: icon, width: 60, height: 60, style: { borderRadius: 16 } } },
        h('div', { fontFamily: 'Bricolage', fontSize: 40, letterSpacing: -1.5 }, site.name),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 22 }, [
        h('div', { display: o.kicker ? 'flex' : 'none', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 600, letterSpacing: 2.5, textTransform: 'uppercase', color: '#d4d4d8' }, [
          h('div', { width: 18, height: 18, borderRadius: 5, background: o.accent }),
          o.kicker,
        ]),
        h('div', { fontFamily: 'Bricolage', fontSize: size, lineHeight: 1.04, letterSpacing: -size * 0.04, maxWidth: 640 }, o.title),
      ]),
      h('div', { fontSize: 24, color: '#a1a1aa', fontWeight: 500 }, [site.url.replace('https://', ''), o.footer].filter(Boolean).join(' · ')),
    ]),
  ]);
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: fonts as any });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
}
