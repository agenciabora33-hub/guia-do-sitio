import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Star,
  Wrench,
  XCircle,
} from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { ExitIntentPopup } from '../components/ExitIntentPopup';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { TranquilPurchaseCard } from '../components/TranquilPurchaseCard';
import { ALL_ARTICLES, ARTICLES_BY_SLUG, getArticleByLinkId } from '../data/articles';
import { getUniqueProductByOfferId } from '../data/catalog';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import {
  AFFILIATE_LINK_ATTRS,
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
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
  const categoryGeneralLink = getCategoryGeneralLink(article.category);
  const pillar = PILLARS.find((p) => p.id === article.pillar)!;
  const guide = GUIDES_BY_CATEGORY[article.category];
  const guidePath = getGuidePath(article.category);
  const articlePath = getArticlePath(article.slug);

  const peerComparisons = guide.products
    .filter((p) => p.linkId !== product.primaryOfferId && !product.secondaryOfferIds.includes(p.linkId))
    .slice(0, 4);

  const relatedArticles = ALL_ARTICLES.filter(
    (a) => a.slug !== article.slug && (a.pillar === article.pillar || a.category === article.category)
  ).slice(0, 3);

  const isPending = product.indexStatus !== 'complete';
  const quickPros = article.worthItList.slice(0, 3);
  const quickCons = article.notWorthItList.slice(0, 2);
  const priceLabel = product.priceInfo ? product.priceInfo.formattedRange : 'Preço sob consulta';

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
        {/* BLOCO 1: Hero Limpa (Acima da Dobra) — 1 badge curto, H1 clicavel, foto clicavel, CTA principal */}
        <header
          ref={heroRef}
          aria-labelledby="product-landing-h1"
          className="border-b border-[#D6CFC2] pb-7 lg:pb-9"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="space-y-3 lg:col-span-7">
              <span className="inline-flex items-center rounded-md bg-[#1E4D2B] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {CATEGORY_LABELS[article.category]}
              </span>

              <h1
                id="product-landing-h1"
                className="font-display font-extrabold tracking-tight text-[#1C1B18] leading-[1.15] text-[clamp(1.75rem,6.5vw,2.5rem)]"
              >
                {primaryOfferItem ? (
                  <a
                    href={primaryOfferItem.url}
                    target={AFFILIATE_LINK_ATTRS.target}
                    rel={AFFILIATE_LINK_ATTRS.rel}
                    onClick={() => trackHeroClick('article-hero-title')}
                    aria-label={`${article.title} — abrir oferta no Mercado Livre em nova aba`}
                    className="text-[#1C1B18] no-underline hover:text-[#1E4D2B] hover:underline focus-visible:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] rounded-sm"
                  >
                    {article.title}
                  </a>
                ) : (
                  article.title
                )}
              </h1>

              {/* Mobile-first clickable photo right beneath H1 */}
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

              {/* Primary CTA immediately above the fold */}
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  {primaryOfferItem && (
                    <AffiliateLink
                      item={primaryOfferItem}
                      label="Ver oferta no Mercado Livre"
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

                <p className="text-sm leading-[1.5] text-[#3D3A34]">
                  Link de afiliado (<code>rel=&quot;nofollow sponsored&quot;</code>): sem custo extra.{' '}
                  {product.priceInfo ? (
                    <span className="font-semibold text-[#1E4D2B] tabular-nums">
                      {product.priceInfo.minBrl === product.priceInfo.maxBrl ? 'Referência de' : 'Faixa de'}{' '}
                      {product.priceInfo.formattedRange} ({product.priceInfo.collectedAtBr}).
                    </span>
                  ) : (
                    <span>Preço e variações confirmados no anúncio.</span>
                  )}
                </p>
              </div>
            </div>

            {/* Desktop clickable main photo */}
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

        {/* Pending Indexation Notice for Unaudited Articles (kept below clean hero) */}
        {isPending && (
          <aside
            aria-label="Aviso de verificação editorial pendente"
            className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 shadow-sm space-y-2"
          >
            <div className="flex items-center gap-2 text-base sm:text-sm font-bold text-[#C85A17]">
              <Info className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
              <span>Página em verificação editorial (noindex até conclusão)</span>
            </div>
            <p className="text-[15px] leading-[1.6] text-[#1C1B18]">
              Este modelo tem dados preliminares úteis, mas ainda não cumpre 100% do checklist de
              indexação do Guia do Sítio. Pendências registradas:{' '}
              <strong>{product.missingChecklistFields.join('; ')}</strong>.
            </p>
          </aside>
        )}

        {/* BLOCO 2: Prova Rapida & Decisao */}
        <section aria-labelledby="quick-proof-heading" className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            {product.salesAndReviews ? (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D6CFC2] bg-white px-3 py-1.5 font-bold text-[#1E4D2B] tabular-nums shadow-xs">
                <Star className="h-4 w-4 fill-[#C85A17] text-[#C85A17]" aria-hidden="true" />
                {product.salesAndReviews.rating} · {product.salesAndReviews.totalRatings}{' '}
                avaliações
              </span>
            ) : (
              <span className="inline-flex items-center rounded-md border border-[#D6CFC2] bg-[#F4F1E8] px-3 py-1.5 font-semibold text-[#3D3A34]">
                Avaliações: coleta pendente
              </span>
            )}
            {product.priceInfo ? (
              <span className="inline-flex items-center rounded-md bg-[#FEF6EE] border border-[#C85A17]/50 px-3 py-1.5 font-bold text-[#C85A17] tabular-nums">
                {product.priceInfo.formattedRange}
                {product.priceInfo.dayDiscountPercent > 0
                  ? ` · ${product.priceInfo.dayDiscountPercent}% de desconto`
                  : ''}{' '}
                ({product.priceInfo.collectedAtBr})
              </span>
            ) : (
              <span className="inline-flex items-center rounded-md border border-[#D6CFC2] bg-[#F4F1E8] px-3 py-1.5 font-semibold text-[#3D3A34]">
                Faixa de preço: verificação pendente
              </span>
            )}
            <span className="text-sm font-medium text-[#3D3A34]">
              Atualizado em {article.updatedAtBr}
            </span>
          </div>

          {product.brandStatus === 'generico' && (
            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] px-5 py-4 text-sm leading-[1.6] text-[#1C1B18]">
              <strong className="text-[#C85A17]">Alerta de marca genérica:</strong>{' '}
              {product.brandScanAudit}
            </div>
          )}

          <div className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2">
            <h2 id="quick-proof-heading" className="text-[15px] font-bold text-[#1E4D2B]">
              Veredito rápido e utilidade no campo
            </h2>
            <p className="text-base leading-[1.6] text-[#1C1B18]">{article.heroVerdict}</p>
            <p className="text-[15px] leading-[1.6] text-[#3D3A34]">{product.ruralUsefulness}</p>
          </div>

          {/* 3 Pros e 2 Contras objetivos */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                <span>3 pontos a favor</span>
              </h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {quickPros.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#C85A17] flex items-center gap-2">
                <XCircle className="h-5 w-5 shrink-0 text-[#C85A17]" aria-hidden="true" />
                <span>2 alertas antes de comprar</span>
              </h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {quickCons.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {primaryOfferItem && (
              <AffiliateLink
                item={primaryOfferItem}
                label="Conferir preço e variações"
                variant="secondary"
                className="w-full sm:w-auto"
                pagePath={articlePath}
                trackingPosition="article-quick-proof-secondary"
              />
            )}
            {categoryGeneralLink && (
              <a
                href={categoryGeneralLink.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() =>
                  trackOutboundAffiliateClick({
                    pagePath: articlePath,
                    itemId: categoryGeneralLink.id,
                    itemType: categoryGeneralLink.type,
                    category: categoryGeneralLink.category,
                    position: 'article-quick-proof-category',
                    destination: categoryGeneralLink.url,
                  })
                }
                className="text-sm font-bold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17] min-h-[44px] inline-flex items-center"
              >
                Ou compare todas as ofertas em {CATEGORY_LABELS[article.category]} →
              </a>
            )}
          </div>

          {/* Destaques objetivos */}
          <div className="grid gap-4 sm:grid-cols-3 pt-1">
            {article.heroHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-1.5"
              >
                <p className="text-sm font-bold text-[#1E4D2B]">{item.label}</p>
                <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">{item.text}</p>
              </div>
            ))}
          </div>

          <TranquilPurchaseCard product={product} />
        </section>

        {/* BLOCO 3: Ficha Tecnica, Avaliacoes e Comparativo Direto */}
        <section aria-labelledby="specs-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="specs-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Características declaradas e o que significam na prática
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Leitura fiel dos dados informados pelo vendedor, apontando eventuais divergências entre
              título, ficha e fotos.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D6CFC2] bg-[#FAFAF7] text-sm font-bold text-[#3D3A34]">
                  <th className="px-5 py-3.5">Especificação</th>
                  <th className="px-5 py-3.5">Valor declarado</th>
                  <th className="px-5 py-3.5">O que significa no sítio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6CFC2] text-sm">
                {article.declaredSpecs.map((spec) => (
                  <tr key={spec.label} className={spec.isDivergent ? 'bg-[#FEF6EE]/70' : 'bg-white'}>
                    <td className="px-5 py-4 text-sm font-bold text-[#3D3A34] align-top">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>{spec.label}</span>
                        {spec.isDivergent && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#C85A17] px-2 py-0.5 text-xs font-bold text-white">
                            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                            Divergência
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-lg font-bold text-[#1E4D2B] leading-snug align-top">
                      {spec.value}
                    </td>
                    <td className="px-5 py-4 text-[15px] font-normal leading-[1.6] text-[#3D3A34] align-top space-y-1">
                      <p>{spec.meaning}</p>
                      {spec.note && <p className="text-sm text-[#C85A17] font-semibold">{spec.note}</p>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Spec Cards (zero horizontal scroll) */}
          <div className="grid gap-3.5 md:hidden">
            {article.declaredSpecs.map((spec) => (
              <div
                key={spec.label}
                className={`rounded-xl p-5 shadow-sm space-y-2 ${
                  spec.isDivergent
                    ? 'border-2 border-[#C85A17] bg-[#FEF6EE]'
                    : 'border border-[#D6CFC2] bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#3D3A34]">{spec.label}</p>
                  {spec.isDivergent && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#C85A17] px-2 py-0.5 text-xs font-bold text-white">
                      Divergência
                    </span>
                  )}
                </div>
                <p className="font-mono text-lg font-bold text-[#1E4D2B] leading-snug">{spec.value}</p>
                <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">{spec.meaning}</p>
                {spec.note && <p className="text-sm text-[#C85A17] font-semibold">{spec.note}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* Contextual Narrative */}
        <section className="mx-auto max-w-[760px] space-y-3 text-base leading-[1.6] text-[#1C1B18]">
          {article.quickVerdictParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </section>

        {/* O que vem na caixa e o que não está confirmado */}
        <section aria-labelledby="box-contents-heading" className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
            <h2
              id="box-contents-heading"
              className="font-display text-xl font-bold text-[#1E4D2B] flex items-start gap-2.5 leading-snug"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
              <span>O que vem na caixa (declarado)</span>
            </h2>
            <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {article.includedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
            <h2 className="font-display text-xl font-bold text-[#C85A17] flex items-start gap-2.5 leading-snug">
              <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
              <span>O que não está confirmado antes da entrega</span>
            </h2>
            <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {article.unconfirmedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Análise da descrição */}
        <section
          aria-labelledby="ad-clarity-heading"
          className="mx-auto max-w-[760px] rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-4"
        >
          <div className="flex items-start gap-2.5 text-[#C85A17]">
            <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5" aria-hidden="true" />
            <h2
              id="ad-clarity-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug"
            >
              Análise da descrição e o que o anúncio não deixa claro
            </h2>
          </div>
          <div className="space-y-3 text-base leading-[1.6] text-[#1C1B18]">
            {article.adAnalysisParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="rounded-xl border-2 border-[#C85A17]/60 bg-[#FEF6EE] p-5 space-y-2">
            <p className="text-sm font-bold text-[#C85A17]">Pontos críticos da ficha comercial:</p>
            <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {article.unclearAlertPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* O que os compradores dizem */}
        <section aria-labelledby="reviews-heading" className="space-y-5">
          <div className="space-y-2.5">
            <h2
              id="reviews-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              O que os compradores dizem na prática
            </h2>
            {product.salesAndReviews ? (
              <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-1.5 text-base leading-[1.6] text-[#1C1B18]">
                <p>
                  <strong className="text-[#1E4D2B]">{product.salesAndReviews.rating}</strong> ·{' '}
                  <strong className="tabular-nums">{product.salesAndReviews.totalRatings}</strong>{' '}
                  avaliações ·{' '}
                  <strong className="tabular-nums">{product.salesAndReviews.totalComments}</strong>{' '}
                  comentários lidos em{' '}
                  <span className="tabular-nums">{product.salesAndReviews.collectedAtBr}</span>
                </p>
                <p className="text-sm text-[#3D3A34]">{product.salesAndReviews.catalogNotice}</p>
              </div>
            ) : (
              <p className="text-base leading-[1.6] text-[#3D3A34]">
                Amostra completa de comentários de compradores em coleta antes da abertura para busca.
              </p>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {article.buyerSentiment.map((block) => {
              const borderColor =
                block.kind === 'positivo'
                  ? 'border-2 border-[#1E4D2B] bg-white'
                  : block.kind === 'atencao'
                    ? 'border border-[#D6CFC2] bg-[#FEF6EE]'
                    : 'border-2 border-[#C85A17] bg-white';
              const titleColor =
                block.kind === 'positivo'
                  ? 'text-[#1E4D2B]'
                  : block.kind === 'atencao'
                    ? 'text-[#1C1B18]'
                    : 'text-[#C85A17]';

              return (
                <div key={block.label} className={`rounded-xl ${borderColor} p-5 shadow-sm space-y-2`}>
                  <h3 className={`font-display text-lg font-bold ${titleColor} leading-snug`}>
                    {block.label}
                  </h3>
                  <p className="text-sm font-semibold text-[#3D3A34]">{block.subtitle}</p>
                  <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
                    {block.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Comparativo direto com alternativas */}
        {peerComparisons.length > 0 && (
          <section aria-labelledby="alternatives-heading" className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
              <div className="space-y-2">
                <h2
                  id="alternatives-heading"
                  className="font-display text-2xl font-bold text-[#1C1B18] leading-snug"
                >
                  Comparativo direto com alternativas da categoria
                </h2>
                <p className="text-base leading-[1.6] text-[#3D3A34]">
                  Compare especificações declaradas, estado de coleta de preço/avaliação e ponto de
                  atenção antes de decidir.
                </p>
              </div>
              <a
                href={guidePath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(guidePath);
                }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-[#1E4D2B] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#15381F] hover:border-[#15381F] min-h-[48px] text-center no-underline"
              >
                <span>Ver guia completo de {CATEGORY_LABELS[article.category]}</span>
                <ArrowRight className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Desktop Comparison Table */}
            <div className="hidden lg:block overflow-hidden rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D6CFC2] bg-[#FAFAF7] text-sm font-bold text-[#3D3A34]">
                    <th className="px-4 py-3 w-[120px]">Foto</th>
                    <th className="px-4 py-3">Modelo alternativo</th>
                    <th className="px-4 py-3">Especificações declaradas</th>
                    <th className="px-4 py-3">Preço e avaliação</th>
                    <th className="px-4 py-3">Ponto de atenção</th>
                    <th className="px-4 py-3 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6CFC2] text-sm">
                  {peerComparisons.map((peer) => {
                    const peerProduct = getUniqueProductByOfferId(peer.linkId);
                    const peerOffer = getAffiliateItemById(peer.linkId);
                    const peerArticle = getArticleByLinkId(peer.linkId);
                    const specLines = guide.tableColumns
                      .map((col) => ({
                        label: col.label,
                        value: peer.declaredSpecs[col.key] ?? 'Pendente de verificação',
                      }))
                      .slice(0, 3);
                    const peerPriceLabel = peerProduct?.priceInfo
                      ? `${peerProduct.priceInfo.formattedRange} (${peerProduct.priceInfo.collectedAtBr})`
                      : 'Faixa de preço pendente';
                    const peerRatingLabel = peerProduct?.salesAndReviews
                      ? `${peerProduct.salesAndReviews.rating} (${peerProduct.salesAndReviews.totalRatings} aval.)`
                      : 'Avaliação pendente';

                    return (
                      <tr key={peer.linkId} className="bg-white align-top">
                        <td className="px-4 py-3.5">
                          <ProductPhotoFrame
                            image={peerProduct?.image}
                            productName={peer.shortName}
                            compact
                          />
                        </td>
                        <td className="px-4 py-3.5 space-y-1">
                          {peerArticle ? (
                            <a
                              href={getArticlePath(peerArticle.slug)}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(getArticlePath(peerArticle.slug));
                              }}
                              className="font-display text-lg font-bold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17] leading-snug"
                            >
                              {peer.shortName}
                            </a>
                          ) : (
                            <p className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                              {peer.shortName}
                            </p>
                          )}
                          <p className="text-sm font-normal text-[#3D3A34]">{peer.idealProfile}</p>
                        </td>
                        <td className="px-4 py-3.5 text-sm font-normal text-[#3D3A34] space-y-1 leading-[1.5]">
                          {specLines.map((line) => (
                            <p key={line.label}>
                              <strong className="font-semibold text-[#1C1B18]">{line.label}:</strong>{' '}
                              {line.value}
                            </p>
                          ))}
                        </td>
                        <td className="px-4 py-3.5 text-sm font-normal text-[#3D3A34] space-y-1 leading-[1.5]">
                          <p className="text-base font-bold text-[#1C1B18] tabular-nums">
                            {peerPriceLabel}
                          </p>
                          <p className="text-[#3D3A34]">{peerRatingLabel}</p>
                        </td>
                        <td className="px-4 py-3.5 text-sm font-normal leading-[1.6] text-[#3D3A34]">
                          {peer.attentionPoint}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {peerOffer && (
                            <AffiliateLink
                              item={peerOffer}
                              label="Ver oferta"
                              variant="secondary"
                              pagePath={articlePath}
                              trackingPosition="article-comparison"
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Comparison Cards */}
            <div className="grid gap-4 lg:hidden">
              {peerComparisons.map((peer) => {
                const peerProduct = getUniqueProductByOfferId(peer.linkId);
                const peerOffer = getAffiliateItemById(peer.linkId);
                const peerArticle = getArticleByLinkId(peer.linkId);
                const firstSpec = guide.tableColumns[0]
                  ? peer.declaredSpecs[guide.tableColumns[0].key]
                  : '';
                const secondSpec = guide.tableColumns[1]
                  ? peer.declaredSpecs[guide.tableColumns[1].key]
                  : '';
                const peerPriceLabel = peerProduct?.priceInfo
                  ? `${peerProduct.priceInfo.formattedRange} (${peerProduct.priceInfo.collectedAtBr})`
                  : 'Preço pendente';
                const peerRatingLabel = peerProduct?.salesAndReviews
                  ? `${peerProduct.salesAndReviews.rating} (${peerProduct.salesAndReviews.totalRatings} aval.)`
                  : 'Avaliação pendente';

                return (
                  <div
                    key={peer.linkId}
                    className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-24 shrink-0">
                        <ProductPhotoFrame
                          image={peerProduct?.image}
                          productName={peer.shortName}
                          compact
                        />
                      </div>
                      <div className="min-w-0 space-y-1.5">
                        {peerArticle ? (
                          <a
                            href={getArticlePath(peerArticle.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getArticlePath(peerArticle.slug));
                            }}
                            className="font-display text-lg font-bold leading-snug text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
                          >
                            {peer.shortName}
                          </a>
                        ) : (
                          <p className="font-display text-lg font-bold leading-snug text-[#1C1B18]">
                            {peer.shortName}
                          </p>
                        )}
                        <p className="text-sm font-semibold text-[#1C1B18]">
                          {[firstSpec, secondSpec].filter(Boolean).join(' · ')}
                        </p>
                        <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
                          {peer.idealProfile}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-lg border border-[#D6CFC2] bg-[#FAFAF7] p-4 text-[15px] font-normal leading-[1.6] text-[#3D3A34] space-y-2">
                      <p>
                        <strong className="font-semibold text-[#1C1B18]">Preço e avaliação:</strong>{' '}
                        {peerPriceLabel} · {peerRatingLabel}
                      </p>
                      <p>
                        <strong className="font-semibold text-[#1C1B18]">Atenção:</strong>{' '}
                        {peer.attentionPoint}
                      </p>
                    </div>
                    {peerOffer && (
                      <AffiliateLink
                        item={peerOffer}
                        label="Ver oferta no Mercado Livre"
                        variant="secondary"
                        className="w-full"
                        pagePath={articlePath}
                        trackingPosition="article-comparison-mobile"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Links internos contextuais para evitar paginas orfas */}
        <section
          aria-label="Navegação contextual relacionada"
          className="rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] p-5 shadow-sm grid gap-3 sm:grid-cols-3"
        >
          <a
            href={pillar.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(pillar.path);
            }}
            className="rounded-xl border border-[#D6CFC2] bg-white p-4 hover:border-[#1E4D2B] transition-colors space-y-1 no-underline"
          >
            <p className="text-sm font-bold text-[#1E4D2B]">Pilar da categoria</p>
            <p className="font-display text-base font-bold text-[#1C1B18] leading-snug">
              {pillar.title} →
            </p>
          </a>
          <a
            href={guidePath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(guidePath);
            }}
            className="rounded-xl border border-[#D6CFC2] bg-white p-4 hover:border-[#1E4D2B] transition-colors space-y-1 no-underline"
          >
            <p className="text-sm font-bold text-[#1E4D2B]">Guia irmão</p>
            <p className="font-display text-base font-bold text-[#1C1B18] leading-snug">
              {guide.shortTitle} →
            </p>
          </a>
          <a
            href="/comparativo-equipamentos-rurais/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/comparativo-equipamentos-rurais/');
            }}
            className="rounded-xl border border-[#D6CFC2] bg-white p-4 hover:border-[#1E4D2B] transition-colors space-y-1 no-underline"
          >
            <p className="text-sm font-bold text-[#C85A17]">Comparativo geral</p>
            <p className="font-display text-base font-bold text-[#1C1B18] leading-snug">
              Matriz de equipamentos rurais →
            </p>
          </a>
        </section>

        {/* BLOCO 4: Fechamento (Kit vs Maquinas separadas, Quando compensa, Veredito + CTA final) */}
        {(article.slug === 'rocadeira-2t-aparador-motopoda' ||
          article.slug === 'rocadeira-knakasaki-75cc-motopoda') && (
          <section aria-label="Kit multifuncional versus máquinas separadas" className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-xl font-bold leading-snug text-[#1E4D2B] flex items-start gap-2.5">
                <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
                <span>Quando o kit multifuncional compensa</span>
              </h3>
              <p className="text-base leading-[1.6] text-[#1C1B18]">
                Chácaras de até 1,5 ha com manutenção quinzenal/mensal e podas ocasionais de
                pomar: um único motor 2T reduz o gasto inicial (faixa de R$ 600 a R$ 900 no caso da
                Yosaka 63cc em 18/12/2026) e ocupa metade do espaço no galpão.
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-xl font-bold leading-snug text-[#C85A17] flex items-start gap-2.5">
                <Wrench className="h-6 w-6 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
                <span>Quando máquinas separadas compensam mais</span>
              </h3>
              <p className="text-base leading-[1.6] text-[#1C1B18]">
                Uso intenso diário em pasto fechado ou corte frequente de toras: uma roçadeira de
                haste inteiriça vibra menos e uma motosserra dedicada (35cc a 61,5cc) entrega maior
                segurança e rendimento no corte contínuo de madeira.
              </p>
            </div>
          </section>
        )}

        {/* Lista completa: Quando compensa vs Não compre se */}
        <section aria-labelledby="fit-heading" className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
            <h2
              id="fit-heading"
              className="font-display text-xl font-bold text-[#1E4D2B] flex items-start gap-2.5 leading-snug"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
              <span>Quando compensa escolher este modelo</span>
            </h2>
            <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {article.worthItList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
            <h2 className="font-display text-xl font-bold text-[#C85A17] flex items-start gap-2.5 leading-snug">
              <XCircle className="h-6 w-6 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
              <span>Não compre se</span>
            </h2>
            <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {article.notWorthItList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Closing Verdict Block */}
        <section
          aria-labelledby="closing-verdict-heading"
          className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center gap-6"
        >
          <div className="w-full md:w-48 shrink-0">
            <ProductPhotoFrame
              image={product.image}
              productName={product.confirmedDisplayName}
              compact
            />
          </div>
          <div className="flex-1 space-y-3.5">
            <h2
              id="closing-verdict-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug"
            >
              Conclusão editorial para decisão de compra
            </h2>
            <p className="text-base leading-[1.6] text-[#1C1B18]">{article.closingVerdict}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {primaryOfferItem && (
                <AffiliateLink
                  item={primaryOfferItem}
                  label="Conferir preço atual no Mercado Livre"
                  variant="primary"
                  className="w-full sm:w-auto min-h-[54px]"
                  pagePath={articlePath}
                  trackingPosition="article-closing-cta"
                />
              )}
              <a
                href={guidePath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(guidePath);
                }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-white px-5 py-3 text-base sm:text-sm font-bold text-[#1E4D2B] shadow-sm hover:bg-[#1E4D2B] hover:text-white min-h-[48px] text-center no-underline"
              >
                <span>Voltar ao guia: {guide.shortTitle}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            {categoryGeneralLink && (
              <p className="text-sm text-[#3D3A34]">
                Precisa de outra faixa de potência?{' '}
                <a
                  href={categoryGeneralLink.url}
                  target={AFFILIATE_LINK_ATTRS.target}
                  rel={AFFILIATE_LINK_ATTRS.rel}
                  onClick={() =>
                    trackOutboundAffiliateClick({
                      pagePath: articlePath,
                      itemId: categoryGeneralLink.id,
                      itemType: categoryGeneralLink.type,
                      category: categoryGeneralLink.category,
                      position: 'article-closing-category',
                      destination: categoryGeneralLink.url,
                    })
                  }
                  className="font-bold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17]"
                >
                  Abrir catálogo geral de {CATEGORY_LABELS[article.category]} no Mercado Livre
                </a>
                .
              </p>
            )}
          </div>
        </section>

        {/* Visible FAQ Accordion (synced 1-to-1 with FAQPage JSON-LD) */}
        {article.faqs.length > 0 && (
          <section aria-labelledby="article-faq-heading" className="mx-auto max-w-[760px] space-y-4">
            <h2
              id="article-faq-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Perguntas frequentes antes da compra
            </h2>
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
          </section>
        )}

        {/* Checklist de recebimento */}
        <section
          aria-labelledby="receipt-checklist-heading"
          className="mx-auto max-w-[760px] rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3"
        >
          <h2
            id="receipt-checklist-heading"
            className="font-display text-xl font-bold text-[#1E4D2B] leading-snug"
          >
            Checklist de recebimento ao abrir a embalagem
          </h2>
          <ol className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-decimal pl-5">
            {article.receiptChecklist.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="space-y-3">
            <h2 id="related-articles-heading" className="font-display text-xl font-bold text-[#1C1B18]">
              Outras análises relacionadas no portal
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

        {/* Discrete Breadcrumb + Author Metadata at the bottom (keeps hero uncluttered) */}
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
          />
        </div>

        <AuthorSignatureCard updatedAtBr={article.updatedAtBr} onNavigate={onNavigate} />
        <AffiliateDisclosure onNavigate={onNavigate} compact />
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
            collectedAtBr={product.priceInfo?.collectedAtBr}
            image={product.image}
            offerItem={primaryOfferItem}
            pagePath={articlePath}
          />
        </>
      )}
    </>
  );
}
