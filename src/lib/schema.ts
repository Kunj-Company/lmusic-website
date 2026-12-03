import { site, abs, apkUrl } from '@/data/site';
import type { QA } from '@/data/faq';

const ORG_ID = `${site.url}/#organization`;
const PERSON_ID = `${site.url}/#author`;
const SITE_ID = `${site.url}/#website`;
const APP_ID = `${site.url}/#app`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.org.name,
  url: site.org.url,
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
  sameAs: [site.org.github],
});

export const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: site.author.name,
  alternateName: site.author.alias,
  url: site.author.url,
  sameAs: [site.author.url],
  worksFor: { '@id': ORG_ID },
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${site.url}/`,
  name: site.name,
  description: site.description,
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
});

export const app = () => ({
  '@type': ['SoftwareApplication', 'MobileApplication'],
  '@id': APP_ID,
  name: site.name,
  description: site.definition,
  url: `${site.url}/`,
  image: abs('/icon-512.png'),
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Music player',
  operatingSystem: 'Android 13 or newer, Wear OS 2 or newer',
  softwareVersion: site.version,
  datePublished: site.firstReleaseDate,
  dateModified: site.versionDate,
  downloadUrl: apkUrl,
  installUrl: abs('/download/'),
  fileSize: `${Math.round(site.apkBytes / 1e6)} MB`,
  releaseNotes: abs('/changelog/'),
  license: 'https://opensource.org/license/mit',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORG_ID },
  sameAs: [site.repo],
  featureList: [
    'Offline playback of local audio files',
    'Built-in equalizer with graphic and parametric modes',
    'Time-synced lyrics',
    'Tag editor that writes into the file',
    'Listening statistics and recaps',
    'Wear OS companion app that works without the phone',
    'Backups with stats matching on a new phone',
    'Home-screen widgets, Android Auto and Chromecast',
  ],
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: abs(t.path),
  })),
});

export const faqPage = (items: QA[], path: string) => ({
  '@type': 'FAQPage',
  '@id': `${abs(path)}#faq`,
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

export const webPage = (o: { path: string; title: string; description: string; modified: Date; type?: string; speakable?: string[] }) => ({
  '@type': o.type ?? 'WebPage',
  '@id': `${abs(o.path)}#webpage`,
  url: abs(o.path),
  name: o.title,
  description: o.description,
  inLanguage: 'en',
  dateModified: o.modified.toISOString(),
  isPartOf: { '@id': SITE_ID },
  about: { '@id': APP_ID },
  ...(o.speakable ? { speakable: { '@type': 'SpeakableSpecification', cssSelector: o.speakable } } : {}),
});

export const article = (o: { path: string; title: string; description: string; published: Date; modified: Date; image: string }) => ({
  '@type': 'TechArticle',
  '@id': `${abs(o.path)}#article`,
  headline: o.title,
  description: o.description,
  image: abs(o.image),
  datePublished: o.published.toISOString(),
  dateModified: o.modified.toISOString(),
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORG_ID },
  mainEntityOfPage: { '@id': `${abs(o.path)}#webpage` },
  about: { '@id': APP_ID },
});

export const howTo = (o: { path: string; name: string; description: string; totalTime: string; needs: string[]; steps: { name: string; text: string }[] }) => ({
  '@type': 'HowTo',
  '@id': `${abs(o.path)}#howto`,
  name: o.name,
  description: o.description,
  totalTime: o.totalTime,
  supply: o.needs.map((n) => ({ '@type': 'HowToSupply', name: n })),
  step: o.steps.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.name,
    text: s.text,
    url: `${abs(o.path)}#step-${i + 1}`,
  })),
});

/** Builds the page's graph. The publisher, author and site nodes are always included, so every @id reference resolves. */
export const graph = (...nodes: object[]) => {
  const all = [...nodes, organization(), person(), website()] as { '@id'?: string }[];
  const seen = new Set<string>();
  const unique = all.filter((n) => {
    if (!n['@id']) return true;
    if (seen.has(n['@id'])) return false;
    seen.add(n['@id']);
    return true;
  });
  return { '@context': 'https://schema.org', '@graph': unique };
};
