import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { getArticleByLinkId } from '../data/articles';
import {
  CATEGORY_LABELS,
  PILLARS,
  filterAffiliateItems,
  getCatalogStats,
  getCleanDisplayName,
  type AffiliateItemType,
  type PillarId,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface LinksHubPageProps {
  onNavigate: (path: string) => void;
}

export function LinksHubPage({ onNavigate }: LinksHubPageProps) {
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [selectedType, setSelectedType] = useState<AffiliateItemType | 'all'>('all');
  const [query, setQuery] = useState('');
  const stats = getCatalogStats();

  const filteredItems = useMemo(
    () =>
      filterAffiliateItems({
        pillar: selectedPillar,
        type: selectedType,
        query,
      }),
    [selectedPillar, selectedType, query]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12 space-y-8">
      <header className="space-y-3 border-b border-[#E6E2D8] pb-6">
        <p className="text-xs font-medium text-[#C85A17]">
          Índice centralizado · {stats.totalLinks} links no Mercado Livre ({stats.totalProducts}{' '}
          modelos + {stats.totalCategories} catálogos gerais)
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          Central de Consulta Rápida de Equipamentos
        </h1>
        <p className="max-w-3xl text-base text-[#57544D]">
          Consulte todos os equipamentos e links gerais de categoria catalogados nos{' '}
          {stats.totalPillars} pilares do Guia do Sítio. Use os filtros para localizar um modelo ou
          abrir o respectivo guia técnico.
        </p>
      </header>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Interactive Filter Toolbar */}
      <section
        aria-label="Filtros do catálogo"
        className="rounded-xl border border-[#E6E2D8] bg-white p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div className="space-y-2 min-w-0">
              <span className="block text-xs font-medium text-[#57544D]">Filtrar por pilar</span>
              <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#FAFAF7] p-1 border border-[#E6E2D8]">
                <button
                  type="button"
                  aria-pressed={selectedPillar === 'all'}
                  onClick={() => setSelectedPillar('all')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    selectedPillar === 'all'
                      ? 'bg-[#1E4D2B] text-white'
                      : 'text-[#57544D] hover:text-[#1C1B18]'
                  }`}
                >
                  Todos os pilares
                </button>
                {PILLARS.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-pressed={selectedPillar === pillar.id}
                    onClick={() => setSelectedPillar(pillar.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      selectedPillar === pillar.id
                        ? 'bg-[#1E4D2B] text-white'
                        : 'text-[#57544D] hover:text-[#1C1B18]'
                    }`}
                  >
                    {pillar.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end shrink-0">
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#57544D]">Tipo de link</span>
                <div className="flex gap-1 rounded-lg bg-[#FAFAF7] p-1 border border-[#E6E2D8]">
                  {(
                    [
                      ['all', 'Todos'],
                      ['product', 'Produtos'],
                      ['category', 'Gerais'],
                    ] as const
                  ).map(([typeVal, label]) => (
                    <button
                      key={typeVal}
                      type="button"
                      aria-pressed={selectedType === typeVal}
                      onClick={() => setSelectedType(typeVal)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                        selectedType === typeVal
                          ? 'bg-[#C85A17] text-white'
                          : 'text-[#57544D] hover:text-[#1C1B18]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 sm:w-64">
                <label htmlFor="catalog-search" className="block text-xs font-medium text-[#57544D]">
                  Buscar equipamento ou marca
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57544D]"
                    aria-hidden="true"
                  />
                  <input
                    id="catalog-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ex.: Husqvarna, Toyama..."
                    className="w-full rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] py-2 pl-9 pr-3 text-sm text-[#1C1B18] placeholder:text-[#57544D]/70 focus:border-[#1E4D2B] focus:outline-none min-h-[40px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#E6E2D8] pt-3 text-xs text-[#57544D]">
          <span className="tabular-nums" data-testid="links-count">
            Exibindo {filteredItems.length} de {stats.totalLinks} itens catalogados
          </span>
          {(selectedPillar !== 'all' || selectedType !== 'all' || query !== '') && (
            <button
              type="button"
              onClick={() => {
                setSelectedPillar('all');
                setSelectedType('all');
                setQuery('');
              }}
              className="font-medium text-[#C85A17] hover:underline"
            >
              Limpar filtros
            </button>
          )}
        </div>
      </section>

      {/* Results */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-[#E6E2D8] bg-white p-10 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#1C1B18]">
            Nenhum equipamento encontrado para este filtro
          </p>
          <p className="text-sm text-[#57544D]">
            Tente limpar a busca ou selecionar outro pilar editorial.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                <th className="px-4 py-3">Equipamento / Categoria</th>
                <th className="px-4 py-3">Pilar</th>
                <th className="px-4 py-3">Guia técnico</th>
                <th className="px-4 py-3 text-right">Mercado Livre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {filteredItems.map((item) => {
                const pillarMeta = PILLARS.find((p) => p.id === item.pillar)!;
                const guidePath = getGuidePath(item.category);
                const article = getArticleByLinkId(item.id);
                return (
                  <tr key={item.id} className="hover:bg-[#FAFAF7]">
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#1C1B18]">{getCleanDisplayName(item)}</p>
                      <p className="text-xs text-[#57544D]">
                        {CATEGORY_LABELS[item.category]} ·{' '}
                        {item.type === 'category'
                          ? 'Link geral de categoria (alternativa/fallback)'
                          : 'Produto específico'}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[#57544D] whitespace-nowrap">
                      <a
                        href={pillarMeta.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(pillarMeta.path);
                        }}
                        className="hover:text-[#1E4D2B] underline underline-offset-4"
                      >
                        {pillarMeta.shortTitle}
                      </a>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <a
                          href={guidePath}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(guidePath);
                          }}
                          className="text-[#1E4D2B] font-medium hover:text-[#C85A17] underline underline-offset-4"
                        >
                          Ver comparativo
                        </a>
                        {article && (
                          <a
                            href={getArticlePath(article.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getArticlePath(article.slug));
                            }}
                            className="text-xs text-[#C85A17] font-medium hover:text-[#A64810] underline underline-offset-4"
                          >
                            Ler artigo do modelo
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <AffiliateLink
                        item={item}
                        label={item.type === 'category' ? 'Abrir categoria' : 'Ver oferta'}
                        variant={item.type === 'category' ? 'secondary' : 'primary'}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
