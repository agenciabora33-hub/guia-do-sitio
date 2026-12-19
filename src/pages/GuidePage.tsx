import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { getArticleByLinkId } from '../data/articles';
import { getUniqueProductByOfferId } from '../data/catalog';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
  getCategoryStats,
  type CategoryId,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface GuidePageProps {
  category: CategoryId;
  onNavigate: (path: string) => void;
}

export function GuidePage({ category, onNavigate }: GuidePageProps) {
  const guide = GUIDES_BY_CATEGORY[category];
  const pillar = PILLARS.find((p) => p.id === guide.pillar)!;
  const generalLink = getCategoryGeneralLink(category);
  const categoryStats = getCategoryStats(category);
  const guidePath = getGuidePath(category);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="mx-auto max-w-[1120px] min-w-0 px-4 py-8 sm:px-6 lg:py-10 space-y-10">
      {/* Breadcrumb + Author Byline */}
      <div className="space-y-2">
        <nav
          aria-label="Caminho de navegação"
          className="flex items-center gap-1.5 text-xs text-[#57544D] overflow-hidden whitespace-nowrap"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="shrink-0 hover:text-[#1E4D2B] underline underline-offset-4"
          >
            Início
          </a>
          <span aria-hidden="true" className="shrink-0">
            /
          </span>
          <a
            href={pillar.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(pillar.path);
            }}
            className="shrink-0 hover:text-[#1E4D2B] underline underline-offset-4"
          >
            {pillar.shortTitle}
          </a>
          <span aria-hidden="true" className="shrink-0">
            /
          </span>
          <span className="truncate text-[#1C1B18] font-medium">{guide.shortTitle}</span>
        </nav>

        <AuthorByline
          publishedAtBr={guide.publishedAtBr}
          updatedAtBr={guide.updatedAtBr}
          onNavigate={onNavigate}
          extraLabel={`${categoryStats.uniqueModelCount} modelos únicos comparados`}
        />
      </div>

      {/* Pending indexation warning */}
      {guide.indexStatus !== 'complete' && (
        <aside
          aria-label="Status de verificação do guia"
          className="rounded-xl border border-[#C85A17]/40 bg-[#FEF6EE] p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-[#C85A17]">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Guia em auditoria de catálogo (noindex, follow até conclusão de todos os modelos)</span>
          </div>
          <p className="text-xs leading-relaxed text-[#3D3A34]">
            A estrutura técnica e as diferenças entre faixas já estão prontas, mas parte dos modelos
            listados ainda aguarda verificação de foto oficial, faixa de preço datada, reputação da
            loja e avaliações. Campos sem coleta exibem explicitamente &quot;Pendente de
            verificação&quot;.
          </p>
        </aside>
      )}

      {/* Editorial Header */}
      <header className="space-y-4 border-b border-[#E6E2D8] pb-7">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          {guide.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#57544D]">
          {guide.metaDescription}
        </p>
      </header>

      {/* AEO Direct Answer */}
      <section
        aria-labelledby="direct-answer-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 space-y-4"
      >
        <h2 id="direct-answer-heading" className="font-display text-lg font-bold text-[#1E4D2B]">
          Para quem é cada faixa e resumo técnico direto
        </h2>
        <p className="text-base leading-relaxed text-[#1C1B18]">{guide.directAnswer}</p>
        <ul className="space-y-2 border-t border-[#E6E2D8] pt-4 text-sm text-[#3D3A34] list-disc pl-5">
          {guide.idealFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Comparison Matrix (Desktop Table + Mobile Cards) */}
      <section aria-labelledby="comparison-table-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="comparison-table-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Tabela comparativa dos {guide.products.length} modelos únicos catalogados
          </h2>
          <p className="text-sm text-[#57544D]">
            Cada modelo unifica eventuais anúncios duplicados em uma entrada única com foto,
            especificação declarada, preço datado, garantia/acessórios e alerta real.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FAFAF7] text-xs font-semibold text-[#57544D]">
                <th className="px-4 py-3 w-[112px]">Foto</th>
                <th className="px-4 py-3">Modelo e perfil</th>
                <th className="px-4 py-3">Especificação</th>
                <th className="px-4 py-3">Preço, avaliação e garantia</th>
                <th className="px-4 py-3">Ponto de atenção</th>
                <th className="px-4 py-3 text-right">Ofertas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8] text-sm">
              {guide.products.map((entry) => {
                const product = getUniqueProductByOfferId(entry.linkId);
                const primaryItem = getAffiliateItemById(entry.linkId);
                const secondaryItems = (product?.secondaryOfferIds ?? [])
                  .map((id) => getAffiliateItemById(id))
                  .filter((i): i is NonNullable<typeof i> => Boolean(i));
                const article = getArticleByLinkId(entry.linkId);

                return (
                  <tr key={entry.linkId} className="bg-white align-top">
                    <td className="px-4 py-4">
                      <ProductPhotoFrame
                        image={product?.image}
                        productName={entry.shortName}
                        compact
                      />
                    </td>
                    <td className="px-4 py-4 space-y-1.5 max-w-[250px]">
                      <span className="inline-block rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2 py-0.5 text-[11px] font-semibold text-[#1E4D2B]">
                        {entry.bestForBadge}
                      </span>
                      <div>
                        {article ? (
                          <a
                            href={getArticlePath(article.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getArticlePath(article.slug));
                            }}
                            className="font-display font-bold text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17]"
                          >
                            {entry.shortName}
                          </a>
                        ) : (
                          <p className="font-display font-bold text-[#1C1B18]">{entry.shortName}</p>
                        )}
                      </div>
                      <p className="text-xs text-[#57544D]">
                        {product?.brand ?? 'Marca a confirmar'} · {entry.idealProfile}
                      </p>
                      {product?.brandStatus === 'generico' && (
                        <p className="text-[11px] font-semibold text-[#C85A17]">
                          Marca não informada na ficha
                        </p>
                      )}
                      {product?.scopeStatus === 'fora-de-escopo' && (
                        <p className="text-[11px] font-semibold text-[#C85A17]">
                          Escopo veicular / predial
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-xs text-[#3D3A34] space-y-1">
                      {guide.tableColumns.map((col) => (
                        <p key={col.key}>
                          <strong className="text-[#1C1B18]">{col.label}:</strong>{' '}
                          {entry.declaredSpecs[col.key] ?? 'Pendente de verificação'}
                        </p>
                      ))}
                      <p className="text-[#57544D]">{entry.accessoriesNote}</p>
                    </td>
                    <td className="px-4 py-4 text-xs text-[#3D3A34] space-y-1">
                      <p className="font-medium text-[#1C1B18]">
                        {product?.priceInfo
                          ? `${product.priceInfo.formattedRange} (${product.priceInfo.collectedAtBr})`
                          : 'Faixa de preço pendente'}
                      </p>
                      <p className="text-[#57544D]">{entry.buyerNotes}</p>
                      <p className="text-[#1E4D2B]">{entry.warrantyReturnNote}</p>
                    </td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-[#3D3A34] max-w-[230px]">
                      {entry.attentionPoint}
                    </td>
                    <td className="px-4 py-4 text-right space-y-2">
                      {primaryItem && (
                        <AffiliateLink
                          item={primaryItem}
                          label="Ver oferta"
                          variant="primary"
                          className="!min-h-[44px] !px-3.5 !py-2 !text-xs"
                          pagePath={guidePath}
                          trackingPosition="guide-table-primary"
                        />
                      )}
                      {secondaryItems.map((secItem) => (
                        <div key={secItem.id}>
                          <AffiliateLink
                            item={secItem}
                            label="Oferta alternativa"
                            variant="subtle"
                            className="!min-h-[36px] !text-xs"
                            pagePath={guidePath}
                            trackingPosition="guide-table-secondary"
                          />
                        </div>
                      ))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile / Tablet Stacked Model Cards */}
        <div className="grid gap-4 lg:hidden">
          {guide.products.map((entry) => {
            const product = getUniqueProductByOfferId(entry.linkId);
            const primaryItem = getAffiliateItemById(entry.linkId);
            const secondaryItems = (product?.secondaryOfferIds ?? [])
              .map((id) => getAffiliateItemById(id))
              .filter((i): i is NonNullable<typeof i> => Boolean(i));
            const article = getArticleByLinkId(entry.linkId);

            return (
              <div
                key={entry.linkId}
                className="rounded-xl border border-[#E6E2D8] bg-white p-4 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={product?.image}
                      productName={entry.shortName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="inline-block rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2 py-0.5 text-[11px] font-semibold text-[#1E4D2B]">
                      {entry.bestForBadge}
                    </span>
                    <div>
                      {article ? (
                        <a
                          href={getArticlePath(article.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(getArticlePath(article.slug));
                          }}
                          className="font-display text-base font-bold text-[#1E4D2B] underline underline-offset-4"
                        >
                          {entry.shortName}
                        </a>
                      ) : (
                        <h3 className="font-display text-base font-bold text-[#1C1B18]">
                          {entry.shortName}
                        </h3>
                      )}
                    </div>
                    <p className="text-xs text-[#57544D]">
                      {product?.brand ?? 'Marca a confirmar'} ·{' '}
                      {guide.tableColumns
                        .slice(0, 2)
                        .map((c) => entry.declaredSpecs[c.key])
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-[#FAFAF7] p-3 text-xs space-y-1 text-[#3D3A34]">
                  <p>
                    <strong>Uso indicado:</strong> {entry.idealProfile}
                  </p>
                  <p>
                    <strong>Preço / Avaliações:</strong>{' '}
                    {product?.priceInfo
                      ? `${product.priceInfo.formattedRange} (${product.priceInfo.collectedAtBr})`
                      : 'Preço pendente'}{' '}
                    · {entry.buyerNotes}
                  </p>
                  <p>
                    <strong>Garantia e acessórios:</strong> {entry.warrantyReturnNote} ·{' '}
                    {entry.accessoriesNote}
                  </p>
                  <p className="text-[#C85A17]">
                    <strong>Ponto de atenção:</strong> {entry.attentionPoint}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {primaryItem && (
                    <AffiliateLink
                      item={primaryItem}
                      label="Ver oferta no Mercado Livre"
                      variant="primary"
                      className="w-full sm:w-auto"
                      pagePath={guidePath}
                      trackingPosition="guide-card-primary"
                    />
                  )}
                  {secondaryItems.map((secItem) => (
                    <AffiliateLink
                      key={secItem.id}
                      item={secItem}
                      label="Ver oferta alternativa"
                      variant="secondary"
                      className="w-full sm:w-auto"
                      pagePath={guidePath}
                      trackingPosition="guide-card-secondary"
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Category General Link */}
        {generalLink && (
          <div className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-[#1C1B18]">
                Explorar catálogo completo de {CATEGORY_LABELS[category]}
              </p>
              <p className="text-xs text-[#57544D]">
                Veja todas as ofertas ativas e faixas de preço diretamente no Mercado Livre.
              </p>
            </div>
            <AffiliateLink
              item={generalLink}
              label={`Catálogo geral de ${CATEGORY_LABELS[category]}`}
              variant="secondary"
              pagePath={guidePath}
              trackingPosition="guide-category-general"
            />
          </div>
        )}
      </section>

      {/* Practical Sizing Guide Below Table */}
      <section aria-labelledby="sizing-scenarios-heading" className="space-y-4">
        <h2 id="sizing-scenarios-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Como dimensionar para o seu terreno ou propriedade
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {guide.scenarios.map((scenario) => (
            <div
              key={scenario.propertyProfile}
              className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2"
            >
              <h3 className="font-display text-base font-bold text-[#1E4D2B]">
                {scenario.propertyProfile}
              </h3>
              <p className="text-xs font-semibold text-[#1C1B18]">{scenario.recommendedChoice}</p>
              <p className="text-xs leading-relaxed text-[#57544D]">{scenario.avoidIf}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Unclear Ad Patterns & Receipt Checklist */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#C85A17] flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            O que os anúncios costumam não deixar claro
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {guide.unclearAdsPatterns.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#1E4D2B] flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
            Checklist rápido no recebimento
          </h2>
          <ol className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-decimal pl-5">
            {guide.receiptChecklist.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      {guide.faqs.length > 0 && (
        <section aria-labelledby="guide-faq-heading" className="mx-auto max-w-[760px] space-y-4">
          <h2 id="guide-faq-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Perguntas frequentes sobre {CATEGORY_LABELS[category]}
          </h2>
          <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
            {guide.faqs.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-[#1C1B18] hover:bg-[#FAFAF7] min-h-[48px]"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#57544D]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#3D3A34]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Back to Pillar CTA + Author + Disclosure */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E6E2D8] bg-white p-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#57544D]">Pilar completo</p>
          <p className="font-display text-base font-bold text-[#1C1B18]">{pillar.title}</p>
        </div>
        <a
          href={pillar.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(pillar.path);
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white min-h-[44px]"
        >
          <span>Explorar pilar {pillar.shortTitle}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <AuthorSignatureCard updatedAtBr={guide.updatedAtBr} onNavigate={onNavigate} />
      <AffiliateDisclosure onNavigate={onNavigate} compact />
    </article>
  );
}
