/**
 * Consent notice and analytics loader.
 *
 * Visitors whose time zone is in Europe (EU, EEA, UK, Switzerland and neighbours) get an opt-in
 * notice: nothing loads until they choose Allow. Everywhere else analytics starts by default, with
 * no notice, and "Cookie settings" in the footer turns it off (owner's decision, 2026-12-04). The
 * choice is kept in localStorage ('lm-consent'). A Global Privacy Control signal counts as
 * "No thanks" everywhere until the visitor says otherwise. Pages change without a full reload (Astro's client router), so page
 * views are sent by hand on every 'astro:page-load' instead of by GA's history tracking.
 */
type Choice = 'granted' | 'denied';
interface Config { el: HTMLElement; ga: string; clarity: string; }

const KEY = 'lm-consent';
const w = window as any;
let loaded = false; // scripts injected
let active = false; // allowed to send right now

/** Opt-in is required where the visitor's clock says Europe. Unknown time zones count as Europe. */
const OPT_IN_ZONES = /^(Europe\/|Atlantic\/(Azores|Canary|Faroe|Faeroe|Madeira|Reykjavik)|Asia\/(Nicosia|Famagusta)|Arctic\/)/;
function needsOptIn(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return !tz || OPT_IN_ZONES.test(tz);
  } catch {
    return true;
  }
}

function config(): Config | null {
  const el = document.getElementById('consent');
  if (!el) return null;
  const hosts = (el.dataset.hosts || '').split(',').map((h) => h.trim()).filter(Boolean);
  if (!hosts.includes(location.hostname)) return null;
  return { el, ga: el.dataset.ga || '', clarity: el.dataset.clarity || '' };
}

function read(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'granted' || v === 'denied') return v;
  } catch {}
  return (navigator as any).globalPrivacyControl === true ? 'denied' : null;
}

function write(v: Choice) {
  try { localStorage.setItem(KEY, v); } catch {}
}

function inject(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

const lang = () => document.documentElement.lang || 'en';

function pageView() {
  if (!active) return;
  w.gtag?.('event', 'page_view', {
    page_location: location.href,
    page_path: location.pathname,
    page_title: document.title,
    content_group: lang(),
  });
  w.clarity?.('set', 'page_language', lang());
}

function load(c: Config) {
  if (loaded) {
    if (active) return;
    active = true;
    w.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    w.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    return pageView();
  }
  loaded = true;
  active = true;
  if (c.ga) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    w.gtag('js', new Date());
    w.gtag('config', c.ga, { send_page_view: false });
    inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(c.ga)}`);
  }
  if (c.clarity) {
    w.clarity = w.clarity || function clarity() { (w.clarity.q = w.clarity.q || []).push(arguments); };
    w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    inject(`https://www.clarity.ms/tag/${encodeURIComponent(c.clarity)}`);
  }
  pageView();
}

/** Stops both tools and removes their cookies. */
function revoke() {
  active = false;
  w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  w.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (!/^(_ga|_gid|_gat|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
  }
}

function show(c: Config, focus = false) {
  c.el.hidden = false;
  if (focus) c.el.querySelector<HTMLElement>('[data-consent="granted"]')?.focus();
}

const idle = (fn: () => void) => ('requestIdleCallback' in window ? w.requestIdleCallback(fn, { timeout: 3000 }) : setTimeout(fn, 1500));

function init() {
  const c = config();
  if (!c) return;
  if (loaded) return pageView();
  const choice = read();
  if (choice === 'granted' || (!choice && !needsOptIn())) idle(() => load(c));
  else if (!choice) show(c);
}

/** Sends a named event to whichever tools are running. Does nothing while analytics is off. */
function track(name: string, params: Record<string, string | number> = {}) {
  if (!active) return;
  w.gtag?.('event', name, { page_language: lang(), ...params });
  w.clarity?.('event', name);
}

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const choice = t.closest<HTMLElement>('[data-consent]');
  if (choice) {
    const c = config();
    if (!c) return;
    const v = choice.dataset.consent as Choice;
    write(v);
    c.el.hidden = true;
    if (v === 'granted') load(c);
    else if (active) revoke();
    return;
  }
  if (t.closest('[data-consent-open]')) {
    const c = config();
    if (c) show(c, true);
    return;
  }
  const download = t.closest<HTMLAnchorElement>('a[data-download]');
  if (download) {
    const file = download.href.split('/').pop() || '';
    track('download_apk', { file_name: file, version: /v([\d.]+)\//.exec(download.href)?.[1] ?? '', link_url: download.href });
    return;
  }
  const preset = t.closest<HTMLElement>('[data-eq-preset]');
  if (preset) return track('eq_preset', { preset: preset.textContent?.trim() || '' });
  const language = t.closest<HTMLAnchorElement>('.langs a[hreflang]');
  if (language) return track('language_switch', { from: lang(), to: language.getAttribute('hreflang') || '' });
});

document.addEventListener('lm:audio', (e) => {
  if ((e as CustomEvent).detail?.playing) track('lofi_play', { page_path: location.pathname });
});

document.addEventListener('astro:page-load', init);
