import { useEffect } from 'react';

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
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...(properties ?? {}) });
}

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
  useLinkTracking();
  return null;
}
