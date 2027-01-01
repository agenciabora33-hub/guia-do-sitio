import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { GUIDES } from '../data/guides';
import { getCategoryPath, getGuidePath, getProductPath } from '../utils/routing';

interface SearchCatalogProps {
  compact?: boolean;
  onNavigate: (path: string) => void;
  onResultClick?: () => void;
}

interface SearchHit {
  type: 'Produto' | 'Guia Técnico' | 'Marca' | 'Categoria';
  title: string;
  subtitle: string;
  path: string;
  imageUrl?: string;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function SearchCatalog({ compact = false, onNavigate, onResultClick }: SearchCatalogProps) {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();

  const results = useMemo<SearchHit[]>(() => {
    const q = normalizeText(trimmedQuery);
    if (!q) return [];

    const hits: SearchHit[] = [];

    // 1. Produtos ativos e artigos individuais (/artigos/<slug>/)
    for (const p of PRODUCTS) {
      const hay = normalizeText(
        `${p.name} ${p.h1Title ?? ''} ${p.brand} ${p.categorySlug} ${p.slug} ${p.summaryAnswer}`
      );
      if (hay.includes(q)) {
        hits.push({
          type: 'Produto',
          title: p.name,
          subtitle: `${p.price} em ${p.priceDate}`,
          path: getProductPath(p.slug),
          imageUrl: p.imageUrl,
        });
      }
    }

    // 2. Guias técnicos e guias de marca (/guias/<slug>/)
    for (const g of GUIDES) {
      const hay = normalizeText(
        `${g.title} ${g.shortTitle} ${g.slug} ${g.metaDescription} ${g.brandMatch ?? ''}`
      );
      if (hay.includes(q)) {
        hits.push({
          type: g.kind === 'brand' ? 'Marca' : 'Guia Técnico',
          title: g.shortTitle,
          subtitle: g.title,
          path: getGuidePath(g.slug),
        });
      }
    }

    // 3. Categorias (/categorias/<slug>/)
    for (const c of CATEGORIES) {
      const hay = normalizeText(`${c.name} ${c.shortDesc}`);
      if (hay.includes(q)) {
        hits.push({
          type: 'Categoria',
          title: c.name,
          subtitle: c.shortDesc,
          path: getCategoryPath(c.slug),
        });
      }
    }

    return hits.slice(0, 8);
  }, [trimmedQuery]);

  const handleSelect = (path: string) => {
    onNavigate(path);
    onResultClick?.();
  };

  return (
    <div className="w-full">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4E47]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar produto, marca, guia técnico ou categoria (ex.: Stihl, Toyama, 2T, bomba)..."
          aria-label="Buscar produto, marca, guia técnico ou categoria"
          className={`w-full rounded-xl border border-[#E6E6DF] bg-white pl-10 pr-4 text-[#1C1B18] placeholder:text-[#6B6F68] focus:border-[#1E4D2B] focus:outline-none focus:ring-2 focus:ring-[#1E4D2B]/15 ${
            compact ? 'min-h-[44px] text-sm' : 'min-h-[50px] text-base'
          }`}
        />
      </div>

      {trimmedQuery && (
        <div className="mt-2.5 rounded-xl border border-[#E6E6DF] bg-white p-2 shadow-sm">
          {results.length === 0 ? (
            <p className="px-3 py-2.5 text-sm text-[#4A4E47]">
              Nenhum resultado encontrado para &ldquo;{trimmedQuery}&rdquo;.
            </p>
          ) : (
            <>
              <ul className="divide-y divide-[#F2F2EC]">
                {results.map((hit) => (
                  <li key={`${hit.type}-${hit.path}`}>
                    <a
                      href={hit.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelect(hit.path);
                      }}
                      className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#FEF6EE] no-underline"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {hit.imageUrl && (
                          <img
                            src={hit.imageUrl}
                            alt=""
                            width={40}
                            height={40}
                            loading="lazy"
                            className="h-10 w-10 shrink-0 rounded-lg border border-[#E6E6DF] bg-white object-contain p-0.5"
                          />
                        )}
                        <div className="min-w-0">
                          <span
                            className={`inline-block text-[11px] font-semibold uppercase tracking-wide ${
                              hit.type === 'Marca'
                                ? 'text-[#C85A17]'
                                : 'text-[#1E4D2B]'
                            }`}
                          >
                            {hit.type}
                          </span>
                          <span className="block truncate text-sm font-bold text-[#1C1B18]">
                            {hit.title}
                          </span>
                          <span className="block truncate text-xs text-[#4A4E47]">
                            {hit.subtitle}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#C85A17]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="border-t border-[#F2F2EC] px-3 pt-2 pb-1 text-xs text-[#4A4E47]">
                Mostrando até 8 correspondências em produtos, guias e categorias para &ldquo;
                {trimmedQuery}&rdquo;.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
