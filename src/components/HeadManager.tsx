import { useEffect, useRef } from 'react';
import type { AppRoute } from '../utils/routing';

interface HeadManagerProps {
  route: AppRoute;
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    el!.setAttribute(key, value);
  });
}

export function HeadManager({ route }: HeadManagerProps) {
  const initialPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialPathRef.current === null) {
      initialPathRef.current = route.path;
      const existingCanonical = document.head
        .querySelector('link[rel="canonical"]')
        ?.getAttribute('href');
      const existingRobots = document.head
        .querySelector('meta[name="robots"]')
        ?.getAttribute('content');
      if (
        existingCanonical === `https://guiadositio.com.br${route.path}` &&
        existingRobots &&
        document.title
      ) {
        return;
      }
    }

    let cancelled = false;
    void import('../utils/seo').then(({ getRouteSeoMeta }) => {
      if (cancelled) return;
      const seo = getRouteSeoMeta(route);
      document.title = seo.title;

      upsertMeta('meta[name="description"]', {
        name: 'description',
        content: seo.description,
      });
      const botDirective = seo.robots.startsWith('noindex') ? 'noindex, nofollow' : 'index, follow';
      upsertMeta('meta[name="robots"]', {
        name: 'robots',
        content: seo.robots,
      });
      upsertMeta('meta[name="googlebot"]', {
        name: 'googlebot',
        content: botDirective,
      });
      upsertMeta('meta[name="bingbot"]', {
        name: 'bingbot',
        content: botDirective,
      });
      upsertMeta('meta[property="og:title"]', {
        property: 'og:title',
        content: seo.title,
      });
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: seo.description,
      });
      upsertMeta('meta[property="og:type"]', {
        property: 'og:type',
        content: seo.ogType,
      });
      upsertMeta('meta[property="og:url"]', {
        property: 'og:url',
        content: seo.canonical,
      });
      upsertMeta('meta[property="og:image"]', {
        property: 'og:image',
        content: seo.image,
      });
      upsertMeta('meta[name="twitter:title"]', {
        name: 'twitter:title',
        content: seo.title,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: seo.description,
      });
      upsertMeta('meta[name="twitter:image"]', {
        name: 'twitter:image',
        content: seo.image,
      });

      let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', seo.canonical);

      const existingScripts = document.head.querySelectorAll(
        'script[type="application/ld+json"], script[data-gd-jsonld="true"]'
      );
      existingScripts.forEach((node) => node.remove());

      seo.jsonLd.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-gd-jsonld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [route]);

  return null;
}
