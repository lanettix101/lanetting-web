import { useEffect } from 'react';
import {
  resolveDocumentMeta,
  type DocumentMeta,
  type ResolvedMetadata,
} from '../lib/seo';

export type { DocumentMeta } from '../lib/seo';

function upsertMeta(key: 'name' | 'property', keyValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${keyValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(key, keyValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(key: 'name' | 'property', keyValue: string) {
  document.head.querySelector(`meta[${key}="${keyValue}"]`)?.remove();
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertJsonLd(value: Record<string, unknown> | null) {
  let el = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]',
  );

  if (!value) {
    el?.remove();
    return;
  }

  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }

  el.textContent = JSON.stringify(value);
}

function applyMetadata(resolved: ResolvedMetadata) {
  document.title = resolved.title;
  document.documentElement.lang = resolved.lang;
  upsertCanonical(resolved.canonical);
  upsertMeta('name', 'robots', resolved.robots);
  upsertMeta('name', 'description', resolved.description);
  upsertMeta('name', 'author', 'Eng. Luis Antonio Lanetti R.');

  if (resolved.keywords) {
    upsertMeta('name', 'keywords', resolved.keywords);
  } else {
    removeMeta('name', 'keywords');
  }

  upsertMeta('property', 'og:type', resolved.ogType);
  upsertMeta('property', 'og:site_name', resolved.ogSiteName);
  upsertMeta('property', 'og:title', resolved.title);
  upsertMeta('property', 'og:description', resolved.description);
  upsertMeta('property', 'og:url', resolved.canonical);
  upsertMeta('property', 'og:locale', resolved.locale);
  upsertMeta('property', 'og:image', resolved.ogImage);
  upsertMeta('property', 'og:image:type', resolved.ogImageType);
  upsertMeta('property', 'og:image:width', String(resolved.ogImageWidth));
  upsertMeta('property', 'og:image:height', String(resolved.ogImageHeight));
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', resolved.title);
  upsertMeta('name', 'twitter:description', resolved.description);
  upsertMeta('name', 'twitter:url', resolved.canonical);
  upsertMeta('name', 'twitter:image', resolved.ogImage);
  upsertJsonLd(resolved.structuredData);
}

export function useDocumentMeta(meta: DocumentMeta) {
  const {
    title,
    metaDescription,
    path,
    lang = 'en',
    keywords,
    noindex = false,
    nofollow = false,
    ogImage,
    ogImageWidth,
    ogImageHeight,
    kind,
    subject,
    breadcrumbs,
  } = meta;

  useEffect(() => {
    applyMetadata(
      resolveDocumentMeta({
        title,
        metaDescription,
        path,
        lang,
        keywords,
        noindex,
        nofollow,
        ogImage,
        ogImageWidth,
        ogImageHeight,
        kind,
        subject,
        breadcrumbs,
      }),
    );
  }, [
    title,
    metaDescription,
    path,
    lang,
    keywords,
    noindex,
    nofollow,
    ogImage,
    ogImageWidth,
    ogImageHeight,
    kind,
    subject,
    breadcrumbs,
  ]);
}
