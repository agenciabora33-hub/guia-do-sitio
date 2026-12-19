import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { EditorialImage } from '../components/EditorialImage';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { SearchCatalog } from '../components/SearchCatalog';
import { ALL_ARTICLES } from '../data/articles';
import { getUniqueProductByOfferId } from '../data/catalog';
import { ALL_GUIDES } from '../data/guides';
import { CATEGORY_LABELS, PILLARS, getCatalogStats, getPillarStats } from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const stats = getCatalogStats();
  const yosakaArticle = ALL_ARTICLES.find((a) => a.slug === 'rocadeira-2t-aparador-motopoda')!;
  const yosakaProduct = getUniqueProductByOfferId(yosakaArticle.linkId)!;
  const otherArticles = ALL_ARTICLES.filter((a) => a.slug !== 'rocadeira-2t-aparador-motopoda');

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 lg:py-12 space-y-14">
      {/* 1. Hero with 1 clear primary CTA + Search Catalog */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57544D]">
              <span className="font-semibold text-[#1E4D2B]">Guia do Sítio</span>
              <span aria-hidden="true">·</span>
              <span>Por Cláudio Ribeiro</span>
              <span aria-hidden="true">·</span>
              <span>Atualizado em 18/12/2026</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl lg:text-[2.55rem] leading-[1.13]"
            >
              Comparativos técnicos reais para equipar seu sítio ou chácara sem errar na compra
            </h1>

            <p className="text-base leading-relaxed text-[#57544D]">
              Organizamos{' '}
              <strong className="text-[#1C1B18]">
                {stats.totalUniqueModels} modelos únicos ({stats.totalOffers} ofertas e{' '}
                {stats.totalCategories} categorias gerais)
              </strong>{' '}
              cruzando especificações declaradas, reputação de loja, garantia e leitura real de
              avaliações públicas — sem testes simulados nem notas inventadas.
            </p>

            {/* Primary CTA + Discrete Secondary Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getArticlePath(yosakaArticle.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(getArticlePath(yosakaArticle.slug));
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C85A17] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A64810] whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Ver análise completa: Yosaka 63cc</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#pillars-heading"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('pillars-heading')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Explorar os 4 pilares
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              imageKey="overview"
              showCaption={false}
              className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE]"
            />
          </div>
        </div>

        {/* Integrated Catalog Search */}
        <div className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-4 sm:p-5 space-y-2.5">
          <p className="text-xs font-semibold text-[#1E4D2B]">
            Busca rápida no catálogo ({stats.totalUniqueModels} modelos únicos, {ALL_GUIDES.length}{' '}
            guias e {ALL_ARTICLES.length} análises):
          </p>
          <SearchCatalog onNavigate={onNavigate} />
        </div>
      </section>

      {/* 2. 4 Rural Pillars */}
      <section aria-labelledby="pillars-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="pillars-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Escolha pela necessidade do seu terreno
          </h2>
          <p className="text-sm text-[#57544D]">
            Cada pilar agrupa equipamentos pelo trabalho real no sítio: corte, pulverização, água e
            energia.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PILLARS.map((pillar) => {
            const pStats = getPillarStats(pillar.id);
            return (
              <a
                key={pillar.id}
                href={pillar.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(pillar.path);
                }}
                className="group rounded-xl border border-[#E6E2D8] bg-white overflow-hidden hover:border-[#1E4D2B] transition-colors flex flex-col"
              >
                <EditorialImage imageKey={pillar.id} showCaption={false} />
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#57544D]">
                      <span className="font-semibold text-[#1E4D2B]">{pillar.shortTitle}</span>
                      <span className="tabular-nums">
                        {pStats.uniqueModelCount} modelos únicos · {pStats.categoryCount}{' '}
                        {pStats.categoryCount === 1 ? 'categoria' : 'categorias'}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1C1B18] group-hover:text-[#1E4D2B]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57544D]">{pillar.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C85A17]">
                    <span>Abrir pilar {pillar.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. Comparative Guides (BEFORE individual model articles as required by Section 11) */}
      <section aria-labelledby="guides-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="guides-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Guias comparativos por categoria ({ALL_GUIDES.length})
          </h2>
          <p className="text-sm text-[#57544D]">
            Comparações lado a lado para escolher faixa de potência, vazão ou alcance conforme o
            porte da propriedade.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_GUIDES.map((guide) => {
            const guideUrl = getGuidePath(guide.category);
            return (
              <a
                key={guide.slug}
                href={guideUrl}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(guideUrl);
                }}
                className="rounded-xl border border-[#E6E2D8] bg-white p-4 hover:border-[#1E4D2B] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#1E4D2B]">{guide.shortTitle}</span>
                    <span className="text-[#57544D] tabular-nums">{guide.products.length} mod.</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#1C1B18] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#57544D] line-clamp-2">{guide.directAnswer}</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-[#E6E2D8]">
                  <span className="text-[#57544D]">
                    {guide.indexStatus === 'complete' ? 'Auditado' : 'Em auditoria'}
                  </span>
                  <span className="font-semibold text-[#C85A17]">Ler guia →</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Audited Model + Pending Model Articles */}
      <section aria-labelledby="featured-articles-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="featured-articles-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Análises dedicadas por modelo ({ALL_ARTICLES.length})
          </h2>
          <p className="text-sm text-[#57544D]">
            Publicamos apenas avaliações verificáveis: a análise da Roçadeira Yosaka 63cc já está
            100% auditada e indexável; as demais seguem em verificação de preço datado, loja e
            amostra de comentários.
          </p>
        </div>

        {/* Highlighted Complete Article */}
        <div className="rounded-xl border border-[#1E4D2B]/30 bg-white p-5 sm:p-6 grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <ProductPhotoFrame
              image={yosakaProduct.image}
              productName={yosakaProduct.confirmedDisplayName}
              compact
            />
          </div>
          <div className="md:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded bg-[#1E4D2B] px-2 py-0.5 font-semibold text-white">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Análise 100% auditada
              </span>
              <span className="font-medium text-[#57544D]">
                {yosakaProduct.priceInfo?.formattedRange} ({yosakaProduct.priceInfo?.collectedAtBr})
              </span>
              <span className="text-[#57544D]">·</span>
              <span className="font-medium text-[#1E4D2B]">
                {yosakaProduct.salesAndReviews?.rating} (
                {yosakaProduct.salesAndReviews?.totalRatings} avaliações)
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#1C1B18]">
              {yosakaArticle.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#3D3A34]">{yosakaArticle.heroVerdict}</p>
            <a
              href={getArticlePath(yosakaArticle.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(getArticlePath(yosakaArticle.slug));
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C85A17] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#A64810] min-h-[44px]"
            >
              <span>Ler análise completa da Yosaka 63cc</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Remaining 7 Articles in Verification */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map((art) => {
            const prod = getUniqueProductByOfferId(art.linkId);
            const path = getArticlePath(art.slug);
            return (
              <a
                key={art.slug}
                href={path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(path);
                }}
                className="rounded-xl border border-[#E6E2D8] bg-white p-4 hover:border-[#1E4D2B] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <ProductPhotoFrame
                    image={prod?.image}
                    productName={art.shortTitle}
                    compact
                  />
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                    <span className="font-semibold text-[#1E4D2B]">
                      {CATEGORY_LABELS[art.category]}
                    </span>
                    <span className="rounded bg-[#FEF6EE] px-1.5 py-0.5 text-[#C85A17] font-medium">
                      Em verificação (noindex)
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#1C1B18]">
                    {art.shortTitle}
                  </h3>
                  <p className="text-xs text-[#57544D] line-clamp-2">{art.subtitle}</p>
                </div>
                <span className="text-xs font-semibold text-[#1E4D2B] underline underline-offset-4">
                  Abrir levantamento parcial →
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* 5. Trust & Honest Numbers Block */}
      <section
        aria-labelledby="trust-heading"
        className="rounded-xl border border-[#E6E2D8] bg-white p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E4D2B]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Compromisso de veracidade editorial</span>
            </div>
            <h2 id="trust-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
              Sem testes inventados, sem preços prometidos sem data
            </h2>
          </div>
          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/como-avaliamos/');
            }}
            className="inline-flex items-center rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white min-h-[44px]"
          >
            Ler metodologia completa
          </a>
        </div>

        <div
          data-testid="catalog-stats-strip"
          className="grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-[#E6E2D8] pt-5"
        >
          <div>
            <p className="font-mono text-2xl font-bold text-[#1E4D2B] tabular-nums">
              {stats.totalUniqueModels}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Modelos únicos</p>
            <p className="text-xs text-[#57544D]">3 pares duplicados unificados</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#1E4D2B] tabular-nums">
              {stats.totalOffers}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Ofertas catalogadas</p>
            <p className="text-xs text-[#57544D]">Links ativos para o Mercado Livre</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#1E4D2B] tabular-nums">
              {stats.totalCategories}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Categorias gerais</p>
            <p className="text-xs text-[#57544D]">Organizadas em 4 pilares rurais</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#C85A17] tabular-nums">
              {stats.totalLinks}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Links no catálogo</p>
            <p className="text-xs text-[#57544D]">Todos com rel=&quot;nofollow sponsored&quot;</p>
          </div>
        </div>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} />
    </div>
  );
}
