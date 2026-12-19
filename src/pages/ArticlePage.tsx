import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Star,
  XCircle,
} from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { TranquilPurchaseCard } from '../components/TranquilPurchaseCard';
import { ALL_ARTICLES, ARTICLES_BY_SLUG, getArticleByLinkId } from '../data/articles';
import { getUniqueProductByOfferId } from '../data/catalog';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ slug, onNavigate }: ArticlePageProps) {
  const article = ARTICLES_BY_SLUG[slug];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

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

  return (
    <article className="mx-auto max-w-[1120px] min-w-0 px-4 pt-4 pb-8 sm:px-6 lg:pt-5 lg:pb-10 space-y-10">
      {/* 1. Breadcrumb + Author/Date Byline */}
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
          <span className="truncate font-medium text-[#1C1B18]">{article.shortTitle}</span>
        </nav>

        <AuthorByline
          publishedAtBr={article.publishedAtBr}
          updatedAtBr={article.updatedAtBr}
          onNavigate={onNavigate}
          extraLabel={CATEGORY_LABELS[article.category]}
        />
      </div>

      {/* Pending Indexation Notice for Unaudited Articles */}
      {isPending && (
        <aside
          aria-label="Aviso de verificação editorial pendente"
          className="rounded-xl border border-[#C85A17]/40 bg-[#FEF6EE] p-4 space-y-2"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-[#C85A17]">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Página em verificação editorial (noindex até conclusão)</span>
          </div>
          <p className="text-xs leading-relaxed text-[#3D3A34]">
            Este modelo tem dados preliminares úteis, mas ainda não cumpre 100% do checklist de
            indexação do Guia do Sítio. Pendências registradas:{' '}
            <strong>{product.missingChecklistFields.join('; ')}</strong>.
          </p>
        </aside>
      )}

      {/* 2 & 3. Title + Hero (Above-the-fold CTA, Photo, Price/Rating Summary, Disclosure) */}
      <header className="space-y-5 border-b border-[#E6E2D8] pb-7">
        <div className="space-y-2 max-w-[900px]">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#1C1B18] sm:text-3xl lg:text-[2.15rem] leading-[1.15]">
            {article.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#57544D]">{article.subtitle}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-1.5">
            <div className="mx-auto max-w-[300px] sm:max-w-none">
              <ProductPhotoFrame
                image={product.image}
                productName={product.confirmedDisplayName}
                priority
              />
            </div>
            {product.image && (
              <p className="text-[11px] leading-snug text-[#57544D]">{product.image.sourceNote}</p>
            )}
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {/* Compact Status & Price Snapshot */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {product.salesAndReviews ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#E6E2D8] bg-white px-2.5 py-1 font-semibold text-[#1E4D2B] tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-[#C85A17] text-[#C85A17]" aria-hidden="true" />
                  {product.salesAndReviews.rating} · {product.salesAndReviews.totalRatings}{' '}
                  avaliações
                </span>
              ) : (
                <span className="inline-flex items-center rounded-md border border-[#E6E2D8] bg-[#F4F1E8] px-2.5 py-1 text-[#57544D]">
                  Avaliações: coleta pendente
                </span>
              )}
              {product.priceInfo ? (
                <span className="inline-flex items-center rounded-md bg-[#FEF6EE] border border-[#D6CFC2] px-2.5 py-1 font-semibold text-[#C85A17] tabular-nums">
                  {product.priceInfo.formattedRange} · {product.priceInfo.dayDiscountPercent}% de
                  desconto ({product.priceInfo.collectedAtBr})
                </span>
              ) : (
                <span className="inline-flex items-center rounded-md border border-[#E6E2D8] bg-[#F4F1E8] px-2.5 py-1 text-[#57544D]">
                  Faixa de preço: verificação pendente
                </span>
              )}
            </div>

            {product.brandStatus === 'generico' && (
              <div className="rounded-lg border border-[#C85A17]/40 bg-[#FEF6EE] px-3.5 py-2.5 text-xs text-[#3D3A34]">
                <strong className="text-[#C85A17]">Alerta de marca genérica:</strong>{' '}
                {product.brandScanAudit}
              </div>
            )}

            {/* Direct Answer 40-60 words */}
            <div className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-4 sm:p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1E4D2B]">
                Resposta direta
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#1C1B18]">
                {article.heroVerdict}
              </p>
            </div>

            {/* Primary CTA + Adjacent Disclosure + Category Fallback */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                {primaryOfferItem && (
                  <AffiliateLink
                    item={primaryOfferItem}
                    label="Ver oferta e variações no Mercado Livre"
                    variant="primary"
                    className="w-full sm:w-auto"
                    pagePath={articlePath}
                    trackingPosition="article-hero-primary"
                  />
                )}
                {secondaryOfferItems.map((secItem) => (
                  <AffiliateLink
                    key={secItem.id}
                    item={secItem}
                    label="Ver anúncio alternativo do mesmo modelo"
                    variant="secondary"
                    className="w-full sm:w-auto"
                    pagePath={articlePath}
                    trackingPosition="article-hero-secondary"
                  />
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[#57544D]">
                Link de afiliado Mercado Livre (<code>rel=&quot;nofollow sponsored&quot;</code>): o
                preço final, o frete e a seleção do kit variam no anúncio sem custo extra para você.{' '}
                {categoryGeneralLink && (
                  <a
                    href={categoryGeneralLink.url}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="font-medium text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17]"
                  >
                    Ou compare todas as ofertas em {CATEGORY_LABELS[article.category]}
                  </a>
                )}
                .
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 4. Por que este equipamento é útil no campo (BEFORE specs!) */}
      <section aria-labelledby="rural-utility-heading" className="mx-auto max-w-[760px] space-y-5">
        <h2 id="rural-utility-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Por que este equipamento é útil no campo
        </h2>
        <p className="rounded-xl border-l-4 border-[#1E4D2B] bg-white px-5 py-4 text-sm sm:text-base font-medium leading-relaxed text-[#1C1B18] border border-[#E6E2D8]">
          {product.ruralUsefulness}
        </p>
        <div className="space-y-3 text-base leading-relaxed text-[#3D3A34]">
          {article.quickVerdictParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3 pt-1">
          {article.heroHighlights.map((item) => (
            <div key={item.label} className="rounded-xl border border-[#E6E2D8] bg-white p-4 space-y-1">
              <p className="text-xs font-semibold text-[#1E4D2B]">{item.label}</p>
              <p className="text-xs leading-relaxed text-[#3D3A34]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Compra tranquila (Warranty, Return, Store, Price Range, Discount, Coupon) */}
      <TranquilPurchaseCard product={product} />

      {/* 6. Características traduzidas */}
      <section aria-labelledby="specs-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="specs-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Características declaradas e o que significam na prática
          </h2>
          <p className="text-sm text-[#57544D]">
            Leitura fiel dos dados informados pelo vendedor, apontando eventuais divergências entre
            título, ficha e fotos.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FAFAF7] text-xs font-semibold text-[#57544D]">
                <th className="px-4 py-3">Especificação</th>
                <th className="px-4 py-3">Valor declarado</th>
                <th className="px-4 py-3">O que significa no sítio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8] text-sm">
              {article.declaredSpecs.map((spec) => (
                <tr key={spec.label} className={spec.isDivergent ? 'bg-[#FEF6EE]/70' : 'bg-white'}>
                  <td className="px-4 py-3.5 font-semibold text-[#1C1B18] align-top">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span>{spec.label}</span>
                      {spec.isDivergent && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#C85A17] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          Divergência
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#1E4D2B] align-top">
                    {spec.value}
                  </td>
                  <td className="px-4 py-3.5 text-[#3D3A34] align-top space-y-1">
                    <p>{spec.meaning}</p>
                    {spec.note && <p className="text-xs text-[#C85A17] font-medium">{spec.note}</p>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Spec Cards (zero horizontal scroll) */}
        <div className="grid gap-3 md:hidden">
          {article.declaredSpecs.map((spec) => (
            <div
              key={spec.label}
              className={`rounded-xl border border-[#E6E2D8] p-4 space-y-1.5 ${
                spec.isDivergent ? 'bg-[#FEF6EE]' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#57544D]">{spec.label}</p>
                {spec.isDivergent && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#C85A17] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    Divergência
                  </span>
                )}
              </div>
              <p className="font-mono text-xs font-medium text-[#1E4D2B]">{spec.value}</p>
              <p className="text-sm text-[#3D3A34]">{spec.meaning}</p>
              {spec.note && <p className="text-xs text-[#C85A17] font-medium">{spec.note}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 7. O que vem na caixa e o que não está confirmado */}
      <section aria-labelledby="box-contents-heading" className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3">
          <h2
            id="box-contents-heading"
            className="font-display text-lg font-bold text-[#1E4D2B] flex items-center gap-2"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            O que vem na caixa (declarado)
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {article.includedItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#C85A17] flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            O que não está confirmado antes da entrega
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {article.unconfirmedItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Análise da descrição e o que o anúncio não deixa claro */}
      <section
        aria-labelledby="ad-clarity-heading"
        className="mx-auto max-w-[760px] rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-[#C85A17]">
          <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 id="ad-clarity-heading" className="font-display text-xl font-bold text-[#1C1B18]">
            Análise da descrição e o que o anúncio não deixa claro
          </h2>
        </div>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#3D3A34]">
          {article.adAnalysisParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <div className="rounded-lg border border-[#E6E2D8] bg-[#FEF6EE] p-4 space-y-2">
          <p className="text-xs font-semibold text-[#C85A17]">Pontos críticos da ficha comercial:</p>
          <ul className="space-y-1.5 text-sm text-[#3D3A34] list-disc pl-5">
            {article.unclearAlertPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. O que os compradores dizem */}
      <section aria-labelledby="reviews-heading" className="space-y-5">
        <div className="space-y-2">
          <h2 id="reviews-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            O que os compradores dizem na prática
          </h2>
          {product.salesAndReviews ? (
            <div className="rounded-xl border border-[#E6E2D8] bg-white p-4 space-y-1 text-sm text-[#3D3A34]">
              <p>
                <strong className="text-[#1E4D2B]">{product.salesAndReviews.rating}</strong> ·{' '}
                <strong className="tabular-nums">{product.salesAndReviews.totalRatings}</strong>{' '}
                avaliações ·{' '}
                <strong className="tabular-nums">{product.salesAndReviews.totalComments}</strong>{' '}
                comentários lidos em{' '}
                <span className="tabular-nums">{product.salesAndReviews.collectedAtBr}</span>
              </p>
              <p className="text-xs text-[#57544D]">{product.salesAndReviews.catalogNotice}</p>
            </div>
          ) : (
            <p className="text-sm text-[#57544D]">
              Amostra completa de comentários de compradores em coleta antes da abertura para busca.
            </p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {article.buyerSentiment.map((block) => {
            const borderColor =
              block.kind === 'positivo'
                ? 'border-[#1E4D2B]/30 bg-white'
                : block.kind === 'atencao'
                  ? 'border-[#E6E2D8] bg-[#FEF6EE]'
                  : 'border-[#C85A17]/40 bg-white';
            const titleColor =
              block.kind === 'positivo'
                ? 'text-[#1E4D2B]'
                : block.kind === 'atencao'
                  ? 'text-[#1C1B18]'
                  : 'text-[#C85A17]';

            return (
              <div key={block.label} className={`rounded-xl border ${borderColor} p-5 space-y-2`}>
                <h3 className={`font-display text-base font-bold ${titleColor}`}>{block.label}</h3>
                <p className="text-[11px] font-medium text-[#57544D]">{block.subtitle}</p>
                <p className="text-sm leading-relaxed text-[#3D3A34]">{block.summary}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Quando compensa vs Não compre se */}
      <section aria-labelledby="fit-heading" className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#1E4D2B]/30 bg-white p-5 sm:p-6 space-y-3">
          <h2 id="fit-heading" className="font-display text-lg font-bold text-[#1E4D2B] flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            Quando compensa escolher este modelo
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {article.worthItList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#C85A17]/40 bg-[#FEF6EE] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#C85A17] flex items-center gap-2">
            <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            Não compre se
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {article.notWorthItList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. Comparativo com alternativas */}
      {peerComparisons.length > 0 && (
        <section aria-labelledby="alternatives-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 id="alternatives-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
                Comparativo direto com alternativas da categoria
              </h2>
              <p className="text-sm text-[#57544D]">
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
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17] min-h-[44px]"
            >
              <span>Ver guia completo de {CATEGORY_LABELS[article.category]}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {(article.slug === 'rocadeira-2t-aparador-motopoda' ||
            article.slug === 'rocadeira-knakasaki-75cc-motopoda') && (
            <div className="grid gap-4 sm:grid-cols-2 rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-5">
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#1E4D2B]">
                  Quando o kit multifuncional compensa
                </h3>
                <p className="text-xs leading-relaxed text-[#3D3A34]">
                  Chácaras de até 1,5 ha com manutenção quinzenal/mensal e podas ocasionais de
                  pomar: um único motor 2T reduz o gasto inicial (faixa de R$ 600 a R$ 900 no caso
                  da Yosaka 63cc em 18/12/2026) e ocupa metade do espaço no galpão.
                </p>
              </div>
              <div className="space-y-1.5 border-t sm:border-t-0 sm:border-l border-[#D6CFC2] pt-3 sm:pt-0 sm:pl-4">
                <h3 className="font-display text-base font-bold text-[#C85A17]">
                  Quando máquinas separadas compensam mais
                </h3>
                <p className="text-xs leading-relaxed text-[#3D3A34]">
                  Uso intenso diário em pasto fechado ou corte frequente de toras: uma roçadeira de
                  haste inteiriça vibra menos e uma motosserra dedicada (35cc a 61,5cc) entrega
                  maior segurança e rendimento no corte contínuo de madeira.
                </p>
              </div>
            </div>
          )}

          {/* Desktop Comparison Table */}
          <div className="hidden lg:block overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6E2D8] bg-[#FAFAF7] text-xs font-semibold text-[#57544D]">
                  <th className="px-4 py-3 w-[120px]">Foto</th>
                  <th className="px-4 py-3">Modelo alternativo</th>
                  <th className="px-4 py-3">Especificações declaradas</th>
                  <th className="px-4 py-3">Preço e avaliação</th>
                  <th className="px-4 py-3">Ponto de atenção</th>
                  <th className="px-4 py-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E2D8] text-sm">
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
                            className="font-display font-bold text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17]"
                          >
                            {peer.shortName}
                          </a>
                        ) : (
                          <p className="font-display font-bold text-[#1C1B18]">{peer.shortName}</p>
                        )}
                        <p className="text-xs text-[#57544D]">{peer.idealProfile}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#3D3A34] space-y-1">
                        {specLines.map((line) => (
                          <p key={line.label}>
                            <strong className="text-[#1C1B18]">{line.label}:</strong> {line.value}
                          </p>
                        ))}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#3D3A34] space-y-1">
                        <p className="font-medium text-[#1C1B18]">{peerPriceLabel}</p>
                        <p className="text-[#57544D]">{peerRatingLabel}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-[#3D3A34]">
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

          {/* Mobile Stacked Comparison Cards (zero horizontal overflow) */}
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
                  className="rounded-xl border border-[#E6E2D8] bg-white p-4 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-24 shrink-0">
                      <ProductPhotoFrame
                        image={peerProduct?.image}
                        productName={peer.shortName}
                        compact
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      {peerArticle ? (
                        <a
                          href={getArticlePath(peerArticle.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(getArticlePath(peerArticle.slug));
                          }}
                          className="font-display text-sm font-bold text-[#1E4D2B] underline underline-offset-4"
                        >
                          {peer.shortName}
                        </a>
                      ) : (
                        <p className="font-display text-sm font-bold text-[#1C1B18]">
                          {peer.shortName}
                        </p>
                      )}
                      <p className="text-xs font-medium text-[#3D3A34]">
                        {[firstSpec, secondSpec].filter(Boolean).join(' · ')}
                      </p>
                      <p className="text-xs text-[#57544D]">{peer.idealProfile}</p>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#FAFAF7] p-3 text-xs space-y-1">
                    <p>
                      <strong>Preço e avaliação:</strong> {peerPriceLabel} · {peerRatingLabel}
                    </p>
                    <p>
                      <strong>Atenção:</strong> {peer.attentionPoint}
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

      {/* 12A. Visible FAQ Accordion (synced 1-to-1 with FAQPage JSON-LD) */}
      {article.faqs.length > 0 && (
        <section aria-labelledby="article-faq-heading" className="mx-auto max-w-[760px] space-y-4">
          <h2 id="article-faq-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Perguntas frequentes antes da compra
          </h2>
          <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
            {article.faqs.map((item, index) => {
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

      {/* 12B. Checklist de recebimento */}
      <section
        aria-labelledby="receipt-checklist-heading"
        className="mx-auto max-w-[760px] rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-3"
      >
        <h2 id="receipt-checklist-heading" className="font-display text-xl font-bold text-[#1C1B18]">
          Checklist de recebimento ao abrir a embalagem
        </h2>
        <ol className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-decimal pl-5">
          {article.receiptChecklist.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {/* 12C. Compact Closing Verdict Block */}
      <section
        aria-labelledby="closing-verdict-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-6"
      >
        <div className="w-full md:w-48 shrink-0">
          <ProductPhotoFrame
            image={product.image}
            productName={product.confirmedDisplayName}
            compact
          />
        </div>
        <div className="flex-1 space-y-3">
          <h2 id="closing-verdict-heading" className="font-display text-xl font-bold text-[#1C1B18]">
            Conclusão editorial para decisão de compra
          </h2>
          <p className="text-sm leading-relaxed text-[#3D3A34]">{article.closingVerdict}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {primaryOfferItem && (
              <AffiliateLink
                item={primaryOfferItem}
                label="Conferir preço atual no Mercado Livre"
                variant="primary"
                className="w-full sm:w-auto"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white min-h-[44px]"
            >
              <span>Voltar ao guia: {guide.shortTitle}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          {categoryGeneralLink && (
            <p className="text-xs text-[#57544D]">
              Precisa de outra faixa de potência?{' '}
              <a
                href={categoryGeneralLink.url}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="font-medium text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17]"
              >
                Abrir catálogo geral de {CATEGORY_LABELS[article.category]} no Mercado Livre
              </a>
              .
            </p>
          )}
        </div>
      </section>

      {/* Related articles + Author signature + Disclosure */}
      {relatedArticles.length > 0 && (
        <section aria-labelledby="related-articles-heading" className="space-y-3">
          <h2 id="related-articles-heading" className="font-display text-lg font-bold text-[#1C1B18]">
            Outras análises relacionadas no portal
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedArticles.map((rel) => (
              <a
                key={rel.slug}
                href={getArticlePath(rel.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(getArticlePath(rel.slug));
                }}
                className="rounded-xl border border-[#E6E2D8] bg-white p-4 hover:border-[#1E4D2B] transition-colors space-y-1"
              >
                <p className="text-xs font-medium text-[#1E4D2B]">{CATEGORY_LABELS[rel.category]}</p>
                <p className="font-display text-sm font-bold text-[#1C1B18]">{rel.shortTitle}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      <AuthorSignatureCard updatedAtBr={article.updatedAtBr} onNavigate={onNavigate} />
      <AffiliateDisclosure onNavigate={onNavigate} compact />
    </article>
  );
}
