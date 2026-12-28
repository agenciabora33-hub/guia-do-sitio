import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { CATEGORY_BY_SLUG } from '../data/catalog';
import {
  GUIDE_BY_SLUG,
  getProductsForBrandGuide,
} from '../data/guides';
import { getCategoryPath, getGuidePath, getProductPath } from '../utils/routing';

interface GuidePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function GuidePage({ slug, onNavigate }: GuidePageProps) {
  const guide = GUIDE_BY_SLUG.get(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!guide) return null;

  const brandProducts = getProductsForBrandGuide(guide);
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
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{guide.kind === 'brand' ? 'Guia de Marca' : 'Guia Técnico Conceitual'}</span>
        </div>

        <h1 className="font-display text-[1.85rem] font-extrabold leading-[1.15] tracking-tight text-[#1C1B18] sm:text-4xl">
          {guide.title}
        </h1>

        <p className="text-base leading-[1.7] text-[#323630]">{guide.summaryAnswer}</p>

        <p className="text-xs font-medium text-[#4A4E47]">
          Por <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong>, editor do Guia do Sítio ·
          Atualizado em {guide.updatedAt}
        </p>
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
        {guide.sections.map((section) => (
          <section
            key={section.heading}
            className="space-y-3 rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-extrabold text-[#1C1B18]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-base leading-[1.7] text-[#323630]">
                {p}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[#323630]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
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
        <span>Revisão editorial: Cláudio Ribeiro · Atualizado em {guide.updatedAt}</span>
      </footer>
    </article>
  );
}
