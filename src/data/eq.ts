/** The graphic equalizer's 10-band layout and a few presets, with the same values the app ships. */
export const EQ_FREQS = Array.from({ length: 10 }, (_, i) => 31.25 * 2 ** i);
export const EQ_Q = 1.414;
export const EQ_LABELS = ['31', '63', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'];

export const EQ_PRESETS: { id: string; name: string; gains: number[] }[] = [
  { id: 'flat', name: 'Flat', gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { id: 'bass_boost', name: 'Bass boost', gains: [5, 5, 4, 2, 0, 0, 0, 0, 0, 0] },
  { id: 'vocal', name: 'Vocal', gains: [-2, -2, -1, 0, 2, 3, 3, 2, 1, 0] },
  { id: 'rock', name: 'Rock', gains: [4, 3, 2, 0, -1, -1, 1, 2, 3, 4] },
  { id: 'electronic', name: 'Electronic', gains: [4, 4, 2, 0, -2, 1, 0, 1, 3, 4] },
  { id: 'small_speakers', name: 'Small speakers', gains: [-6, -2, 2, 3, 1, 0, 0, 1, 2, 1] },
  { id: 'late_night', name: 'Late night', gains: [-3, -2, 0, 1, 2, 2, 2, 1, 0, -1] },
];

/** Gain in dB of one peaking filter at frequency f (RBJ biquad, 48 kHz). */
export function peakDb(f: number, f0: number, gainDb: number, q = EQ_Q, fs = 48000): number {
  if (gainDb === 0) return 0;
  const A = 10 ** (gainDb / 40);
  const w0 = (2 * Math.PI * f0) / fs;
  const alpha = Math.sin(w0) / (2 * q);
  const cosw0 = Math.cos(w0);
  const b0 = 1 + alpha * A, b1 = -2 * cosw0, b2 = 1 - alpha * A;
  const a0 = 1 + alpha / A, a1 = -2 * cosw0, a2 = 1 - alpha / A;
  const w = (2 * Math.PI * f) / fs;
  const c1 = Math.cos(w), c2 = Math.cos(2 * w), s1 = Math.sin(w), s2 = Math.sin(2 * w);
  const nr = b0 + b1 * c1 + b2 * c2, ni = -(b1 * s1 + b2 * s2);
  const dr = a0 + a1 * c1 + a2 * c2, di = -(a1 * s1 + a2 * s2);
  return 10 * Math.log10((nr * nr + ni * ni) / (dr * dr + di * di));
}

export const CURVE_W = 600;
export const CURVE_H = 180;
const F_MIN = 20, F_MAX = 20000, DB_RANGE = 10;

/** SVG path for the combined response of the ten bands. */
export function curvePath(gains: number[], points = 96): string {
  let d = '';
  for (let i = 0; i <= points; i++) {
    const t = i / points;
    const f = F_MIN * (F_MAX / F_MIN) ** t;
    let db = 0;
    for (let b = 0; b < EQ_FREQS.length; b++) db += peakDb(f, EQ_FREQS[b], gains[b] ?? 0);
    const x = t * CURVE_W;
    const y = CURVE_H / 2 - (Math.max(-DB_RANGE, Math.min(DB_RANGE, db)) / DB_RANGE) * (CURVE_H / 2 - 6);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}
