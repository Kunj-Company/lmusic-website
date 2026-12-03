import { site, abs, apkUrl } from '@/data/site';
import { lp, ui, localeTag, type Locale } from '@/i18n';
import { getPage } from '@/lib/routes';

export interface QA { q: string; a: string; }

const ORG_ID = `${site.url}/#organization`;
const PERSON_ID = `${site.url}/#author`;

/** Structured-data builders for one language. */
export async function schemaFor(locale: Locale) {
  const t = ui(locale);
  const lang = localeTag(locale);
  const home = await getPage(locale, 'home');
  const HOME = abs(lp(locale, '/'));
  const SITE_ID = `${HOME}#website`;
  const APP_ID = `${HOME}#app`;
  const url = (path: string) => abs(lp(locale, path));

  const organization = () => ({
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.org.name,
    url: site.org.url,
    logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
    sameAs: [site.org.github],
  });
  const person = () => ({
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.author.name,
    alternateName: site.author.alias,
    url: site.author.url,
    sameAs: [site.author.url],
    worksFor: { '@id': ORG_ID },
  });
  const website = () => ({
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: HOME,
    name: site.name,
    description: home.data.description,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
  });
  const app = () => ({
    '@type': ['SoftwareApplication', 'MobileApplication'],
    '@id': APP_ID,
    name: site.name,
    description: home.data.answer,
    url: HOME,
    image: abs('/icon-512.png'),
    applicationCategory: 'MultimediaApplication',
    applicationSubCategory: t.schema.category,
    operatingSystem: t.schema.os,
    softwareVersion: site.version,
    datePublished: site.firstReleaseDate,
    dateModified: site.versionDate,
    downloadUrl: apkUrl,
    installUrl: url('/download/'),
    fileSize: `${Math.round(site.apkBytes / 1e6)} MB`,
    releaseNotes: url('/changelog/'),
    license: 'https://opensource.org/license/mit',
    isAccessibleForFree: true,
    inLanguage: lang,
    keywords: t.schema.keywords,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    sameAs: [site.repo],
    featureList: t.schema.features,
  });
  const breadcrumbs = (trail: { name: string; path: string }[]) => ({
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: url(x.path) })),
  });
  const faqPage = (items: QA[], path: string) => ({
    '@type': 'FAQPage',
    '@id': `${url(path)}#faq`,
    inLanguage: lang,
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  });
  const webPage = (o: { path: string; title: string; description: string; modified: Date; type?: string; speakable?: string[] }) => ({
    '@type': o.type ?? 'WebPage',
    '@id': `${url(o.path)}#webpage`,
    url: url(o.path),
    name: o.title,
    description: o.description,
    inLanguage: lang,
    dateModified: o.modified.toISOString(),
    isPartOf: { '@id': SITE_ID },
    about: { '@id': APP_ID },
    ...(o.speakable ? { speakable: { '@type': 'SpeakableSpecification', cssSelector: o.speakable } } : {}),
  });
  const article = (o: { path: string; title: string; description: string; published: Date; modified: Date; image: string }) => ({
    '@type': 'TechArticle',
    '@id': `${url(o.path)}#article`,
    headline: o.title,
    description: o.description,
    image: abs(o.image),
    datePublished: o.published.toISOString(),
    dateModified: o.modified.toISOString(),
    inLanguage: lang,
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': `${url(o.path)}#webpage` },
    about: { '@id': APP_ID },
  });
  const howTo = (o: { path: string; name: string; description: string; totalTime: string; needs: string[]; steps: { name: string; text: string }[] }) => ({
    '@type': 'HowTo',
    '@id': `${url(o.path)}#howto`,
    name: o.name,
    description: o.description,
    totalTime: o.totalTime,
    inLanguage: lang,
    supply: o.needs.map((n) => ({ '@type': 'HowToSupply', name: n })),
    step: o.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text, url: `${url(o.path)}#step-${i + 1}` })),
  });
  const itemList = (name: string, items: { name: string; path: string }[]) => ({
    '@type': 'ItemList',
    name,
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: url(x.path) })),
  });
  /** Builds the page's graph. The publisher, author and site nodes are always included, so every @id reference resolves. */
  const graph = (...nodes: object[]) => {
    const all = [...nodes, organization(), person(), website()] as { '@id'?: string }[];
    const seen = new Set<string>();
    return {
      '@context': 'https://schema.org',
      '@graph': all.filter((n) => {
        if (!n['@id']) return true;
        if (seen.has(n['@id'])) return false;
        seen.add(n['@id']);
        return true;
      }),
    };
  };
  return { organization, person, website, app, breadcrumbs, faqPage, webPage, article, howTo, itemList, graph };
}
