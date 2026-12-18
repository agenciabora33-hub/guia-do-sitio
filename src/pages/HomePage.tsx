import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { EditorialImage } from '../components/EditorialImage';
import { ALL_ARTICLES } from '../data/articles';
import { ALL_GUIDES, getGuidesByPillar } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCatalogStats,
  getPillarStats,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const stats = getCatalogStats();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 space-y-14">
      {/* Direct Editorial Hero + Full-Width Catalog Strip */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57544D]">
              <span className="font-semibold text-[#1E4D2B]">Guia do Sítio</span>
              <span aria-hidden="true">·</span>
              <span>Equipamentos Rurais</span>
              <span aria-hidden="true">·</span>
              <span>Por Cláudio Ribeiro</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl lg:text-[2.65rem] leading-[1.12]"
            >
              Comparativos práticos para escolher equipamentos de sítio e chácara
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#57544D] sm:text-lg">
              Analisamos roçadeiras, motosserras, cortadores, pulverizadores, bombas d’água, cercas
              elétricas e geradores a partir das especificações declaradas e relatos recorrentes de
              compradores no Mercado Livre — sem simular testes de campo.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#pillars-heading"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('pillars-heading')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C85A17] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A64810] whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Explorar os {stats.totalPillars} pilares</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#featured-articles-heading"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('featured-articles-heading')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-5 py-3 text-sm font-semibold text-[#1E4D2B] transition-colors duration-150 hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Análises por modelo ({ALL_ARTICLES.length})
              </a>
              <a
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/links/');
                }}
                className="text-sm font-medium text-[#57544D] underline underline-offset-4 hover:text-[#1E4D2B] px-2 py-2 whitespace-nowrap shrink-0"
              >
                Todos os {stats.totalLinks} links
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <EditorialImage
              imageKey="overview"
              fillHeight
              className="w-full flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-[#FEF6EE]"
              imageClassName="lg:h-full"
            />
          </div>
        </div>

        {/* Clean 4-Column Catalog Strip */}
        <div
          data-testid="catalog-stats-strip"
          className="grid grid-cols-2 gap-4 rounded-xl border border-[#E6E2D8] bg-white p-5 sm:grid-cols-4 sm:gap-6"
        >
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#1E4D2B] tabular-nums">
              {stats.totalPillars}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Pilares rurais</p>
            <p className="text-xs text-[#57544D]">Manutenção, pulverização, água e energia</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#1E4D2B] tabular-nums">
              {ALL_GUIDES.length}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Guias comparativos</p>
            <p className="text-xs text-[#57544D]">Dúvidas diretas de compra por categoria</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#1E4D2B] tabular-nums">
              {ALL_ARTICLES.length}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Artigos por modelo</p>
            <p className="text-xs text-[#57544D]">Análises focadas em buscas específicas</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#C85A17] tabular-nums">
              {stats.totalLinks}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Links no Mercado Livre</p>
            <p className="text-xs text-[#57544D]">
              {stats.totalProducts} modelos + {stats.totalCategories} categorias gerais
            </p>
          </div>
        </div>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* 4 Pillars Editorial Grid */}
      <section aria-labelledby="pillars-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#E6E2D8] pb-4">
          <div>
            <h2
              id="pillars-heading"
              className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
            >
              Os {stats.totalPillars} pilares do Guia do Sítio
            </h2>
            <p className="mt-1 text-sm text-[#57544D]">
              Escolha a frente da propriedade para ver os modelos comparados e os links gerais de
              contingência no Mercado Livre.
            </p>
          </div>
          <a
            href="/links/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/links/');
            }}
            className="text-sm font-medium text-[#C85A17] hover:text-[#A64810] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Consultar índice completo ({stats.totalLinks})
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar, index) => {
            const pillarStats = getPillarStats(pillar.id);
            const pillarGuides = getGuidesByPillar(pillar.id);

            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E6E2D8] bg-white transition-shadow duration-150 hover:shadow-sm"
              >
                <div>
                  <EditorialImage imageKey={pillar.id} showCaption={false} />

                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57544D]">
                      <span className="font-mono font-medium text-[#1E4D2B]">
                        0{index + 1}. {pillar.shortTitle}
                      </span>
                      <span className="tabular-nums">
                        {pillarStats.productCount} modelos · {pillarStats.categoryCount}{' '}
                        {pillarStats.categoryCount === 1 ? 'categoria geral' : 'categorias gerais'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-bold text-[#1C1B18]">
                        <a
                          href={pillar.path}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(pillar.path);
                          }}
                          className="hover:text-[#1E4D2B] focus-visible:outline-2 focus-visible:outline-[#1E4D2B]"
                        >
                          {pillar.title}
                        </a>
                      </h3>
                      <p className="text-sm leading-relaxed text-[#57544D]">{pillar.description}</p>
                    </div>

                    <ul className="divide-y divide-[#E6E2D8] border-t border-[#E6E2D8] pt-1 text-sm">
                      {pillarGuides.map((guide) => {
                        const guidePath = getGuidePath(guide.category);
                        return (
                          <li key={guide.category} className="py-2.5">
                            <a
                              href={guidePath}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(guidePath);
                              }}
                              className="flex items-center justify-between gap-3 text-[#1C1B18] hover:text-[#C85A17]"
                            >
                              <span className="font-medium">{guide.shortTitle}</span>
                              <span className="text-xs text-[#57544D] tabular-nums whitespace-nowrap shrink-0">
                                {guide.products.length} modelos →
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#E6E2D8] bg-[#FEF6EE] px-6 py-4 flex items-center justify-between">
                  <a
                    href={pillar.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pillar.path);
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D2B] hover:text-[#C85A17]"
                  >
                    <span>Explorar pilar {pillar.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="text-xs font-mono text-[#57544D] tabular-nums">
                    {pillarStats.totalCount} links
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Specific Product Articles (8 priority organic articles) */}
      <section aria-labelledby="featured-articles-heading" className="space-y-6">
        <div className="border-b border-[#E6E2D8] pb-4">
          <h2
            id="featured-articles-heading"
            className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
          >
            Artigos específicos em destaque
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Análises dedicadas por modelo e aplicação no campo — ficha técnica declarada, quando
            faz sentido escolher e pontos de atenção antes da compra.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ALL_ARTICLES.map((article, idx) => {
            const articlePath = getArticlePath(article.slug);
            const item = getAffiliateItemById(article.linkId);
            return (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D]">
                    <span className="font-mono text-[#C85A17]">0{idx + 1}.</span>
                    <span className="font-medium text-[#1E4D2B]">
                      {CATEGORY_LABELS[article.category]}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1C1B18]">
                    <a
                      href={articlePath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(articlePath);
                      }}
                      className="hover:text-[#C85A17]"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57544D] line-clamp-3">
                    {article.directAnswer}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2D8] pt-4">
                  <a
                    href={articlePath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(articlePath);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D2B] hover:text-[#C85A17]"
                  >
                    <span>Ler análise do modelo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {item && (
                    <AffiliateLink item={item} label="Ver no Mercado Livre" variant="subtle" />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Guides Index aligned to Search Intent */}
      <section aria-labelledby="guides-heading" className="space-y-6">
        <div className="border-b border-[#E6E2D8] pb-4">
          <h2
            id="guides-heading"
            className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
          >
            Guias comparativos por categoria ({ALL_GUIDES.length} guias)
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Comparações diretas lado a lado para dúvidas de compra do dia a dia rural.
          </p>
        </div>

        <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
          {ALL_GUIDES.map((guide) => {
            const guidePath = getGuidePath(guide.category);
            const pillarMeta = PILLARS.find((p) => p.id === guide.pillar)!;
            return (
              <div
                key={guide.category}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D]">
                    <span className="font-medium text-[#1E4D2B]">{pillarMeta.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{guide.products.length} modelos comparados</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{guide.scenarios.length} cenários de uso</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1C1B18]">
                    <a
                      href={guidePath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(guidePath);
                      }}
                      className="hover:text-[#C85A17]"
                    >
                      {guide.title}
                    </a>
                  </h3>
                  <p className="text-sm text-[#57544D] line-clamp-2">{guide.directAnswer}</p>
                </div>

                <a
                  href={guidePath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(guidePath);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] px-4 py-2 text-sm font-medium text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <span>Abrir guia</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Authority E-E-A-T */}
      <section
        aria-labelledby="editorial-authority-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 sm:p-8"
      >
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-start gap-5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E6E2D8] bg-white p-1">
              <img
                src="/assets/aistudio/guia_do_sitio_icon_c91cca27.jpg"
                alt="Ícone oficial do Guia do Sítio"
                width={64}
                height={64}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover scale-[1.08]"
              />
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#C85A17]">Responsabilidade editorial</p>
              <h2
                id="editorial-authority-heading"
                className="font-display text-2xl font-bold text-[#1C1B18]"
              >
                Critério técnico sem simulações de campo
              </h2>
              <p className="text-sm leading-relaxed text-[#3D3A34]">
                O conteúdo do Guia do Sítio é assinado por{' '}
                <strong className="font-semibold text-[#1C1B18]">Cláudio Ribeiro</strong>,
                jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe
                editorial do portal. Não inventamos medições de laboratório nem afirmamos testes
                físicos não executados: trabalhamos com leitura técnica de especificações declaradas
                e relatos recorrentes de compradores.
              </p>
            </div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-3 sm:flex-row md:flex-col">
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sobre/');
              }}
              className="inline-flex items-center justify-center rounded-lg bg-[#1E4D2B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#15381F] whitespace-nowrap min-h-[44px]"
            >
              Sobre Cláudio Ribeiro e o portal
            </a>
            <a
              href="/como-avaliamos/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/como-avaliamos/');
              }}
              className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap min-h-[44px]"
            >
              Ler metodologia editorial
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
