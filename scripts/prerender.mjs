#!/usr/bin/env node

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE_URL } from './site-config.mjs';

const root = process.cwd();
const dist = resolve(root, 'dist');
const indexPath = resolve(dist, 'index.html');
const ssrEntry = resolve(root, 'dist-ssr', 'entry-server.js');
const rootMarker = '<div id="root"></div>';
const seoPattern = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

if (!existsSync(ssrEntry)) {
  console.error('prerender: falta dist-ssr/entry-server.js. Ejecuta el build SSR antes.');
  process.exit(1);
}

if (!existsSync(indexPath)) {
  console.error('prerender: falta dist/index.html. Ejecuta `vite build` antes.');
  process.exit(1);
}

const { render, getPrerenderRoutes, getNotFoundRoute, renderSeoHead } = await import(
  pathToFileURL(ssrEntry).href
);

const template = readFileSync(indexPath, 'utf8');

if (!seoPattern.test(template)) {
  console.error('prerender: dist/index.html no contiene el bloque <!-- seo:start --> ... <!-- seo:end -->.');
  process.exit(1);
}

if (!template.includes(rootMarker)) {
  console.error(`prerender: dist/index.html no contiene el marcador ${rootMarker}.`);
  process.exit(1);
}

function withHead(html, meta) {
  const head = renderSeoHead(meta);
  const lang = meta.lang ?? 'en';
  return html
    .replace(seoPattern, () => head)
    .replace(/<html lang="[^"]*"/, () => `<html lang="${lang}"`);
}

function withApp(html, appHtml) {
  return html.replace(rootMarker, () => `<div id="root">${appHtml}</div>`);
}

function withLcpPreload(html, route, appHtml) {
  if (route.path !== '/') return html;

  const carouselStart = appHtml.indexOf('id="portfolio-carousel"');
  if (carouselStart < 0) return html;

  const carousel = appHtml.slice(carouselStart, carouselStart + 5000);
  const mobile = carousel.match(
    /<source media="\(max-width: 768px\)" srcSet="([^"]+)" sizes="([^"]+)"/,
  );
  if (!mobile) return html;

  const link = `<link rel="preload" as="image" fetchpriority="high" media="(max-width: 768px)" imagesrcset="${mobile[1]}" imagesizes="${mobile[2]}">`;

  return html.replace(/(<meta charset="[^"]*"\s*\/?>)/, (match) => `${match}${link}`);
}

function wordsIn(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean).length;
}

async function writeRoute(route) {
  const appHtml = await render(route.path);

  if (!appHtml || appHtml.length < 1000) {
    throw new Error(`render SSR vacio o demasiado corto para ${route.path} (${appHtml.length} B)`);
  }

  const html = withLcpPreload(
    withHead(withApp(template, appHtml), route.documentMeta),
    route,
    appHtml,
  );
  const target = join(dist, route.htmlFile);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);

  return {
    path: route.path,
    html: route.htmlFile,
    markdown: route.markdownFile ?? null,
    title: route.documentMeta.title,
    description: route.documentMeta.metaDescription,
    lang: route.documentMeta.lang ?? 'en',
    noindex: route.documentMeta.noindex ?? false,
    bytes: Buffer.byteLength(html, 'utf8'),
    words: wordsIn(html),
  };
}

const routes = getPrerenderRoutes();
const entries = [];

for (const route of routes) {
  const entry = await writeRoute(route);
  entries.push(entry);
  console.log(
    `prerender: ${route.path} -> ${route.htmlFile} (${entry.bytes} B, ~${entry.words} palabras)`,
  );
}

const notFound = getNotFoundRoute();
const notFoundEntry = await writeRoute(notFound);
entries.push(notFoundEntry);
console.log(
  `prerender: ${notFound.path} -> ${notFound.htmlFile} (${notFoundEntry.bytes} B, ~${notFoundEntry.words} palabras, noindex)`,
);

const manifest = {
  site: {
    url: SITE_URL,
    name: 'Luis Antonio Lanetti R. — Full-Stack Software Engineer',
    description:
      'Full-stack software engineer and automation specialist building modern web applications and custom solutions using React, TypeScript, Node.js, Python, and cloud technologies.',
  },
  routes: entries,
};

writeFileSync(join(dist, 'seo-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });

const indexed = entries.filter((entry) => !entry.noindex).length;
console.log(`prerender: ${entries.length} rutas (${indexed} indexables + ${entries.length - indexed} noindex).`);
