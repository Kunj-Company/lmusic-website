/** Home page demos. Everything is delegated from the document so it survives page transitions. */
import { curvePath, CURVE_W, CURVE_H } from '@/data/eq';

const w = window as any;
document.documentElement.classList.add('js');

// ---------- phone follows the active track ----------
document.addEventListener('lm:track', (e) => {
  const phone = document.querySelector<HTMLElement>('[data-phone]');
  if (!phone) return;
  const all = [...document.querySelectorAll<HTMLElement>('[data-track]')];
  const idx = Math.max(0, (e as CustomEvent).detail.index);
  const el = all[idx];
  if (!el) return;
  phone.style.setProperty('--accent', el.dataset.accent || '');
  phone.querySelector('[data-phone-title]')!.textContent = el.dataset.trackTitle || '';
  phone.querySelector('[data-phone-sub]')!.textContent = `${el.dataset.kicker} · track ${idx + 1}`;
  phone.querySelector('[data-phone-count]')!.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(all.length).padStart(2, '0')}`;
  const cover = el.querySelector('svg.cover');
  if (cover) phone.querySelector('[data-phone-art]')!.replaceChildren(cover.cloneNode(true));
});

// ---------- equalizer ----------
const eqRoot = () => document.querySelector<HTMLElement>('[data-eq]');
const eqInputs = () => [...(eqRoot()?.querySelectorAll<HTMLInputElement>('.band input') ?? [])];
const readGains = () => eqInputs().map((i) => Number(i.value));
let undo: number[][] = [];
let before: number[] | null = null;

function renderEq(gains: number[], bypass = false) {
  const root = eqRoot();
  if (!root) return;
  const d = curvePath(gains);
  root.querySelector('[data-eq-line]')?.setAttribute('d', d);
  root.querySelector('[data-eq-fill]')?.setAttribute('d', `${d}L${CURVE_W} ${CURVE_H}L0 ${CURVE_H}Z`);
  eqInputs().forEach((input, i) => {
    const out = input.parentElement!.querySelector('output')!;
    const v = gains[i];
    out.textContent = `${v > 0 ? '+' : ''}${Number.isInteger(v) ? v : v.toFixed(1)}`;
  });
  const key = gains.join(',');
  root.querySelectorAll<HTMLElement>('[data-eq-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.eqPreset === key)));
  const undoBtn = root.querySelector<HTMLButtonElement>('[data-eq-undo]');
  if (undoBtn) undoBtn.disabled = undo.length === 0;
  root.classList.toggle('bypassed', bypass);
  w.__lmEq = { gains };
  document.dispatchEvent(new CustomEvent('lm:eq', { detail: { gains, bypass } }));
}
function setGains(gains: number[]) {
  eqInputs().forEach((input, i) => (input.value = String(gains[i])));
  renderEq(gains);
}
function setBypass(on: boolean) {
  const btn = eqRoot()?.querySelector('[data-eq-compare]');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(on));
  renderEq(readGains(), on);
}

document.addEventListener('pointerdown', (e) => {
  const t = e.target as HTMLElement;
  if (t.matches?.('.band input')) before = readGains();
  if (t.closest?.('[data-eq-compare]')) setBypass(true);
});
for (const type of ['pointerup', 'pointercancel']) {
  document.addEventListener(type, () => {
    if (eqRoot()?.querySelector('[data-eq-compare][aria-pressed="true"]')) setBypass(false);
  });
}
document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (t.matches?.('.band input') && !before) before = readGains();
  if (t.closest?.('[data-eq-compare]') && (e.key === ' ' || e.key === 'Enter') && !e.repeat) setBypass(true);
});
document.addEventListener('keyup', (e) => {
  if ((e.target as HTMLElement).closest?.('[data-eq-compare]')) setBypass(false);
});
document.addEventListener('input', (e) => {
  if ((e.target as HTMLElement).matches?.('.band input')) renderEq(readGains());
});
document.addEventListener('change', (e) => {
  if (!(e.target as HTMLElement).matches?.('.band input')) return;
  if (before && before.join() !== readGains().join()) undo.push(before);
  before = null;
  renderEq(readGains());
});

// ---------- watch ----------
function watchStep(dir: number) {
  const watch = document.querySelector<HTMLElement>('[data-watch]');
  if (!watch) return;
  const items = [...watch.querySelectorAll('li')];
  const index = Math.min(items.length - 1, Math.max(0, Number(watch.dataset.index) + dir));
  if (index === Number(watch.dataset.index)) return;
  watch.dataset.index = String(index);
  watch.dataset.turn = String(Number(watch.dataset.turn || 0) + dir);
  watch.style.setProperty('--index', String(index));
  watch.style.setProperty('--turn', watch.dataset.turn);
  items.forEach((li, i) => li.classList.toggle('sel', i === index));
  const live = document.querySelector('[data-watch-live]');
  if (live) live.textContent = items[index].querySelector('b')?.textContent ?? '';
  try { navigator.vibrate?.(8); } catch {}
}
let drag: { angle: number; acc: number } | null = null;
const angleAt = (el: HTMLElement, e: PointerEvent) => {
  const r = el.getBoundingClientRect();
  return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
};
document.addEventListener('pointerdown', (e) => {
  const bezel = (e.target as HTMLElement).closest?.<HTMLElement>('[data-bezel]');
  if (!bezel) return;
  drag = { angle: angleAt(bezel, e), acc: 0 };
  bezel.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove', (e) => {
  const bezel = document.querySelector<HTMLElement>('[data-bezel]');
  if (!drag || !bezel) return;
  const a = angleAt(bezel, e);
  let delta = a - drag.angle;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  drag.angle = a;
  drag.acc += delta;
  while (Math.abs(drag.acc) >= 15) {
    const dir = Math.sign(drag.acc);
    watchStep(dir);
    drag.acc -= dir * 15;
  }
});
for (const type of ['pointerup', 'pointercancel']) document.addEventListener(type, () => (drag = null));
document.addEventListener('keydown', (e) => {
  if (!(e.target as HTMLElement).matches?.('[data-watch]')) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { watchStep(1); e.preventDefault(); }
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { watchStep(-1); e.preventDefault(); }
});

// ---------- clicks ----------
document.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('[data-eq-preset],[data-eq-undo],[data-autofill],[data-online],[data-layer],[data-watch-step]');
  if (!t) return;
  if (t.dataset.eqPreset) {
    undo.push(readGains());
    setGains(t.dataset.eqPreset.split(',').map(Number));
  } else if (t.matches('[data-eq-undo]')) {
    const prev = undo.pop();
    if (prev) setGains(prev);
  } else if (t.matches('[data-autofill]')) {
    const on = t.getAttribute('aria-pressed') !== 'true';
    t.setAttribute('aria-pressed', String(on));
    t.closest('[data-tags]')?.classList.toggle('filled', on);
  } else if (t.matches('[data-online]')) {
    const on = t.getAttribute('aria-pressed') !== 'true';
    t.setAttribute('aria-pressed', String(on));
    const card = t.closest('[data-stream]')!;
    card.classList.toggle('show-online', on);
    card.querySelector('[data-stream-note]')!.textContent = on
      ? 'Now the search also asks the online source you chose.'
      : 'Nothing has left the phone. Turn on Online to search further.';
  } else if (t.dataset.layer) {
    const on = t.getAttribute('aria-pressed') !== 'true';
    t.setAttribute('aria-pressed', String(on));
    w.__lmLayers = { ...(w.__lmLayers || {}), [t.dataset.layer]: on };
    document.dispatchEvent(new CustomEvent('lm:layer', { detail: { name: t.dataset.layer, on } }));
  } else if (t.dataset.watchStep) {
    watchStep(Number(t.dataset.watchStep));
  }
});

// ---------- lyrics follow the loop ----------
const BAR = (60 / 74) * 4;
let lyricTimer = 0;
function lyricTick() {
  const list = document.querySelector('[data-lyrics]');
  const t = w.lmusic?.elapsed?.() ?? -1;
  if (!list || t < 0) return;
  const lines = [...list.children];
  const on = Math.floor(t / BAR) % lines.length;
  lines.forEach((li, i) => li.classList.toggle('on', i === on));
}
document.addEventListener('lm:audio', (e) => {
  clearInterval(lyricTimer);
  if ((e as CustomEvent).detail.playing) lyricTimer = window.setInterval(lyricTick, 200);
});

// ---------- per-page setup ----------
document.addEventListener('astro:page-load', () => {
  if (!eqRoot()) return;
  undo = [];
  renderEq(readGains());
  const watch = document.querySelector<HTMLElement>('[data-watch]');
  if (watch) {
    const index = Number(watch.dataset.index);
    watch.style.setProperty('--index', String(index));
    watch.querySelectorAll('li').forEach((li, i) => li.classList.toggle('sel', i === index));
  }
});
