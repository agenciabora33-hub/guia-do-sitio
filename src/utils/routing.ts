import {
  ARTICLE_SLUGS,
  GUIDE_SLUGS,
  INACTIVE_ARTICLE_SLUGS,
  type CategoryId,
  type PillarId,
} from './links.ts';
import {
  BRAND_GUIDE_BY_SLUG,
  INSTITUTIONAL_BY_SLUG,
  TECH_GUIDE_BY_SLUG,
  type InstitutionalPageRecord,
} from '../data/techAndBrandGuides.ts';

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
  | {
      kind: 'nakasaki-78cc';
      path: '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/';
    }
  | {
      kind: 'mestri-m402';
      path: '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/';
    }
  | {
      kind: 'fortg-fg9130';
      path: '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/';
    }
  | {
      kind: 'the-black-tools-52cc';
      path: '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/';
    }
  | {
      kind: 'stihl-ms-162';
      path: '/manutencao/motosserra-a-gasolina-stihl-ms-162/';
    }
  | { kind: 'institutional'; slug: InstitutionalPageRecord['slug']; path: string }
  | { kind: 'tech-guide'; slug: string; path: string }
  | { kind: 'brand-guide'; slug: string; path: string }
  | { kind: 'not-found'; path: string };

export const SITE_ORIGIN = 'https://guiadositio.com.br';
export const NAKASAKI_78CC_PATH =
  '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/';
export const MESTRI_M402_PATH =
  '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/';
export const FORTG_FG9130_PATH =
  '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/';
export const THE_BLACK_TOOLS_52CC_PATH =
  '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/';
export const STIHL_MS_162_PATH =
  '/manutencao/motosserra-a-gasolina-stihl-ms-162/';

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
  if (path === '/politica-de-afiliados/') {
    return { kind: 'institutional', slug: 'politica-de-afiliados', path };
  }
  if (path === '/contato/') {
    return { kind: 'institutional', slug: 'contato', path };
  }
  if (path === '/privacidade/') {
    return { kind: 'institutional', slug: 'privacidade', path };
  }
  if (path === '/para-ias/') return { kind: 'para-ias', path: '/para-ias/' };
  if (path === '/comparativo-equipamentos-rurais/') return { kind: 'comparativo-equipamentos-rurais', path: '/comparativo-equipamentos-rurais/' };
  if (path === NAKASAKI_78CC_PATH) return { kind: 'nakasaki-78cc', path: NAKASAKI_78CC_PATH };
  if (path === MESTRI_M402_PATH) return { kind: 'mestri-m402', path: MESTRI_M402_PATH };
  if (path === FORTG_FG9130_PATH) return { kind: 'fortg-fg9130', path: FORTG_FG9130_PATH };
  if (path === THE_BLACK_TOOLS_52CC_PATH) {
    return { kind: 'the-black-tools-52cc', path: THE_BLACK_TOOLS_52CC_PATH };
  }
  if (path === STIHL_MS_162_PATH) return { kind: 'stihl-ms-162', path: STIHL_MS_162_PATH };

  if (path.startsWith('/guias/')) {
    const slug = path.slice('/guias/'.length, -1);
    const category = SLUG_TO_CATEGORY[slug];
    if (category) {
      return { kind: 'guide', slug, category, path };
    }
    if (TECH_GUIDE_BY_SLUG.has(slug)) {
      return { kind: 'tech-guide', slug, path };
    }
    if (BRAND_GUIDE_BY_SLUG.has(slug)) {
      return { kind: 'brand-guide', slug, path };
    }
  }

  if (path.startsWith('/artigos/')) {
    const slug = path.slice('/artigos/'.length, -1);
    if (ARTICLE_SLUGS.has(slug) && !INACTIVE_ARTICLE_SLUGS.has(slug)) {
      return { kind: 'article', slug, path };
    }
  }

  void INSTITUTIONAL_BY_SLUG;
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
