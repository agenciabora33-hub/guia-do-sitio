import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ImageOff,
  Star,
  XCircle,
} from 'lucide-react';
import { AffiliateLink } from '../components/AffiliateLink';
import {
  YOSAKA_63CC_ARTICLE_FAQS,
  YOSAKA_63CC_DATA,
} from '../data/yosaka63ccArticle';
import { getAffiliateItemById, getCategoryGeneralLink } from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface YosakaMotopodaArticlePageProps {
  onNavigate: (path: string) => void;
}

const YOSAKA_PRODUCT_IMAGE =
  '/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp';

function ProductImageFrame({ compact = false }: { compact?: boolean }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <figure
        data-image-state="fallback"
        className={`aspect-[4/3] w-full rounded-xl border border-[#D6CFC2] bg-[#F4F1E8] flex flex-col items-center justify-center text-center ${
          compact ? 'p-4' : 'p-4 sm:p-6'
        }`}
      >
        <div
          className={`rounded-full border border-[#D6CFC2] bg-[#FAFAF7] flex items-center justify-center text-[#57544D] ${
            compact ? 'h-10 w-10 mb-2' : 'h-11 w-11 mb-3'
          }`}
        >
          <ImageOff className={compact ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
        </div>
        <p className={`font-display font-bold text-[#1C1B18] ${compact ? 'text-xs' : 'text-sm'}`}>
          Kit Roçadeira 2T + Motopoda Yosaka 63cc
        </p>
      </figure>
    );
  }

  return (
    <figure
      className={`aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6E2D8] bg-white flex items-center justify-center ${
        compact ? 'p-2' : 'p-3'
      }`}
    >
      <img
        src={YOSAKA_PRODUCT_IMAGE}
        alt="Roçadeira 2 tempos a gasolina com haste bipartida, ponteira de motopoda acoplável, lâminas, carretel de nylon e acessórios do anúncio"
        width={1200}
        height={1200}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-contain"
      />
    </figure>
  );
}

export function YosakaMotopodaArticlePage({ onNavigate }: YosakaMotopodaArticlePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const productItem = getAffiliateItemById('rocadeira-2t-gasolina-aparador-motopoda');
  const generalCategoryLink = getCategoryGeneralLink('rocadeiras-gasolina');
  const guidePath = getGuidePath('rocadeiras-gasolina');

  return (
    <article className="mx-auto max-w-[1120px] min-w-0 px-4 pt-3.5 pb-6 sm:px-6 lg:pt-4 lg:pb-8 space-y-9">
      {/* 1. Single-line Breadcrumb + 2. Compact Author Line + 3. H1 + 4. Subtitle */}
      <header className="space-y-2.5">
        <nav
          aria-label="Caminho de navegação"
          className="flex items-center gap-1.5 text-xs text-[#57544D] whitespace-nowrap overflow-hidden"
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
            href="/manutencao/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/manutencao/');
            }}
            className="shrink-0 hover:text-[#1E4D2B] underline underline-offset-4"
          >
            Manutenção
          </a>
          <span aria-hidden="true" className="shrink-0">
            /
          </span>
          <span className="truncate min-w-0 font-medium text-[#1C1B18]">
            {YOSAKA_63CC_DATA.breadcrumbLabel}
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57544D]">
          <img
            src="/assets/aistudio/guia_do_sitio_icon_c91cca27.jpg"
            alt="Retrato editorial de Cláudio Ribeiro"
            width={24}
            height={24}
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-full object-cover border border-[#E6E2D8] shrink-0"
          />
          <span>
            Por{' '}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sobre/');
              }}
              className="font-semibold text-[#1C1B18] underline underline-offset-4 hover:text-[#1E4D2B]"
            >
              {YOSAKA_63CC_DATA.authorName}
            </a>
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{YOSAKA_63CC_DATA.authorCredential}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Atualizado em {YOSAKA_63CC_DATA.updatedAtDisplay}
          </span>
        </div>

        <h1 className="font-display text-[1.5rem] sm:text-[1.85rem] lg:text-[2.05rem] font-extrabold tracking-tight leading-[1.14] text-[#1C1B18] max-w-4xl">
          {YOSAKA_63CC_DATA.h1}
        </h1>

        <p className="max-w-4xl text-sm sm:text-[15px] leading-snug text-[#57544D]">
          {YOSAKA_63CC_DATA.subtitle}
        </p>
      </header>

      {/* 5. Two-column Above-the-Fold Hero */}
      <section
        aria-labelledby="hero-decision-heading"
        className="rounded-xl border border-[#E6E2D8] bg-white p-4 sm:p-5"
      >
        <div className="grid gap-5 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-1.5">
            <ProductImageFrame />
            <p className="text-xs text-[#57544D]">
              Modelo analisado: <strong className="text-[#1C1B18]">Yosaka 63cc 2T</strong> · Imagem
              divulgada no anúncio do Mercado Livre
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="space-y-1.5">
              <h2
                id="hero-decision-heading"
                className="font-display text-sm font-bold text-[#1E4D2B]"
              >
                Resumo rápido de compra
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#1C1B18]">
                {YOSAKA_63CC_DATA.heroVerdict}
              </p>
            </div>

            {/* Rating strip with explicit date & catalog aggregation caveat */}
            <div className="rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] px-3.5 py-2 space-y-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#1C1B18]">
                <span className="inline-flex items-center gap-1.5 font-display font-bold tabular-nums">
                  <Star
                    className="h-4 w-4 text-[#B45309] fill-[#B45309]"
                    aria-hidden="true"
                  />
                  {YOSAKA_63CC_DATA.reviewSummary.rating}
                </span>
                <span aria-hidden="true" className="text-[#57544D]">
                  ·
                </span>
                <span className="font-medium tabular-nums">
                  {YOSAKA_63CC_DATA.reviewSummary.totalRatings}
                </span>
                <span aria-hidden="true" className="text-[#57544D]">
                  ·
                </span>
                <span className="tabular-nums text-[#3D3A34]">
                  {YOSAKA_63CC_DATA.reviewSummary.totalComments}
                </span>
                <span aria-hidden="true" className="text-[#57544D]">
                  ·
                </span>
                <span className="text-xs text-[#57544D] tabular-nums">
                  Coleta em {YOSAKA_63CC_DATA.reviewSummary.collectedAt}
                </span>
              </div>
              <p className="text-[11px] text-[#57544D]">
                {YOSAKA_63CC_DATA.reviewSummary.catalogNotice}
              </p>
            </div>

            {/* 3 short unboxed scannable decision points */}
            <dl className="grid gap-2.5 sm:grid-cols-3 border-t border-[#E6E2D8] pt-2.5 text-xs">
              {YOSAKA_63CC_DATA.heroHighlights.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <dt className="font-semibold text-[#1E4D2B]">{item.label}</dt>
                  <dd className="leading-snug text-[#3D3A34]">{item.text}</dd>
                </div>
              ))}
            </dl>

            {/* Primary CTA + adjacent disclosure + discrete category fallback */}
            {productItem && (
              <div className="border-t border-[#E6E2D8] pt-3 space-y-1.5">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <AffiliateLink
                    item={productItem}
                    label="Ver oferta no Mercado Livre"
                    variant="primary"
                    className="w-full sm:w-auto min-h-[48px] px-5 text-[15px] font-semibold"
                  />
                  <p className="text-xs leading-snug text-[#57544D]">
                    Link de afiliado. Você não paga nada a mais por isso.
                  </p>
                </div>

                {generalCategoryLink && (
                  <p className="text-xs text-[#57544D]">
                    Anúncio sem estoque ou variação diferente?{' '}
                    <AffiliateLink
                      item={generalCategoryLink}
                      label="Ver mais opções de roçadeiras a gasolina"
                      variant="subtle"
                      className="text-xs inline-flex items-center min-h-[44px]"
                    />
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Reading Column (<= 760px) for Sections 6 to 11 */}
      <div className="mx-auto max-w-[760px] space-y-10">
        {/* 6. Veredito rápido */}
        <section aria-labelledby="veredito-rapido-heading" className="space-y-3">
          <h2
            id="veredito-rapido-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            Veredito rápido
          </h2>
          <div className="space-y-3 text-base leading-relaxed text-[#3D3A34]">
            {YOSAKA_63CC_DATA.quickVerdictParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* 7. Ficha técnica traduzida em tabela limpa */}
        <section aria-labelledby="ficha-tecnica-heading" className="space-y-3">
          <div>
            <h2
              id="ficha-tecnica-heading"
              className="font-display text-2xl font-bold text-[#1C1B18]"
            >
              Ficha técnica traduzida
            </h2>
            <p className="mt-1 text-sm text-[#57544D]">
              Dados declarados no anúncio do Mercado Livre, com marcação explícita onde há
              divergência entre ficha técnica, título, descrição e etiqueta da foto.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="sr-only">
                <tr>
                  <th>Especificação</th>
                  <th>Valor declarado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E2D8]">
                {YOSAKA_63CC_DATA.specRows.map((row) => (
                  <tr
                    key={row.label}
                    className={row.isDivergent ? 'bg-[#FEF6EE]/70' : 'bg-white'}
                  >
                    <th
                      scope="row"
                      className="w-[38%] sm:w-[36%] px-4 py-3.5 align-top font-semibold text-[#1C1B18]"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 align-top text-[#1C1B18]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium tabular-nums">{row.value}</span>
                        {row.isDivergent && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412]">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Divergência</span>
                          </span>
                        )}
                      </div>
                      {row.note && (
                        <p className="mt-1 text-xs text-[#57544D]">{row.note}</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. O que vem na caixa (declarado) e o que não está confirmado no anúncio */}
        <section aria-labelledby="caixa-anuncio-heading" className="space-y-4">
          <h2
            id="caixa-anuncio-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            O que vem na caixa e o que não está confirmado no anúncio
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#1E4D2B]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>O que vem na caixa (declarado)</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
                {YOSAKA_63CC_DATA.includedItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#9A3412]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>O que não está confirmado no anúncio</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
                {YOSAKA_63CC_DATA.unconfirmedItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. O que o anúncio não deixa claro */}
        <section
          aria-labelledby="nao-deixa-claro-heading"
          className="rounded-xl border border-[#B45309]/40 bg-[#FEF6EE] p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-2.5 text-[#9A3412]">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2
              id="nao-deixa-claro-heading"
              className="font-display text-lg font-bold text-[#1C1B18]"
            >
              O que o anúncio não deixa claro antes da compra
            </h2>
          </div>

          <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {YOSAKA_63CC_DATA.unclearAlertPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {/* 10. O que os compradores dizem */}
        <section aria-labelledby="compradores-dizem-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="compradores-dizem-heading"
              className="font-display text-2xl font-bold text-[#1C1B18]"
            >
              O que os compradores dizem
            </h2>
            <p className="text-sm text-[#57544D] tabular-nums">
              Síntese editorial sobre <strong>{YOSAKA_63CC_DATA.reviewSummary.rating}</strong> em{' '}
              <strong>{YOSAKA_63CC_DATA.reviewSummary.totalRatings}</strong> e{' '}
              <strong>{YOSAKA_63CC_DATA.reviewSummary.totalComments}</strong> (coleta em{' '}
              {YOSAKA_63CC_DATA.reviewSummary.collectedAt}).{' '}
              {YOSAKA_63CC_DATA.reviewSummary.catalogNotice}
            </p>
          </div>

          <div className="grid gap-4">
            {YOSAKA_63CC_DATA.buyerSentiment.map((block) => {
              const styleMap = {
                positivo: {
                  border: 'border-[#E6E2D8]',
                  titleColor: 'text-[#1E4D2B]',
                  icon: CheckCircle2,
                  tag: 'Positivo',
                },
                atencao: {
                  border: 'border-[#D97706]/35',
                  titleColor: 'text-[#92400E]',
                  icon: AlertTriangle,
                  tag: 'Atenção',
                },
                critico: {
                  border: 'border-[#9A3412]/35',
                  titleColor: 'text-[#9A3412]',
                  icon: XCircle,
                  tag: 'Crítico',
                },
              }[block.kind];

              const IconComponent = styleMap.icon;

              return (
                <div
                  key={block.kind}
                  className={`rounded-xl border ${styleMap.border} bg-white p-5 space-y-2`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`flex items-center gap-2 font-display text-base font-bold ${styleMap.titleColor}`}
                    >
                      <IconComponent className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {styleMap.tag}: {block.label}
                      </span>
                    </h3>
                    <span className="text-xs font-medium text-[#57544D] tabular-nums">
                      {block.subtitle}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#3D3A34]">{block.summary}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. Quando compensa e quando não compensa */}
        <section aria-labelledby="quando-compensa-heading" className="space-y-4">
          <h2
            id="quando-compensa-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            Quando compensa e quando não compensa
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#1E4D2B]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Quando compensa</span>
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
                {YOSAKA_63CC_DATA.worthItList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#9A3412]">
                <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Quando não compensa</span>
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
                {YOSAKA_63CC_DATA.notWorthItList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* 12. Comparativo com alternativas (Wide 1120px on Desktop, Stacked Cards on Mobile) */}
      <section aria-labelledby="comparativo-alternativas-heading" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="comparativo-alternativas-heading"
              className="font-display text-2xl font-bold text-[#1C1B18]"
            >
              Comparativo com alternativas
            </h2>
            <p className="mt-1 text-sm text-[#57544D]">
              Comparação direta por cilindrada (cc), potência declarada (hp/W) e formato de kit.
            </p>
          </div>
          <a
            href={guidePath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(guidePath);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D2B] hover:text-[#C85A17] underline underline-offset-4 whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>Ver guia completo de roçadeiras a gasolina</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                <th className="px-4 py-3">Modelo</th>
                <th className="px-4 py-3">Cilindrada</th>
                <th className="px-4 py-3">Potência</th>
                <th className="px-4 py-3">Tanque / Peso</th>
                <th className="px-4 py-3">Indicação rural</th>
                <th className="px-4 py-3 text-right">Oferta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {YOSAKA_63CC_DATA.comparisonRows.map((row) => {
                const linkItem = getAffiliateItemById(row.linkId);
                if (!linkItem) return null;

                return (
                  <tr
                    key={row.linkId}
                    className={row.isCurrent ? 'bg-[#FEF6EE]/65' : 'hover:bg-[#FAFAF7]'}
                  >
                    <td className="px-4 py-3.5 align-top font-semibold text-[#1C1B18]">
                      {row.isCurrent ? (
                        <div className="space-y-0.5">
                          <span className="block font-bold text-[#1E4D2B]">{row.name}</span>
                          <span className="block text-xs font-medium text-[#9A3412]">
                            Você está aqui
                          </span>
                        </div>
                      ) : row.articleSlug ? (
                        <a
                          href={getArticlePath(row.articleSlug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(getArticlePath(row.articleSlug!));
                          }}
                          className="text-[#1E4D2B] hover:text-[#C85A17] underline underline-offset-4"
                        >
                          {row.name}
                        </a>
                      ) : (
                        row.name
                      )}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#1C1B18] tabular-nums">
                      {row.displacement}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#1C1B18] tabular-nums">
                      {row.power}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#57544D] tabular-nums">
                      {row.weightOrTank}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#3D3A34] max-w-xs">
                      {row.bestFor}
                    </td>
                    <td className="px-4 py-3.5 align-top text-right whitespace-nowrap">
                      <AffiliateLink
                        item={linkItem}
                        label="Ver oferta"
                        variant={row.isCurrent ? 'primary' : 'secondary'}
                        className="min-h-[48px] px-4"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (zero horizontal overflow on 390px / 540px) */}
        <div className="md:hidden space-y-3">
          {YOSAKA_63CC_DATA.comparisonRows.map((row) => {
            const linkItem = getAffiliateItemById(row.linkId);
            if (!linkItem) return null;

            return (
              <div
                key={row.linkId}
                className={`rounded-xl border p-4 space-y-3 ${
                  row.isCurrent
                    ? 'border-[#1E4D2B]/40 bg-[#FEF6EE]/70'
                    : 'border-[#E6E2D8] bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    {row.isCurrent && (
                      <p className="text-xs font-semibold text-[#9A3412] mb-0.5">
                        Você está aqui
                      </p>
                    )}
                    <h3 className="font-display text-base font-bold text-[#1C1B18]">
                      {row.articleSlug ? (
                        <a
                          href={getArticlePath(row.articleSlug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(getArticlePath(row.articleSlug!));
                          }}
                          className="text-[#1E4D2B] underline underline-offset-4"
                        >
                          {row.name}
                        </a>
                      ) : (
                        row.name
                      )}
                    </h3>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div>
                    <dt className="text-[#57544D]">Cilindrada</dt>
                    <dd className="font-semibold text-[#1C1B18] tabular-nums">
                      {row.displacement}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#57544D]">Potência</dt>
                    <dd className="font-semibold text-[#1C1B18] tabular-nums">{row.power}</dd>
                  </div>
                  <div>
                    <dt className="text-[#57544D]">Tanque / Peso</dt>
                    <dd className="text-[#3D3A34] tabular-nums">{row.weightOrTank}</dd>
                  </div>
                  <div>
                    <dt className="text-[#57544D]">Formato</dt>
                    <dd className="text-[#3D3A34]">{row.kitFormat}</dd>
                  </div>
                </dl>

                <p className="text-xs leading-relaxed text-[#3D3A34]">{row.bestFor}</p>

                <AffiliateLink
                  item={linkItem}
                  label={row.isCurrent ? 'Ver oferta no Mercado Livre' : 'Ver oferta'}
                  variant={row.isCurrent ? 'primary' : 'secondary'}
                  className="w-full min-h-[48px]"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Sections 13 & 14 in Reading Column (<= 760px) */}
      <div className="mx-auto max-w-[760px] space-y-10">
        {/* 13. FAQ real (7 perguntas) */}
        <section aria-labelledby="faq-yosaka-heading" className="space-y-4">
          <h2
            id="faq-yosaka-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            Perguntas frequentes sobre a Yosaka 63cc com motopoda
          </h2>

          <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
            {YOSAKA_63CC_ARTICLE_FAQS.map((faq, idx) => {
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

        {/* 14. Checklist de recebimento na janela de devolução de 30 dias */}
        <section aria-labelledby="checklist-recebimento-heading" className="space-y-3">
          <h2
            id="checklist-recebimento-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            Checklist de recebimento (janela de 30 dias)
          </h2>
          <p className="text-sm text-[#57544D]">
            Antes de abastecer o motor ou descartar a embalagem, siga esta ordem de conferência:
          </p>
          <ol className="space-y-2.5 rounded-xl border border-[#E6E2D8] bg-white p-5 text-sm leading-relaxed text-[#3D3A34] list-decimal pl-9">
            {YOSAKA_63CC_DATA.receiptChecklist.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>

      {/* 15. Bloco de fechamento compacto com imagem, veredito, CTA, guia e assinatura */}
      <section
        aria-labelledby="fechamento-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="w-full sm:w-48 shrink-0">
            <ProductImageFrame compact />
          </div>

          <div className="flex-1 space-y-3">
            <h2
              id="fechamento-heading"
              className="font-display text-lg font-bold text-[#1C1B18]"
            >
              Vale a pena no seu sítio ou chácara?
            </h2>
            <p className="text-sm leading-relaxed text-[#3D3A34]">
              Se o seu foco é manutenção mensal de até 1,5 hectare alternando roçada e podas
              eventuais no mesmo motor, o kit Yosaka 63cc cumpre a proposta — confira a seleção
              ativa no anúncio e faça a inspeção de entrega antes de abastecer.
            </p>

            {productItem && (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center pt-1">
                <AffiliateLink
                  item={productItem}
                  label="Ver oferta no Mercado Livre"
                  variant="primary"
                  className="w-full sm:w-auto min-h-[48px] px-6"
                />
                <a
                  href={guidePath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(guidePath);
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap min-h-[44px]"
                >
                  Comparar todas no guia de roçadeiras
                </a>
              </div>
            )}

            {generalCategoryLink && (
              <p className="text-xs text-[#57544D]">
                Link de afiliado. Sem custo extra para você. Alternativa de categoria:{' '}
                <AffiliateLink
                  item={generalCategoryLink}
                  label="ver mais roçadeiras a gasolina no Mercado Livre"
                  variant="subtle"
                  className="text-xs"
                />
                .
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-[#E6E2D8] pt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 max-w-2xl">
            <img
              src="/assets/aistudio/guia_do_sitio_icon_c91cca27.jpg"
              alt="Cláudio Ribeiro — Guia do Sítio"
              width={36}
              height={36}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-cover border border-[#E6E2D8] shrink-0 mt-0.5"
            />
            <p className="text-xs leading-relaxed text-[#3D3A34]">
              Análise técnica assinada por <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong>{' '}
              (jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe
              editorial do Guia do Sítio), baseada em ficha técnica declarada e relatos de
              compradores, sem simulação de ensaios físicos.
            </p>
          </div>
          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/como-avaliamos/');
            }}
            className="inline-flex items-center justify-center rounded-lg border border-[#D6CFC2] bg-white px-4 py-2 text-xs font-medium text-[#1E4D2B] hover:border-[#1E4D2B] whitespace-nowrap shrink-0 min-h-[44px]"
          >
            Como avaliamos
          </a>
        </div>
      </section>
    </article>
  );
}
