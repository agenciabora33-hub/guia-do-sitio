import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { getArticleByLinkId } from '../data/articles';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import {
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
  getCategoryStats,
  type CategoryId,
} from '../utils/links';
import { getArticlePath } from '../utils/routing';

interface GuidePageProps {
  category: CategoryId;
  onNavigate: (path: string) => void;
}

export function GuidePage({ category, onNavigate }: GuidePageProps) {
  const guide = GUIDES_BY_CATEGORY[category];
  const pillar = PILLARS.find((p) => p.id === guide.pillar)!;
  const generalLink = getCategoryGeneralLink(category);
  const categoryStats = getCategoryStats(category);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="mx-auto max-w-5xl min-w-0 px-4 py-10 sm:px-6 lg:py-12 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Caminho de navegação" className="text-xs text-[#57544D] flex flex-wrap items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#1E4D2B] underline underline-offset-4"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={pillar.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(pillar.path);
          }}
          className="hover:text-[#1E4D2B] underline underline-offset-4"
        >
          {pillar.shortTitle}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-medium">{guide.shortTitle}</span>
      </nav>

      {/* Editorial Header */}
      <header className="space-y-4 border-b border-[#E6E2D8] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D]">
          <span className="font-semibold text-[#1E4D2B]">{pillar.shortTitle}</span>
          <span aria-hidden="true">·</span>
          <span>
            Por{' '}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sobre/');
              }}
              className="underline underline-offset-4 hover:text-[#1C1B18]"
            >
              Cláudio Ribeiro
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{categoryStats.productCount} modelos comparados</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Atualizado em {guide.updatedAt}</span>
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          {guide.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-[#57544D]">
          {guide.metaDescription}
        </p>
      </header>

      {/* AEO Executive Answer */}
      <section
        aria-labelledby="direct-answer-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 space-y-4"
      >
        <h2
          id="direct-answer-heading"
          className="font-display text-lg font-bold text-[#1E4D2B]"
        >
          Para quem é cada tipo e resumo técnico direto
        </h2>
        <p className="text-base leading-relaxed text-[#1C1B18]">{guide.directAnswer}</p>
        <ul className="space-y-2 border-t border-[#E6E2D8] pt-4 text-sm text-[#3D3A34] list-disc pl-5">
          {guide.idealFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Practical Rural Scenarios */}
      <section aria-labelledby="scenarios-heading" className="space-y-5">
        <div>
          <h2 id="scenarios-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Qual escolher conforme o cenário da propriedade
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Orientação prática de enquadramento para evitar compra subdimensionada ou superdimensionada.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {guide.scenarios.map((item, idx) => (
            <div
              key={item.propertyProfile}
              className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-4"
            >
              <div className="space-y-2.5">
                <p className="font-mono text-xs text-[#1E4D2B]">Cenário 0{idx + 1}</p>
                <h3 className="font-display text-base font-bold text-[#1C1B18]">
                  {item.propertyProfile}
                </h3>
                <p className="text-sm leading-relaxed text-[#1E4D2B] font-medium">
                  Priorizar: {item.recommendedChoice}
                </p>
              </div>
              <p className="border-t border-[#E6E2D8] pt-3 text-xs leading-relaxed text-[#57544D]">
                <strong className="font-semibold text-[#C85A17]">Quando evitar:</strong>{' '}
                {item.avoidIf}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Checklist: O que conferir na ficha técnica */}
      <section aria-labelledby="checklist-heading" className="space-y-5">
        <h2 id="checklist-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Critérios decisivos na ficha técnica antes de comprar
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {guide.specChecklist.map((point, index) => (
            <div
              key={point.label}
              className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2"
            >
              <p className="font-mono text-xs text-[#C85A17]">0{index + 1}.</p>
              <h3 className="font-display text-base font-bold text-[#1C1B18]">{point.label}</h3>
              <p className="text-sm leading-relaxed text-[#57544D]">{point.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparative Table */}
      <section aria-labelledby="comparison-table-heading" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="comparison-table-heading"
              className="font-display text-2xl font-bold text-[#1C1B18]"
            >
              Tabela comparativa de especificações declaradas
            </h2>
            <p className="text-sm text-[#57544D]">
              Dados organizados conforme especificação publicada pelo fabricante e vendedor.
            </p>
          </div>
          {generalLink && (
            <AffiliateLink
              item={generalLink}
              label="Ver categoria no Mercado Livre"
              variant="secondary"
            />
          )}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                <th className="px-4 py-3">Modelo</th>
                {guide.tableColumns.map((col) => (
                  <th key={col.key} className="px-4 py-3">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3">Atenção principal</th>
                <th className="px-4 py-3 text-right">Mercado Livre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {guide.products.map((prod) => {
                const linkItem = getAffiliateItemById(prod.linkId);
                if (!linkItem) return null;
                const linkedArticle = getArticleByLinkId(prod.linkId);
                return (
                  <tr key={prod.linkId} className="hover:bg-[#FAFAF7]">
                    <td className="px-4 py-3.5 font-semibold text-[#1C1B18]">
                      {linkedArticle ? (
                        <a
                          href={getArticlePath(linkedArticle.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(getArticlePath(linkedArticle.slug));
                          }}
                          className="text-[#1E4D2B] hover:text-[#C85A17] underline underline-offset-4"
                        >
                          {prod.shortName}
                        </a>
                      ) : (
                        prod.shortName
                      )}
                    </td>
                    {guide.tableColumns.map((col) => (
                      <td key={col.key} className="px-4 py-3.5 text-[#57544D] tabular-nums">
                        {prod.declaredSpecs[col.key] ?? 'Conforme anúncio'}
                      </td>
                    ))}
                    <td className="px-4 py-3.5 text-xs text-[#57544D] max-w-[220px]">
                      {prod.attentionPoint}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <AffiliateLink item={linkItem} label="Ver oferta" variant="primary" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {generalLink && (
          <p className="text-xs text-[#57544D]">
            Alternativa caso algum anúncio específico esteja indisponível:{' '}
            <AffiliateLink
              item={generalLink}
              label={`ver seleção geral de ${guide.shortTitle.toLowerCase()} no Mercado Livre`}
              variant="subtle"
              className="text-xs"
            />
            .
          </p>
        )}
      </section>

      {/* Product Breakdown Cards */}
      <section aria-labelledby="products-detail-heading" className="space-y-5">
        <h2
          id="products-detail-heading"
          className="font-display text-2xl font-bold text-[#1C1B18]"
        >
          Análise individual dos {categoryStats.productCount} modelos catalogados
        </h2>

        <div className="grid gap-5 md:grid-cols-2 min-w-0">
          {guide.products.map((prod, idx) => {
            const linkItem = getAffiliateItemById(prod.linkId);
            if (!linkItem) return null;
            const linkedArticle = getArticleByLinkId(prod.linkId);
            return (
              <article
                key={prod.linkId}
                className="min-w-0 flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57544D]">
                    <span className="font-mono text-[#1E4D2B]">0{idx + 1}.</span>
                    <span className="text-right">{prod.idealProfile}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1C1B18]">
                    {linkItem.name}
                  </h3>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-y border-[#E6E2D8] py-3 text-xs">
                    {guide.tableColumns.map((col) => (
                      <div key={col.key}>
                        <dt className="text-[#57544D]">{col.label}</dt>
                        <dd className="font-medium text-[#1C1B18] tabular-nums">
                          {prod.declaredSpecs[col.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="text-sm leading-relaxed text-[#3D3A34]">{prod.buyerNotes}</p>

                  <p className="rounded-lg bg-[#FEF6EE] border border-[#E6E2D8] px-3.5 py-2.5 text-xs leading-relaxed text-[#3D3A34]">
                    <strong className="font-semibold text-[#C85A17]">Ponto de atenção:</strong>{' '}
                    {prod.attentionPoint}
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <AffiliateLink
                    item={linkItem}
                    label="Consultar no Mercado Livre"
                    variant="primary"
                    className="w-full"
                  />
                  {linkedArticle && (
                    <a
                      href={getArticlePath(linkedArticle.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(getArticlePath(linkedArticle.slug));
                      }}
                      className="block text-center text-xs font-semibold text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17] py-1"
                    >
                      Ler artigo dedicado sobre este modelo →
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Buyer Patterns */}
      <section
        aria-labelledby="buyer-patterns-heading"
        className="rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-4"
      >
        <h2
          id="buyer-patterns-heading"
          className="font-display text-2xl font-bold text-[#1C1B18]"
        >
          Pontos de atenção recorrentes nas avaliações de compradores
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
          {guide.buyerPatterns.map((pattern) => (
            <li key={pattern}>{pattern}</li>
          ))}
        </ul>
      </section>

      {/* FAQ Section */}
      {guide.faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="space-y-4">
          <h2 id="faq-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Perguntas frequentes sobre {guide.shortTitle.toLowerCase()}
          </h2>
          <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
            {guide.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-[#1C1B18] hover:bg-[#FAFAF7] min-h-[48px]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#57544D]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#3D3A34]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
