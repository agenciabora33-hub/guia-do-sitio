import { useEffect, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { SearchHit } from '../utils/searchIndex';

interface SearchCatalogProps {
  onNavigate: (path: string) => void;
  placeholder?: string;
  compact?: boolean;
  onResultClick?: () => void;
}

type SearchModule = typeof import('../utils/searchIndex');

export function SearchCatalog({
  onNavigate,
  placeholder = 'Buscar modelo, marca ou dúvida (ex.: Yosaka, roçadeira, Stihl, poço, cerca solar)...',
  compact = false,
  onResultClick,
}: SearchCatalogProps) {
  const [query, setQuery] = useState('');
  const [searchMod, setSearchMod] = useState<SearchModule | null>(null);

  const ensureSearchIndex = () => {
    if (!searchMod) {
      void import('../utils/searchIndex').then((mod) => {
        setSearchMod(mod);
      });
    }
  };

  useEffect(() => {
    if (query.trim().length >= 1 && !searchMod) {
      ensureSearchIndex();
    }
  }, [query]);

  const normalizedLen = query.trim().length;
  const hits: SearchHit[] = searchMod && normalizedLen >= 2 ? searchMod.searchCatalogEntries(query) : [];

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
          onFocus={ensureSearchIndex}
          onChange={(e) => {
            ensureSearchIndex();
            setQuery(e.target.value);
          }}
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

      {normalizedLen >= 2 && searchMod && (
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
