import type { Lang } from '../data/seoData';
import { SEO_STATIC_ROUTES } from '../data/seoData';
import { portfolioTranslations } from '../i18n/portfolioTranslations';
import { translations } from '../i18n/translations';
import type { DocumentMeta } from './seo';

export interface PrerenderRoute {
  path: string;
  htmlFile: string;
  markdownFile?: string;
  documentMeta: DocumentMeta;
}

function staticEntry(path: string) {
  const entry = SEO_STATIC_ROUTES.find((route) => route.path === path);
  if (!entry) throw new Error(`Missing SEO entry for ${path}`);
  return entry;
}

export function homeMeta(lang: Lang): DocumentMeta {
  const entry = staticEntry('/');
  return {
    title: entry.title[lang],
    metaDescription: entry.description[lang],
    keywords: entry.keywords[lang],
    path: '/',
    lang,
    ogImage: entry.ogImage,
    ogImageWidth: entry.ogImageWidth,
    ogImageHeight: entry.ogImageHeight,
    kind: 'home',
  };
}

export function portfolioMeta(lang: Lang): DocumentMeta {
  const pt = portfolioTranslations[lang];
  const entry = staticEntry('/portfolio');
  return {
    title: pt.title,
    metaDescription: pt.metaDescription,
    keywords: entry.keywords[lang],
    path: '/portfolio',
    lang,
    kind: 'page',
    subject: { name: pt.title, description: pt.metaDescription },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: translations[lang].nav.portfolio, path: '/portfolio' },
    ],
  };
}

export function notFoundMeta(lang: Lang): DocumentMeta {
  return {
    title: translations[lang].notFound.title,
    metaDescription: translations[lang].notFound.desc,
    path: '/404',
    lang,
    noindex: true,
    kind: 'not-found',
  };
}

export function htmlFileFor(path: string): string {
  if (path === '/') return 'index.html';
  return `${path.replace(/^\/+/, '')}.html`;
}

export function markdownFileFor(path: string): string {
  if (path === '/') return 'index.md';
  return `${path.replace(/^\/+/, '')}.md`;
}
