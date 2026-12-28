import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, CATEGORY_BY_SLUG, getProductsByCategory } from '../data/catalog';
import { getTechGuideForCategory } from '../data/guides';
import { getCategoryPath, getGuidePath } from '../utils/routing';

interface CategoryPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function CategoryPage({ slug, onNavigate }: CategoryPageProps) {
  const category = CATEGORY_BY_SLUG.get(slug);
  if (!category) return null;

  const products = getProductsByCategory(category.slug);
  const techGuide = getTechGuideForCategory(category.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:py-12">
      <nav aria-label="Caminho de navegação" className="flex flex-wrap items-center gap-1.5 text-sm text-[#4A4E47]">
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
        <span className="font-bold text-[#1C1B18]">{category.name}</span>
      </nav>

      <header className="space-y-4 border-b border-[#E6E6DF] pb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          Categoria · {products.length} {products.length === 1 ? 'modelo analisado' : 'modelos analisados'}
        </p>
        <h1 className="font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight text-[#1C1B18] sm:text-4xl">
          {category.name}
        </h1>
        <p className="max-w-3xl text-base leading-[1.65] text-[#4A4E47] sm:text-lg">
          {category.shortDesc}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={category.fallbackUrl}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#A64810] no-underline"
          >
            <span>Valor Atual no Mercado Livre</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#E6E6DF] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Todas as categorias</span>
          </a>
        </div>
      </header>

      {techGuide && (
        <aside className="flex flex-col gap-3 rounded-2xl border border-[#1E4D2B]/25 bg-[#F3F7F4] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Guia técnico desta categoria</span>
            </p>
            <p className="font-display text-base font-bold text-[#1C1B18]">{techGuide.title}</p>
          </div>
          <a
            href={getGuidePath(techGuide.slug)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(getGuidePath(techGuide.slug));
            }}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1E4D2B] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#163B20] no-underline"
          >
            <span>Ler guia</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </aside>
      )}

      <section aria-label={`Modelos em ${category.name}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} onNavigate={onNavigate} />
        ))}
      </section>

      <section className="rounded-2xl border border-[#E6E6DF] bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#1C1B18]">
          Outras categorias do Guia do Sítio
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {otherCategories.map((cat) => {
            const href = getCategoryPath(cat.slug);
            return (
              <a
                key={cat.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] px-3.5 py-2 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:bg-[#FEF6EE] hover:text-[#1E4D2B] no-underline"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
