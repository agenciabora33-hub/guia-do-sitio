import { CATEGORY_BY_SLUG, PRODUCT_BY_SLUG } from '../data/catalog.ts';
import { GUIDE_BY_SLUG } from '../data/guides.ts';

export const SITE_ORIGIN = 'https://guiadositio.com.br';

export type InstitutionalSlug =
  | 'politica-de-privacidade'
  | 'termos-de-uso'
  | 'contato'
  | 'politica-de-afiliados';

export type AppRoute =
  | { kind: 'home'; path: '/' }
  | { kind: 'category'; slug: string; path: string }
  | { kind: 'product'; slug: string; path: string }
  | { kind: 'guide'; slug: string; path: string }
  | { kind: 'guias-index'; path: '/guias/' }
  | { kind: 'links'; path: '/links/' }
  | { kind: 'sobre'; path: '/sobre/' }
  | { kind: 'como-avaliamos'; path: '/como-avaliamos/' }
  | { kind: 'para-ias'; path: '/para-ias/' }
  | { kind: 'institutional'; slug: InstitutionalSlug; path: string }
  | { kind: 'not-found'; path: string };

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function resolveRoute(pathname: string): AppRoute {
  const path = normalizePath(pathname);

  if (path === '/') return { kind: 'home', path: '/' };
  if (path === '/guias/') return { kind: 'guias-index', path: '/guias/' };
  if (path === '/links/') return { kind: 'links', path: '/links/' };
  if (path === '/sobre/') return { kind: 'sobre', path: '/sobre/' };
  if (path === '/como-avaliamos/') return { kind: 'como-avaliamos', path: '/como-avaliamos/' };
  if (path === '/para-ias/') return { kind: 'para-ias', path: '/para-ias/' };
  if (path === '/politica-de-privacidade/' || path === '/privacidade/') {
    return { kind: 'institutional', slug: 'politica-de-privacidade', path: '/politica-de-privacidade/' };
  }
  if (path === '/termos-de-uso/') {
    return { kind: 'institutional', slug: 'termos-de-uso', path: '/termos-de-uso/' };
  }
  if (path === '/contato/') {
    return { kind: 'institutional', slug: 'contato', path: '/contato/' };
  }
  if (path === '/politica-de-afiliados/') {
    return { kind: 'institutional', slug: 'politica-de-afiliados', path: '/politica-de-afiliados/' };
  }

  if (path.startsWith('/categorias/')) {
    const slug = path.slice('/categorias/'.length, -1);
    if (CATEGORY_BY_SLUG.has(slug)) {
      return { kind: 'category', slug, path };
    }
  }

  if (path.startsWith('/artigos/')) {
    const slug = path.slice('/artigos/'.length, -1);
    if (PRODUCT_BY_SLUG.has(slug)) {
      return { kind: 'product', slug, path };
    }
  }

  if (path.startsWith('/guias/')) {
    const slug = path.slice('/guias/'.length, -1);
    if (GUIDE_BY_SLUG.has(slug)) {
      return { kind: 'guide', slug, path };
    }
  }

  return { kind: 'not-found', path };
}

export function buildCanonicalUrl(pathname: string): string {
  return `${SITE_ORIGIN}${normalizePath(pathname)}`;
}

export function getCategoryPath(slug: string): string {
  return `/categorias/${slug}/`;
}

export function getProductPath(slug: string): string {
  return `/artigos/${slug}/`;
}

export function getGuidePath(slug: string): string {
  return `/guias/${slug}/`;
}
