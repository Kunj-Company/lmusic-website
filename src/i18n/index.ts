import en from './en.json';
import { LOCALES, localeTag, longDateIn, placeholders, fill } from '@/data/facts.mjs';

export { LOCALES, localeTag, placeholders };
export type Locale = string;
export type Strings = typeof en;

const files = import.meta.glob<{ default: Record<string, unknown> }>('./*.json', { eager: true });

function merge<T>(base: T, over: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(over) && over.length === base.length ? base.map((b, i) => merge(b, over[i])) : base) as T;
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(base)) out[k] = merge(v, (over as Record<string, unknown> | undefined)?.[k]);
    return out as T;
  }
  return (typeof over === typeof base && over !== '' ? over : base) as T;
}

const cache = new Map<string, Strings>();
/** The strings for a language. Anything a language file lacks falls back to English. */
export function ui(locale: Locale): Strings {
  if (!cache.has(locale)) cache.set(locale, locale === 'en' ? en : merge(en, files[`./${locale}.json`]?.default));
  return cache.get(locale)!;
}

/** Path of a page in a language: lp('de', '/faq/') -> '/de/faq/'. */
export const lp = (locale: Locale, path: string) => (locale === 'en' ? path : `/${locale}${path}`);

/** Fills {{name}} placeholders with site facts and any extra values. */
export const tx = (locale: Locale, text: string, extra: Record<string, string | number> = {}) =>
  fill(text, { ...placeholders(locale), ...Object.fromEntries(Object.entries(extra).map(([k, v]) => [k, String(v)])) });

export const longDate = (date: Date | string, locale: Locale) =>
  longDateIn(typeof date === 'string' ? date : date.toISOString(), locale);

export const isTranslated = (locale: Locale) => locale === 'en' || Boolean(files[`./${locale}.json`]);
