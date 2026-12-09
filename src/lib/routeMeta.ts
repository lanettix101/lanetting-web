import type { Lang } from '../data/seoData';
import { SEO_STATIC_ROUTES, projectSEO } from '../data/seoData';
import { servicesData } from '../data/servicesData';
import { portfolioData } from '../data/portfolioData';
import { legal } from '../content/legal';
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

export function privacyMeta(lang: Lang): DocumentMeta {
  const doc = legal.privacy;
  return {
    title: doc.title[lang],
    metaDescription: doc.description[lang],
    path: '/privacy',
    lang,
    kind: 'legal',
    subject: { name: doc.title[lang], description: doc.description[lang] },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: doc.title[lang], path: '/privacy' },
    ],
  };
}

export function termsMeta(lang: Lang): DocumentMeta {
  const doc = legal.terms;
  return {
    title: doc.title[lang],
    metaDescription: doc.description[lang],
    path: '/terms',
    lang,
    kind: 'legal',
    subject: { name: doc.title[lang], description: doc.description[lang] },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: doc.title[lang], path: '/terms' },
    ],
  };
}

export function serviceMeta(slug: string, lang: Lang): DocumentMeta | undefined {
  const service = servicesData.find((item) => item.slug === slug);
  if (!service) return undefined;

  const title = service.title[lang] ?? service.title.en;
  const description = service.shortDesc[lang] ?? service.shortDesc.en;

  return {
    title,
    metaDescription: description,
    path: `/service/${service.slug}`,
    lang,
    kind: 'service',
    subject: { name: title, description },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: translations[lang].nav.services, path: '/#services' },
      { name: title, path: `/service/${service.slug}` },
    ],
  };
}

export function projectMeta(slug: string, lang: Lang): DocumentMeta | undefined {
  const project = portfolioData.find((item) => item.slug === slug);
  if (!project) return undefined;

  const seo = projectSEO({
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    img: project.img,
    imgWidth: project.imgWidth,
    imgHeight: project.imgHeight,
  });

  return {
    title: seo.title[lang],
    metaDescription: seo.description[lang],
    keywords: seo.keywords[lang],
    path: `/portfolio/${project.slug}`,
    lang,
    kind: 'project',
    ogImage: project.img,
    ogImageWidth: project.imgWidth,
    ogImageHeight: project.imgHeight,
    subject: {
      name: project.title[lang] ?? project.title.en,
      description: project.summary[lang] ?? project.summary.en,
    },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: translations[lang].nav.portfolio, path: '/portfolio' },
      {
        name: project.title[lang] ?? project.title.en,
        path: `/portfolio/${project.slug}`,
      },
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

export function getPrerenderRoutes(): PrerenderRoute[] {
  const lang: Lang = 'en';

  const routes: DocumentMeta[] = [
    homeMeta(lang),
    portfolioMeta(lang),
    privacyMeta(lang),
    termsMeta(lang),
    ...servicesData.map((service) => serviceMeta(service.slug, lang)!),
    ...portfolioData.map((project) => projectMeta(project.slug, lang)!),
  ];

  return routes.map((documentMeta) => ({
    path: documentMeta.path,
    htmlFile: htmlFileFor(documentMeta.path),
    markdownFile: markdownFileFor(documentMeta.path),
    documentMeta,
  }));
}

export function getNotFoundRoute(): PrerenderRoute {
  const documentMeta = notFoundMeta('en');

  return {
    path: documentMeta.path,
    htmlFile: '404.html',
    documentMeta,
  };
}
