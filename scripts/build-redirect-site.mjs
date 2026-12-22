#!/usr/bin/env node

import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { SITE_URL } from './site-config.mjs';

const OUT = 'redirect-dist';
const SITE_HOST = new URL(SITE_URL).host;
const OLD_BASE = '/lanetting-web';
const OLD_SITE_URL = 'https://lanettix101.github.io/lanetting-web';
const GSC_VERIFICATION = 'uk_aQtH7HwtmDmcbfwFCIufc7H8femUbMquUPA5XJxo';
const SITEMAP = 'public/sitemap.xml';

const sitemap = readFileSync(SITEMAP, 'utf8');
const paths = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/g)]
  .map((match) => match[1].trim())
  .filter((url) => url.startsWith(SITE_URL))
  .map((url) => {
    const path = url.slice(SITE_URL.length) || '/';
    return path === '/' ? '/' : path.replace(/\/+$/, '');
  });

const unique = [...new Set(['/', ...paths])];

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function targetFor(path) {
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}

function redirectPage(path) {
  const target = targetFor(path);
  const href = escapeHtml(target);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Redirecting to ${SITE_HOST}</title>
<link rel="canonical" href="${href}">
<meta name="google-site-verification" content="${GSC_VERIFICATION}">
<script>
  location.replace(${JSON.stringify(target)} + location.search + location.hash);
</script>
<meta http-equiv="refresh" content="1; url=${href}">
<style>
  body { font-family: system-ui, sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; color: #e5e7eb; }
  a { color: #4ade80; }
</style>
</head>
<body>
  <p>Redirecting to <a href="${href}">${href}</a>…</p>
</body>
</html>
`;
}

function notFoundPage() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Redirecting to ${SITE_HOST}</title>
<meta name="robots" content="noindex">
<meta name="google-site-verification" content="${GSC_VERIFICATION}">
<script>
  (() => {
    const base = ${JSON.stringify(OLD_BASE)};
    const site = ${JSON.stringify(SITE_URL)};
    const known = ${JSON.stringify(unique)};
    try {
      let path = location.pathname;
      if (path === base) path = '/';
      else if (path.startsWith(base + '/')) path = path.slice(base.length);
      path = path.replace(/\\/index\\.html$/, '/').replace(/\\.html$/, '');
      path = path.replace(/\\/+$/, '') || '/';
      const target = known.includes(path) ? path : '/';
      location.replace(site + target + location.search + location.hash);
    } catch {
      location.replace(site + '/' + location.search + location.hash);
    }
  })();
</script>
<meta http-equiv="refresh" content="1; url=${SITE_URL}/">
<style>
  body { font-family: system-ui, sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; color: #e5e7eb; }
  a { color: #4ade80; }
</style>
</head>
<body>
  <p>This page has moved to <a href="${SITE_URL}/">${SITE_URL}/</a>.</p>
</body>
</html>
`;
}

function htmlPathFor(path) {
  if (path === '/') return join(OUT, 'index.html');
  return join(OUT, path.replace(/^\/+/, ''), 'index.html');
}

rmSync(OUT, { recursive: true, force: true });

for (const path of unique) {
  const file = htmlPathFor(path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, redirectPage(path));
}

writeFileSync(join(OUT, '404.html'), notFoundPage());

const sitemapUrls = unique
  .map((path) => {
    const loc = path === '/' ? `${OLD_SITE_URL}/` : `${OLD_SITE_URL}${path}`;
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  })
  .join('\n');

writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
);
writeFileSync(
  join(OUT, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${OLD_SITE_URL}/sitemap.xml\n`,
);

console.log(`redirect: ${unique.length} rutas + 404 generadas en ${OUT}`);
