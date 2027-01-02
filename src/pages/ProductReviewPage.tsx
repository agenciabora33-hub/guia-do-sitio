import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Info,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  UserCheck,
  UserX,
} from 'lucide-react';
import { CATEGORY_BY_SLUG, PRODUCT_BY_SLUG } from '../data/catalog';
import {
  getBrandGuideForProduct,
  getRelatedProducts,
  getTechGuideForCategory,
} from '../data/guides';
import { renderInlineMarkdown } from '../utils/formatRichText';
import { getCategoryPath, getGuidePath, getProductPath } from '../utils/routing';
import { getProductFaqs } from '../utils/seo';
import { LiteYouTubeEmbed } from '../components/LiteYouTubeEmbed';

interface ProductReviewPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProductReviewPage({ slug, onNavigate }: ProductReviewPageProps) {
  const product = PRODUCT_BY_SLUG.get(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!product) return null;

  const category = CATEGORY_BY_SLUG.get(product.categorySlug);
  const categoryPath = category ? getCategoryPath(category.slug) : '/';
  const faqs = getProductFaqs(product);
  const relatedProducts = getRelatedProducts(product, 4);
  const techGuide = getTechGuideForCategory(product.categorySlug);
  const brandGuide = getBrandGuideForProduct(product);

  return (
    <article className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Caminho de navegação"
        className="flex flex-wrap items-center gap-1.5 text-sm text-[#4A4E47]"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-medium text-[#4A4E47] hover:text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
        >
          Início
        </a>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <a
              href={categoryPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(categoryPath);
              }}
              className="font-medium text-[#4A4E47] hover:text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
            >
              {category.name}
            </a>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="font-bold text-[#1C1B18]">{product.name}</span>
      </nav>

      {/* Hero: H1 + summaryAnswer + real .webp + price with date + exact CTA */}
      <header className="grid items-center gap-8 rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-white p-3 border border-[#F2F2EC]">
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full rounded-xl bg-white object-contain"
            />
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <span className="text-[#1E4D2B]">{product.brand}</span>
            {category && (
              <>
                <span className="text-[#D6CFC2]">·</span>
                <a
                  href={categoryPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(categoryPath);
                  }}
                  className="text-[#C85A17] hover:underline no-underline"
                >
                  {category.name}
                </a>
              </>
            )}
          </div>

          <h1 className="font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-[#1C1B18] sm:text-3xl lg:text-4xl">
            {product.h1Title ?? product.name}
          </h1>

          <p className="text-base leading-[1.65] text-[#323630]">{product.summaryAnswer}</p>

          <div className="rounded-xl bg-[#FEF6EE] px-4 py-3 border border-[#E6E6DF] space-y-1">
            {(product.originalPrice || product.discountPercent || product.couponText) && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {product.originalPrice && (
                  <span className="tabular-nums text-[#6B6F68] line-through">
                    {product.originalPrice}
                  </span>
                )}
                {typeof product.discountPercent === 'number' && product.discountPercent > 0 && (
                  <span className="font-bold text-[#C85A17]">-{product.discountPercent}%</span>
                )}
                {product.couponText && (
                  <span className="font-semibold text-[#1E4D2B]">{product.couponText}</span>
                )}
              </div>
            )}
            <p className="tabular-nums text-sm leading-snug text-[#1C1B18] sm:text-base">
              <strong className="font-display text-xl font-extrabold text-[#1E4D2B]">
                {product.price}
              </strong>{' '}
              <span className="font-medium text-[#4A4E47]">
                em {product.priceDate} — confirme o valor atual no anúncio
              </span>
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              aria-label={`Ver valor atual de ${product.name} no Mercado Livre`}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-6 py-3.5 text-base font-bold text-white shadow-xs transition-colors hover:bg-[#A64810] sm:w-auto no-underline"
            >
              <span>Valor Atual no Mercado Livre</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#6B6F68]">
              Link de afiliado Mercado Livre · sem custo extra
            </p>
          </div>

          {product.trustIndicators && (
            <p className="text-xs font-medium text-[#4A4E47]">
              Por <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong>, editor do Guia do
              Sítio · Atualizado em {product.updatedAt ?? product.priceDate}
            </p>
          )}
        </div>
      </header>

      {/* Indicadores de Confiança na Compra (quando fornecidos no produto) */}
      {product.trustIndicators && (
        <section
          aria-labelledby="indicadores-confianca-heading"
          className="rounded-2xl border border-[#1E4D2B]/30 bg-[#F3F7F4] p-6 sm:p-8 space-y-5"
        >
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Em destaque · Verificado em {product.trustIndicators.checkedDate}</span>
            </p>
            <h2
              id="indicadores-confianca-heading"
              className="font-display text-2xl font-extrabold text-[#1C1B18]"
            >
              Indicadores de Confiança na Compra
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#1E4D2B]/20 bg-white">
            <table className="w-full text-left text-sm sm:text-[15px]">
              <thead className="border-b border-[#E6E6DF] bg-[#FAFAF7] text-xs uppercase tracking-wide text-[#4A4E47]">
                <tr>
                  <th className="px-4 py-3 font-bold">
                    Indicador real verificado em {product.trustIndicators.checkedDate}
                  </th>
                  <th className="px-4 py-3 font-bold">Dado do anúncio no Mercado Livre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F2EC]">
                {product.trustIndicators.rows.map((row) => (
                  <tr key={row.label}>
                    <th
                      scope="row"
                      className="w-[38%] px-4 py-3 font-semibold text-[#1C1B18] align-top"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-[#1E4D2B] font-medium align-top">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="rounded-xl border border-[#E6E6DF] bg-white p-4 text-sm leading-[1.65] text-[#323630] sm:text-[15px]">
            <strong className="text-[#1C1B18]">Avaliação do editor (Cláudio Ribeiro):</strong>{' '}
            {product.trustIndicators.editorNote}
          </p>

          <div className="flex flex-col gap-3 border-t border-[#1E4D2B]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="tabular-nums text-sm text-[#4A4E47]">
              Referência: <strong className="text-[#1C1B18]">{product.price}</strong> em{' '}
              {product.priceDate} (sujeito a alteração).
            </p>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener"
                aria-label={`Ver valor atual de ${product.name} no Mercado Livre`}
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#A64810] no-underline"
              >
                <span>Valor Atual no Mercado Livre</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#6B6F68]">
                Link de afiliado Mercado Livre · sem custo extra
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Vídeo de análise (Lite YouTube Embed — somente quando videoYoutubeUrl estiver preenchido) */}
      {product.videoYoutubeUrl && (
        <LiteYouTubeEmbed
          videoUrl={product.videoYoutubeUrl}
          title={product.videoTitle ?? product.seoTitle}
          productLabel={
            product.code === '079' ? 'Roçadeira Nakasaki 2T 78cc' : product.name
          }
          heading={product.videoHeading}
          caption={product.videoCaption}
          playButtonLabel={product.videoAriaLabel}
        />
      )}

      {/* Quick decision blocks: Prós, Contras, Para quem é indicado, Quem não deve comprar */}
      <section aria-label="Resumo prático de decisão" className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E6E6DF] bg-white p-6 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#1E4D2B]">
            <ThumbsUp className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Prós</span>
          </h2>
          <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#323630]">
            {product.pros.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D2B]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E6E6DF] bg-white p-6 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#C85A17]">
            <ThumbsDown className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Contras</span>
          </h2>
          <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#323630]">
            {product.cons.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A17]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#1E4D2B]/30 bg-[#FAFAF7] p-6 space-y-2">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#1E4D2B]">
            <UserCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Para quem é indicado</span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#1C1B18]">{product.bestFor}</p>
        </div>

        <div className="rounded-2xl border border-[#C85A17]/30 bg-[#FEF6EE] p-6 space-y-2">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#C85A17]">
            <UserX className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Quem não deve comprar</span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#1C1B18]">{product.avoidIf}</p>
        </div>
      </section>

      {/* Ficha Técnica Objetiva (2 colunas) */}
      {product.specs && product.specs.length > 0 && (
        <section
          aria-labelledby="ficha-tecnica-heading"
          className="rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8 space-y-4"
        >
          <h2
            id="ficha-tecnica-heading"
            className="font-display text-2xl font-extrabold text-[#1C1B18]"
          >
            Ficha Técnica Objetiva
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#E6E6DF]">
            <table className="w-full text-left text-sm sm:text-[15px]">
              <thead className="border-b border-[#E6E6DF] bg-[#FAFAF7] text-xs uppercase tracking-wide text-[#4A4E47]">
                <tr>
                  <th className="px-4 py-3 font-bold">Especificação</th>
                  <th className="px-4 py-3 font-bold">Valor confirmado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F2EC]">
                {product.specs.map((row) => (
                  <tr key={row.label}>
                    <th
                      scope="row"
                      className="w-[38%] px-4 py-3 font-semibold text-[#1C1B18] align-top"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-[#323630] align-top">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Alertas de segurança e conferência crítica (quando aplicável) */}
      {product.safetyAlerts && product.safetyAlerts.length > 0 && (
        <section
          aria-labelledby="alertas-seguranca-heading"
          className="rounded-2xl border border-[#C85A17]/40 bg-[#FEF6EE] p-6 sm:p-8 space-y-4"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C85A17]">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Alertas obrigatórios de segurança</span>
          </div>
          <h2
            id="alertas-seguranca-heading"
            className="font-display text-2xl font-extrabold text-[#1C1B18]"
          >
            Segurança, EPI e divergências do anúncio
          </h2>
          <ul className="space-y-3 text-[15px] leading-[1.65] text-[#1C1B18]">
            {product.safetyAlerts.map((alert) => (
              <li
                key={alert.title}
                className="flex items-start gap-3 rounded-xl border border-[#C85A17]/20 bg-white/80 p-4"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A17]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-display font-bold text-[#1C1B18]">{alert.title}</p>
                  <p className="text-[#323630]">{renderInlineMarkdown(alert.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Manual vs Anúncio */}
      <section
        aria-labelledby="manual-vs-anuncio-heading"
        className="rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Conferência documental</span>
        </div>

        <h2
          id="manual-vs-anuncio-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          Manual vs Anúncio
        </h2>

        <p className="text-base leading-[1.7] text-[#323630]">
          {renderInlineMarkdown(product.manualNote)}
        </p>

        {product.manualUrl ? (
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={product.manualUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-white px-5 py-2.5 text-sm font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
            >
              <span>Acessar Manual Oficial / Ficha do Fabricante ↗</span>
            </a>
            {product.extraManualUrl && (
              <a
                href={product.extraManualUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] px-5 py-2.5 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
              >
                <span>{product.extraManualLabel ?? 'Downloads oficiais do fabricante ↗'}</span>
              </a>
            )}
            {product.extraManualLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] px-5 py-2.5 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="flex items-start gap-2 rounded-xl bg-[#FAFAF7] px-4 py-3 text-sm text-[#4A4E47] border border-[#E6E6DF]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4A4E47]" aria-hidden="true" />
              <span>
                Manual oficial em PDF não localizado publicamente nesta coleta. Confira sempre o
                documento impresso enviado na caixa e os dados da etiqueta do fabricante.
              </span>
            </p>
            {(product.extraManualUrl || (product.extraManualLinks && product.extraManualLinks.length > 0)) && (
              <div className="flex flex-wrap gap-3">
                {product.extraManualUrl && (
                  <a
                    href={product.extraManualUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] px-5 py-2.5 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
                  >
                    <span>{product.extraManualLabel ?? 'Downloads oficiais do fabricante ↗'}</span>
                  </a>
                )}
                {product.extraManualLinks?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] px-5 py-2.5 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Termômetro do anúncio no Mercado Livre + Nova CTA imediatamente abaixo */}
      <section
        aria-labelledby="termometro-heading"
        className="rounded-2xl border border-[#E6E6DF] bg-[#FEF6EE] p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
            Leitura qualitativa de compradores
          </p>
          <h2 id="termometro-heading" className="font-display text-2xl font-extrabold text-[#1C1B18]">
            Termômetro do anúncio no Mercado Livre
          </h2>
        </div>

        <p className="text-base leading-[1.7] text-[#1C1B18]">
          {renderInlineMarkdown(product.thermometer)}
        </p>

        <div className="flex flex-col gap-3 border-t border-[#E6E6DF] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums text-sm text-[#4A4E47]">
            Referência: <strong className="text-[#1C1B18]">{product.price}</strong> em{' '}
            {product.priceDate} (sujeito a alteração).
          </p>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              aria-label={`Ver valor atual de ${product.name} no Mercado Livre`}
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#A64810] no-underline"
            >
              <span>Valor Atual no Mercado Livre</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#6B6F68]">
              Link de afiliado Mercado Livre · sem custo extra
            </p>
          </div>
        </div>
      </section>

      {/* Product FAQs */}
      <section aria-labelledby="produto-faq-heading" className="space-y-4">
        <h2
          id="produto-faq-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          Perguntas frequentes sobre este modelo
        </h2>

        <div className="divide-y divide-[#E6E6DF] rounded-2xl border border-[#E6E6DF] bg-white">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-bold text-[#1C1B18]">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#4A4E47]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-[1.65] text-[#4A4E47] sm:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Outros modelos já analisados + linkagem interna contextual (Item 5.3 ML — discreto, zero linguagem comparativa) */}
      <section
        aria-labelledby="outros-modelos-titulo"
        className="related-models space-y-4 rounded-2xl border border-[#E6E6DF] bg-[#FAFAF7] p-6 sm:p-8"
      >
        <div className="space-y-1">
          <h2
            id="outros-modelos-titulo"
            className="font-display text-xl font-extrabold text-[#1C1B18]"
          >
            {relatedProducts.length > 0
              ? `Outros modelos já analisados em ${category ? category.name : 'esta categoria'}`
              : `Continue navegando em ${category ? category.name : 'esta categoria'}`}
          </h2>
          {relatedProducts.length > 0 && (
            <p className="text-sm text-[#4A4E47]">
              Conheça outras análises técnicas desta categoria no Guia do Sítio:
            </p>
          )}
        </div>

        {relatedProducts.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-2">
            {relatedProducts.map((rel) => {
              const relPath = getProductPath(rel.slug);
              return (
                <li key={rel.slug} className="min-w-0">
                  <a
                    href={relPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(relPath);
                    }}
                    className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E6E6DF] bg-white p-3 transition-colors hover:border-[#1E4D2B] no-underline"
                  >
                    <img
                      src={rel.imageUrl}
                      alt={rel.name}
                      width={52}
                      height={52}
                      loading="lazy"
                      decoding="async"
                      className="h-[52px] w-[52px] shrink-0 rounded-lg border border-[#F2F2EC] bg-white object-contain p-1"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block line-clamp-2 text-sm font-bold leading-snug text-[#1C1B18]">
                        {rel.name}
                      </span>
                      <span className="block text-xs text-[#4A4E47]">
                        {category ? category.name : rel.brand}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        <p className="internal-guides-links flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-sm text-[#4A4E47]">
          <span>
            Ver todos em{' '}
            <a
              href={categoryPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(categoryPath);
              }}
              className="font-bold text-[#1E4D2B] hover:underline underline-offset-4"
            >
              {category ? category.name : 'Catálogo'}
            </a>
          </span>
          {techGuide && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Ler guia:{' '}
                <a
                  href={getGuidePath(techGuide.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(getGuidePath(techGuide.slug));
                  }}
                  className="font-bold text-[#1E4D2B] hover:underline underline-offset-4"
                >
                  {techGuide.shortTitle}
                </a>
              </span>
            </>
          )}
          {brandGuide && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Marca:{' '}
                <a
                  href={getGuidePath(brandGuide.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(getGuidePath(brandGuide.slug));
                  }}
                  className="font-bold text-[#1E4D2B] hover:underline underline-offset-4"
                >
                  {brandGuide.shortTitle}
                </a>
              </span>
            </>
          )}
          {product.relatedLinks && product.relatedLinks.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Relacionados:{' '}
                {product.relatedLinks.map((item, idx) => (
                  <span key={item.href}>
                    {idx > 0 && ' · '}
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href);
                      }}
                      className="font-bold text-[#1E4D2B] hover:underline underline-offset-4"
                    >
                      {item.label}
                    </a>
                  </span>
                ))}
              </span>
            </>
          )}
        </p>
      </section>

      {/* Onde comprar (bloco final enxuto) */}
      {product.showWhereToBuyBlock && (
        <section
          aria-labelledby="onde-comprar-heading"
          className="flex flex-col gap-4 rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="space-y-1">
            <h2 id="onde-comprar-heading" className="font-display text-xl font-extrabold text-[#1C1B18]">
              Onde comprar
            </h2>
            <p className="tabular-nums text-sm text-[#4A4E47] sm:text-base">
              Preço verificado:{' '}
              <strong className="font-bold text-[#1E4D2B]">{product.price}</strong> em{' '}
              {product.priceDate} — confirme valor, estoque e garantia na nota fiscal no anúncio.
            </p>
          </div>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              aria-label={`Ver valor atual de ${product.name} no Mercado Livre`}
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#A64810] no-underline"
            >
              <span>Valor Atual no Mercado Livre</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#6B6F68]">
              Link de afiliado Mercado Livre · sem custo extra
            </p>
          </div>
        </section>
      )}

      {/* Back to Category */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E6DF] pt-6 text-sm text-[#4A4E47]">
        <a
          href={categoryPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(categoryPath);
          }}
          className="inline-flex items-center gap-2 font-bold text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Voltar para {category ? category.name : 'a página inicial'}</span>
        </a>
        <span>
          {product.updatedAt
            ? `Revisão editorial: Cláudio Ribeiro · Atualizado em ${product.updatedAt}`
            : `Revisão editorial: Cláudio Ribeiro · Coleta: ${product.priceDate}`}
        </span>
      </footer>
    </article>
  );
}
