import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, FileText, Search, ShieldCheck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SearchCatalog } from '../components/SearchCatalog';
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryFirstImage,
  getProductsByCategory,
} from '../data/catalog';
import { getCategoryPath } from '../utils/routing';
import { HOME_FAQS } from '../utils/seo';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

// Highlight one representative model per category (cards with real .webp photos and current verified prices)
const FEATURED_PRODUCTS = CATEGORIES.map((cat) =>
  PRODUCTS.find((p) => p.categorySlug === cat.slug)
).filter((p): p is NonNullable<typeof p> => Boolean(p));

const TOTAL_MANUALS = PRODUCTS.filter((p) => p.manualUrl !== null).length;

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:space-y-16 lg:py-12">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C85A17]">
            <span>Guia independente · {CATEGORIES.length} categorias · {PRODUCTS.length} análises</span>
          </p>

          <h1 className="font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight text-[#1C1B18] sm:text-5xl">
            Escolha equipamentos para sítio e chácara com dados reais
          </h1>

          <p className="max-w-2xl text-base leading-[1.65] text-[#4A4E47] sm:text-lg">
            Confrontamos anúncios do Mercado Livre com manuais oficiais dos fabricantes, checamos
            restrições de uso e reunimos relatos reais de compradores. Tudo organizado em{' '}
            {CATEGORIES.length} categorias diretas, com fotos reais e análises objetivas para
            escolher com segurança.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#categorias"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A64810] no-underline"
            >
              <span>Explorar as {CATEGORIES.length} categorias</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="/links/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/links/');
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#1E4D2B] bg-white px-5 py-3 text-sm font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
            >
              Ver catálogo completo ({PRODUCTS.length})
            </a>

            <a
              href="/guias/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/guias/');
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#E6E6DF] bg-white px-5 py-3 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
            >
              Guias técnicos e de marca
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#E6E6DF] bg-white p-2 shadow-xs">
            <picture>
              <source
                type="image/avif"
                srcSet="/images/opt/hero_sitio_rural-640w.avif 640w, /images/opt/hero_sitio_rural-1040w.avif 1040w"
                sizes="(max-width: 1023px) calc(100vw - 48px), 480px"
              />
              <source
                type="image/webp"
                srcSet="/images/opt/hero_sitio_rural-640w.webp 640w, /images/opt/hero_sitio_rural-1040w.webp 1040w"
                sizes="(max-width: 1023px) calc(100vw - 48px), 480px"
              />
              <img
                src="/images/opt/hero_sitio_rural-1040w.jpg"
                alt="Propriedade rural com equipamentos organizados para manutenção, água e energia"
                width={1040}
                height={693}
                loading="eager"
                fetchPriority="high"
                className="aspect-[3/2] w-full rounded-xl object-cover"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Search bar */}
      <section
        aria-label="Busca rápida no catálogo"
        className="rounded-2xl border border-[#E6E6DF] bg-[#FEF6EE] p-5 sm:p-6"
      >
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1E4D2B]">
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Busca rápida nos {PRODUCTS.length} modelos ativos e guias</span>
        </div>
        <SearchCatalog onNavigate={onNavigate} />
      </section>

      {/* Direct Categories Grid */}
      <section id="categorias" aria-labelledby="categorias-heading" className="space-y-6">
        <div className="space-y-2">
          <h2
            id="categorias-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-[#1C1B18] sm:text-3xl"
          >
            Navegue pelas {CATEGORIES.length} categorias diretas
          </h2>
          <p className="max-w-2xl text-base text-[#4A4E47]">
            Acesso direto em 2 cliques: escolha o tipo de equipamento e compare as fichas
            documentadas de cada modelo antes de conferir o valor atual no anúncio.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const catPath = getCategoryPath(cat.slug);
            const count = getProductsByCategory(cat.slug).length;
            const thumb = getCategoryFirstImage(cat.slug);

            return (
              <a
                key={cat.slug}
                href={catPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(catPath);
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E6DF] bg-white transition-colors hover:border-[#1E4D2B] no-underline"
              >
                <div className="flex h-40 w-full items-center justify-center bg-white p-4">
                  <img
                    src={thumb}
                    alt={cat.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-xl object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 border-t border-[#F2F2EC] p-5">
                  <span className="text-xs font-semibold text-[#C85A17]">
                    {count} {count === 1 ? 'análise' : 'análises'}
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#1C1B18] group-hover:text-[#1E4D2B]">
                    {cat.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A4E47]">{cat.shortDesc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-[#1E4D2B]">
                    <span>Ver modelos</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Catalog Highlights (real .webp photos + verified consultation dates) */}
      <section id="destaques" aria-labelledby="destaques-heading" className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <h2
              id="destaques-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-[#1C1B18] sm:text-3xl"
            >
              Destaques do catálogo
            </h2>
            <p className="text-base text-[#4A4E47]">
              Um equipamento de cada categoria com foto real e leitura crítica da ficha.
            </p>
          </div>
          <a
            href="/links/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/links/');
            }}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
          >
            <span>Ver todos os {PRODUCTS.length} modelos</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* Editorial Methodology Block (PRD Master V5 mandatory static text) */}
      <section
        aria-labelledby="metodologia-heading"
        className="rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8 lg:p-10 space-y-5"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Critério editorial independente</span>
        </div>

        <h2
          id="metodologia-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-[#1C1B18] sm:text-3xl"
        >
          Como o Guia do Sítio avalia equipamentos rurais
        </h2>

        <div className="max-w-4xl space-y-4 text-base leading-[1.7] text-[#323630]">
          <p>
            Cada página do Guia do Sítio nasce da leitura documental e comparativa entre o anúncio
            publicado no Mercado Livre e a documentação oficial disponível do fabricante. Dos{' '}
            {PRODUCTS.length} equipamentos ativos do catálogo, {TOTAL_MANUALS} contam com link
            direto para manual em PDF ou ficha oficial da marca, permitindo apontar divergências
            relevantes antes da compra — como diferenças entre kVA e kW em geradores, alcance linear
            real contra quilometragem comercial em eletrificadores de cerca rural e restrições de
            água quente ou partículas em bombas.
          </p>
          <p>
            Além da conferência técnica, sintetizamos relatos públicos de compradores, alertas de
            pós-venda, limitações de garantia e cuidados práticos de manutenção no campo. Não
            realizamos testes físicos simulados, não usamos expressões como &ldquo;testamos em
            laboratório&rdquo; e não criamos notas numéricas com pesos artificiais: o objetivo é
            apresentar prós, contras, perfil indicado e quem deve evitar cada modelo de forma clara
            e verificável.
          </p>
          <p>
            A curadoria editorial é assinada por <strong>Cláudio Ribeiro</strong> e atualizada
            periodicamente com preços de referência. Como valores, estoques e fretes mudam
            diariamente, cada análise traz links diretos para que você confirme o valor atual no
            anúncio oficial do Mercado Livre antes de decidir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/como-avaliamos/');
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
          >
            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Conhecer a metodologia completa</span>
          </a>
        </div>
      </section>

      {/* Home FAQ (5 questions synced with FAQPage JSON-LD) */}
      <section aria-labelledby="home-faq-heading" className="space-y-5">
        <h2
          id="home-faq-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-[#1C1B18] sm:text-3xl"
        >
          Perguntas frequentes sobre o Guia do Sítio
        </h2>

        <div className="divide-y divide-[#E6E6DF] rounded-2xl border border-[#E6E6DF] bg-white">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-bold text-[#1C1B18] sm:text-lg">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#4A4E47]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-3 max-w-3xl text-sm leading-[1.65] text-[#4A4E47] sm:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
