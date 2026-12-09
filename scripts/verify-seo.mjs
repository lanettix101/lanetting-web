import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(process.cwd(), 'dist');
const MANIFEST = resolve(ROOT, 'seo-manifest.json');
const SITEMAP_XML = resolve(process.cwd(), 'public', 'sitemap.xml');
const SITE_URL = 'https://lanettix101.github.io/lanetting-web';
const STATIC_SITEMAP_PATHS = new Set(['/landing-mail/']);

let failed = false;

function fail(msg) {
  console.error(`[verify-seo] FAIL: ${msg}`);
  failed = true;
}

function pass(msg) {
  console.log(`[verify-seo] ok: ${msg}`);
}

function readHtml(file) {
  const full = join(ROOT, file);
  if (!existsSync(full)) {
    fail(`falta el HTML prerenderizado ${file}`);
    return null;
  }
  return readFileSync(full, 'utf8');
}

function attr(html, pattern) {
  return html.match(pattern)?.[1]?.trim() ?? '';
}

if (!existsSync(MANIFEST)) {
  fail('falta dist/seo-manifest.json: el build no prerenderizo las rutas');
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const routes = manifest.routes ?? [];
const indexable = routes.filter((route) => !route.noindex);
const noindex = routes.filter((route) => route.noindex);

if (indexable.length < 10) fail(`solo hay ${indexable.length} rutas indexables en el manifiesto`);
else pass(`${indexable.length} rutas indexables prerenderizadas`);

for (const route of indexable) {
  const html = readHtml(route.html);
  if (!html) continue;

  const title = attr(html, /<title>([\s\S]*?)<\/title>/);
  const description = attr(html, /<meta name="description"\s+content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const ogUrl = attr(html, /<meta property="og:url" content="([^"]*)"/);
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/);
  const lang = attr(html, /<html lang="([^"]*)"/);
  const expectedCanonical = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;

  if (!title) fail(`${route.path} no tiene <title>`);
  if (!description) fail(`${route.path} no tiene meta description`);
  if (!robots.includes('index')) fail(`${route.path} no esta marcada index, follow`);
  if (lang !== route.lang) fail(`${route.path} declara lang="${lang}" y esperaba "${route.lang}"`);
  if (!canonical) fail(`${route.path} no tiene canonical`);
  else if (canonical !== expectedCanonical) {
    fail(`${route.path} canonical ${canonical} != ${expectedCanonical}`);
  }
  if (ogUrl !== expectedCanonical) fail(`${route.path} og:url ${ogUrl} != ${expectedCanonical}`);
  if (!/<meta property="og:image" content="https:\/\/[^"]+"/.test(html)) {
    fail(`${route.path} no tiene og:image absoluta`);
  }

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ldMatch) {
    fail(`${route.path} no tiene JSON-LD`);
  } else {
    try {
      const data = JSON.parse(ldMatch[1]);
      const nodes = Array.isArray(data['@graph']) ? data['@graph'] : [data];
      const ids = new Set(nodes.map((node) => node['@id']).filter(Boolean));
      const missing = [];
      const walk = (value) => {
        if (!value || typeof value !== 'object') return;
        if (Array.isArray(value)) {
          value.forEach(walk);
          return;
        }
        if (typeof value['@id'] === 'string' && value['@id'].startsWith(SITE_URL) && !ids.has(value['@id'])) {
          missing.push(value['@id']);
        }
        Object.values(value).forEach(walk);
      };
      walk(data);
      if (missing.length > 0) fail(`${route.path} JSON-LD referencia @id sin resolver: ${missing.join(', ')}`);
    } catch (error) {
      fail(`${route.path} JSON-LD invalido: ${error.message}`);
    }
  }
}

if (noindex.length !== 1) {
  fail(`se esperaba exactamente una ruta noindex (404) y hay ${noindex.length}`);
} else {
  const route = noindex[0];
  const html = readHtml(route.html);
  if (html) {
    const robots = attr(html, /<meta name="robots" content="([^"]*)"/);
    const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
    if (!robots.includes('noindex')) fail('404.html no esta marcada noindex');
    if (canonical !== `${SITE_URL}/404`) fail(`404.html canonical ${canonical} != ${SITE_URL}/404`);
    const title = attr(html, /<title>([\s\S]*?)<\/title>/);
    if (!title) fail('404.html no tiene <title>');
    pass('404.html es una pagina propia, noindex y con canonical /404');
  }
}

const sitemap = readFileSync(SITEMAP_XML, 'utf8');
const urls = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((m) => m[1].trim());
const seen = new Set();
for (const url of urls) {
  if (seen.has(url)) fail(`sitemap.xml tiene una URL duplicada: ${url}`);
  seen.add(url);
}
pass(`sitemap.xml tiene ${urls.length} URLs unicas`);

const expectedUrls = new Set(indexable.map((route) => `${SITE_URL}${route.path === '/' ? '/' : route.path}`));
for (const path of STATIC_SITEMAP_PATHS) expectedUrls.add(`${SITE_URL}${path}`);

for (const url of expectedUrls) {
  if (!seen.has(url)) fail(`sitemap.xml no incluye ${url}`);
}
for (const url of seen) {
  if (!expectedUrls.has(url)) fail(`sitemap.xml incluye una URL que no existe en dist: ${url}`);
}
for (const route of noindex) {
  const url = `${SITE_URL}${route.path}`;
  if (seen.has(url)) fail(`sitemap.xml incluye la ruta noindex ${url}`);
}

if (!/<meta name="google-site-verification" content="[^"]+"/.test(readFileSync(join(ROOT, 'index.html'), 'utf8'))) {
  fail('index.html no conserva la verificacion de Google Search Console');
}

if (failed) {
  console.error('[verify-seo] SEO verification failed');
  process.exit(1);
} else {
  console.log('[verify-seo] SEO verification passed');
  process.exit(0);
}
