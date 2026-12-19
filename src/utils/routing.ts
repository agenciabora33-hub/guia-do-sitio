import { ARTICLE_SLUGS, GUIDE_SLUGS, type CategoryId, type PillarId } from './links.ts';

export type AppRoute =
  | { kind: 'home'; path: '/' }
  | { kind: 'pillar'; pillar: PillarId; path: string }
  | { kind: 'guide'; slug: string; category: CategoryId; path: string }
  | { kind: 'article'; slug: string; path: string }
  | { kind: 'links'; path: '/links/' }
  | { kind: 'sobre'; path: '/sobre/' }
  | { kind: 'como-avaliamos'; path: '/como-avaliamos/' }
  | { kind: 'para-ias'; path: '/para-ias/' }
  | { kind: 'comparativo-equipamentos-rurais'; path: '/comparativo-equipamentos-rurais/' }
  | { kind: 'not-found'; path: string };

export const SITE_ORIGIN = 'https://guiadositio.com.br';

const SLUG_TO_CATEGORY: Record<string, CategoryId> = Object.entries(GUIDE_SLUGS).reduce(
  (acc, [category, slug]) => {
    acc[slug] = category as CategoryId;
    return acc;
  },
  {} as Record<string, CategoryId>
);

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function resolveRoute(pathname: string): AppRoute {
  const path = normalizePath(pathname);

  if (path === '/') return { kind: 'home', path: '/' };
  if (path === '/manutencao/') return { kind: 'pillar', pillar: 'manutencao', path };
  if (path === '/pulverizacao/') return { kind: 'pillar', pillar: 'pulverizacao', path };
  if (path === '/agua-irrigacao/') return { kind: 'pillar', pillar: 'agua-irrigacao', path };
  if (path === '/cerca-energia/') return { kind: 'pillar', pillar: 'cerca-energia', path };
  if (path === '/links/') return { kind: 'links', path: '/links/' };
  if (path === '/sobre/') return { kind: 'sobre', path: '/sobre/' };
  if (path === '/como-avaliamos/') return { kind: 'como-avaliamos', path: '/como-avaliamos/' };
  if (path === '/para-ias/') return { kind: 'para-ias', path: '/para-ias/' };
  if (path === '/comparativo-equipamentos-rurais/') return { kind: 'comparativo-equipamentos-rurais', path: '/comparativo-equipamentos-rurais/' };

  if (path.startsWith('/guias/')) {
    const slug = path.slice('/guias/'.length, -1);
    const category = SLUG_TO_CATEGORY[slug];
    if (category) {
      return { kind: 'guide', slug, category, path };
    }
  }

  if (path.startsWith('/artigos/')) {
    const slug = path.slice('/artigos/'.length, -1);
    if (ARTICLE_SLUGS.has(slug)) {
      return { kind: 'article', slug, path };
    }
  }

  return { kind: 'not-found', path };
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = normalizePath(pathname);
  return `${SITE_ORIGIN}${normalized}`;
}

export function getGuidePath(category: CategoryId): string {
  return `/guias/${GUIDE_SLUGS[category]}/`;
}

export function getArticlePath(slug: string): string {
  return `/artigos/${slug}/`;
}
