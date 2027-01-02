import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/catalog';

interface LinksHubPageProps {
  onNavigate: (path: string) => void;
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function LinksHubPage({ onNavigate }: LinksHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = normalize(query);
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return normalize(`${p.name} ${p.brand} ${p.summaryAnswer}`).includes(q);
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-12">
      <header className="space-y-3 border-b border-[#E6E6DF] pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          Catálogo @guiadositio · {CATEGORIES.length} categorias · {PRODUCTS.length} equipamentos ativos
        </p>
        <h1 className="font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight text-[#1C1B18] sm:text-4xl">
          Catálogo Completo de Equipamentos
        </h1>
        <p className="max-w-3xl text-base leading-[1.65] text-[#4A4E47]">
          Filtre por categoria ou busque por marca e modelo para acessar cada análise com foto real,
          manual verificado e preço de referência com a data real de consulta exibida em cada modelo.
        </p>
      </header>

      <section
        aria-label="Filtros do catálogo"
        className="space-y-4 rounded-2xl border border-[#E6E6DF] bg-white p-5"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4E47]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar por marca, modelo ou aplicação..."
            aria-label="Filtrar catálogo"
            className="min-h-[46px] w-full rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] pl-10 pr-4 text-sm text-[#1C1B18] focus:border-[#1E4D2B] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1E4D2B] text-white'
                : 'border border-[#E6E6DF] bg-[#FAFAF7] text-[#1C1B18] hover:border-[#1E4D2B]'
            }`}
          >
            Todas ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1E4D2B] text-white'
                    : 'border border-[#E6E6DF] bg-[#FAFAF7] text-[#1C1B18] hover:border-[#1E4D2B]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </section>

      <p className="text-sm text-[#4A4E47]">
        Exibindo <strong className="text-[#1C1B18]">{filteredProducts.length}</strong> de{' '}
        {PRODUCTS.length} equipamentos ativos.
      </p>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#E6E6DF] bg-white p-8 text-center text-[#4A4E47]">
          Nenhum equipamento encontrado para os filtros atuais.
        </div>
      ) : (
        <div
          className={
            filteredProducts.length <= 2
              ? 'grid max-w-4xl gap-6 sm:grid-cols-2'
              : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.slug}
              product={product}
              onNavigate={onNavigate}
              eager={idx < 4}
            />
          ))}
        </div>
      )}

      <section
        aria-label="Canais oficiais do Guia do Sítio"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E6DF] pt-6 text-sm text-[#4A4E47]"
      >
        <span>Canais oficiais do Guia do Sítio:</span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://www.instagram.com/guiadositio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
          >
            Instagram @guiadositio
          </a>
          <a
            href="https://www.youtube.com/@Guia-Do-S%C3%ADtio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
          >
            YouTube @Guia-Do-Sítio
          </a>
          <a
            href="https://br.pinterest.com/guiadositio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
          >
            Pinterest @guiadositio
          </a>
        </div>
      </section>
    </div>
  );
}
