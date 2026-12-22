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

  const trimmedQuery = query.trim();
  const normalizedLen = trimmedQuery.length;
  const hits: SearchHit[] = searchMod && normalizedLen >= 2 ? searchMod.searchCatalogEntries(trimmedQuery) : [];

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
          className="pointer-events-none absolute left-3.5 h-5 w-5 text-[#3D3A34]"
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
          className={`w-full rounded-xl border-2 border-[#D6CFC2] bg-white pl-11 pr-11 text-base text-[#1C1B18] placeholder:text-[#57544D] focus:border-[#1E4D2B] focus:outline-none min-h-[48px] ${
            compact ? 'py-2.5' : 'py-3'
          }`}
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Limpar busca"
            className="absolute right-1.5 rounded-lg p-2 text-[#3D3A34] hover:bg-[#FAFAF7] hover:text-[#1C1B18] min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {normalizedLen >= 2 && searchMod && (
        <div
          role="region"
          aria-label="Resultados da busca interna"
          className="mt-2 rounded-xl border border-[#D6CFC2] bg-white shadow-md divide-y divide-[#D6CFC2]"
        >
          {hits.length === 0 ? (
            <div className="p-4 text-base sm:text-sm text-[#3D3A34] flex flex-wrap items-center justify-between gap-2">
              <span>Nenhum equipamento ou guia encontrado para "{trimmedQuery}".</span>
              <a
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('/links/');
                }}
                className="font-bold text-[#C85A17] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#A64810]"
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
                className="flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[#FEF6EE] transition-colors min-h-[56px]"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[#1E4D2B]">{hit.kind}</span>
                    {hit.badge && (
                      <span
                        className={`rounded px-2 py-0.5 font-semibold ${
                          hit.isComplete
                            ? 'bg-[#1E4D2B] text-white'
                            : 'bg-[#FEF6EE] text-[#1E4D2B] border border-[#D6CFC2]'
                        }`}
                      >
                        {hit.badge}
                      </span>
                    )}
                  </div>
                  <p className="font-display text-base font-bold text-[#1C1B18] leading-snug">
                    {hit.title}
                  </p>
                  <p className="text-sm text-[#3D3A34] line-clamp-2">{hit.subtitle}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-[#C85A17]" aria-hidden="true" />
              </a>
            ))
          )}
          {hits.length > 0 && (
            <div className="bg-[#FAFAF7] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#3D3A34]">
              <span>
                Mostrando até {hits.length} correspondências para "{trimmedQuery}".
              </span>
              <a
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('/links/');
                }}
                className="font-bold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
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
