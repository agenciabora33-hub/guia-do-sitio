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
import { AffiliateLink } from './AffiliateLink';
import { AuthorByline } from './AuthorSignature';
import { ExitIntentPopup } from './ExitIntentPopup';
import { HelpfulFeedback } from './HelpfulFeedback';
import { ManufacturerManualSection } from './ManufacturerManualSection';
import {
  NeutralOtherEquipmentSection,
  type NeutralEquipmentCardItem,
} from './NeutralOtherEquipmentSection';
import { ProductPhotoFrame } from './ProductPhotoFrame';
import { StickyMobileCta } from './StickyMobileCta';
import { getProductVerificationDate, type UniqueProductRecord } from '../data/catalog';
import { formatOneStarSalesRatePtBr } from '../utils/catalogMetrics';
import { AFFILIATE_LINK_ATTRS, CATEGORY_LABELS, type AffiliateItem } from '../utils/links';
import { trackOutboundAffiliateClick } from '../utils/tracking';

export interface LandingSpecItem {
  label: string;
  value: string;
  support: string;
}

export interface LandingFaqItem {
  question: string;
  answer: string;
}

export interface LandingSentimentBlock {
  kind: 'positivo' | 'atencao' | 'critico';
  label: string;
  subtitle: string;
  summary: string;
}

interface LandingProductTemplateProps {
  product: UniqueProductRecord;
  offerItem: AffiliateItem;
  pagePath: string;
  guidePath: string;
  shortTitle: string;
  h1: string;
  collectedAtBr: string;
  summaryText: string;
  buyerSentiment?: LandingSentimentBlock[];
  specs: LandingSpecItem[];
  adPresentItems: string[];
  adMissingItems: string[];
  fitPoints: string[];
  attentionPoints: string[];
  receiptChecklist: string[];
  faqs: LandingFaqItem[];
  otherEquipment: NeutralEquipmentCardItem[];
  onNavigate: (path: string) => void;
}

export function LandingProductTemplate({
  product,
  offerItem,
  pagePath,
  guidePath,
  shortTitle,
  h1,
  collectedAtBr,
  summaryText,
  buyerSentiment,
  specs,
  adPresentItems,
  adMissingItems,
  fitPoints,
  attentionPoints,
  receiptChecklist,
  faqs,
  otherEquipment,
  onNavigate,
}: LandingProductTemplateProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const dataVerificacao = getProductVerificationDate(product, collectedAtBr);
  const priceLabel = product.priceInfo?.formattedRange ?? 'Preço sob consulta';
  const oneStarSalesRate =
    product.salesAndReviews?.oneStarCount !== undefined &&
    product.salesAndReviews?.productSalesFloor !== undefined
      ? formatOneStarSalesRatePtBr(
          product.salesAndReviews.oneStarCount,
          product.salesAndReviews.productSalesFloor
        )
      : null;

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
      setShowStickyCta(target.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pagePath]);

  const trackHeroClick = (position: string) => {
    trackOutboundAffiliateClick({
      pagePath,
      itemId: offerItem.id,
      itemType: offerItem.type,
      category: offerItem.category,
      position,
      destination: offerItem.url,
    });
  };

  return (
    <>
      <article className="mx-auto max-w-[1120px] min-w-0 px-4 pt-5 pb-24 sm:px-6 lg:pt-7 lg:pb-12 space-y-10">
        {/* BLOCO 1 — Cabeçalho & Transparência Imediata */}
        <header
          ref={heroRef}
          aria-labelledby="landing-h1"
          className="border-b border-[#D6CFC2] pb-7 lg:pb-9"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="space-y-3.5 lg:col-span-7">
              <span className="inline-flex items-center rounded-md bg-[#1E4D2B] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {CATEGORY_LABELS[product.category]}
              </span>

              <h1
                id="landing-h1"
                className="font-display font-extrabold tracking-tight text-[#1C1B18] leading-[1.15] text-[clamp(1.7rem,6vw,2.4rem)]"
              >
                {h1}
              </h1>

              <div className="lg:hidden pt-1">
                <a
                  href={offerItem.url}
                  target={AFFILIATE_LINK_ATTRS.target}
                  rel={AFFILIATE_LINK_ATTRS.rel}
                  onClick={() => trackHeroClick('landing-hero-image')}
                  aria-label={`Ver foto e oferta de ${shortTitle} no Mercado Livre`}
                  className="block mx-auto max-w-[300px] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
                >
                  <ProductPhotoFrame
                    image={product.image}
                    productName={product.confirmedDisplayName}
                    priority
                  />
                </a>
              </div>

              <div className="space-y-2.5 pt-1">
                <AffiliateLink
                  item={offerItem}
                  label="Valor Atual no Mercado Livre"
                  variant="primary"
                  className="w-full sm:w-auto min-h-[54px]"
                  pagePath={pagePath}
                  trackingPosition="landing-hero-primary"
                />

                <p className="text-xs sm:text-sm leading-[1.5] text-[#3D3A34] tabular-nums">
                  {product.priceInfo
                    ? `Todas as informações foram verificadas em ${dataVerificacao}. Valor do produto ${product.priceInfo.formattedRange} (sujeito a alteração na data da compra).`
                    : `Todas as informações foram verificadas em ${dataVerificacao}. Valor do produto sob consulta no anúncio (sujeito a alteração na data da compra).`}
                </p>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5 space-y-2">
              <a
                href={offerItem.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() => trackHeroClick('landing-hero-image')}
                aria-label={`Ver oferta de ${shortTitle} no Mercado Livre`}
                className="block rounded-xl transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
              >
                <ProductPhotoFrame
                  image={product.image}
                  productName={product.confirmedDisplayName}
                  priority
                />
              </a>
              {product.image && (
                <p className="text-sm leading-snug text-[#3D3A34]">{product.image.sourceNote}</p>
              )}
            </div>
          </div>
        </header>

        {/* BLOCO 2 — Termômetro do Anúncio (Métricas do Mercado Livre) */}
        <section aria-labelledby="thermometer-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="thermometer-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Termômetro do anúncio no Mercado Livre
            </h2>
            <p className="text-sm sm:text-base leading-[1.6] text-[#3D3A34]">
              Indicadores públicos conferidos em {dataVerificacao}. Campos sem leitura consolidada
              permanecem sinalizados como pendentes.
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
                    {product.sellerInfo.badge}
                  </p>
                  {product.sellerInfo.storeSalesLabel && (
                    <p className="text-sm font-semibold text-[#1C1B18] tabular-nums">
                      {product.sellerInfo.storeSalesLabel}
                    </p>
                  )}
                  {product.sellerInfo.invoiceAndSeals && (
                    <p className="text-xs leading-[1.5] text-[#3D3A34]">
                      {product.sellerInfo.invoiceAndSeals}
                    </p>
                  )}
                </>
              ) : (
                <p className="text-sm leading-[1.6] text-[#3D3A34]">
                  Reputação e histórico detalhado da loja aguardam conferência direta no anúncio
                  ativo do vendedor no Mercado Livre.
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
                  Volume total de vendas não informado de forma consolidada na base desta coleta.
                  Confira o contador atual diretamente no anúncio.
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
                    {product.salesAndReviews.rating} ·{' '}
                    {product.salesAndReviews.totalRatings.toLocaleString('pt-BR')} avaliações
                  </p>
                  <p className="text-sm leading-[1.6] text-[#3D3A34]">
                    {product.salesAndReviews.totalComments.toLocaleString('pt-BR')} comentários
                    públicos. {product.salesAndReviews.catalogNotice}
                  </p>
                </>
              ) : (
                <p className="text-sm leading-[1.6] text-[#3D3A34]">
                  Síntese de elogios e reclamações reais ainda em coleta para este anúncio
                  específico. Recomenda-se ler avaliações recentes de compradores verificados antes
                  de fechar o pedido.
                </p>
              )}
            </div>
          </div>

          {buyerSentiment && buyerSentiment.length > 0 && (
            <div className="grid gap-4 md:grid-cols-3">
              {buyerSentiment.map((block) => {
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
                  <div
                    key={block.label}
                    className={`rounded-xl ${borderColor} p-5 shadow-sm space-y-2`}
                  >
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
          )}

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
              item={offerItem}
              label="Valor Atual no Mercado Livre"
              variant="primary"
              className="w-full sm:w-auto min-h-[50px] shrink-0"
              pagePath={pagePath}
              trackingPosition="landing-post-thermometer-cta"
            />
          </div>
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
              Informações declaradas exclusivamente pelo vendedor para este equipamento, sem
              comparação com outros produtos.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2">
            <p className="text-sm font-bold text-[#1E4D2B]">Resumo técnico para decisão</p>
            <p className="text-base leading-[1.6] text-[#1C1B18]">{summaryText}</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-1.5"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-[#3D3A34]">
                  {spec.label}
                </p>
                <p className="font-mono text-lg font-bold text-[#1E4D2B] leading-snug">
                  {spec.value}
                </p>
                <p className="text-sm leading-[1.55] text-[#3D3A34]">{spec.support}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
                <span>Pontos objetivos do anúncio</span>
              </h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {fitPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#C85A17] flex items-start gap-2.5">
                <XCircle className="h-5 w-5 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
                <span>Cuidados antes de comprar</span>
              </h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {attentionPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* BLOCO 4 — Alertas e Divergências do Próprio Anúncio */}
        <section aria-labelledby="ad-alerts-heading" className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#1E4D2B]/40 bg-white p-5 sm:p-6 shadow-sm space-y-3">
            <h2
              id="ad-alerts-heading"
              className="font-display text-xl font-bold text-[#1E4D2B] flex items-start gap-2.5"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
              <span>O que consta no anúncio</span>
            </h2>
            <ul className="space-y-2 text-sm sm:text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {adPresentItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
            <h2 className="font-display text-xl font-bold text-[#C85A17] flex items-start gap-2.5">
              <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
              <span>Alertas e pontos não confirmados</span>
            </h2>
            <ul className="space-y-2 text-sm sm:text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {adMissingItems.map((item) => (
                <li key={item}>{item}</li>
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
            item={offerItem}
            label="Valor Atual no Mercado Livre"
            variant="primary"
            className="w-full sm:w-auto min-h-[50px] shrink-0"
            pagePath={pagePath}
            trackingPosition="landing-mid-cta"
          />
        </div>

        {/* BLOCO 6 — Checklist de Recebimento, Garantia e Devolução (+ FAQ) */}
        <section aria-labelledby="receipt-heading" className="mx-auto max-w-[900px] space-y-5">
          <div className="grid gap-5 md:grid-cols-12">
            <div className="md:col-span-7 rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h2
                id="receipt-heading"
                className="font-display text-xl font-bold text-[#1E4D2B] leading-snug"
              >
                Checklist de recebimento ao abrir a embalagem
              </h2>
              <ol className="space-y-2 text-sm sm:text-base leading-[1.6] text-[#1C1B18] list-decimal pl-5">
                {receiptChecklist.map((step) => (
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
                <div className="space-y-2 text-sm leading-[1.6] text-[#1C1B18]">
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
                    Confirme diretamente no anúncio do vendedor o prazo de garantia do fabricante,
                    emissão de nota fiscal e cobertura de assistência na sua região.
                  </p>
                  <p>
                    Em compras online, mantenha caixa, manual e nota fiscal para acionar o prazo
                    legal de devolução e o suporte da plataforma se houver divergência.
                  </p>
                </div>
              )}
              <div className="pt-2">
                <AffiliateLink
                  item={offerItem}
                  label="Valor Atual no Mercado Livre"
                  variant="primary"
                  className="w-full"
                  pagePath={pagePath}
                  trackingPosition="landing-closing-cta"
                />
              </div>
            </div>
          </div>

          {faqs.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug">
                Perguntas frequentes antes da compra
              </h3>
              <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
                {faqs.map((item, index) => {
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

        {/* BLOCO 7 — "Outros equipamentos desta categoria" */}
        <NeutralOtherEquipmentSection
          items={otherEquipment}
          onNavigate={onNavigate}
          pagePath={pagePath}
          guidePath={guidePath}
          guideLabel={`Ver categoria: ${CATEGORY_LABELS[product.category]}`}
        />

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
              href="/manutencao/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/manutencao/');
              }}
              className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
            >
              Manutenção
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1C1B18]">{shortTitle}</span>
          </nav>

          <AuthorByline
            publishedAtBr={dataVerificacao}
            updatedAtBr={dataVerificacao}
            onNavigate={onNavigate}
            extraLabel={CATEGORY_LABELS[product.category]}
            hideDates
          />
        </div>

        <HelpfulFeedback pagePath={pagePath} />
      </article>

      <StickyMobileCta
        visible={showStickyCta}
        shortTitle={shortTitle}
        priceLabel={priceLabel}
        offerItem={offerItem}
        pagePath={pagePath}
      />
      <ExitIntentPopup
        productName={product.confirmedDisplayName}
        priceLabel={priceLabel}
        collectedAtBr={dataVerificacao}
        image={product.image}
        offerItem={offerItem}
        pagePath={pagePath}
      />
    </>
  );
}
