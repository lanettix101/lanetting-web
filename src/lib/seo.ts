import type { Lang } from '../data/seoData';
import { SITE_URL, contactInfo } from '../data/contactInfo';

export type PageKind =
  | 'home'
  | 'page'
  | 'service'
  | 'project'
  | 'legal'
  | 'not-found';

export interface DocumentMeta {
  title: string;
  metaDescription: string;
  path: string;
  lang?: Lang;
  keywords?: string;
  noindex?: boolean;
  nofollow?: boolean;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  kind?: PageKind;
  subject?: {
    name: string;
    description: string;
  };
  breadcrumbs?: Array<{ name: string; path: string }>;
}

export interface ResolvedMetadata {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  keywords?: string;
  lang: Lang;
  locale: string;
  ogType: 'website' | 'article';
  ogSiteName: string;
  ogImage: string;
  ogImageType: string;
  ogImageWidth: number;
  ogImageHeight: number;
  structuredData: Record<string, unknown> | null;
}

export const DEFAULT_OG_IMAGE = 'thumbnail.webp';
export const DEFAULT_OG_WIDTH = 900;
export const DEFAULT_OG_HEIGHT = 1124;

const PERSON_DESCRIPTION =
  'Full-stack software engineer and automation specialist building modern web applications and custom solutions using React, TypeScript, Node.js, Python, and cloud technologies.';

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Eng. Luis A. Lanetti R.',
  alternateName: 'Eng. Luis Lanetti',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/${DEFAULT_OG_IMAGE}`,
  email: `mailto:${contactInfo.email}`,
  jobTitle: 'Full-Stack Software Engineer',
  description: PERSON_DESCRIPTION,
  knowsAbout: [
    'Fullstack Development',
    'Web Development',
    'Software Engineering',
    'React',
    'TypeScript',
    'Node.js',
    'Automation',
    'Technical SEO',
    'AI Pipelines',
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: contactInfo.countryCode,
  },
  sameAs: [
    contactInfo.social.github,
    contactInfo.social.linkedin,
    'https://www.upwork.com/freelancers/~01eee7a32f933b7192',
    'https://www.workana.com/freelancer/792227c4dfc8973ca689e30178d2899d',
    'https://contra.com/luis_antonio_lanetti_kl77nmhr',
    'https://legiit.com/lanetting',
    contactInfo.social.instagram,
    contactInfo.social.telegram,
  ],
} as const;

const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Luis Antonio Lanetti R. — Full-Stack Software Engineer',
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
} as const;

function absoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}/${value.replace(/^\/+/, '')}`;
}

function imageType(value: string): string {
  const clean = value.split('?')[0].toLowerCase();
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
  if (clean.endsWith('.svg')) return 'image/svg+xml';
  if (clean.endsWith('.gif')) return 'image/gif';
  return 'image/webp';
}

function pageType(kind: PageKind | undefined): 'website' | 'article' {
  return kind === 'project' ? 'article' : 'website';
}

function collectionPageType(kind: PageKind | undefined): string {
  if (kind === 'home') return 'ProfilePage';
  if (kind === 'project') return 'WebPage';
  if (kind === 'page') return 'CollectionPage';
  return 'WebPage';
}

function buildBreadcrumbs(
  breadcrumbs: Array<{ name: string; path: string }> | undefined,
): Record<string, unknown> | null {
  if (!breadcrumbs || breadcrumbs.length === 0) return null;

  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(breadcrumbs[breadcrumbs.length - 1].path)}#breadcrumb`,
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

function buildStructuredData(
  resolved: Omit<ResolvedMetadata, 'structuredData'>,
  meta: DocumentMeta,
): Record<string, unknown> | null {
  if (meta.noindex || meta.kind === 'not-found') return null;

  const graph: Record<string, unknown>[] = [];
  const pageId = `${resolved.canonical}#webpage`;
  const kind = meta.kind ?? 'page';

  if (kind === 'home') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': pageId,
      url: resolved.canonical,
      name: resolved.title,
      description: resolved.description,
      inLanguage: resolved.lang,
      isPartOf: { '@id': WEBSITE_ID },
      primaryImageOfPage: { '@id': PERSON_ID },
      mainEntity: { '@id': PERSON_ID },
      image: resolved.ogImage,
    });
    graph.push({ ...websiteNode, inLanguage: resolved.lang });
    graph.push(personNode);
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  const webPage: Record<string, unknown> = {
    '@type': collectionPageType(kind),
    '@id': pageId,
    url: resolved.canonical,
    name: resolved.title,
    description: resolved.description,
    inLanguage: resolved.lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    image: resolved.ogImage,
  };

  if (kind === 'service' && meta.subject) {
    const serviceId = `${resolved.canonical}#service`;
    webPage.mainEntity = { '@id': serviceId };
    graph.push(webPage, {
      '@type': 'Service',
      '@id': serviceId,
      name: meta.subject.name,
      description: meta.subject.description,
      provider: { '@id': PERSON_ID },
    });
  } else if (kind === 'project' && meta.subject) {
    const projectId = `${resolved.canonical}#project`;
    webPage.mainEntity = { '@id': projectId };
    graph.push(webPage, {
      '@type': 'CreativeWork',
      '@id': projectId,
      name: meta.subject.name,
      description: meta.subject.description,
      url: resolved.canonical,
      image: resolved.ogImage,
      creator: { '@id': PERSON_ID },
    });
  } else {
    graph.push(webPage);
  }

  const breadcrumb = buildBreadcrumbs(meta.breadcrumbs);
  if (breadcrumb) graph.push(breadcrumb);

  graph.push({ ...websiteNode, inLanguage: resolved.lang });
  graph.push(personNode);

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function resolveDocumentMeta(meta: DocumentMeta): ResolvedMetadata {
  const lang = meta.lang ?? 'en';
  const trimmedTitle = meta.title.trim();
  const fullTitle = trimmedTitle.includes(contactInfo.shortName)
    ? trimmedTitle
    : `${trimmedTitle} | ${contactInfo.shortName}`;
  const canonical = `${SITE_URL}${meta.path.startsWith('/') ? meta.path : `/${meta.path}`}`;
  const ogImage = absoluteUrl(meta.ogImage ?? DEFAULT_OG_IMAGE);

  const base = {
    title: fullTitle,
    description: meta.metaDescription.trim(),
    canonical,
    robots: [
      meta.noindex ? 'noindex' : 'index',
      meta.nofollow ? 'nofollow' : 'follow',
    ].join(', '),
    keywords: meta.keywords,
    lang,
    locale: lang === 'es' ? 'es_VE' : 'en_US',
    ogType: pageType(meta.kind),
    ogSiteName: contactInfo.shortName,
    ogImage,
    ogImageType: imageType(ogImage),
    ogImageWidth: meta.ogImageWidth ?? DEFAULT_OG_WIDTH,
    ogImageHeight: meta.ogImageHeight ?? DEFAULT_OG_HEIGHT,
  } satisfies Omit<ResolvedMetadata, 'structuredData'>;

  return {
    ...base,
    structuredData: buildStructuredData(base, meta),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function metaTag(attribute: 'name' | 'property', key: string, content: string): string {
  return `  <meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
}

function jsonLdScript(value: Record<string, unknown>): string {
  const json = JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
  return `  <script type="application/ld+json">\n${json}\n  </script>`;
}

export function renderSeoHead(meta: DocumentMeta): string {
  const resolved = resolveDocumentMeta(meta);
  const lines = [
    `  <title>${escapeHtml(resolved.title)}</title>`,
    '  <meta name="google" content="notranslate" />',
    metaTag('name', 'description', resolved.description),
    metaTag('name', 'author', 'Eng. Luis Antonio Lanetti R.'),
  ];

  if (resolved.keywords) lines.push(metaTag('name', 'keywords', resolved.keywords));

  lines.push(
    metaTag('name', 'robots', resolved.robots),
    `  <link rel="canonical" href="${escapeHtml(resolved.canonical)}" />`,
    metaTag('property', 'og:type', resolved.ogType),
    metaTag('property', 'og:site_name', resolved.ogSiteName),
    metaTag('property', 'og:url', resolved.canonical),
    metaTag('property', 'og:title', resolved.title),
    metaTag('property', 'og:description', resolved.description),
    metaTag('property', 'og:locale', resolved.locale),
    metaTag('property', 'og:image', resolved.ogImage),
    metaTag('property', 'og:image:type', resolved.ogImageType),
    metaTag('property', 'og:image:width', String(resolved.ogImageWidth)),
    metaTag('property', 'og:image:height', String(resolved.ogImageHeight)),
    metaTag('name', 'twitter:card', 'summary_large_image'),
    metaTag('name', 'twitter:title', resolved.title),
    metaTag('name', 'twitter:description', resolved.description),
    metaTag('name', 'twitter:url', resolved.canonical),
    metaTag('name', 'twitter:image', resolved.ogImage),
    '  <meta name="google-site-verification" content="JLFq9atdpOpg9HwuB4Iuy0urJrsKYyckUqQd9E-iFRs" />',
  );

  if (resolved.structuredData) {
    lines.push(jsonLdScript(resolved.structuredData));
  }

  return `<!-- seo:start -->\n${lines.join('\n')}\n<!-- seo:end -->`;
}
