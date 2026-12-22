import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { EditorialImage } from '../components/EditorialImage';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { SearchCatalog } from '../components/SearchCatalog';
import {
  HOME_FEATURED_YOSAKA,
  HOME_GUIDE_CARDS,
  HOME_LANDING_PAGES,
  HOME_OTHER_ARTICLES,
} from '../data/homeSummary';
import { CATEGORY_LABELS, PILLARS } from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const yosaka = HOME_FEATURED_YOSAKA;

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 lg:py-12 space-y-11 sm:space-y-14">
      {/* 1. Hero with 1 clear primary CTA + Search Catalog */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1
              id="hero-heading"
              className="font-display font-extrabold tracking-tight text-[#1C1B18]"
            >
              Análises técnicas reais para equipar seu sítio ou chácara sem errar na compra
            </h1>

            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Organizamos equipamentos do Mercado Livre reunindo especificações declaradas,
              reputação da loja, volume de vendas, elogios, principais reclamações, garantia e
              leitura de avaliações públicas. Cada guia reúne os dados que você precisa conferir
              antes da compra.
            </p>

            {/* Primary CTA + Discrete Secondary Links */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href={getArticlePath(yosaka.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(getArticlePath(yosaka.slug));
                }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#A64810] active:scale-[0.985] text-center min-h-[48px]"
              >
                <span>Ver análise completa: Yosaka 63cc</span>
                <ArrowRight className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#pillars-heading"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('pillars-heading')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border-2 border-[#1E4D2B] bg-white px-5 py-3 text-base sm:text-sm font-bold text-[#1E4D2B] shadow-sm transition-colors duration-150 hover:bg-[#1E4D2B] hover:text-white active:scale-[0.985] text-center min-h-[48px]"
              >
                Explorar os 4 pilares
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              imageKey="overview"
              priority
              showCaption={false}
              className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] shadow-sm"
            />
          </div>
        </div>

        {/* Integrated Catalog Search */}
        <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 shadow-sm space-y-3">
          <p className="text-sm font-bold text-[#1E4D2B]">Busca rápida no catálogo:</p>
          <SearchCatalog onNavigate={onNavigate} />
        </div>
      </section>

      {/* 2. 4 Rural Pillars */}
      <section aria-labelledby="pillars-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2 id="pillars-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Escolha pela necessidade do seu terreno
          </h2>
          <p className="text-base leading-[1.6] text-[#3D3A34]">
            Cada pilar agrupa equipamentos pelo trabalho real no sítio: corte, pulverização, água e
            energia.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PILLARS.map((pillar) => {
            return (
              <a
                key={pillar.id}
                href={pillar.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(pillar.path);
                }}
                className="group rounded-xl border border-[#D6CFC2] bg-white shadow-sm overflow-hidden hover:border-[#1E4D2B] transition-colors flex flex-col"
              >
                <EditorialImage imageKey={pillar.id} showCaption={false} />
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-sm font-bold text-[#1E4D2B]">{pillar.shortTitle}</span>
                    <h3 className="font-display text-xl font-bold text-[#1C1B18] group-hover:text-[#1E4D2B] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-base leading-[1.6] text-[#3D3A34]">{pillar.description}</p>
                  </div>
                  <span className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] px-4 py-3 text-base sm:text-sm font-bold text-[#1E4D2B] group-hover:bg-[#1E4D2B] group-hover:text-white transition-colors min-h-[48px]">
                    <span>Abrir pilar {pillar.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. Comparative Guides (BEFORE individual model articles as required by Section 11) */}
      <section aria-labelledby="guides-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2 id="guides-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Guias técnicos por categoria
          </h2>
          <p className="text-base leading-[1.6] text-[#3D3A34]">
            Fichas organizadas por categoria para conferir potência declarada, vazão ou alcance
            conforme o porte da propriedade.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_GUIDE_CARDS.map((guide) => {
            const guideUrl = getGuidePath(guide.category);
            return (
              <a
                key={guide.slug}
                href={guideUrl}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(guideUrl);
                }}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm hover:border-[#1E4D2B] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-sm font-bold text-[#1E4D2B]">{guide.shortTitle}</span>
                  <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-sm font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">{guide.directAnswer}</p>
                </div>
                <div className="flex items-center justify-end gap-2 text-sm pt-3 border-t border-[#D6CFC2] min-h-[44px]">
                  <span className="font-bold text-[#C85A17]">Ler guia →</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Audited Model + Other Model Analyses */}
      <section aria-labelledby="featured-articles-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2 id="featured-articles-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Análises dedicadas por modelo
          </h2>
          <p className="text-base leading-[1.6] text-[#3D3A34]">
            Reviews técnicos diretos com ficha declarada, pontos fortes, alertas de compra e
            síntese de avaliações reais de compradores.
          </p>
        </div>

        {/* Highlighted Complete Article */}
        <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <ProductPhotoFrame
              image={yosaka.image}
              productName={yosaka.productName}
              compact
            />
          </div>
          <div className="md:col-span-8 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D2B] px-2.5 py-1 font-bold text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Análise 100% auditada
              </span>
              <span className="font-semibold text-[#1C1B18] tabular-nums">
                {yosaka.priceRange}
              </span>
              <span className="text-[#3D3A34]">·</span>
              <span className="font-bold text-[#1E4D2B]">
                {yosaka.rating} ({yosaka.totalRatings} avaliações)
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug">
              {yosaka.title}
            </h3>
            <p className="text-base leading-[1.6] text-[#1C1B18]">{yosaka.heroVerdict}</p>
            <a
              href={getArticlePath(yosaka.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(getArticlePath(yosaka.slug));
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm hover:bg-[#A64810] text-center min-h-[48px]"
            >
              <span>Ler análise completa da Yosaka 63cc</span>
              <ArrowRight className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Published Landing Pages + Remaining Articles (symmetrical 3-column grid: 6 verified photo cards + 6 pending cards) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_LANDING_PAGES.map((lp) => (
            <a
              key={lp.offerId}
              href={lp.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(lp.path);
              }}
              className="group rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm hover:border-[#1E4D2B] transition-colors flex flex-col justify-between gap-3.5 no-underline"
            >
              <div className="space-y-2.5">
                <ProductPhotoFrame
                  image={lp.image}
                  productName={lp.shortTitle}
                  compact
                />
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-sm">
                  <span className="font-bold text-[#1E4D2B]">
                    {CATEGORY_LABELS[lp.category]}
                  </span>
                  <span className="font-bold text-[#C85A17] tabular-nums">
                    {lp.priceRange}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                  {lp.shortTitle}
                </h3>
                <p className="text-sm font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">
                  {lp.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center min-h-[44px] text-sm font-bold text-[#1E4D2B] no-underline group-hover:underline group-focus-visible:underline underline-offset-4">
                Ler análise →
              </span>
            </a>
          ))}
          {HOME_OTHER_ARTICLES.map((art) => {
            const path = getArticlePath(art.slug);
            return (
              <a
                key={art.slug}
                href={path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(path);
                }}
                className="group rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm hover:border-[#1E4D2B] transition-colors flex flex-col justify-between gap-3.5 no-underline"
              >
                <div className="space-y-2.5">
                  <ProductPhotoFrame
                    image={art.image}
                    productName={art.shortTitle}
                    compact
                  />
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-sm">
                    <span className="font-bold text-[#1E4D2B]">
                      {CATEGORY_LABELS[art.category]}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                    {art.shortTitle}
                  </h3>
                  <p className="text-sm font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">{art.subtitle}</p>
                </div>
                <span className="inline-flex items-center min-h-[44px] text-sm font-bold text-[#1E4D2B] no-underline group-hover:underline group-focus-visible:underline underline-offset-4">
                  Ler análise →
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* 5. Enxuto Pre-Footer Methodology Callout */}
      <section
        aria-labelledby="trust-heading"
        className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E4D2B]">
            <ShieldCheck className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span>Compromisso editorial</span>
          </div>
          <h2 id="trust-heading" className="font-display text-xl sm:text-2xl font-extrabold text-[#1C1B18] leading-snug">
            Sem testes inventados, sem notas infladas
          </h2>
        </div>
        <a
          href="/como-avaliamos/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/como-avaliamos/');
          }}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border-2 border-[#1E4D2B] bg-white px-5 py-3 text-base sm:text-sm font-bold text-[#1E4D2B] shadow-sm hover:bg-[#1E4D2B] hover:text-white text-center min-h-[48px] shrink-0"
        >
          Ler metodologia completa
        </a>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} confirmedDateBr="20/12/2026" />
    </div>
  );
}
