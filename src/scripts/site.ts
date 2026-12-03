/**
 * The page player: the bar at the bottom treats the page as an album.
 * Sections are tracks, scrolling is seeking, and Play starts a lofi loop made with Web Audio.
 */
interface Track { el: HTMLElement; title: string; accent?: string; }

let tracks: Track[] = [];
let active = -1;
let playing = false;
let audio: typeof import('./audio') | undefined;
let ticking = false;

const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const mini = () => document.getElementById('mini');

function collect() {
  const marked = [...document.querySelectorAll<HTMLElement>('[data-track]')];
  const els = marked.length ? marked : [...document.querySelectorAll<HTMLElement>('main h2[id]')];
  tracks = els.map((el) => ({
    el,
    title: el.dataset.trackTitle || el.textContent?.trim() || '',
    accent: el.dataset.accent,
  }));
  active = -1;
}

function setActive(i: number, force = false) {
  if (i === active && !force) return;
  active = i;
  const m = mini();
  if (!m) return;
  const t = tracks[i];
  // Only the player bar is recoloured. Changing a variable on the root would restyle the whole page.
  m.style.setProperty('--accent', t?.accent || document.body.dataset.accent || '#c2410c');
  const title = $('[data-mini-title]', m);
  const count = $('[data-mini-count]', m);
  if (title) title.textContent = t ? t.title : document.querySelector('h1')?.textContent?.trim() || 'LMusic';
  if (count) count.textContent = t && tracks.length > 1 ? `${String(i + 1).padStart(2, '0')} / ${String(tracks.length).padStart(2, '0')}` : '';
  const art = $('[data-mini-art]', m);
  const cover = t?.el.querySelector('svg.cover') || document.querySelector('main svg.cover');
  if (art) art.replaceChildren(...(cover ? [cover.cloneNode(true)] : []));
  document.dispatchEvent(new CustomEvent('lm:track', { detail: { index: i, track: t } }));
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    // read layout first, then write
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const line = innerHeight * 0.45;
    let idx = -1;
    for (let i = 0; i < tracks.length; i++) {
      if (tracks[i].el.getBoundingClientRect().top <= line) idx = i;
      else break;
    }
    const value = p.toFixed(4);
    document.querySelectorAll<HTMLElement>('.seek').forEach((s) => s.style.setProperty('--p', value));
    setActive(idx);
  });
}

function jump(dir: 1 | -1) {
  const target = tracks[active + dir];
  if (target) {
    target.el.scrollIntoView({ block: 'start' });
    return;
  }
  const href = dir === 1 ? document.body.dataset.next : document.body.dataset.prev;
  if (href) location.assign(href);
  else if (dir === -1) scrollTo({ top: 0 });
}

function reflectPlaying() {
  document.documentElement.classList.toggle('is-playing', playing);
  document.querySelectorAll<HTMLElement>('[data-audio-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(playing)));
}

async function toggleAudio(force?: boolean) {
  const want = force ?? !playing;
  if (want === playing) return;
  try {
    audio ??= await import('./audio');
    if (want) await audio.start();
    else audio.stop();
    playing = want;
  } catch {
    playing = false;
  }
  reflectPlaying();
  document.dispatchEvent(new CustomEvent('lm:audio', { detail: { playing } }));
}

declare global {
  interface Window { lmusic?: { toggle: typeof toggleAudio; elapsed: () => number; playing: () => boolean } }
}
window.lmusic = {
  toggle: toggleAudio,
  elapsed: () => (audio && playing ? audio.elapsed() : -1),
  playing: () => playing,
};

document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-audio-toggle],[data-mini-prev],[data-mini-next],[data-theme-toggle]');
  if (!el) return;
  if (el.matches('[data-audio-toggle]')) toggleAudio();
  else if (el.matches('[data-mini-prev]')) jump(-1);
  else if (el.matches('[data-mini-next]')) jump(1);
  else if (el.matches('[data-theme-toggle]')) {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('lm-theme', next); } catch {}
  }
});

addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
document.addEventListener('astro:page-load', () => {
  collect();
  reflectPlaying();
  setActive(-1, true); // refresh title and art for the new page
  onScroll();
});
