import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Star,
  Store,
  XCircle,
} from 'lucide-react';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline } from '../components/AuthorSignature';
import { ExitIntentPopup } from '../components/ExitIntentPopup';
import { HelpfulFeedback } from '../components/HelpfulFeedback';
import { ManufacturerManualSection } from '../components/ManufacturerManualSection';
import {
  NeutralOtherEquipmentSection,
  type NeutralEquipmentCardItem,
} from '../components/NeutralOtherEquipmentSection';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { ALL_ARTICLES, ARTICLES_BY_SLUG, getArticleByLinkId } from '../data/articles';
import { getProductVerificationDate, getUniqueProductByOfferId } from '../data/catalog';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import { formatOneStarSalesRatePtBr } from '../utils/catalogMetrics';
import {
  AFFILIATE_LINK_ATTRS,
  CATEGORY_LABELS,
  INACTIVE_ARTICLE_SLUGS,
  PILLARS,
  getAffiliateItemById,
  getCleanDisplayName,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';
import { trackOutboundAffiliateClick } from '../utils/tracking';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ slug, onNavigate }: ArticlePageProps) {
  const article = ARTICLES_BY_SLUG[slug];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !heroRef.current) return;
    const target = heroRef.current;

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setShowStickyCta(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
        },
        { threshold: 0 }
      );
      observer.observe(target);
      return () => observer.disconnect();
    }

    const onScroll = () => {
      const rect = target.getBoundingClientRect();
      setShowStickyCta(rect.bottom < 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!article) {
    return null;
  }

  const product = getUniqueProductByOfferId(article.linkId)!;
  const primaryOfferItem = getAffiliateItemById(product.primaryOfferId);
  const secondaryOfferItems = product.secondaryOfferIds
    .map((id) => getAffiliateItemById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const pillar = PILLARS.find((p) => p.id === article.pillar)!;
  const guide = GUIDES_BY_CATEGORY[article.category];
  const guidePath = getGuidePath(article.category);
  const articlePath = getArticlePath(article.slug);

  const dataVerificacao = getProductVerificationDate(product, article.updatedAtBr);
  const priceLabel = product.priceInfo ? product.priceInfo.formattedRange : 'Preço sob consulta';
  const oneStarSalesRate =
    product.salesAndReviews?.oneStarCount !== undefined &&
    product.salesAndReviews?.productSalesFloor !== undefined
      ? formatOneStarSalesRatePtBr(
          product.salesAndReviews.oneStarCount,
          product.salesAndReviews.productSalesFloor
        )
      : null;
  const divergentSpecs = article.declaredSpecs.filter((s) => s.isDivergent);

  const otherEquipmentItems: NeutralEquipmentCardItem[] = guide.products
    .filter(
      (p) => p.linkId !== product.primaryOfferId && !product.secondaryOfferIds.includes(p.linkId)
    )
    .slice(0, 4)
    .map((peer) => {
      const peerProduct = getUniqueProductByOfferId(peer.linkId);
      const peerOffer = getAffiliateItemById(peer.linkId);
      const peerArticle = getArticleByLinkId(peer.linkId);
      return {
        id: peer.linkId,
        name: peer.shortName,
        purpose: peerProduct?.ruralUsefulness ?? peer.idealProfile,
        image: peerProduct?.image,
        articlePath:
          peerArticle && !INACTIVE_ARTICLE_SLUGS.has(peerArticle.slug)
            ? getArticlePath(peerArticle.slug)
            : undefined,
        offerItem: peerOffer,
      };
    });

  const relatedArticles = ALL_ARTICLES.filter(
    (a) =>
      a.slug !== article.slug &&
      !INACTIVE_ARTICLE_SLUGS.has(a.slug) &&
      (a.pillar === article.pillar || a.category === article.category)
  ).slice(0, 3);

  const trackHeroClick = (position: string) => {
    if (!primaryOfferItem) return;
    trackOutboundAffiliateClick({
      pagePath: articlePath,
      itemId: primaryOfferItem.id,
      itemType: primaryOfferItem.type,
      category: primaryOfferItem.category,
      position,
      destination: primaryOfferItem.url,
    });
  };

  return (
    <>
      <article className="mx-auto max-w-[1120px] min-w-0 px-4 pt-5 pb-24 sm:px-6 lg:pt-7 lg:pb-12 space-y-10">
        {/* BLOCO 1 — Cabeçalho & Transparência Imediata */}
        <header
          ref={heroRef}
          aria-labelledby="product-landing-h1"
          className="border-b border-[#D6CFC2] pb-7 lg:pb-9"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="space-y-3.5 lg:col-span-7">
              <span className="inline-flex items-center rounded-md bg-[#1E4D2B] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {CATEGORY_LABELS[article.category]}
              </span>

              <h1
                id="product-landing-h1"
                className="font-display font-extrabold tracking-tight text-[#1C1B18] leading-[1.15] text-[clamp(1.7rem,6vw,2.4rem)]"
              >
                {article.title}
              </h1>

              {/* Mobile photo */}
              <div className="lg:hidden pt-1">
                {primaryOfferItem ? (
                  <a
                    href={primaryOfferItem.url}
                    target={AFFILIATE_LINK_ATTRS.target}
                    rel={AFFILIATE_LINK_ATTRS.rel}
                    onClick={() => trackHeroClick('article-hero-image')}
                    aria-label={`Ver foto e oferta de ${getCleanDisplayName(primaryOfferItem)} no Mercado Livre`}
                    className="block mx-auto max-w-[300px] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
                  >
                    <ProductPhotoFrame
                      image={product.image}
                      productName={product.confirmedDisplayName}
                      priority
                    />
                  </a>
                ) : (
                  <div className="mx-auto max-w-[300px]">
                    <ProductPhotoFrame
                      image={product.image}
                      productName={product.confirmedDisplayName}
                      priority
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  {primaryOfferItem && (
                    <AffiliateLink
                      item={primaryOfferItem}
                      label="Valor Atual no Mercado Livre"
                      variant="primary"
                      className="w-full sm:w-auto min-h-[54px]"
                      pagePath={articlePath}
                      trackingPosition="article-hero-primary"
                    />
                  )}
                  {secondaryOfferItems.map((secItem) => (
                    <AffiliateLink
                      key={secItem.id}
                      item={secItem}
                      label="Anúncio alternativo"
                      variant="secondary"
                      className="w-full sm:w-auto"
                      pagePath={articlePath}
                      trackingPosition="article-hero-secondary"
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm leading-[1.5] text-[#3D3A34] tabular-nums">
                  {product.priceInfo
                    ? `Todas as informações foram verificadas em ${dataVerificacao}. Valor do produto ${product.priceInfo.formattedRange} (sujeito a alteração na data da compra).`
                    : `Todas as informações foram verificadas em ${dataVerificacao}. Valor do produto sob consulta no anúncio (sujeito a alteração na data da compra).`}
                </p>
              </div>
            </div>

            {/* Desktop main photo */}
            <div className="hidden lg:block lg:col-span-5 space-y-2">
              {primaryOfferItem ? (
                <a
                  href={primaryOfferItem.url}
                  target={AFFILIATE_LINK_ATTRS.target}
                  rel={AFFILIATE_LINK_ATTRS.rel}
                  onClick={() => trackHeroClick('article-hero-image')}
                  aria-label={`Ver oferta de ${getCleanDisplayName(primaryOfferItem)} no Mercado Livre`}
                  className="block rounded-xl transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
                >
                  <ProductPhotoFrame
                    image={product.image}
                    productName={product.confirmedDisplayName}
                    priority
                  />
                </a>
              ) : (
                <ProductPhotoFrame
                  image={product.image}
                  productName={product.confirmedDisplayName}
                  priority
                />
              )}
              {product.image && (
                <p className="text-sm leading-snug text-[#3D3A34]">{product.image.sourceNote}</p>
              )}
            </div>
          </div>
        </header>

        {/* BLOCO 2 — Termômetro do Anúncio (Métricas do Mercado Livre) */}
        <section aria-labelledby="thermometer-heading" className="space-y-5">
          <div className="space-y-1">
            <h2
              id="thermometer-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Termômetro do anúncio no Mercado Livre
            </h2>
            <p className="text-sm sm:text-base leading-[1.6] text-[#3D3A34]">
              Indicadores públicos de loja, vendas e avaliações conferidos em {dataVerificacao}.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1E4D2B]">
                <Store className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Reputação da loja</span>
              </div>
              {product.sellerInfo ? (
                <>
                  <p className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                    {product.sellerInfo.storeName}
                  </p>
                  <p className="text-sm leading-[1.6] text-[#3D3A34]">
                    {product.sellerInfo.isOfficialStore ? 'Loja Oficial · ' : ''}
                    {product.sellerInfo.badge}
                  </p>
                  <p className="text-sm font-semibold text-[#1C1B18] tabular-nums">
                    {product.sellerInfo.storeSalesLabel}
                  </p>
                  <p className="text-xs leading-[1.5] text-[#3D3A34]">
                    {product.sellerInfo.invoiceAndSeals}
                  </p>
                </>
              ) : (
                <p className="text-sm leading-[1.6] text-[#3D3A34]">
                  Dados detalhados de reputação da loja em coleta na página oficial do anúncio.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1E4D2B]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Volume de vendas</span>
              </div>
              {product.salesAndReviews ? (
                <p className="font-display text-lg font-bold text-[#1C1B18] tabular-nums">
                  {product.salesAndReviews.productSalesLabel}
                </p>
              ) : (
                <p className="text-sm leading-[1.6] text-[#3D3A34]">
                  Volume total de vendas ainda não informado de forma pública ou pendente de coleta
                  no anúncio.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#C85A17]">
                <Star className="h-4 w-4 fill-[#C85A17] text-[#C85A17] shrink-0" aria-hidden="true" />
                <span>Nota média e amostra</span>
              </div>
              {product.salesAndReviews ? (
                <>
                  <p className="font-display text-lg font-bold text-[#1C1B18] tabular-nums">
                    {product.salesAndReviews.rating} · {product.salesAndReviews.totalRatings}{' '}
                    avaliações
                  </p>
                  <p className="text-sm leading-[1.6] text-[#3D3A34]">
                    {product.salesAndReviews.totalComments} comentários públicos lidos.{' '}
                    {product.salesAndReviews.catalogNotice}
                  </p>
                </>
              ) : (
                <p className="text-sm leading-[1.6] text-[#3D3A34]">
                  Amostra pública de avaliações em coleta antes da consolidação da nota média.
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {article.buyerSentiment.map((block) => {
              const borderColor =
                block.kind === 'positivo'
                  ? 'border-2 border-[#1E4D2B] bg-white'
                  : block.kind === 'atencao'
                    ? 'border border-[#D6CFC2] bg-[#FEF6EE]'
                    : 'border border-[#D6CFC2] bg-white';
              const titleColor =
                block.kind === 'positivo'
                  ? 'text-[#1E4D2B]'
                  : block.kind === 'atencao'
                    ? 'text-[#1C1B18]'
                    : 'text-[#3D3A34]';

              return (
                <div key={block.label} className={`rounded-xl ${borderColor} p-5 shadow-sm space-y-2`}>
                  <h3 className={`font-display text-lg font-bold ${titleColor} leading-snug`}>
                    {block.label}
                  </h3>
                  {block.kind === 'critico' && oneStarSalesRate ? (
                    <p className="text-sm font-medium text-[#3D3A34] tabular-nums">
                      {oneStarSalesRate.label}
                    </p>
                  ) : (
                    <p className="text-sm font-semibold text-[#3D3A34]">{block.subtitle}</p>
                  )}
                  <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
                    {block.summary}
                  </p>
                </div>
              );
            })}
          </div>

          {product.sellerInfo &&
            (product.sellerInfo.trustSignals.length > 0 ||
              product.sellerInfo.problemSignals.length > 0) && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#1E4D2B]/40 bg-white p-5 shadow-sm space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#1E4D2B]">
                    Sinais de confiança observados no anúncio
                  </h3>
                  <ul className="space-y-1.5 text-sm leading-[1.6] text-[#1C1B18] list-disc pl-5">
                    {product.sellerInfo.trustSignals.map((sig) => (
                      <li key={sig}>{sig}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#C85A17]/50 bg-[#FEF6EE] p-5 shadow-sm space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#C85A17]">
                    Sinais de atenção do anúncio
                  </h3>
                  <ul className="space-y-1.5 text-sm leading-[1.6] text-[#1C1B18] list-disc pl-5">
                    {product.sellerInfo.problemSignals.map((sig) => (
                      <li key={sig}>{sig}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

          {primaryOfferItem && (
            <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-0.5">
                <p className="font-display text-base font-bold text-[#1C1B18] leading-snug">
                  Conferir reputação, frete e estoque atualizado deste anúncio
                </p>
                <p className="text-sm text-[#3D3A34] tabular-nums">
                  {product.priceInfo
                    ? `Referência verificada em ${dataVerificacao}: ${product.priceInfo.formattedRange} (sujeito a alteração).`
                    : `Verificado em ${dataVerificacao} (valor sob consulta no anúncio).`}
                </p>
              </div>
              <AffiliateLink
                item={primaryOfferItem}
                label="Valor Atual no Mercado Livre"
                variant="primary"
                className="w-full sm:w-auto min-h-[50px] shrink-0"
                pagePath={articlePath}
                trackingPosition="article-post-thermometer-cta"
              />
            </div>
          )}
        </section>

        {/* BLOCO 3 — Ficha Técnica Individual & Perfil de Uso */}
        <section aria-labelledby="specs-heading" className="space-y-5">
          <div className="space-y-1.5">
            <h2
              id="specs-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Ficha técnica individual e perfil de uso
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Dados declarados exclusivamente pelo vendedor no anúncio principal, sem comparação
              com outros modelos.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2">
            <p className="text-sm font-bold text-[#1E4D2B]">Resumo técnico para decisão</p>
            <p className="text-base leading-[1.6] text-[#1C1B18]">{article.heroVerdict}</p>
            <p className="text-[15px] leading-[1.6] text-[#3D3A34]">{product.ruralUsefulness}</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {article.declaredSpecs.map((spec) => (
              <div
                key={spec.label}
                className={`rounded-xl p-5 shadow-sm space-y-2 ${
                  spec.isDivergent
                    ? 'border-2 border-[#C85A17] bg-[#FEF6EE]'
                    : 'border border-[#D6CFC2] bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-[#3D3A34]">{spec.label}</p>
                  {spec.isDivergent && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#C85A17] px-2 py-0.5 text-xs font-bold text-white shrink-0">
                      Divergência
                    </span>
                  )}
                </div>
                <p className="font-mono text-base font-bold text-[#1E4D2B] leading-snug">
                  {spec.value}
                </p>
                <p className="text-sm leading-[1.6] text-[#3D3A34]">{spec.meaning}</p>
                {spec.note && <p className="text-xs text-[#C85A17] font-semibold">{spec.note}</p>}
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-[760px] space-y-3 text-base leading-[1.6] text-[#1C1B18]">
            {article.quickVerdictParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Perfil indicado vs quando não atende */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] flex items-start gap-2.5 leading-snug">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
                <span>Perfil de uso atendido</span>
              </h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {article.worthItList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#C85A17] flex items-start gap-2.5 leading-snug">
                <XCircle className="h-5 w-5 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
                <span>Situações fora do perfil deste modelo</span>
              </h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {article.notWorthItList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Itens inclusos e não confirmados */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E4D2B]">
                O que vem na caixa (declarado)
              </h3>
              <ul className="space-y-2 text-sm sm:text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {article.includedItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#C85A17]">
                O que não está confirmado antes da entrega
              </h3>
              <ul className="space-y-2 text-sm sm:text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {article.unconfirmedItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* BLOCO 4 — Alertas e Divergências do Próprio Anúncio */}
        <section
          aria-labelledby="ad-clarity-heading"
          className="mx-auto max-w-[900px] rounded-xl border-2 border-[#C85A17]/70 bg-white p-5 sm:p-6 shadow-sm space-y-4"
        >
          <div className="flex items-start gap-2.5 text-[#C85A17]">
            <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5" aria-hidden="true" />
            <h2
              id="ad-clarity-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug"
            >
              Alertas e divergências do próprio anúncio
            </h2>
          </div>

          {product.brandStatus === 'generico' && product.brandScanAudit && (
            <div className="rounded-xl border border-[#C85A17] bg-[#FEF6EE] px-4 py-3 text-sm leading-[1.6] text-[#1C1B18]">
              <strong className="text-[#C85A17]">Alerta de marca genérica:</strong>{' '}
              {product.brandScanAudit}
            </div>
          )}

          <div className="space-y-3 text-base leading-[1.6] text-[#1C1B18]">
            {article.adAnalysisParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {divergentSpecs.length > 0 && (
            <div className="rounded-xl border border-[#C85A17]/40 bg-[#FAFAF7] p-4 space-y-2">
              <p className="text-sm font-bold text-[#C85A17]">
                Inconsistências identificadas entre título, fotos e ficha técnica:
              </p>
              <ul className="space-y-1.5 text-sm leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {divergentSpecs.map((spec) => (
                  <li key={spec.label}>
                    <strong>{spec.label}:</strong> {spec.value}
                    {spec.note ? ` — ${spec.note}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-xl border border-[#C85A17]/40 bg-[#FEF6EE] p-5 space-y-2">
            <p className="text-sm font-bold text-[#C85A17]">Pontos de atenção na descrição:</p>
            <ul className="space-y-2 text-sm sm:text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {article.unclearAlertPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* BLOCO 5 — Leitura do Manual do Fabricante */}
        <ManufacturerManualSection
          manual={product.manufacturerManual}
          productName={product.confirmedDisplayName}
        />

        {/* CTA 2 — Intermediário (garante ≥3 CTAs ao longo da página) */}
        {primaryOfferItem && (
          <div className="mx-auto max-w-[900px] rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] px-5 py-5 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-base sm:text-lg font-bold text-[#1C1B18] leading-snug">
                Quer conferir condições e estoque atualizados?
              </p>
              <p className="text-sm text-[#3D3A34] tabular-nums">
                {product.priceInfo
                  ? `Valor verificado em ${dataVerificacao}: ${product.priceInfo.formattedRange} (sujeito a alteração na data da compra).`
                  : `Informações verificadas em ${dataVerificacao} (valor sob consulta no anúncio).`}
              </p>
            </div>
            <AffiliateLink
              item={primaryOfferItem}
              label="Valor Atual no Mercado Livre"
              variant="primary"
              className="w-full sm:w-auto min-h-[50px] shrink-0"
              pagePath={articlePath}
              trackingPosition="article-mid-cta"
            />
          </div>
        )}

        {/* BLOCO 6 — Checklist de Recebimento, Garantia e Devolução (+ FAQ) */}
        <section aria-labelledby="receipt-checklist-heading" className="mx-auto max-w-[900px] space-y-5">
          <div className="grid gap-5 md:grid-cols-12">
            <div className="md:col-span-7 rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h2
                id="receipt-checklist-heading"
                className="font-display text-xl font-bold text-[#1E4D2B] leading-snug"
              >
                Checklist de recebimento ao abrir a embalagem
              </h2>
              <ol className="space-y-2 text-sm sm:text-base leading-[1.6] text-[#1C1B18] list-decimal pl-5">
                {article.receiptChecklist.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="md:col-span-5 rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-[#1E4D2B]">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#1C1B18]">
                  Garantia e devolução
                </h3>
              </div>
              {product.warrantyReturn ? (
                <div className="space-y-2 text-sm sm:text-[15px] leading-[1.6] text-[#1C1B18]">
                  <p>
                    <strong>Garantia declarada:</strong> {product.warrantyReturn.specificWarranty}
                  </p>
                  <p className="font-semibold text-[#1E4D2B]">
                    {product.warrantyReturn.platformReturn}
                  </p>
                  <p className="text-[#3D3A34]">{product.warrantyReturn.sellerGuaranteeNote}</p>
                </div>
              ) : (
                <div className="space-y-2 text-sm leading-[1.6] text-[#3D3A34]">
                  <p>
                    Prazo específico de garantia do fabricante/vendedor ainda pendente de
                    confirmação na página do anúncio.
                  </p>
                  <p>
                    Antes de concluir o pedido, confira a política vigente de devolução e o canal de
                    suporte diretamente no Mercado Livre.
                  </p>
                </div>
              )}
              {primaryOfferItem && (
                <div className="pt-2">
                  <AffiliateLink
                    item={primaryOfferItem}
                    label="Valor Atual no Mercado Livre"
                    variant="primary"
                    className="w-full"
                    pagePath={articlePath}
                    trackingPosition="article-closing-cta"
                  />
                </div>
              )}
            </div>
          </div>

          {article.faqs.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug">
                Perguntas frequentes antes da compra
              </h3>
              <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
                {article.faqs.map((item, index) => {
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
            </div>
          )}
        </section>

        {/* BLOCO 7 — "Outros equipamentos desta categoria" (Cards Neutros) */}
        <NeutralOtherEquipmentSection
          items={otherEquipmentItems}
          onNavigate={onNavigate}
          pagePath={articlePath}
          guidePath={guidePath}
          guideLabel={`Ver categoria: ${CATEGORY_LABELS[article.category]}`}
        />

        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="space-y-3">
            <h2 id="related-articles-heading" className="font-display text-xl font-bold text-[#1C1B18]">
              Outras leituras técnicas no portal
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedArticles.map((rel) => (
                <a
                  key={rel.slug}
                  href={getArticlePath(rel.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(getArticlePath(rel.slug));
                  }}
                  className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm hover:border-[#1E4D2B] transition-colors space-y-1.5 min-h-[48px] no-underline"
                >
                  <p className="text-sm font-bold text-[#1E4D2B]">{CATEGORY_LABELS[rel.category]}</p>
                  <p className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                    {rel.shortTitle}
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Discrete Breadcrumb + Author Metadata */}
        <div className="space-y-3 border-t border-[#D6CFC2] pt-6">
          <nav
            aria-label="Caminho de navegação"
            className="flex flex-wrap items-center gap-1.5 text-sm text-[#3D3A34]"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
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
              className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
            >
              {pillar.shortTitle}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1C1B18]">{article.shortTitle}</span>
          </nav>

          <AuthorByline
            publishedAtBr={article.publishedAtBr}
            updatedAtBr={article.updatedAtBr}
            onNavigate={onNavigate}
            extraLabel={CATEGORY_LABELS[article.category]}
            hideDates
          />
        </div>

        <HelpfulFeedback pagePath={articlePath} />
      </article>

      {primaryOfferItem && (
        <>
          <StickyMobileCta
            visible={showStickyCta}
            shortTitle={article.shortTitle}
            priceLabel={priceLabel}
            offerItem={primaryOfferItem}
            pagePath={articlePath}
          />
          <ExitIntentPopup
            productName={product.confirmedDisplayName}
            priceLabel={priceLabel}
            collectedAtBr={dataVerificacao}
            image={product.image}
            offerItem={primaryOfferItem}
            pagePath={articlePath}
          />
        </>
      )}
    </>
  );
}
