import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { EditorialImage } from '../components/EditorialImage';
import { ALL_GUIDES, getGuidesByPillar } from '../data/guides';
import {
  PILLARS,
  getCatalogStats,
  getPillarStats,
} from '../utils/links';
import { getGuidePath } from '../utils/routing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const PROPERTY_SCENARIOS = [
  {
    profile: 'Chácara até 1 hectare com capim alto e árvores no pomar',
    guideCategory: 'rocadeiras-gasolina' as const,
    focus: 'Roçadeiras 43cc a 52cc 2T ou kits 4 em 1',
    watchOut: 'Conferir mistura 2T correta, cinto duplo e aperto do eixo bipartido.',
  },
  {
    profile: 'Horta, pomar cítrico ou aceiros que exigem pulverização frequente',
    guideCategory: 'pulverizadores' as const,
    focus: 'Costais 20 L manuais ou elétricos com bateria 12V',
    watchOut: 'Tanque de 20 L cheio soma ~20 kg; nunca misturar herbicida e adubo no mesmo reservatório.',
  },
  {
    profile: 'Casa sede com baixa pressão de água ou captação em poço',
    guideCategory: 'bombas-pressurizadoras' as const,
    focus: 'Pressurizadoras 120W–360W pós-caixa ou bombas caneta/poço',
    watchOut: 'Checar tensão 127V vs. 220V e diferença entre fluxostato e pressostato.',
  },
  {
    profile: 'Piquetes longe da rede ou quedas de luz afetando freezer e internet',
    guideCategory: 'geradores-energia' as const,
    focus: 'Eletrificadores 30–50 km / Solar e geradores 3,1 kW AVR ou estação portátil',
    watchOut: 'Dimensionar aterramento da cerca e folga de pico de partida para compressores.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const stats = getCatalogStats();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 space-y-16">
      {/* Editorial Hero + Full-Width Catalog Strip */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57544D]">
              <span className="font-semibold text-[#1E4D2B]">Guia do Sítio</span>
              <span aria-hidden="true">·</span>
              <span>Publicação Técnica Rural</span>
              <span aria-hidden="true">·</span>
              <span>Por Cláudio Ribeiro</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl lg:text-[2.75rem] leading-[1.12]"
            >
              Comparativos técnicos para equipar seu sítio com critério real
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#57544D] sm:text-lg">
              Analisamos roçadeiras, motosserras, cortadores de grama, pulverizadores, bombas
              d’água, cercas elétricas e geradores cruzando fichas técnicas declaradas e padrões
              recorrentes de compradores verificados no Mercado Livre.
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
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/links/');
                }}
                className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-5 py-3 text-sm font-semibold text-[#1E4D2B] transition-colors duration-150 hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Ver catálogo ({stats.totalLinks} links)
              </a>
              <a
                href="/como-avaliamos/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/como-avaliamos/');
                }}
                className="text-sm font-medium text-[#57544D] underline underline-offset-4 hover:text-[#1E4D2B] px-2 py-2 whitespace-nowrap shrink-0"
              >
                Como avaliamos
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <EditorialImage
              imageKey="overview"
              className="w-full flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-[#FEF6EE]"
              imageClassName="lg:h-full"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Catalog Strip */}
        <div
          data-testid="catalog-stats-strip"
          className="grid grid-cols-2 gap-4 rounded-xl border border-[#E6E2D8] bg-white p-5 sm:grid-cols-4 sm:gap-6"
        >
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#1E4D2B] tabular-nums">
              {stats.totalPillars}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Pilares operacionais</p>
            <p className="text-xs text-[#57544D]">Manutenção, manejo, água e energia</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#1E4D2B] tabular-nums">
              {ALL_GUIDES.length}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Guias comparativos</p>
            <p className="text-xs text-[#57544D]">Tabelas técnicas e alertas de uso</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#1E4D2B] tabular-nums">
              {stats.totalProducts}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Modelos específicos</p>
            <p className="text-xs text-[#57544D]">Fichas declaradas lado a lado</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-medium text-[#C85A17] tabular-nums">
              {stats.totalLinks}
            </p>
            <p className="text-xs font-semibold text-[#1C1B18]">Links no Mercado Livre</p>
            <p className="text-xs text-[#57544D]">
              {stats.totalProducts} produtos + {stats.totalCategories} catálogos gerais
            </p>
          </div>
        </div>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} />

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
              Acesse a frente de trabalho da propriedade para comparar modelos e conferir catálogos
              no Mercado Livre.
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
            Abrir índice de {stats.totalLinks} links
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
                        {pillarStats.categoryCount === 1 ? 'catálogo geral' : 'catálogos gerais'}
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

                    {/* Direct Guide Access inside Pillar */}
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

      {/* Decision Matrix by Rural Property Profile */}
      <section aria-labelledby="decision-matrix-heading" className="space-y-6">
        <div className="border-b border-[#E6E2D8] pb-4">
          <h2
            id="decision-matrix-heading"
            className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
          >
            Qual equipamento priorizar conforme a rotina do sítio
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Cruzamento rápido entre porte da propriedade, categoria recomendada e principal ponto
            de atenção antes de fechar compra.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                <th className="px-5 py-3.5">Situação na propriedade</th>
                <th className="px-5 py-3.5">Linha técnica indicada</th>
                <th className="px-5 py-3.5">O que checar antes de comprar</th>
                <th className="px-5 py-3.5 text-right">Comparativo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {PROPERTY_SCENARIOS.map((row) => {
                const guidePath = getGuidePath(row.guideCategory);
                return (
                  <tr key={row.profile} className="hover:bg-[#FAFAF7]">
                    <td className="px-5 py-4 font-medium text-[#1C1B18] max-w-xs">
                      {row.profile}
                    </td>
                    <td className="px-5 py-4 text-[#1E4D2B] font-medium">{row.focus}</td>
                    <td className="px-5 py-4 text-[#57544D] max-w-sm">{row.watchOut}</td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <a
                        href={guidePath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(guidePath);
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[#C85A17] hover:text-[#A64810] underline underline-offset-4"
                      >
                        <span>Abrir guia</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Guides Index */}
      <section aria-labelledby="guides-heading" className="space-y-6">
        <div className="border-b border-[#E6E2D8] pb-4">
          <h2
            id="guides-heading"
            className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
          >
            Todos os {ALL_GUIDES.length} guias comparativos publicados
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Cada guia reúne resposta direta de indicação, cenários de uso, tabela técnica e alertas
            baseados em relatos recorrentes de compradores.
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
                    <span>{guide.scenarios.length} cenários rurais</span>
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
                  <span>Ler comparativo</span>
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
                editorial do portal. Não inventamos notas de laboratório nem afirmamos testes
                físicos que não foram executados: trabalhamos com leitura técnica das especificações
                oficiais e mapeamento transparente de relatos de quem já comprou.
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
              Ler política de avaliação
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
