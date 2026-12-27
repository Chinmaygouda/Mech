import { useEffect } from 'react';

export type JsonLdObject = Record<string, unknown>;

export interface PageMetaConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  jsonLd?: JsonLdObject | JsonLdObject[];
}

const SITE_ORIGIN = 'https://www.mechaniclabs.in';
const DEFAULT_OG_IMAGE = '/media/images/slider-1.jpg';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function usePageMeta({
  title,
  description,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  jsonLd,
}: PageMetaConfig): void {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);

    const normalizedPath = canonicalPath
      ? canonicalPath.startsWith('/')
        ? canonicalPath
        : `/${canonicalPath}`
      : window.location.pathname || '/';
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath === '/' ? '/' : normalizedPath.replace(/\/+$/, '')}`;
    upsertCanonical(canonicalUrl);

    const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_ORIGIN}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedOgImage);
    upsertMeta('property', 'og:site_name', 'Mechanic Labs');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    // Clear previous route JSON-LD scripts before inserting current page schemas
    document.head.querySelectorAll('script[data-ml-jsonld="true"]').forEach((node) => node.remove());

    if (serializedJsonLd) {
      const parsed = JSON.parse(serializedJsonLd) as JsonLdObject | JsonLdObject[];
      const entries = Array.isArray(parsed) ? parsed : [parsed];
      entries.forEach((entry) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-ml-jsonld', 'true');
        script.textContent = JSON.stringify(entry);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.head.querySelectorAll('script[data-ml-jsonld="true"]').forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogImage, ogType, serializedJsonLd]);
}
