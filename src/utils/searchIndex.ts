import { ALL_ARTICLES } from '../data/articles.ts';
import { UNIQUE_PRODUCTS } from '../data/catalog.ts';
import { ALL_GUIDES } from '../data/guides.ts';
import { CATEGORY_LABELS, INACTIVE_ARTICLE_SLUGS, PILLARS } from './links.ts';
import { getArticlePath, getGuidePath } from './routing.ts';

export interface SearchHit {
  key: string;
  kind: 'Pilar' | 'Guia da categoria' | 'Análise de modelo';
  title: string;
  subtitle: string;
  path: string;
  badge?: string;
  isComplete?: boolean;
}

export function normalizeQueryText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function searchCatalogEntries(rawQuery: string): SearchHit[] {
  const normalized = normalizeQueryText(rawQuery);
  if (normalized.length < 2) return [];

  const results: SearchHit[] = [];

  for (const prod of UNIQUE_PRODUCTS) {
    const haystack = normalizeQueryText(
      `${prod.confirmedDisplayName} ${prod.spreadsheetName} ${prod.brand} ${CATEGORY_LABELS[prod.category]} ${prod.ruralUsefulness}`
    );
    if (haystack.includes(normalized)) {
      const path =
        prod.articleSlug && !INACTIVE_ARTICLE_SLUGS.has(prod.articleSlug)
          ? getArticlePath(prod.articleSlug)
          : getGuidePath(prod.category);
      results.push({
        key: `prod-${prod.id}`,
        kind: 'Análise de modelo',
        title: prod.confirmedDisplayName,
        subtitle: `${CATEGORY_LABELS[prod.category]} · ${prod.ruralUsefulness}`,
        path,
        badge:
          prod.indexStatus === 'complete'
            ? 'Análise completa'
            : prod.catalogStatus === 'publicado'
              ? 'Publicado'
              : 'Revisado',
        isComplete: prod.indexStatus === 'complete',
      });
    }
  }

  for (const article of ALL_ARTICLES) {
    if (INACTIVE_ARTICLE_SLUGS.has(article.slug)) continue;
    if (results.some((r) => r.path === getArticlePath(article.slug))) continue;
    const haystack = normalizeQueryText(
      `${article.title} ${article.searchIntent} ${article.shortTitle}`
    );
    if (haystack.includes(normalized)) {
      results.push({
        key: `art-${article.slug}`,
        kind: 'Análise de modelo',
        title: article.shortTitle,
        subtitle: article.subtitle,
        path: getArticlePath(article.slug),
      });
    }
  }

  for (const guide of ALL_GUIDES) {
    const haystack = normalizeQueryText(`${guide.title} ${guide.shortTitle} ${guide.directAnswer}`);
    if (haystack.includes(normalized)) {
      results.push({
        key: `guide-${guide.slug}`,
        kind: 'Guia da categoria',
        title: guide.shortTitle,
        subtitle: guide.metaDescription,
        path: getGuidePath(guide.category),
      });
    }
  }

  for (const pillar of PILLARS) {
    const haystack = normalizeQueryText(`${pillar.title} ${pillar.description}`);
    if (haystack.includes(normalized)) {
      results.push({
        key: `pillar-${pillar.id}`,
        kind: 'Pilar',
        title: pillar.title,
        subtitle: pillar.description,
        path: pillar.path,
      });
    }
  }

  return results
    .sort((a, b) => Number(Boolean(b.isComplete)) - Number(Boolean(a.isComplete)))
    .slice(0, 8);
}
