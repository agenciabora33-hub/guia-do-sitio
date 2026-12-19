import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { getArticleByLinkId } from '../data/articles';
import { getUniqueProductByOfferId } from '../data/catalog';
import {
  CATEGORY_LABELS,
  DUPLICATE_OFFER_TO_PRIMARY,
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
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 lg:py-12 space-y-8">
      <header className="space-y-3 border-b border-[#E6E2D8] pb-6">
        <p className="text-xs font-semibold text-[#C85A17]">
          Catálogo completo · {stats.totalLinks} links verificados ({stats.totalUniqueModels}{' '}
          modelos únicos · {stats.totalOffers} ofertas · {stats.totalCategories} categorias gerais)
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          Central de Consulta Rápida de Equipamentos
        </h1>
        <p className="max-w-3xl text-base text-[#57544D]">
          Filtre por pilar, tipo de link ou termo de busca para localizar modelos específicos,
          catálogos gerais de categoria e links para nossas análises e guias. Página de consulta
          rápida marcada como <code>noindex, follow</code>.
        </p>
      </header>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Interactive Filter Toolbar (zero horizontal overflow with flex-wrap) */}
      <section
        aria-label="Filtros do catálogo"
        className="rounded-xl border border-[#E6E2D8] bg-white p-4 sm:p-5 space-y-4"
      >
        <div className="space-y-3">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-[#57544D]">Filtrar por pilar</span>
            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#FAFAF7] p-1.5 border border-[#E6E2D8]">
              <button
                type="button"
                aria-pressed={selectedPillar === 'all'}
                onClick={() => setSelectedPillar('all')}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-colors min-h-[40px] ${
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
                  className={`rounded-md px-3 py-2 text-xs font-medium transition-colors min-h-[40px] ${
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

          <div className="grid gap-3 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5 space-y-1.5">
              <span className="block text-xs font-medium text-[#57544D]">Tipo de link</span>
              <div className="flex flex-wrap gap-1.5 rounded-lg bg-[#FAFAF7] p-1.5 border border-[#E6E2D8]">
                {(
                  [
                    ['all', 'Todos'],
                    ['product', 'Modelos e ofertas'],
                    ['category', 'Catálogos gerais'],
                  ] as const
                ).map(([typeVal, label]) => (
                  <button
                    key={typeVal}
                    type="button"
                    aria-pressed={selectedType === typeVal}
                    onClick={() => setSelectedType(typeVal)}
                    className={`rounded-md px-3 py-2 text-xs font-medium transition-colors min-h-[40px] ${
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

            <div className="md:col-span-7 space-y-1.5">
              <label htmlFor="catalog-filter-input" className="block text-xs font-medium text-[#57544D]">
                Buscar equipamento ou marca
              </label>
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#57544D]" aria-hidden="true" />
                <input
                  id="catalog-filter-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex.: Yosaka, Stihl, Fortek, Brudden, Toyama, bomba..."
                  className="w-full rounded-lg border border-[#D6CFC2] bg-[#FAFAF7] pl-9 pr-3 py-2.5 text-sm text-[#1C1B18] focus:border-[#1E4D2B] focus:bg-white focus:outline-none min-h-[44px]"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#57544D] tabular-nums">
          Exibindo <strong className="text-[#1C1B18]">{filteredItems.length}</strong> de{' '}
          {stats.totalLinks} links do catálogo.
        </p>
      </section>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E6E2D8] bg-[#FAFAF7] text-xs font-semibold text-[#57544D]">
              <th className="px-4 py-3">Item catalogado</th>
              <th className="px-4 py-3">Categoria e guia</th>
              <th className="px-4 py-3">Status editorial</th>
              <th className="px-4 py-3 text-right">Mercado Livre</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E2D8] text-sm">
            {filteredItems.map((item) => {
              const product = item.type === 'product' ? getUniqueProductByOfferId(item.id) : undefined;
              const article = product ? getArticleByLinkId(product.primaryOfferId) : undefined;
              const isSecondaryOffer = Boolean(DUPLICATE_OFFER_TO_PRIMARY[item.id]);
              const guidePath = getGuidePath(item.category);

              return (
                <tr key={item.id} className="bg-white align-top">
                  <td className="px-4 py-3.5 space-y-1 max-w-[360px]">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        className={`rounded px-1.5 py-0.5 font-medium ${
                          item.type === 'category'
                            ? 'bg-[#FEF6EE] text-[#C85A17]'
                            : 'bg-[#FAFAF7] text-[#1E4D2B] border border-[#E6E2D8]'
                        }`}
                      >
                        {item.type === 'category' ? 'Catálogo geral' : 'Oferta de modelo'}
                      </span>
                      {isSecondaryOffer && (
                        <span className="rounded bg-[#FAFAF7] border border-[#D6CFC2] px-1.5 py-0.5 text-[#57544D]">
                          2ª oferta do mesmo modelo
                        </span>
                      )}
                    </div>
                    <p className="font-display font-bold text-[#1C1B18]">
                      {getCleanDisplayName(item)}
                    </p>
                    {product?.brandStatus === 'generico' && (
                      <p className="text-[11px] font-medium text-[#C85A17]">
                        Marca não informada na ficha
                      </p>
                    )}
                    {product?.scopeStatus === 'fora-de-escopo' && (
                      <p className="text-[11px] font-medium text-[#C85A17]">
                        Escopo veicular / predial
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#1C1B18]">
                      {CATEGORY_LABELS[item.category]}
                    </p>
                    <a
                      href={guidePath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(guidePath);
                      }}
                      className="inline-block text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17]"
                    >
                      Abrir guia da categoria
                    </a>
                  </td>

                  <td className="px-4 py-3.5 text-xs space-y-1">
                    {article ? (
                      <a
                        href={getArticlePath(article.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(getArticlePath(article.slug));
                        }}
                        className="font-semibold text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17]"
                      >
                        {product?.indexStatus === 'complete'
                          ? 'Análise completa auditada'
                          : 'Análise parcial em revisão'}
                      </a>
                    ) : (
                      <span className="text-[#57544D]">
                        {item.type === 'category'
                          ? 'Link geral da categoria'
                          : product?.priceInfo
                            ? `Dados parciais (${product.priceInfo.collectedAtBr})`
                            : 'Listagem em revisão'}
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <AffiliateLink
                      item={item}
                      label={item.type === 'category' ? 'Ver categoria' : 'Ver oferta'}
                      variant={item.type === 'category' ? 'secondary' : 'primary'}
                      className="!min-h-[44px] !px-3.5 !py-2 !text-xs"
                      pagePath="/links/"
                      trackingPosition="links-hub-table"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="grid gap-3 md:hidden">
        {filteredItems.map((item) => {
          const product = item.type === 'product' ? getUniqueProductByOfferId(item.id) : undefined;
          const article = product ? getArticleByLinkId(product.primaryOfferId) : undefined;
          const guidePath = getGuidePath(item.category);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#E6E2D8] bg-white p-4 space-y-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#1E4D2B]">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span className="text-[#57544D]">
                    {item.type === 'category' ? 'Catálogo geral' : 'Oferta de modelo'}
                  </span>
                </div>
                <p className="font-display text-sm font-bold text-[#1C1B18]">
                  {getCleanDisplayName(item)}
                </p>
                {product?.brandStatus === 'generico' && (
                  <p className="text-[11px] font-medium text-[#C85A17]">
                    Marca não informada na ficha
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <a
                  href={guidePath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(guidePath);
                  }}
                  className="font-medium text-[#1E4D2B] underline underline-offset-4"
                >
                  Guia da categoria
                </a>
                {article && (
                  <a
                    href={getArticlePath(article.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(getArticlePath(article.slug));
                    }}
                    className="font-medium text-[#C85A17] underline underline-offset-4"
                  >
                    Abrir análise
                  </a>
                )}
              </div>

              <AffiliateLink
                item={item}
                label={item.type === 'category' ? 'Ver categoria no Mercado Livre' : 'Ver oferta no Mercado Livre'}
                variant={item.type === 'category' ? 'secondary' : 'primary'}
                className="w-full"
                pagePath="/links/"
                trackingPosition="links-hub-mobile"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
