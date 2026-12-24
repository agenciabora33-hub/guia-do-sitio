import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { HelpfulFeedback } from '../components/HelpfulFeedback';
import { MobileGuideBar } from '../components/MobileGuideBar';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { getArticleByLinkId } from '../data/articles';
import { getUniqueProductByOfferId } from '../data/catalog';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import { HOME_LANDING_PAGES } from '../data/homeSummary';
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
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: 'smooth' });
  };

  return (
    <>
      <article className="mx-auto max-w-[1120px] min-w-0 px-4 pt-8 pb-24 sm:px-6 lg:py-10 space-y-10">
      {/* Breadcrumb + Author Byline */}
      <div className="space-y-2">
        <nav
          aria-label="Caminho de navegação"
          className="flex items-center gap-1.5 text-sm text-[#3D3A34] overflow-hidden whitespace-nowrap"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="shrink-0 font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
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
            className="shrink-0 font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
          >
            {pillar.shortTitle}
          </a>
          <span aria-hidden="true" className="shrink-0">
            /
          </span>
          <span className="truncate text-[#1C1B18] font-bold">{guide.shortTitle}</span>
        </nav>

        <AuthorByline
          publishedAtBr={guide.publishedAtBr}
          updatedAtBr={guide.updatedAtBr}
          onNavigate={onNavigate}
          extraLabel={`${categoryStats.uniqueModelCount} equipamentos catalogados`}
        />
      </div>

      {/* Pending indexation warning */}
      {guide.indexStatus !== 'complete' && (
        <aside
          aria-label="Status de verificação do guia"
          className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 shadow-sm space-y-2"
        >
          <div className="flex items-center gap-2 text-base sm:text-sm font-bold text-[#C85A17]">
            <Info className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span>Guia em atualização editorial</span>
          </div>
          <p className="text-base sm:text-sm leading-[1.6] text-[#1C1B18]">
            A estrutura técnica e as faixas de uso já estão organizadas, mas parte dos modelos
            listados ainda aguarda verificação de foto oficial, faixa de preço datada, reputação da
            loja e avaliações. Campos sem coleta exibem explicitamente &quot;Pendente de
            verificação&quot;.
          </p>
        </aside>
      )}

      {/* Editorial Header */}
      <header className="space-y-4 border-b border-[#D6CFC2] pb-7">
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.12]">
          {guide.title}
        </h1>
        <p className="max-w-3xl text-base leading-[1.6] text-[#3D3A34]">
          {guide.metaDescription}
        </p>
        <p className="text-xs sm:text-sm leading-[1.5] text-[#3D3A34] tabular-nums">
          Todas as informações foram verificadas em {guide.updatedAtBr} (sujeito a alteração na data da compra).
        </p>
      </header>

      {/* AEO Direct Answer */}
      <section
        aria-labelledby="direct-answer-heading"
        className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-4"
      >
        <h2 id="direct-answer-heading" className="font-display text-xl font-bold text-[#1E4D2B] leading-snug">
          Resumo técnico por faixa de uso
        </h2>
        <p className="text-base leading-[1.6] text-[#1C1B18]">{guide.directAnswer}</p>
        <ul className="space-y-2 border-t border-[#D6CFC2] pt-4 text-base sm:text-sm leading-[1.6] text-[#1C1B18] list-disc pl-5">
          {guide.idealFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} compact confirmedDateBr={guide.updatedAtBr} />

      {/* Horizontal Carousel of Analyzed Models (PRD v2.0 Section 5.3) */}
      {guide.products.length > 1 && (
        <section aria-labelledby="guide-carousel-heading" className="space-y-3 scroll-mt-24">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="guide-carousel-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#1C1B18] leading-snug scroll-mt-24"
            >
              Modelos analisados nesta categoria
            </h2>
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Rolar modelos para a esquerda"
                onClick={() => scrollCarousel(-1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6CFC2] bg-white text-[#1E4D2B] hover:border-[#1E4D2B] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Rolar modelos para a direita"
                onClick={() => scrollCarousel(1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6CFC2] bg-white text-[#1E4D2B] hover:border-[#1E4D2B] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
          >
            {guide.products.map((entry) => {
              const product = getUniqueProductByOfferId(entry.linkId);
              const article = getArticleByLinkId(entry.linkId);
              const landing = HOME_LANDING_PAGES.find((lp) => lp.offerId === entry.linkId);
              const hasFullAnalysis = Boolean(article || landing);
              const targetHref = article
                ? getArticlePath(article.slug)
                : landing
                  ? landing.path
                  : `#modelo-${entry.linkId}`;

              return (
                <a
                  key={`carousel-${entry.linkId}`}
                  href={targetHref}
                  onClick={(e) => {
                    if (hasFullAnalysis) {
                      e.preventDefault();
                      onNavigate(targetHref);
                    }
                  }}
                  className="snap-start shrink-0 w-[250px] sm:w-[270px] rounded-xl border border-[#D6CFC2] bg-white p-4 shadow-sm hover:border-[#1E4D2B] transition-colors flex flex-col justify-between gap-3 no-underline"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2 py-0.5 text-xs font-bold text-[#1E4D2B]">
                      {entry.bestForBadge}
                    </span>
                    <p className="font-display text-base font-bold text-[#1C1B18] leading-snug line-clamp-2">
                      {entry.shortName}
                    </p>
                  </div>
                  <div className="space-y-1 border-t border-[#D6CFC2]/70 pt-2.5">
                    <p className="text-sm font-semibold text-[#1E4D2B] tabular-nums">
                      {product?.priceInfo
                        ? `${product.priceInfo.formattedRange} · ${product.priceInfo.collectedAtBr}`
                        : 'Preço sob consulta'}
                    </p>
                    <p className="text-xs font-semibold text-[#C85A17] inline-flex items-center gap-1">
                      <span>{hasFullAnalysis ? 'Ler análise' : 'Ver ficha abaixo'}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Neutral Equipment Catalog Cards (Zero comparison tables) */}
      <section aria-labelledby="catalog-cards-heading" className="space-y-4">
        <div className="space-y-1.5">
          <h2 id="catalog-cards-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Fichas individuais desta categoria ({guide.products.length} modelos únicos)
          </h2>
          <p className="text-base leading-[1.6] text-[#3D3A34]">
            Fichas individuais com foto, especificação declarada pelo vendedor, valor datado,
            garantia/acessórios e alerta objetivo de cada anúncio.
          </p>
        </div>

        {/* Responsive Independent Model Cards */}
        <div className="grid gap-4 md:grid-cols-2">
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
                id={`modelo-${entry.linkId}`}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-4 scroll-mt-24"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={product?.image}
                      productName={entry.shortName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <span className="inline-block rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2.5 py-0.5 text-sm font-bold text-[#1E4D2B]">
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
                          className="font-display text-lg font-bold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                        >
                          {entry.shortName}
                        </a>
                      ) : (
                        <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                          {entry.shortName}
                        </h3>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[#3D3A34]">
                      {product?.brand ?? 'Marca a confirmar'} ·{' '}
                      {guide.tableColumns
                        .slice(0, 2)
                        .map((c) => entry.declaredSpecs[c.key])
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#D6CFC2] bg-[#FAFAF7] p-4 text-[15px] font-normal leading-[1.6] space-y-2 text-[#3D3A34]">
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Uso indicado:</strong> {entry.idealProfile}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Preço / Avaliações:</strong>{' '}
                    {product?.priceInfo
                      ? `${product.priceInfo.formattedRange} (${product.priceInfo.collectedAtBr})`
                      : 'Preço pendente'}{' '}
                    · {entry.buyerNotes}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Garantia e acessórios:</strong> {entry.warrantyReturnNote} ·{' '}
                    {entry.accessoriesNote}
                  </p>
                  <p className="text-[#C85A17] font-normal">
                    <strong className="font-semibold text-[#C85A17]">Ponto de atenção:</strong> {entry.attentionPoint}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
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
          <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-base font-bold text-[#1C1B18]">
                Explorar catálogo completo de {CATEGORY_LABELS[category]}
              </p>
              <p className="text-base sm:text-sm leading-[1.6] text-[#3D3A34]">
                Veja todas as ofertas ativas e faixas de preço diretamente no Mercado Livre.
              </p>
            </div>
            <AffiliateLink
              item={generalLink}
              label={`Catálogo geral de ${CATEGORY_LABELS[category]}`}
              variant="secondary"
              className="w-full sm:w-auto"
              pagePath={guidePath}
              trackingPosition="guide-category-general"
            />
          </div>
        )}
      </section>

      {/* Practical Sizing Guide Below Table */}
      <section aria-labelledby="sizing-scenarios-heading" className="space-y-4">
        <h2 id="sizing-scenarios-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
          Como dimensionar para o seu terreno ou propriedade
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {guide.scenarios.map((scenario) => (
            <div
              key={scenario.propertyProfile}
              className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-2.5"
            >
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] leading-snug">
                {scenario.propertyProfile}
              </h3>
              <p className="text-[15px] font-semibold text-[#1C1B18]">{scenario.recommendedChoice}</p>
              <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">{scenario.avoidIf}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Unclear Ad Patterns & Receipt Checklist */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
          <h2 className="font-display text-xl font-bold text-[#C85A17] flex items-start gap-2.5 leading-snug">
            <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
            <span>O que os anúncios costumam não deixar claro</span>
          </h2>
          <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
            {guide.unclearAdsPatterns.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
          <h2 className="font-display text-xl font-bold text-[#1E4D2B] flex items-start gap-2.5 leading-snug">
            <ShieldCheck className="h-6 w-6 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
            <span>Checklist rápido no recebimento</span>
          </h2>
          <ol className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-decimal pl-5">
            {guide.receiptChecklist.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      {guide.faqs.length > 0 && (
        <section aria-labelledby="guide-faq-heading" className="mx-auto max-w-[760px] space-y-4">
          <h2 id="guide-faq-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Perguntas frequentes sobre {CATEGORY_LABELS[category]}
          </h2>
          <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
            {guide.faqs.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1C1B18] hover:bg-[#FEF6EE]/60 min-h-[52px]"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-[#3D3A34]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-base leading-[1.6] text-[#1C1B18]">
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
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4 rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#3D3A34]">Pilar completo</p>
          <p className="font-display text-lg font-bold text-[#1C1B18]">{pillar.title}</p>
        </div>
        <a
          href={pillar.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(pillar.path);
          }}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-[#1E4D2B] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm hover:bg-[#15381F] min-h-[48px]"
        >
          <span>Explorar pilar {pillar.shortTitle}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <HelpfulFeedback pagePath={guidePath} />

        <AuthorSignatureCard updatedAtBr={guide.updatedAtBr} onNavigate={onNavigate} />
        <AffiliateDisclosure onNavigate={onNavigate} compact />
      </article>

      <MobileGuideBar
        itemCount={guide.products.length}
        itemsTargetHref="#catalog-cards-heading"
        indexItems={[
          { label: 'Resumo técnico por faixa', href: '#direct-answer-heading' },
          ...(guide.products.length > 1
            ? [{ label: 'Modelos analisados (carrossel)', href: '#guide-carousel-heading' }]
            : []),
          { label: `Fichas individuais (${guide.products.length})`, href: '#catalog-cards-heading' },
          { label: 'Como dimensionar', href: '#sizing-scenarios-heading' },
          ...(guide.faqs.length > 0 ? [{ label: 'Perguntas frequentes', href: '#guide-faq-heading' }] : []),
        ]}
        onNavigate={onNavigate}
      />
    </>
  );
}
