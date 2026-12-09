#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const MANIFEST = join(DIST, 'seo-manifest.json');
const SITE_URL = 'https://lanettix101.github.io/lanetting-web';

const failures = [];

if (!existsSync(MANIFEST)) {
  console.error('verify-markdown: falta dist/seo-manifest.json. Ejecuta el build completo.');
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const routes = manifest.routes.filter((route) => !route.noindex && route.markdown);

for (const route of routes) {
  const file = join(DIST, route.markdown);
  if (!existsSync(file)) {
    failures.push(`falta ${route.markdown}: el build no genero el Markdown de ${route.path}`);
    continue;
  }

  const markdown = readFileSync(file, 'utf8');
  const frontmatter = markdown.match(/^---\n([\s\S]*?)\n---\n/);

  if (!frontmatter) {
    failures.push(`${route.markdown} no empieza con un bloque YAML de frontmatter`);
  } else {
    if (!/^title:\s+\S/m.test(frontmatter[1])) failures.push(`${route.markdown} no declara title`);
    if (!/^description:\s+\S/m.test(frontmatter[1])) {
      failures.push(`${route.markdown} no declara description`);
    }
    const canonical = frontmatter[1].match(/^canonical:\s+"([^"]+)"/m)?.[1];
    const expected = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
    if (!canonical) failures.push(`${route.markdown} no declara canonical`);
    else if (canonical !== expected) {
      failures.push(`${route.markdown} declara canonical ${canonical} y esperaba ${expected}`);
    }
  }

  if (!/^# /m.test(markdown)) failures.push(`${route.markdown} no contiene un H1`);
  if (markdown.length < 400) failures.push(`${route.markdown} es demasiado corto (${markdown.length} B)`);
  if (markdown.split(/\s+/).filter(Boolean).length < 60) {
    failures.push(`${route.markdown} tiene menos de 60 palabras`);
  }

  const htmlTag = /<\/?(?:a|article|button|div|footer|h[1-6]|header|img|li|main|nav|ol|p|picture|script|section|span|style|svg|table|td|th|tr|ul)\b[^>]*>/i;
  if (htmlTag.test(markdown)) failures.push(`${route.markdown} conserva etiquetas HTML`);
  if (/\]\(\/(?!\/)/.test(markdown)) failures.push(`${route.markdown} contiene un enlace relativo`);
  if (/\]\(#/.test(markdown)) failures.push(`${route.markdown} contiene un ancla sin resolver`);
  if (/\[\]\(/.test(markdown)) failures.push(`${route.markdown} contiene un enlace sin texto`);
  if (/\b(?:undefined|NaN|\[object Object\])\b/.test(markdown)) {
    failures.push(`${route.markdown} contiene un valor de render invalido`);
  }
  if (/&(?:amp|lt|gt|quot|apos|nbsp|#\d+|#x[0-9a-f]+);/i.test(markdown)) {
    failures.push(`${route.markdown} conserva entidades HTML sin decodificar`);
  }

  for (const match of markdown.matchAll(/```json\n([\s\S]*?)\n```/g)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      failures.push(`${route.markdown} contiene JSON-LD invalido: ${error.message}`);
    }
  }
}

const llmsPath = join(DIST, 'llms.txt');
if (!existsSync(llmsPath)) {
  failures.push('falta dist/llms.txt');
} else {
  const llms = readFileSync(llmsPath, 'utf8');
  if (!/^# \S/m.test(llms)) failures.push('llms.txt no empieza con un H1');
  if (!/^> \S/m.test(llms)) failures.push('llms.txt no incluye el resumen en blockquote');

  for (const route of routes) {
    const url = `${SITE_URL}/${route.markdown}`;
    if (!llms.includes(url)) failures.push(`llms.txt no enlaza ${route.markdown}`);
  }

  const notFound = manifest.routes.find((route) => route.noindex);
  if (notFound) {
    const leaked = notFound.markdown && llms.includes(`${SITE_URL}/${notFound.markdown}`);
    if (leaked) failures.push('llms.txt enlaza la pagina noindex de 404');
  }
}

if (failures.length > 0) {
  console.error(`verify-markdown: FAIL (${failures.length})`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`verify-markdown: ok (${routes.length} paginas + llms.txt)`);
