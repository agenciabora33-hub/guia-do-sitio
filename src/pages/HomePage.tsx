import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { TechnicalSchematic } from '../components/TechnicalSchematic';
import { ALL_GUIDES } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAllAffiliateItems,
  getItemsByPillar,
} from '../utils/links';
import { getGuidePath } from '../utils/routing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const totalProducts = getAllAffiliateItems().filter((i) => i.type === 'product').length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 space-y-16">
      {/* Editorial Hero */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57544D]">
            <span>Guia do Sítio</span>
            <span aria-hidden="true">·</span>
            <span>Edição Brasil Rural</span>
            <span aria-hidden="true">·</span>
            <span>Por Cláudio Ribeiro</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl lg:text-5xl leading-[1.12]">
            Comparativos técnicos para equipar seu sítio sem achismos
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#57544D] sm:text-lg">
            Analisamos roçadeiras, motosserras, cortadores de grama, pulverizadores, bombas d’água,
            cercas elétricas e geradores cruzando fichas técnicas declaradas e queixas recorrentes
            de compradores reais no Mercado Livre.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="/manutencao/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/manutencao/');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C85A17] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A64810] whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explorar os 4 pilares</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/como-avaliamos/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/como-avaliamos/');
              }}
              className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-5 py-3 text-sm font-semibold text-[#1E4D2B] transition-colors duration-150 hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Conhecer metodologia
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-5">
          <TechnicalSchematic pillar="overview" />
          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-[#E6E2D8] pt-4 text-left">
            <div>
              <p className="font-mono text-xl font-medium text-[#1E4D2B] tabular-nums">4</p>
              <p className="text-xs text-[#57544D]">Pilares rurais</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-[#1E4D2B] tabular-nums">
                {ALL_GUIDES.length}
              </p>
              <p className="text-xs text-[#57544D]">Guias técnicos</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-[#1E4D2B] tabular-nums">
                {totalProducts}
              </p>
              <p className="text-xs text-[#57544D]">Modelos mapeados</p>
            </div>
          </div>
        </div>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} />

      {/* 4 Pillars Navigation Grid */}
      <section aria-labelledby="pillars-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#E6E2D8] pb-4">
          <div>
            <h2
              id="pillars-heading"
              className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
            >
              Os 4 pilares do Guia do Sítio
            </h2>
            <p className="mt-1 text-sm text-[#57544D]">
              Escolha a frente de trabalho na propriedade para acessar guias e fichas comparativas.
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
            Ver índice completo de links
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar, index) => {
            const productCount = getItemsByPillar(pillar.id, 'product').length;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-6 transition-shadow duration-150 hover:shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#57544D]">
                    <span className="font-mono text-[#1E4D2B]">0{index + 1}.</span>
                    <span className="tabular-nums">{productCount} equipamentos catalogados</span>
                  </div>

                  <TechnicalSchematic pillar={pillar.id} />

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

                  <p className="text-xs text-[#57544D]">
                    {pillar.categories.map((cat) => CATEGORY_LABELS[cat]).join(' · ')}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E6E2D8] pt-4 flex items-center justify-between">
                  <a
                    href={pillar.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pillar.path);
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D2B] hover:text-[#C85A17]"
                  >
                    <span>Abrir pilar {pillar.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Guides Index */}
      <section aria-labelledby="guides-heading" className="space-y-6">
        <div className="border-b border-[#E6E2D8] pb-4">
          <h2
            id="guides-heading"
            className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl"
          >
            Guias comparativos publicados
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Cada guia reúne resposta direta de indicação, tabela técnica e pontos de atenção de
            compradores.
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
