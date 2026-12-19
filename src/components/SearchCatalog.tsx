import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_ARTICLES } from '../data/articles';
import { UNIQUE_PRODUCTS } from '../data/catalog';
import { ALL_GUIDES } from '../data/guides';
import { CATEGORY_LABELS, PILLARS, getAffiliateItemById } from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface SearchCatalogProps {
  onNavigate: (path: string) => void;
  placeholder?: string;
  compact?: boolean;
  onResultClick?: () => void;
}

interface SearchHit {
  key: string;
  kind: 'Pilar' | 'Guia comparativo' | 'Análise de modelo' | 'Modelo no catálogo';
  title: string;
  subtitle: string;
  path: string;
  badge?: string;
  isComplete?: boolean;
}

function normalizeQueryText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function SearchCatalog({
  onNavigate,
  placeholder = 'Buscar modelo, marca ou dúvida (ex.: Yosaka, roçadeira, Stihl, poço, cerca solar)...',
  compact = false,
  onResultClick,
}: SearchCatalogProps) {
  const [query, setQuery] = useState('');
  const normalized = normalizeQueryText(query);

  const hits = useMemo<SearchHit[]>(() => {
    if (normalized.length < 2) return [];

    const results: SearchHit[] = [];

    for (const prod of UNIQUE_PRODUCTS) {
      const haystack = normalizeQueryText(
        `${prod.confirmedDisplayName} ${prod.spreadsheetName} ${prod.brand} ${CATEGORY_LABELS[prod.category]} ${prod.ruralUsefulness}`
      );
      if (haystack.includes(normalized)) {
        const path = prod.articleSlug
          ? getArticlePath(prod.articleSlug)
          : getGuidePath(prod.category);
        results.push({
          key: `prod-${prod.id}`,
          kind: prod.articleSlug ? 'Análise de modelo' : 'Modelo no catálogo',
          title: prod.confirmedDisplayName,
          subtitle: `${CATEGORY_LABELS[prod.category]} · ${prod.ruralUsefulness}`,
          path,
          badge: prod.indexStatus === 'complete' ? 'Análise completa' : 'Em revisão',
          isComplete: prod.indexStatus === 'complete',
        });
      }
    }

    for (const article of ALL_ARTICLES) {
      if (results.some((r) => r.path === getArticlePath(article.slug))) continue;
      const haystack = normalizeQueryText(`${article.title} ${article.searchIntent} ${article.shortTitle}`);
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
          kind: 'Guia comparativo',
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

    // Prioritize complete analyses and dedicated articles first
    return results
      .sort((a, b) => Number(Boolean(b.isComplete)) - Number(Boolean(a.isComplete)))
      .slice(0, 8);
  }, [normalized]);

  const handleSelect = (path: string) => {
    setQuery('');
    onResultClick?.();
    onNavigate(path);
  };

  return (
    <div className="relative w-full">
      <label className="sr-only" htmlFor={compact ? 'header-catalog-search' : 'home-catalog-search'}>
        Buscar equipamentos, guias e modelos no Guia do Sítio
      </label>
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#57544D]"
          aria-hidden="true"
        />
        <input
          id={compact ? 'header-catalog-search' : 'home-catalog-search'}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-[#D6CFC2] bg-white pl-10 pr-10 text-sm text-[#1C1B18] placeholder:text-[#78746B] focus:border-[#1E4D2B] focus:outline-none ${
            compact ? 'py-2.5 min-h-[44px]' : 'py-3 min-h-[48px]'
          }`}
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Limpar busca"
            className="absolute right-2 rounded-lg p-1.5 text-[#57544D] hover:bg-[#FAFAF7] hover:text-[#1C1B18] min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {normalized.length >= 2 && (
        <div
          role="region"
          aria-label="Resultados da busca interna"
          className="mt-2 rounded-xl border border-[#E6E2D8] bg-white shadow-sm divide-y divide-[#E6E2D8]"
        >
          {hits.length === 0 ? (
            <div className="p-4 text-sm text-[#57544D] flex flex-wrap items-center justify-between gap-2">
              <span>Nenhum equipamento ou guia encontrado para "{query}".</span>
              <a
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('/links/');
                }}
                className="font-medium text-[#C85A17] underline underline-offset-4"
              >
                Abrir catálogo completo (52 links)
              </a>
            </div>
          ) : (
            hits.map((hit) => (
              <a
                key={hit.key}
                href={hit.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(hit.path);
                }}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#FEF6EE] transition-colors min-h-[48px]"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-semibold text-[#1E4D2B]">{hit.kind}</span>
                    {hit.badge && (
                      <span
                        className={`rounded px-1.5 py-0.5 font-medium ${
                          hit.isComplete
                            ? 'bg-[#1E4D2B] text-white'
                            : 'bg-[#FAFAF7] text-[#57544D] border border-[#E6E2D8]'
                        }`}
                      >
                        {hit.badge}
                      </span>
                    )}
                  </div>
                  <p className="font-display text-sm font-bold text-[#1C1B18] truncate">
                    {hit.title}
                  </p>
                  <p className="text-xs text-[#57544D] line-clamp-1">{hit.subtitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#C85A17]" aria-hidden="true" />
              </a>
            ))
          )}
          {hits.length > 0 && (
            <div className="bg-[#FAFAF7] px-4 py-2.5 flex items-center justify-between text-xs text-[#57544D]">
              <span>
                Mostrando até {hits.length} correspondências para "{query}".
              </span>
              <a
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('/links/');
                }}
                className="font-medium text-[#1E4D2B] underline underline-offset-4"
              >
                Ver todos no Catálogo
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function getPrimaryItemUrl(offerId: string): string | undefined {
  return getAffiliateItemById(offerId)?.url;
}
