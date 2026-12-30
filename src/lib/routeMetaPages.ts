import type { Lang } from '../data/seoData';
import { projectSEO } from '../data/seoData';
import { servicesData } from '../data/servicesData';
import { portfolioData } from '../data/portfolioData';
import { legal } from '../content/legal';
import { cvData } from '../data/cvData';
import { translations } from '../i18n/translations';
import type { DocumentMeta } from './seo';

export function cvMeta(path: string, lang: Lang): DocumentMeta {
  return {
    title: lang === 'es' ? 'Currículum Vitae | Luis Lanetti' : 'Curriculum Vitae | Luis Lanetti',
    metaDescription:
      lang === 'es'
        ? `Currículum vitae de ${cvData.name}, ${cvData.headline.es.toLowerCase()}.`
        : `Curriculum vitae of ${cvData.name}, ${cvData.headline.en}.`,
    path,
    lang,
    noindex: true,
    nofollow: true,
    kind: 'page',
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
    noindex: true,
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
