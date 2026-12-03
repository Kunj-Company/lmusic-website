import type { APIRoute } from 'astro';
import { compareRows, compareFaqs } from '@/data/compare';
import { PAGE_DATES } from '@/lib/routes';
import { mdResponse, faqMd, footerMd } from '@/lib/markdown';

export const GET: APIRoute = () =>
  mdResponse([
    '# LMusic vs PixelPlayer',
    '> LMusic is built on PixelPlayer, an open-source Android music player by theovilardo and contributors, starting from its last MIT-licensed version (12 May 2026). LMusic keeps PixelPlayer\'s player and adds its own equalizer, a deeper tag editor with autofill, lifetime listening stats, Spaces, a standalone Wear OS app and the Yuyu design.',
    'The PixelPlayer column describes the version LMusic was built from. PixelPlayer has carried on as its own project since.',
    `| Area | PixelPlayer (the version LMusic started from) | LMusic 1.5 |\n|---|---|---|\n${compareRows.map((r) => `| ${r.area} | ${r.pixel} | ${r.lmusic} |`).join('\n')}`,
    '## Questions',
    faqMd(compareFaqs),
    footerMd('/compare/lmusic-vs-pixelplayer/', PAGE_DATES.compare),
  ].join('\n\n'));
