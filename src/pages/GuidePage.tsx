import { useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Info,
  Layers,
  Lightbulb,
} from 'lucide-react';
import { CATEGORY_BY_SLUG, type Product } from '../data/catalog';
import {
  GUIDE_BY_SLUG,
  getProductsBySlugs,
  getProductsForBrandGuide,
  type GuideCallout,
} from '../data/guides';
import { getCategoryPath, getGuidePath, getProductPath } from '../utils/routing';

interface GuidePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const RICH_TOKEN_RE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

function renderInlineRichText(text: string, onNavigate: (path: string) => void): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  RICH_TOKEN_RE.lastIndex = 0;
  while ((match = RICH_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const label = match[1];
      const href = match[2];
      const isInternal = href.startsWith('/');
      nodes.push(
        isInternal ? (
          <a
            key={`lnk-${keyCounter++}`}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(href);
            }}
            className="font-semibold text-[#1E4D2B] underline decoration-[#1E4D2B]/40 underline-offset-4 transition-colors hover:text-[#C85A17] hover:decoration-[#C85A17]"
          >
            {label}
          </a>
        ) : (
          <a
            key={`ext-${keyCounter++}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1E4D2B] underline decoration-[#1E4D2B]/40 underline-offset-4 transition-colors hover:text-[#C85A17] hover:decoration-[#C85A17]"
          >
            {label}
          </a>
        )
      );
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong key={`b-${keyCounter++}`} className="font-bold text-[#1C1B18]">
          {match[3]}
        </strong>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function CalloutBox({ callout }: { callout: GuideCallout }) {
  const styles =
    callout.tone === 'warning'
      ? {
          wrap: 'border-[#C85A17]/35 bg-[#FEF6EE]',
          title: 'text-[#9A3F0B]',
          icon: AlertTriangle,
        }
      : callout.tone === 'tip'
        ? {
            wrap: 'border-[#1E4D2B]/30 bg-[#F3F7F4]',
            title: 'text-[#1E4D2B]',
            icon: Lightbulb,
          }
        : {
            wrap: 'border-[#D8D7CE] bg-[#FAFAF7]',
            title: 'text-[#1C1B18]',
            icon: Info,
          };

  const Icon = styles.icon;

  return (
    <aside className={`rounded-xl border p-4 sm:p-5 ${styles.wrap}`}>
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${styles.title}`} aria-hidden="true" />
        <div className="space-y-1">
          <p className={`font-display text-sm font-bold sm:text-[15px] ${styles.title}`}>
            {callout.title}
          </p>
          <p className="text-sm leading-[1.65] text-[#323630]">{callout.text}</p>
        </div>
      </div>
    </aside>
  );
}

function GuideProductCard({
  product,
  onNavigate,
  horizontal = false,
}: {
  product: Product;
  onNavigate: (path: string) => void;
  horizontal?: boolean;
}) {
  const cat = CATEGORY_BY_SLUG.get(product.categorySlug);
  const prodPath = getProductPath(product.slug);

  if (horizontal) {
    return (
      <div className="grid gap-5 rounded-2xl border border-[#E6E6DF] bg-[#FAFAF7] p-4 transition-colors hover:border-[#1E4D2B]/60 sm:grid-cols-[200px_1fr] sm:items-center sm:p-5">
        <a
          href={prodPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(prodPath);
          }}
          className="flex aspect-square w-full items-center justify-center rounded-xl border border-[#E6E6DF] bg-white p-2 no-underline"
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-lg object-contain"
          />
        </a>

        <div className="flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85A17]">
              {product.brand} {cat ? `· ${cat.name}` : ''}
            </p>
            <h3 className="font-display text-lg font-bold leading-snug text-[#1C1B18]">
              <a
                href={prodPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(prodPath);
                }}
                className="hover:text-[#1E4D2B] no-underline text-[#1C1B18]"
              >
                {product.name}
              </a>
            </h3>
            <p className="text-sm leading-[1.6] text-[#4A4E47]">{product.summaryAnswer}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E6DF] pt-3">
            <div className="flex items-baseline gap-2 text-base">
              <span className="tabular-nums font-extrabold text-[#1E4D2B]">{product.price}</span>
              <span className="text-xs text-[#4A4E47]">em {product.priceDate}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={prodPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(prodPath);
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#1E4D2B]/35 bg-white px-4 py-2 text-xs font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
              >
                <span>Ler análise completa</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener"
                aria-label={`Ver valor atual de ${product.name} no Mercado Livre`}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#C85A17] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#A64810] no-underline"
              >
                <span>Valor Atual no Mercado Livre</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <p className="text-[11px] text-[#6B6F68]">
              Link de afiliado Mercado Livre · sem custo extra
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E6DF] bg-[#FAFAF7] p-4 transition-colors hover:border-[#1E4D2B]/60">
      <div className="space-y-3">
        <a
          href={prodPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(prodPath);
          }}
          className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-[#E6E6DF] bg-[#F7F7F2]/60 p-3 no-underline"
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            width={400}
            height={300}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-lg bg-white object-contain"
          />
        </a>

        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85A17]">
            {product.brand} {cat ? `· ${cat.name}` : ''}
          </p>
          <h3 className="font-display text-base font-bold leading-snug text-[#1C1B18]">
            <a
              href={prodPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(prodPath);
              }}
              className="hover:text-[#1E4D2B] no-underline text-[#1C1B18]"
            >
              {product.name}
            </a>
          </h3>
          <p className="line-clamp-3 text-xs leading-[1.6] text-[#4A4E47]">
            {product.summaryAnswer}
          </p>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-[#E6E6DF] pt-3">
        <div className="flex items-baseline justify-between gap-2 text-sm">
          <span className="tabular-nums font-extrabold text-[#1E4D2B]">{product.price}</span>
          <span className="text-[11px] text-[#4A4E47]">em {product.priceDate}</span>
        </div>

        <div className="flex flex-col gap-2">
          <a
            href={prodPath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(prodPath);
            }}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#1E4D2B]/35 bg-white px-3 py-2 text-xs font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
          >
            <span>Ler análise completa</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="nofollow sponsored noopener"
            aria-label={`Ver valor atual de ${product.name} no Mercado Livre`}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#C85A17] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#A64810] no-underline"
          >
            <span>Valor Atual no Mercado Livre</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
          <p className="text-center text-[11px] text-[#6B6F68]">
            Link de afiliado Mercado Livre · sem custo extra
          </p>
        </div>
      </div>
    </div>
  );
}

export function GuidePage({ slug, onNavigate }: GuidePageProps) {
  const guide = GUIDE_BY_SLUG.get(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!guide) return null;

  const brandProducts = getProductsForBrandGuide(guide);
  const tocSections = guide.sections.filter((s) => Boolean(s.id));
  const relatedCategories = guide.relatedCategorySlugs
    .map((s) => CATEGORY_BY_SLUG.get(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const relatedGuides = guide.relatedGuideSlugs
    .map((s) => GUIDE_BY_SLUG.get(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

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
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#4A4E47]">Guias</span>
        <span aria-hidden="true">/</span>
        <span className="font-bold text-[#1C1B18]">{guide.shortTitle}</span>
      </nav>

      {/* Hero */}
      <header className="space-y-4 rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          <span className="inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{guide.kind === 'brand' ? 'Guia de Marca' : 'Guia Técnico Conceitual'}</span>
          </span>
          {guide.readingTime && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#4A4E47] normal-case tracking-normal">
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{guide.readingTime}</span>
            </span>
          )}
        </div>

        <h1 className="font-display text-[1.85rem] font-extrabold leading-[1.15] tracking-tight text-[#1C1B18] sm:text-4xl">
          {guide.title}
        </h1>

        <p className="text-base leading-[1.7] text-[#323630]">{guide.summaryAnswer}</p>

        <div className="space-y-1 text-xs font-medium text-[#4A4E47]">
          <p>
            Por <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong> — editor do Guia do
            Sítio e parceiro afiliado autorizado pelo Programa de Afiliados do Mercado Livre ·
            Atualizado em {guide.updatedAt}
          </p>
          <p>
            Canais oficiais:{' '}
            <a
              href="https://www.youtube.com/@Guia-Do-S%C3%ADtio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
            >
              YouTube @Guia-Do-Sítio
            </a>{' '}
            ·{' '}
            <a
              href="https://www.instagram.com/guiadositio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
            >
              Instagram @guiadositio
            </a>{' '}
            ·{' '}
            <a
              href="https://br.pinterest.com/guiadositio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
            >
              Pinterest @guiadositio
            </a>{' '}
            ·{' '}
            <a
              href="mailto:guia-do-sitio33@gmail.com"
              className="font-semibold text-[#1E4D2B] hover:underline underline-offset-4"
            >
              guia-do-sitio33@gmail.com
            </a>
          </p>
        </div>

        {tocSections.length >= 3 && (
          <nav
            aria-label="Neste guia"
            className="mt-2 border-t border-[#E6E6DF] pt-4"
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
              Neste guia
            </p>
            <ul className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {tocSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-start gap-1.5 font-medium text-[#323630] hover:text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
                  >
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C85A17]" aria-hidden="true" />
                    <span>{s.heading}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Brand guide: discreet list of active models (zero side-by-side comparison) */}
      {guide.kind === 'brand' && brandProducts.length > 0 && (
        <section aria-labelledby="modelos-marca-heading" className="space-y-5">
          <div className="space-y-1">
            <h2
              id="modelos-marca-heading"
              className="font-display text-2xl font-extrabold text-[#1C1B18]"
            >
              Modelos {guide.brandMatch} analisados no portal ({brandProducts.length})
            </h2>
            <p className="text-sm text-[#4A4E47]">
              Cada equipamento possui análise individual com conferência de manual oficial e preço
              datado.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brandProducts.map((product) => {
              const cat = CATEGORY_BY_SLUG.get(product.categorySlug);
              const prodPath = getProductPath(product.slug);
              return (
                <a
                  key={product.slug}
                  href={prodPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(prodPath);
                  }}
                  className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E6DF] bg-white p-4 transition-colors hover:border-[#1E4D2B] no-underline"
                >
                  <div className="space-y-3">
                    <div className="flex aspect-square w-full items-center justify-center rounded-xl border border-[#F2F2EC] bg-white p-2">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-lg object-contain"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85A17]">
                        {cat ? cat.name : product.brand}
                      </p>
                      <h3 className="font-display text-base font-bold leading-snug text-[#1C1B18] group-hover:text-[#1E4D2B]">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#F2F2EC] pt-3 text-sm">
                    <span className="tabular-nums font-bold text-[#1E4D2B]">
                      {product.price}{' '}
                      <span className="font-normal text-xs text-[#4A4E47]">
                        em {product.priceDate}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#4A4E47] group-hover:text-[#1E4D2B]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Editorial sections */}
      <div className="space-y-6">
        {guide.sections.map((section) => {
          const sectionProducts = section.productSlugs
            ? getProductsBySlugs(section.productSlugs)
            : [];

          return (
            <section
              key={section.heading}
              id={section.id}
              className="scroll-mt-24 space-y-4 rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-extrabold text-[#1C1B18]">
                {section.heading}
              </h2>

              {section.paragraphs.map((p) => (
                <p key={p} className="text-base leading-[1.7] text-[#323630]">
                  {renderInlineRichText(p, onNavigate)}
                </p>
              ))}

              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-[#E6E6DF]">
                  <table className="min-w-[640px] w-full border-collapse text-left text-sm">
                    {section.table.caption && (
                      <caption className="bg-[#FAFAF7] px-4 py-2.5 text-left text-xs font-medium text-[#4A4E47] border-b border-[#E6E6DF]">
                        {section.table.caption}
                      </caption>
                    )}
                    <thead className="bg-[#F2F2EC] text-[#1C1B18]">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3 font-display text-xs font-bold uppercase tracking-wider"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6E6DF] bg-white">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="align-top">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 leading-[1.55] ${
                                cIdx === 0 ? 'font-bold text-[#1E4D2B]' : 'text-[#323630]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc space-y-2.5 pl-5 text-[15px] leading-[1.65] text-[#323630]">
                  {section.bullets.map((b) => (
                    <li key={b}>{renderInlineRichText(b, onNavigate)}</li>
                  ))}
                </ul>
              )}

              {section.callout && <CalloutBox callout={section.callout} />}

              {sectionProducts.length > 0 && (
                <div className="space-y-3 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
                    Modelos analisados no catálogo para este perfil
                  </p>
                  <div
                    className={`grid gap-4 ${
                      sectionProducts.length === 1
                        ? 'grid-cols-1'
                        : sectionProducts.length === 2
                          ? 'sm:grid-cols-2'
                          : 'sm:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {sectionProducts.map((product) => (
                      <GuideProductCard
                        key={product.slug}
                        product={product}
                        onNavigate={onNavigate}
                        horizontal={sectionProducts.length === 1}
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* FAQs */}
      <section aria-labelledby="guia-faq-heading" className="space-y-4">
        <h2
          id="guia-faq-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          Perguntas frequentes
        </h2>
        <div className="divide-y divide-[#E6E6DF] rounded-2xl border border-[#E6E6DF] bg-white">
          {guide.faqs.map((faq, idx) => {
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

      {/* Related categories & guides */}
      <section
        aria-labelledby="navegar-relacionados-heading"
        className="space-y-4 rounded-2xl border border-[#E6E6DF] bg-[#FEF6EE] p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Continue explorando</span>
        </div>
        <h2
          id="navegar-relacionados-heading"
          className="font-display text-xl font-extrabold text-[#1C1B18]"
        >
          Categorias e guias relacionados
        </h2>

        <div className="flex flex-wrap gap-3">
          {relatedCategories.map((cat) => {
            const catPath = getCategoryPath(cat.slug);
            return (
              <a
                key={cat.slug}
                href={catPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(catPath);
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#1E4D2B]/30 bg-white px-4 py-2 text-sm font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
              >
                <span>{cat.name}</span>
              </a>
            );
          })}
          {relatedGuides.map((rg) => {
            const rgPath = getGuidePath(rg.slug);
            return (
              <a
                key={rg.slug}
                href={rgPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(rgPath);
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E6E6DF] bg-white px-4 py-2 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#C85A17] hover:text-[#C85A17] no-underline"
              >
                <span>{rg.shortTitle}</span>
              </a>
            );
          })}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E6DF] pt-6 text-sm text-[#4A4E47]">
        <a
          href="/links/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/links/');
          }}
          className="inline-flex items-center gap-2 font-bold text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Ver catálogo completo</span>
        </a>
        <span>
          Cláudio Ribeiro — parceiro afiliado autorizado do Mercado Livre · Atualizado em{' '}
          {guide.updatedAt}
        </span>
      </footer>
    </article>
  );
}
