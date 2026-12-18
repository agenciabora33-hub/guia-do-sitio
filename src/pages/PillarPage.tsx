import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { EditorialImage } from '../components/EditorialImage';
import { getArticleByLinkId, getArticlesByPillar } from '../data/articles';
import { getGuidesByPillar } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
  getPillarStats,
  type PillarId,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface PillarPageProps {
  pillarId: PillarId;
  onNavigate: (path: string) => void;
}

const PILLAR_DECISION_SUMMARY: Record<
  PillarId,
  { question: string; lines: { label: string; whenToUse: string; specWatch: string }[] }
> = {
  manutencao: {
    question: 'Qual equipamento de corte escolher no pilar de Manutenção?',
    lines: [
      {
        label: 'Roçadeira a gasolina (2T)',
        whenToUse: 'Capim alto, braquiária, barrancos e entorno de cercas onde carrinho não entra.',
        specWatch: '43cc para roçada leve; 52cc+ ou 75–78cc para pasto denso e motopoda.',
      },
      {
        label: 'Motosserra a gasolina',
        whenToUse: 'Podas em pomar, preparo de lenha e desdobro de árvores caídas.',
        specWatch: '35cc/14" para poda leve; 52cc–61,5cc/18"–20" para toras grossas (+ LPU IBAMA).',
      },
      {
        label: 'Cortador ou trator de grama (4T)',
        whenToUse: 'Acabamento uniforme ao redor da sede, áreas de lazer e campos abertos.',
        specWatch: '4–7,5 HP (com tração em declives) até 4.000 m²; trator 107 cm acima de 5.000 m².',
      },
    ],
  },
  pulverizacao: {
    question: 'Manual, compressão prévia ou elétrico 12V: como dimensionar?',
    lines: [
      {
        label: 'Compressão prévia portátil (2 L)',
        whenToUse: 'Hortas pequenas, vasos, mudas e aplicação localizada sem peso nas costas.',
        specWatch: 'Liberar pressão na válvula antes de abrir e lavar bicos após cada uso.',
      },
      {
        label: 'Costal intermediário ou manual (10 L a 20 L)',
        whenToUse: 'Sítios eventuais sem dependência de tomada para recarregar bateria.',
        specWatch: 'Tanque de 20 L cheio pesa ~20 kg; verificar vedações (o-rings) antes de aplicar calda.',
      },
      {
        label: 'Costal elétrico bateria 12V (20 L)',
        whenToUse: 'Pomares e áreas maiores que exigem pressão constante sem bombear o braço.',
        specWatch: 'Recarregar a bateria 12V periodicamente mesmo nos meses fora de safra.',
      },
    ],
  },
  'agua-irrigacao': {
    question: 'Qual tipo de bomba resolve o problema hidráulico do sítio?',
    lines: [
      {
        label: 'Pressurizadora pós-caixa (120W a 1/2 CV)',
        whenToUse: 'Aumentar pressão em chuveiros e torneiras quando a caixa d’água fica baixa.',
        specWatch: 'Confirmar tensão 220V e escolher fluxostato (1–2 pontos) vs. pressostato (vários pontos).',
      },
      {
        label: 'Bomba submersa de poço (Caneta ou Vibratória)',
        whenToUse: 'Elevar água limpa de poço tubular estreito (caneta 2,5") ou poço caipira para caixa.',
        specWatch: 'Calcular altura manométrica total (MCA) e manter suspensa longe de areia/lodo.',
      },
      {
        label: 'Bomba submersível de drenagem (1200W c/ boia)',
        whenToUse: 'Esgotamento rápido de enxurrada, açudes, cisternas e água com detritos leves.',
        specWatch: 'Deixar espaço livre no poço para a boia automática subir e desligar o motor.',
      },
    ],
  },
  'cerca-energia': {
    question: 'Como dimensionar cerca elétrica e energia de reserva na zona rural?',
    lines: [
      {
        label: 'Eletrificador rural (2,2 km a 50 km / Solar)',
        whenToUse: 'Contenção de gado, piquetes rotacionados e proteção de lavouras.',
        specWatch: 'Aterramento eficiente + folga de alcance para vencer capim encostando no fio.',
      },
      {
        label: 'Central perimetral com bateria 12V (JFL)',
        whenToUse: 'Proteção de muros e portões da casa sede com disparo de sirene.',
        specWatch: 'Uso predial; não substitui eletrificador rural em pastagem.',
      },
      {
        label: 'Gerador a gasolina vs. Estação portátil (LFP)',
        whenToUse: 'Estação 600W para internet/notebooks em silêncio; gerador 3,1 kW AVR para freezer/geladeira.',
        specWatch: 'Considerar pico de partida de compressores e operar geradores apenas em local aberto.',
      },
    ],
  },
};

export function PillarPage({ pillarId, onNavigate }: PillarPageProps) {
  const pillar = PILLARS.find((p) => p.id === pillarId)!;
  const guides = getGuidesByPillar(pillarId);
  const pillarArticles = getArticlesByPillar(pillarId);
  const pillarStats = getPillarStats(pillarId);
  const decisionSummary = PILLAR_DECISION_SUMMARY[pillarId];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Caminho de navegação" className="text-xs text-[#57544D] flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#1E4D2B] underline underline-offset-4"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-medium">{pillar.shortTitle}</span>
      </nav>

      {/* Pillar Hero Header */}
      <header className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D]">
            <span className="font-semibold text-[#C85A17]">Pilar editorial</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{guides.length} {guides.length === 1 ? 'guia' : 'guias'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{pillarStats.productCount} modelos específicos</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{pillarStats.totalCount} links no Mercado Livre</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
            {pillar.title}
          </h1>

          <p className="text-base leading-relaxed text-[#57544D] max-w-2xl">{pillar.description}</p>

          <div className="flex flex-wrap gap-3 pt-1">
            {guides.map((g) => (
              <a
                key={g.category}
                href={getGuidePath(g.category)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(getGuidePath(g.category));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E4D2B] hover:border-[#1E4D2B] hover:bg-[#FEF6EE] transition-colors whitespace-nowrap min-h-[36px]"
              >
                <span>{g.shortTitle}</span>
                <span className="font-mono text-[#57544D]">({g.products.length})</span>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <EditorialImage
            imageKey={pillar.id}
            fillHeight
            className="w-full flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-[#FEF6EE]"
            imageClassName="lg:h-full"
          />
        </div>
      </header>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Decision Guidance for this Pillar */}
      <section aria-labelledby="pillar-decision-heading" className="space-y-4">
        <h2 id="pillar-decision-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          {decisionSummary.question}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {decisionSummary.lines.map((line, idx) => (
            <div
              key={line.label}
              className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2.5"
            >
              <p className="font-mono text-xs text-[#C85A17]">0{idx + 1}.</p>
              <h3 className="font-display text-base font-bold text-[#1C1B18]">{line.label}</h3>
              <p className="text-sm leading-relaxed text-[#3D3A34]">{line.whenToUse}</p>
              <p className="border-t border-[#E6E2D8] pt-2.5 text-xs leading-relaxed text-[#57544D]">
                <strong className="font-semibold text-[#1E4D2B]">Ponto-chave:</strong>{' '}
                {line.specWatch}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Subcategory Guides */}
      <section aria-labelledby="pillar-guides-heading" className="space-y-6">
        <h2 id="pillar-guides-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Guias comparativos deste pilar
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((guide) => {
            const guidePath = getGuidePath(guide.category);
            const generalLink = getCategoryGeneralLink(guide.category);

            return (
              <article
                key={guide.category}
                className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D]">
                    <span className="font-semibold text-[#1E4D2B]">{guide.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{guide.products.length} modelos comparados</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{guide.scenarios.length} cenários rurais</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1B18]">
                    <a
                      href={guidePath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(guidePath);
                      }}
                      className="hover:text-[#1E4D2B]"
                    >
                      {guide.title}
                    </a>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57544D]">{guide.directAnswer}</p>

                  <div className="border-t border-[#E6E2D8] pt-3">
                    <p className="text-xs font-semibold text-[#1C1B18] mb-1.5">
                      Critérios analisados neste guia:
                    </p>
                    <p className="text-xs text-[#57544D]">
                      {guide.specChecklist.map((s) => s.label).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#E6E2D8] pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={guidePath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(guidePath);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E4D2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#15381F] whitespace-nowrap min-h-[40px]"
                    >
                      <span>Abrir comparativo completo</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                  {generalLink && (
                    <p className="text-xs text-[#57544D]">
                      Alternativa se algum link específico sair do ar:{' '}
                      <AffiliateLink
                        item={generalLink}
                        label={`categoria geral de ${guide.shortTitle.toLowerCase()}`}
                        variant="subtle"
                        className="text-xs"
                      />
                      .
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {pillarArticles.length > 0 && (
        <section aria-labelledby="pillar-articles-heading" className="space-y-4">
          <div>
            <h2
              id="pillar-articles-heading"
              className="font-display text-2xl font-bold text-[#1C1B18]"
            >
              Análises dedicadas por modelo em {pillar.shortTitle}
            </h2>
            <p className="mt-1 text-sm text-[#57544D]">
              Artigos específicos respondendo quando cada equipamento faz sentido na rotina do
              sítio.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {pillarArticles.map((article) => {
              const articlePath = getArticlePath(article.slug);
              return (
                <article
                  key={article.slug}
                  className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-3"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#1E4D2B]">
                      {CATEGORY_LABELS[article.category]}
                    </p>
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
                    <p className="text-sm text-[#57544D] line-clamp-2">{article.directAnswer}</p>
                  </div>
                  <a
                    href={articlePath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(articlePath);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C85A17] hover:text-[#A64810]"
                  >
                    <span>Ler análise do modelo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Consolidated Product Comparison Table for this Pillar */}
      <section aria-labelledby="pillar-products-heading" className="space-y-4">
        <div>
          <h2
            id="pillar-products-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            Tabela consolidada dos {pillarStats.productCount} modelos em {pillar.shortTitle}
          </h2>
          <p className="text-sm text-[#57544D]">
            Visão lado a lado das especificações declaradas, indicação prática e acesso direto ao
            anúncio no Mercado Livre.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Especificação principal</th>
                <th className="px-4 py-3">Indicação rural</th>
                <th className="px-4 py-3 text-right">Mercado Livre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {guides.flatMap((guide) =>
                guide.products.map((prod) => {
                  const linkItem = getAffiliateItemById(prod.linkId);
                  if (!linkItem) return null;
                  const guidePath = getGuidePath(guide.category);
                  const firstTwoSpecs = guide.tableColumns
                    .slice(0, 2)
                    .map((col) => prod.declaredSpecs[col.key])
                    .filter(Boolean)
                    .join(' · ');

                  const linkedArticle = getArticleByLinkId(prod.linkId);

                  return (
                    <tr key={prod.linkId} className="hover:bg-[#FAFAF7]">
                      <td className="px-4 py-3.5 font-semibold text-[#1C1B18]">
                        {linkedArticle ? (
                          <a
                            href={getArticlePath(linkedArticle.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getArticlePath(linkedArticle.slug));
                            }}
                            className="text-[#1E4D2B] hover:text-[#C85A17] underline underline-offset-4"
                          >
                            {prod.shortName}
                          </a>
                        ) : (
                          prod.shortName
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-[#57544D] whitespace-nowrap">
                        <a
                          href={guidePath}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(guidePath);
                          }}
                          className="hover:text-[#1E4D2B] underline underline-offset-4"
                        >
                          {guide.shortTitle}
                        </a>
                      </td>
                      <td className="px-4 py-3.5 text-[#1C1B18] tabular-nums">{firstTwoSpecs}</td>
                      <td className="px-4 py-3.5 text-[#57544D] max-w-xs">{prod.idealProfile}</td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <AffiliateLink
                          item={linkItem}
                          label="Ver oferta"
                          variant="primary"
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] px-5 py-4 text-xs text-[#3D3A34] space-y-1.5">
          <p className="font-semibold text-[#1C1B18]">
            Alternativa caso algum anúncio individual esteja indisponível:
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {guides.map((guide) => {
              const generalLink = getCategoryGeneralLink(guide.category);
              if (!generalLink) return null;
              return (
                <AffiliateLink
                  key={generalLink.id}
                  item={generalLink}
                  label={`Ver catálogo geral de ${guide.shortTitle.toLowerCase()}`}
                  variant="subtle"
                  className="text-xs"
                />
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
