/**
 * A small lofi loop generated with Web Audio, run through a ten-band equalizer.
 * Nothing is downloaded: chords, bass, drums, melody and texture are all synthesised.
 */
import { EQ_FREQS, EQ_Q } from '@/data/eq';

const BPM = 74;
const STEP = 60 / BPM / 4; // one sixteenth note
const BARS = 4;
const STEPS = BARS * 16;

const CHORDS = [
  [53, 57, 60, 64], // Fmaj7
  [52, 55, 59, 62], // Em7
  [50, 53, 57, 60], // Dm7
  [48, 52, 55, 59], // Cmaj7
];
const BASS = [41, 40, 38, 36];
const SCALE = [69, 72, 74, 76, 79, 81];
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

let ctx: AudioContext | undefined;
let bus: GainNode, wet: GainNode, dry: GainNode, master: GainNode, delayIn: GainNode;
let filters: BiquadFilterNode[] = [];
let noise: AudioBuffer;
const layers: Record<string, GainNode> = {};
let timer = 0;
let step = 0;
let nextTime = 0;
let startedAt = 0;
let seed = 7;

const state = {
  gains: (window as any).__lmEq?.gains as number[] | undefined,
  bypass: false,
  layers: { drums: true, crackle: true, rain: false, melody: true, ...((window as any).__lmLayers || {}) } as Record<string, boolean>,
};

const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

function build() {
  ctx = new AudioContext({ latencyHint: 'interactive' });
  const c = ctx;
  bus = c.createGain();
  bus.gain.value = 0.7; // preamp headroom, so boosts do not clip
  wet = c.createGain();
  dry = c.createGain();
  dry.gain.value = 0;
  const limiter = c.createDynamicsCompressor();
  limiter.threshold.value = -6;
  limiter.knee.value = 4;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.15;
  master = c.createGain();
  master.gain.value = 0;

  filters = EQ_FREQS.map((f, i) => {
    const b = c.createBiquadFilter();
    b.type = 'peaking';
    b.frequency.value = f;
    b.Q.value = EQ_Q;
    b.gain.value = state.gains?.[i] ?? 0;
    return b;
  });
  let node: AudioNode = bus;
  for (const f of filters) {
    node.connect(f);
    node = f;
  }
  node.connect(wet);
  bus.connect(dry);
  wet.connect(limiter);
  dry.connect(limiter);
  limiter.connect(master);
  master.connect(c.destination);

  // one shared noise buffer for drums and texture
  noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  // melody echo
  delayIn = c.createGain();
  const delay = c.createDelay(1);
  delay.delayTime.value = STEP * 3;
  const fb = c.createGain();
  fb.gain.value = 0.32;
  delayIn.connect(bus);
  delayIn.connect(delay);
  delay.connect(fb);
  fb.connect(delay);
  delay.connect(bus);

  for (const name of ['drums', 'melody']) {
    const g = c.createGain();
    g.gain.value = state.layers[name] ? 1 : 0;
    g.connect(name === 'melody' ? delayIn : bus);
    layers[name] = g;
  }

  // vinyl crackle: sparse clicks on a loop
  const crackleBuf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const cd = crackleBuf.getChannelData(0);
  for (let i = 0; i < cd.length; i++) cd[i] = Math.random() < 0.0007 ? (Math.random() * 2 - 1) * 0.9 : (Math.random() * 2 - 1) * 0.012;
  layers.crackle = loopLayer(crackleBuf, 'highpass', 1200, 0.5, 0.5, state.layers.crackle);
  layers.rain = loopLayer(noise, 'bandpass', 2600, 0.35, 0.11, state.layers.rain);
}

function loopLayer(buffer: AudioBuffer, type: BiquadFilterType, freq: number, q: number, level: number, on: boolean) {
  const c = ctx!;
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const level_ = c.createGain();
  level_.gain.value = level;
  const g = c.createGain();
  g.gain.value = on ? 1 : 0;
  src.connect(f).connect(level_).connect(g).connect(bus);
  src.start();
  return g;
}

function tone(type: OscillatorType, freq: number, t: number, dur: number, level: number, out: AudioNode, attack = 0.01, detune = 0) {
  const c = ctx!;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.value = freq;
  o.detune.value = detune;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(level, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function hit(t: number, type: BiquadFilterType, freq: number, dur: number, level: number) {
  const c = ctx!;
  const src = c.createBufferSource();
  src.buffer = noise;
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(level, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(layers.drums);
  src.start(t, rand() * 1.5, dur + 0.05);
}

function kick(t: number, level: number) {
  const c = ctx!;
  const o = c.createOscillator();
  o.frequency.setValueAtTime(130, t);
  o.frequency.exponentialRampToValueAtTime(44, t + 0.13);
  const g = c.createGain();
  g.gain.setValueAtTime(level, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
  o.connect(g).connect(layers.drums);
  o.start(t);
  o.stop(t + 0.36);
}

let pad: BiquadFilterNode | undefined;
function schedule(s: number, t: number) {
  const c = ctx!;
  const bar = Math.floor(s / 16);
  const pos = s % 16;
  if (!pad) {
    pad = c.createBiquadFilter();
    pad.type = 'lowpass';
    pad.frequency.value = 1300;
    pad.Q.value = 0.6;
    pad.connect(bus);
  }
  if (pos === 0) {
    if (s === 0) seed = 7; // the melody repeats every loop, so lyrics stay in step
    const len = STEP * 16;
    for (const n of CHORDS[bar]) {
      tone('triangle', hz(n), t, len, 0.085, pad, 0.12);
      tone('sawtooth', hz(n), t, len, 0.022, pad, 0.2, 9);
    }
  }
  if (pos === 0 || pos === 10) {
    tone('sine', hz(BASS[bar]), t, STEP * 5, 0.5, bus, 0.015);
    tone('triangle', hz(BASS[bar] + 12), t, STEP * 3, 0.06, bus, 0.015);
  }
  if (pos === 0 || pos === 10) kick(t, 0.85);
  if (pos === 7) kick(t, 0.35);
  if (pos === 4 || pos === 12) {
    hit(t, 'bandpass', 1900, 0.16, 0.34);
    hit(t, 'highpass', 5200, 0.07, 0.1);
  }
  if (pos % 2 === 0) {
    const swing = pos % 4 === 2 ? STEP * 0.36 : 0;
    hit(t + swing, 'highpass', 8200, 0.045, pos % 4 === 0 ? 0.09 : 0.055);
  }
  if (pos % 2 === 0 && rand() < 0.42) {
    const n = SCALE[Math.floor(rand() * SCALE.length)];
    tone('sine', hz(n), t, STEP * 3.5, 0.075, layers.melody, 0.02);
    tone('triangle', hz(n), t, STEP * 2, 0.03, layers.melody, 0.02);
  }
}

function tick() {
  if (!ctx) return;
  while (nextTime < ctx.currentTime + 0.14) {
    schedule(step, nextTime);
    nextTime += STEP;
    step = (step + 1) % STEPS;
  }
}

export async function start() {
  if (!ctx) build();
  const c = ctx!;
  await c.resume();
  step = 0;
  nextTime = c.currentTime + 0.08;
  startedAt = nextTime;
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setTargetAtTime(0.9, c.currentTime, 0.08);
  clearInterval(timer);
  timer = window.setInterval(tick, 25);
  tick();
}

export function stop() {
  if (!ctx) return;
  clearInterval(timer);
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
  const c = ctx;
  setTimeout(() => {
    if (!timerRunning()) c.suspend();
  }, 400);
}
const timerRunning = () => document.documentElement.classList.contains('is-playing');

/** Seconds since playback started, or -1 when stopped. */
export const elapsed = () => (ctx ? Math.max(0, ctx.currentTime - startedAt) : -1);
export const LOOP_SECONDS = STEPS * STEP;

function applyEq() {
  if (!ctx) return;
  const t = ctx.currentTime;
  filters.forEach((f, i) => f.gain.setTargetAtTime(state.gains?.[i] ?? 0, t, 0.02));
  wet.gain.setTargetAtTime(state.bypass ? 0 : 1, t, 0.015);
  dry.gain.setTargetAtTime(state.bypass ? 1 : 0, t, 0.015);
}

document.addEventListener('lm:eq', (e) => {
  const d = (e as CustomEvent).detail;
  if (d.gains) state.gains = d.gains;
  if (typeof d.bypass === 'boolean') state.bypass = d.bypass;
  applyEq();
});
document.addEventListener('lm:layer', (e) => {
  const { name, on } = (e as CustomEvent).detail;
  state.layers[name] = on;
  if (ctx && layers[name]) layers[name].gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.05);
});
