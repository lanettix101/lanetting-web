import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { SITE_URL } from './site-config.mjs';

const DIST = 'dist';

const DECLARED_ANALYTICS_IDS = [
  'GTM-WPS5B4T4',
  'G-JNBB273KL6',
];

const GTM_SCRIPT_URL = 'https://www.googletagmanager.com/gtm.js?id=GTM-WPS5B4T4';

const CLOUDFLARE_BEACON_URL = 'https://static.cloudflareinsights.com/beacon.min.js';
const CLOUDFLARE_BEACON_TOKEN = '1f4643b316fc4e7181a5cfd181ad52ca';

const DECLARED_CONSENT =
  /<script>\s*window\.dataLayer = window\.dataLayer \|\| \[\];[\s\S]*?gtag\('js', new Date\(\)\);\s*<\/script>/;
const DECLARED_GTM_LOADER =
  /<script>\s*\(\(\) => \{\s*const load = \(\) => \{[\s\S]*?https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-WPS5B4T4[\s\S]*?\}\)\(\);\s*<\/script>/;

function stripDeclaredSnippet(src) {
  return src.replace(DECLARED_CONSENT, '').replace(DECLARED_GTM_LOADER, '');
}

const BANNED_SIGNATURES = [
  ['document.cookie', 'cookie write/read'],
  ['localStorage.', 'localStorage access'],
  ['sessionStorage.', 'sessionStorage access'],
  ['indexedDB', 'IndexedDB access'],
  ['caches.open', 'Cache Storage access'],
  ['navigator.sendBeacon', 'sendBeacon call'],
  ['navigator.geolocation', 'geolocation prompt'],
  ['googletagmanager.com/gtm.js', 'Google Tag Manager loader'],
  ['googletagmanager.com/ns.html', 'Google Tag Manager noscript'],
  ['google-analytics.com/g/collect', 'Google Analytics collect'],
  ['google-analytics.com/j/collect', 'Google Analytics collect'],
  ['google-analytics.com/analytics.js', 'Google Analytics script'],
  ['google-analytics.com/ga.js', 'Google Analytics script'],
  ['plausible.io', 'Plausible'],
  ['umami.is', 'Umami'],
  ['matomo', 'Matomo'],
  ['hotjar', 'Hotjar'],
  ['clarity.ms', 'Microsoft Clarity'],
  ['logrocket', 'LogRocket'],
  ['mixpanel', 'Mixpanel'],
  ['amplitude.io', 'Amplitude'],
  ['posthog', 'PostHog'],
  ['fullstory', 'FullStory'],
  ['heap.io', 'Heap'],
  ['connect.facebook.net', 'Meta Pixel'],
  ['fbevents.js', 'Meta Pixel'],
  ['unsplash.com', 'Unsplash image'],
  ['youtube-nocookie.com', 'YouTube embed'],
  ['googlevideo.com', 'YouTube player'],
  ['fonts.googleapis.com', 'Google Fonts'],
  ['fonts.gstatic.com', 'Google Fonts'],
  ['use.typekit.net', 'Adobe Fonts'],

  ['sentry.io', 'Sentry'],
  ['/_vercel/insights', 'Vercel Analytics endpoint'],
];

const SUBRESOURCE_TAGS =
  /<(script|img|iframe|embed|object|source|audio|video|track)\b[^>]*\b(?:src|data)="([^"]*)"/gi;
const LINK_TAGS = /<link\b[^>]*>/gi;

const SITE_ORIGIN = new URL(SITE_URL).origin;

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const failures = [];

function checkSignatures() {
  const files = walk(DIST).filter(
    (f) => ['.js', '.mjs', '.css', '.html'].includes(extname(f))
  );

  for (const file of files) {
    const src = stripDeclaredSnippet(readFileSync(file, 'utf8'));
    for (const [needle, label] of BANNED_SIGNATURES) {
      let startIdx = 0;
      let idx;
      while ((idx = src.indexOf(needle, startIdx)) !== -1) {
        const line = src.slice(0, idx).split('\n').length;
        failures.push(`tracker/storage signature "${label}" (${needle}) in ${file}:${line}`);
        startIdx = idx + needle.length;
      }
    }
  }
  return files.length;
}

function checkDeclaredAnalytics() {
  const indexPath = join(DIST, 'index.html');
  const privacyPath = join(DIST, 'privacy.html');

  if (!existsSync(indexPath)) {
    failures.push('dist/index.html is missing — run `npm run build` first.');
    return;
  }

  const indexHtml = readFileSync(indexPath, 'utf8');

  if (!indexHtml.includes('GTM-WPS5B4T4')) {
    failures.push('dist/index.html: Google Tag Manager container GTM-WPS5B4T4 is missing.');
  }
  if (!DECLARED_CONSENT.test(indexHtml)) {
    failures.push('dist/index.html: the declared Consent Mode default snippet is missing.');
  }
  if (!indexHtml.includes("analytics_storage: 'denied'")) {
    failures.push("dist/index.html: analytics_storage must default to 'denied'.");
  }
  if (indexHtml.includes("analytics_storage: 'granted'")) {
    failures.push("dist/index.html: analytics_storage is 'granted' — expected 'denied' by default.");
  }

  if (!indexHtml.includes(CLOUDFLARE_BEACON_URL)) {
    failures.push(`dist/index.html: missing declared Cloudflare Web Analytics beacon ${CLOUDFLARE_BEACON_URL}.`);
  }
  if (!indexHtml.includes(CLOUDFLARE_BEACON_TOKEN)) {
    failures.push('dist/index.html: missing declared Cloudflare Web Analytics token.');
  }
  const headEnd = indexHtml.indexOf('</head>');
  const moduleScript = indexHtml.indexOf('<script type="module"');
  const beaconIndex = indexHtml.indexOf(CLOUDFLARE_BEACON_URL);
  if (headEnd < 0 || moduleScript < 0 || beaconIndex < 0 || beaconIndex < headEnd || beaconIndex < moduleScript) {
    failures.push('dist/index.html: Cloudflare Web Analytics beacon must load after the module script and </head> so a slow beacon never blocks hydration.');
  }

  if (existsSync(privacyPath)) {
    const privacyHtml = readFileSync(privacyPath, 'utf8');
    for (const id of DECLARED_ANALYTICS_IDS) {
      if (!privacyHtml.includes(id)) {
        failures.push(`dist/privacy.html: missing declared analytics id ${id}.`);
      }
    }
    if (!privacyHtml.includes('Google Analytics')) {
      failures.push('dist/privacy.html: does not disclose Google Analytics.');
    }
    if (!privacyHtml.includes('Cloudflare Web Analytics')) {
      failures.push('dist/privacy.html: does not disclose Cloudflare Web Analytics.');
    }
    if (privacyHtml.includes('Vercel Web Analytics')) {
      failures.push('dist/privacy.html: still discloses removed Vercel Web Analytics.');
    }
    if (!/(cookieless|sin cookies|Consent Mode)/i.test(privacyHtml)) {
      failures.push('dist/privacy.html: does not describe cookieless analytics / Consent Mode.');
    }
  } else {
    failures.push('dist/privacy.html is missing — cannot verify the analytics disclosure.');
  }

  const landingMailPath = join(DIST, 'landing-mail', 'index.html');
  if (!existsSync(landingMailPath)) {
    failures.push('dist/landing-mail/index.html is missing — cannot verify the landing-mail analytics.');
  } else {
    const landingMailHtml = readFileSync(landingMailPath, 'utf8');
    if (!landingMailHtml.includes(CLOUDFLARE_BEACON_URL)) {
      failures.push(`dist/landing-mail/index.html: missing declared Cloudflare Web Analytics beacon ${CLOUDFLARE_BEACON_URL}.`);
    }
    if (!landingMailHtml.includes(CLOUDFLARE_BEACON_TOKEN)) {
      failures.push('dist/landing-mail/index.html: missing declared Cloudflare Web Analytics token.');
    }
  }
}

function checkIndexHtml() {
  const indexPath = join(DIST, 'index.html');
  if (!existsSync(indexPath)) {
    failures.push('dist/index.html is missing — run `npm run build` first.');
    return;
  }
  const html = readFileSync(indexPath, 'utf8');

  const inspect = (url) => {
    if (!url || /^(data:|blob:|#|\/|\.{1,2}\/)/i.test(url)) return;
    if (url === GTM_SCRIPT_URL || url === CLOUDFLARE_BEACON_URL) return;
    if (/^https?:\/\//i.test(url) && !url.startsWith(SITE_ORIGIN)) {
      failures.push(`non-same-origin subresource in index.html: ${url}`);
    }
  };

  for (const [, , url] of html.matchAll(SUBRESOURCE_TAGS)) inspect(url);

  for (const [tag] of html.matchAll(LINK_TAGS)) {
    const rel = tag.match(/\brel="([^"]*)"/i)?.[1]?.toLowerCase() ?? '';
    if (['canonical', 'alternate', 'author', 'license', 'icon', 'apple-touch-icon', 'manifest'].includes(rel)) continue;
    const href = tag.match(/\bhref="([^"]*)"/i)?.[1];
    if (href) inspect(href);
  }
}

function main() {
  if (!existsSync(DIST)) {
    console.error('\n  dist/ not found. Run `npm run build` first.\n');
    process.exit(1);
  }

  console.log('Verifying that the privacy policy claims still hold...\n');

  const scanned = checkSignatures();
  checkIndexHtml();
  checkDeclaredAnalytics();

  console.log(`  Scanned ${scanned} built file(s) for trackers and client-side storage.`);
  console.log('  Audited dist/index.html for non-same-origin subresources.');

  if (failures.length) {
    console.error(`\n  PRIVACY CHECK FAILED — ${failures.length} problem(s):\n`);
    for (const f of failures) console.error(`    - ${f}`);
    console.error(
      '  Only the declared Google and Cloudflare analytics may appear in the build' +
        ' (GTM-WPS5B4T4, G-JNBB273KL6, Cloudflare Web Analytics beacon). Any other tracker,' +
        ' client-side storage or external subresource must be removed or explicitly' +
        ' declared here and in src/content/legal.ts.'
    );
    process.exit(1);
  }

  console.log('\n  PASS — only declared analytics present, no client-side storage, no third-party subresources.\n');
}

main();
