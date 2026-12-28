#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL, SITE_EMAIL } from './site-config.mjs';

const DIST = join(process.cwd(), 'dist');
const MANIFEST = join(DIST, 'seo-manifest.json');

const failures = [];

if (!existsSync(MANIFEST)) {
  console.error('verify-legal-claims: falta dist/seo-manifest.json. Ejecuta el build completo.');
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const indexable = manifest.routes.filter((route) => !route.noindex);
const notFound = manifest.routes.find((route) => route.html === '404.html');

function htmlOf(route) {
  const file = join(DIST, route.html);
  return existsSync(file) ? readFileSync(file, 'utf8') : null;
}

for (const path of ['/privacy', '/terms']) {
  const route = indexable.find((candidate) => candidate.path === path);
  if (!route) {
    failures.push(`la ruta legal ${path} no esta en el manifiesto de prerender`);
    continue;
  }

  const html = htmlOf(route);
  if (!html) {
    failures.push(`falta el HTML prerenderizado de ${path} (${route.html})`);
    continue;
  }

  if (/<meta name="robots" content="noindex/.test(html)) {
    failures.push(`${path} esta marcada noindex: los documentos legales deben ser indexables`);
  }
  if (!html.includes(`<link rel="canonical" href="${SITE_URL}${path}"`)) {
    failures.push(`${path} no declara su canonical`);
  }
  if (!/<h1[^>]*>/.test(html)) {
    failures.push(`${path} no contiene un H1 en el HTML prerenderizado`);
  }
  if (!html.includes(SITE_EMAIL)) {
    failures.push(`${path} no interpola el email de contactInfo`);
  }
  if (!html.includes(SITE_URL)) {
    failures.push(`${path} no interpola SITE_URL en el texto legal`);
  }

  if (path === '/privacy') {
    if (!html.includes('GTM-WPS5B4T4')) {
      failures.push(`${path} no declara el contenedor GTM-WPS5B4T4`);
    }
    if (!html.includes('G-JNBB273KL6')) {
      failures.push(`${path} no declara el ID de medición G-JNBB273KL6`);
    }
    if (!html.includes('Google Analytics')) {
      failures.push(`${path} no divulga Google Analytics`);
    }
    if (!html.includes('Cloudflare Web Analytics')) {
      failures.push(`${path} no divulga Cloudflare Web Analytics`);
    }
    if (html.includes('Vercel Web Analytics')) {
      failures.push(`${path} sigue divulgando Vercel Web Analytics tras la migracion`);
    }
    if (!/(cookieless|sin cookies|Consent Mode)/i.test(html)) {
      failures.push(`${path} no describe la analítica como cookieless / Consent Mode`);
    }
  }
}

for (const route of indexable) {
  const html = htmlOf(route);
  if (!html) continue;

  if (!/href="[^"]*\/privacy"/.test(html)) {
    failures.push(`${route.path} no enlaza la politica de privacidad desde el footer`);
  }
  if (!/href="[^"]*\/terms"/.test(html)) {
    failures.push(`${route.path} no enlaza los terminos desde el footer`);
  }
  if (!/<meta name="description" content="[^"]+"/.test(html)) {
    failures.push(`${route.path} no declara meta description`);
  }
  if (!/<link rel="canonical" href="[^"]+"/.test(html)) {
    failures.push(`${route.path} no declara canonical`);
  }
}

if (notFound) {
  const html = htmlOf(notFound);
  if (!html) failures.push('falta dist/404.html');
  else {
    if (!/<meta name="robots" content="noindex, follow"/.test(html)) {
      failures.push('404.html no esta marcada noindex, follow');
    }
    if (html.includes(`<link rel="canonical" href="${SITE_URL}/"`)) {
      failures.push('404.html declara el canonical del home');
    }
  }
}

const robots = join(DIST, '..', 'public', 'robots.txt');
if (!existsSync(robots)) failures.push('falta public/robots.txt');
else if (!readFileSync(robots, 'utf8').includes('Sitemap:')) {
  failures.push('robots.txt no declara el sitemap');
}

if (failures.length > 0) {
  console.error(`verify-legal-claims: FAIL (${failures.length})`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  `verify-legal-claims: ok (${indexable.length} paginas con footer legal, redaccion interpolada y 404 noindex)`,
);
