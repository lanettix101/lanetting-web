import { readFileSync } from 'node:fs';

const config = JSON.parse(
  readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'),
);

export const SITE_URL = config.url;
export const SITE_EMAIL = config.email;
