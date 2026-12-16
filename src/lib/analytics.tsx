import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Analytics, track, type BeforeSend } from '@vercel/analytics/react';
import { getProjectBySlug } from '../data/projectRelations';
import { servicesData } from '../data/servicesData';

type AnalyticsValue = string | number | boolean | null | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | 'language_toggle'
  | 'theme_change'
  | 'cta_click'
  | 'carousel_navigate'
  | 'project_open'
  | 'portfolio_open'
  | 'service_open'
  | 'service_navigate'
  | 'project_demo_click'
  | 'project_github_click'
  | 'project_contact_open'
  | 'contact_whatsapp_click'
  | 'contact_email_click'
  | 'contact_phone_click'
  | 'booking_click'
  | 'social_click'
  | 'platform_click'
  | 'outbound_click'
  | 'not_found'
  | 'sample_open'
  | 'sample_filter';

export type AnalyticsProperties = Record<string, AnalyticsValue>;

export function trackEvent(name: AnalyticsEventName, properties?: AnalyticsProperties): void {
  track(name, properties);
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...(properties ?? {}) });
  }
}

function normalizePath(pathname: string): string {
  if (pathname.length <= 1) return pathname;

  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

function analyticsRoute(pathname: string): string {
  const path = normalizePath(pathname);

  if (path === '/' || path === '/portfolio' || path === '/privacy' || path === '/terms') {
    return path;
  }

  const projectMatch = path.match(/^\/portfolio\/([^/]+)$/);
  if (projectMatch) {
    let slug = projectMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
    }
    return getProjectBySlug(slug) ? '/portfolio/[slug]' : '/404';
  }

  const serviceMatch = path.match(/^\/service\/([^/]+)$/);
  if (serviceMatch) {
    let id = serviceMatch[1];
    try {
      id = decodeURIComponent(id);
    } catch {
    }
    return servicesData.some((service) => service.slug === id || String(service.id) === id)
      ? '/service/[id]'
      : '/404';
  }

  return '/404';
}

const redactUrl: BeforeSend = (event) => {
  try {
    const url = new URL(event.url, window.location.origin);
    url.search = '';
    url.hash = '';
    return { ...event, url: url.toString() };
  } catch {
    return event;
  }
};

function dataProperties(anchor: HTMLAnchorElement): AnalyticsProperties {
  const properties: AnalyticsProperties = {};

  for (const attribute of Array.from(anchor.attributes)) {
    if (!attribute.name.startsWith('data-va-') || attribute.name === 'data-va-event') continue;

    const key = attribute.name
      .slice('data-va-'.length)
      .replace(/-([a-z])/g, (_, character: string) => character.toUpperCase());
    properties[key] = attribute.value;
  }

  return properties;
}

function classifyOutboundLink(
  href: string,
  properties: AnalyticsProperties,
): { name: AnalyticsEventName; properties: AnalyticsProperties } | null {
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }

  if (url.protocol === 'mailto:') {
    return { name: 'contact_email_click', properties: { ...properties, source: properties.source ?? 'link' } };
  }

  if (url.protocol === 'tel:') {
    return { name: 'contact_phone_click', properties: { ...properties, source: properties.source ?? 'link' } };
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (url.origin === window.location.origin) return null;

  const host = url.hostname.replace(/^www\./, '');

  if (host === 'wa.me' || host.endsWith('.whatsapp.com') || host === 'whatsapp.com') {
    return { name: 'contact_whatsapp_click', properties: { ...properties, source: properties.source ?? 'link' } };
  }

  if (host === 'calendly.com' || host.endsWith('.calendly.com') || host === 'cal.com' || host.endsWith('.cal.com')) {
    return { name: 'booking_click', properties: { ...properties, source: properties.source ?? 'link' } };
  }

  return { name: 'outbound_click', properties: { ...properties, host } };
}

function useLinkTracking(): void {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#')) return;

      const properties = dataProperties(anchor);
      const declared = anchor.dataset.vaEvent;

      if (declared) {
        trackEvent(
          declared as AnalyticsEventName,
          Object.keys(properties).length > 0 ? properties : undefined,
        );
        return;
      }

      const classified = classifyOutboundLink(href, properties);
      if (classified) {
        trackEvent(
          classified.name,
          Object.keys(classified.properties).length > 0 ? classified.properties : undefined,
        );
      }
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
}

export default function SiteAnalytics() {
  const { pathname } = useLocation();

  useLinkTracking();

  return <Analytics route={analyticsRoute(pathname)} path={pathname} beforeSend={redactUrl} />;
}
