import type { Lang } from '../data/seoData';
import { servicesData } from '../data/servicesData';
import { portfolioData } from '../data/portfolioData';
import {
  htmlFileFor,
  homeMeta,
  markdownFileFor,
  notFoundMeta,
  portfolioMeta,
  type PrerenderRoute,
} from './routeMeta';
import { cvMeta, privacyMeta, projectMeta, serviceMeta, termsMeta } from './routeMetaPages';

export function getPrerenderRoutes(): PrerenderRoute[] {
  const lang: Lang = 'en';

  const routes = [
    homeMeta(lang),
    portfolioMeta(lang),
    privacyMeta(lang),
    termsMeta(lang),
    cvMeta('/cv', lang),
    cvMeta('/profile', lang),
    ...servicesData.map((service) => serviceMeta(service.slug, lang)!),
    ...portfolioData.map((project) => projectMeta(project.slug, lang)!),
  ];

  return routes.map((documentMeta) => ({
    path: documentMeta.path,
    htmlFile: htmlFileFor(documentMeta.path),
    markdownFile: documentMeta.noindex ? undefined : markdownFileFor(documentMeta.path),
    documentMeta,
  }));
}

export function getNotFoundRoute(): PrerenderRoute {
  return {
    path: '/404',
    htmlFile: '404.html',
    documentMeta: notFoundMeta('en'),
  };
}
