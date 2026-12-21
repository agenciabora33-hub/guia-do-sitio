import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { EditorialImage } from '../components/EditorialImage';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { getArticleByLinkId, getArticlesByPillar } from '../data/articles';
import { getUniqueProductsByPillar } from '../data/catalog';
import { getGuidesByPillar } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
  getPillarStats,
  type PillarId,
} from '../utils/links';
import { FORTG_FG9130_PATH, getArticlePath, getGuidePath, MESTRI_M402_PATH, NAKASAKI_78CC_PATH, STIHL_MS_162_PATH, THE_BLACK_TOOLS_52CC_PATH } from '../utils/routing';

interface PillarPageProps {
  pillarId: PillarId;
  onNavigate: (path: string) => void;
}

const PILLAR_CONTENT: Record<
  PillarId,
  {
    problemOpening: string;
    ruralUtilityCards: { categoryLabel: string; whenToUse: string; specWatch: string }[];
    faqs: { question: string; answer: string }[];
    editorialConstructionNote?: string;
  }
> = {
  manutencao: {
    problemOpening:
      'Manter pasto, pomar, aceiros e gramado ao redor da sede exige separar três tarefas distintas: corte de capim denso em terreno irregular (roçadeira), poda ou lenha (motosserra) e acabamento plano ao redor da casa (cortador ou trator). Comprar a máquina errada multiplica quebras de eixo e esforço físico.',
    ruralUtilityCards: [
      {
        categoryLabel: 'Roçadeiras a Gasolina (2T)',
        whenToUse: 'Capim alto, braquiária, barrancos e entorno de cercas onde carrinho não entra.',
        specWatch: '43cc para limpeza leve; 52cc+ ou kits 63cc–78cc para pasto fechado e podas.',
      },
      {
        categoryLabel: 'Motosserras a Gasolina',
        whenToUse: 'Poda estrutural em pomar, preparo de lenha e desdobro de árvores caídas.',
        specWatch: '35cc/14" para poda leve; 52cc–61,5cc/18"–20" para toras (+ LPU no IBAMA).',
      },
      {
        categoryLabel: 'Cortadores e Tratores (4T)',
        whenToUse: 'Gramados de sede, jardins planos e áreas abertas acima de 1.000 m².',
        specWatch: 'Conferir óleo SAE 30/10W30 no cárter antes da primeira partida (entregue seco).',
      },
    ],
    faqs: [
      {
        question: 'Roçadeira com motopoda acoplada substitui uma motosserra?',
        answer:
          'Substitui podas eventuais de galhos baixos no pomar com economia de espaço e custo, mas não substitui motosserra dedicada para derrubada contínua ou corte de toras grossas.',
      },
      {
        question: 'O que verificar em equipamentos 2T vs 4T antes de ligar?',
        answer:
          'Motores 2T exigem óleo 2T misturado na gasolina na proporção correta do manual (ex.: 25:1). Motores 4T de cortadores usam gasolina pura no tanque e óleo separado no cárter, que normalmente chega vazio.',
      },
    ],
  },
  pulverizacao: {
    problemOpening:
      'Aplicar defensivos, adubos foliares ou controle localizado de invasoras no sítio depende do volume de calda por turno e do conforto nas costas. Subdimensionar um modelo manual de 2 L para um pomar inteiro trava o manejo; exagerar para um costal de 20 L sem necessidade gera peso excessivo na lombar.',
    editorialConstructionNote:
      'O pilar de Pulverização reúne 5 modelos em construção ativa de fichas comerciais (faixa de preço datada, fotos verificadas, reputação de vendedor e amostra de avaliações pendentes). Por isso, os modelos detalhados e o guia completo permanecem em verificação enquanto já estruturamos a escolha por tipo de uso abaixo.',
    ruralUtilityCards: [
      {
        categoryLabel: 'Compressão prévia portátil (2 L)',
        whenToUse: 'Hortas domésticas, canteiros elevados, mudas e aplicações localizadas sem peso nas costas.',
        specWatch: 'Sempre aliviar a pressão na válvula de segurança antes de abrir e enxaguar o bico.',
      },
      {
        categoryLabel: 'Costal manual (12 L a 20 L)',
        whenToUse: 'Sítios eventuais ou áreas sem tomada para recarga, aceitando bombeamento manual.',
        specWatch: 'Tanque de 20 L cheio pesa ~20 kg; verificar vedações (o-rings) e alças antes de usar.',
      },
      {
        categoryLabel: 'Elétrico a bateria 12V (10 L a 20 L)',
        whenToUse: 'Pomares, estufas e faixas maiores que exigem pressão constante sem bombear o braço.',
        specWatch: 'Recarregar a bateria periodicamente fora da safra para não perder autonomia.',
      },
    ],
    faqs: [
      {
        question: 'Quando vale sair do pulverizador costal manual para o elétrico 12V?',
        answer:
          'Quando o turno passa de dois tanques seguidos por dia ou quando você precisa de jato uniforme no pomar sem oscilar a pressão a cada bombada manual.',
      },
      {
        question: 'Posso aplicar herbicida e inseticida no mesmo tanque?',
        answer:
          'Evite misturar aplicações no mesmo reservatório para não contaminar mudas sensíveis com resíduos de herbicida; se usar um único aparelho, separe bicos e faça tríplice lavagem.',
      },
    ],
  },
  'agua-irrigacao': {
    problemOpening:
      'Problemas de água na zona rural se dividem em duas frentes opostas: falta de pressão dentro da sede quando a caixa d’água fica baixa (resolvida com bomba pressurizadora) e captação em poço ou drenagem de água parada/cisterna (resolvida com bomba submersa ou submersível).',
    ruralUtilityCards: [
      {
        categoryLabel: 'Pressurizadoras pós-caixa (120W a 1/2 CV)',
        whenToUse: 'Ganhar vazão em chuveiros e torneiras quando a caixa está na mesma altura do telhado.',
        specWatch: 'Confirmar tensão 220V e escolher entre fluxostato (1–2 pontos) e pressostato (vários pontos).',
      },
      {
        categoryLabel: 'Submersas de poço (Caneta / Vibratória)',
        whenToUse: 'Elevar água limpa de poço tubular estreito (caneta 2,5") ou poço caipira para reservatório.',
        specWatch: 'Calcular altura manométrica total (MCA) e manter a bomba suspensa longe de areia.',
      },
      {
        categoryLabel: 'Submersíveis de drenagem (1200W c/ boia)',
        whenToUse: 'Esgotar enxurrada, açudes e cisternas com detritos leves de forma automática.',
        specWatch: 'Garantir espaço livre ao redor do corpo para a boia automática subir e desligar.',
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença prática entre bomba pressurizadora e bomba de poço?',
        answer:
          'A pressurizadora fica ligada depois da caixa d’água para empurrar água aos pontos da casa; ela não puxa água de poço profundo. Para puxar de poço até a caixa, use bomba submersa caneta ou vibratória.',
      },
      {
        question: 'Por que quase todas as bombas rurais do catálogo exigem atenção à voltagem?',
        answer:
          'Vários modelos pressurizadores e submersos catalogados existem apenas em 220V ou 127V sem chave bivolt; ligar na tensão errada queima o enrolamento no primeiro acionamento.',
      },
    ],
  },
  'cerca-energia': {
    problemOpening:
      'Dividir piquetes sem encarecer mourões e garantir proteção elétrica na falta de energia rural exigem dimensionamento realista: cercas em pasto pedem eletrificador rural com reserva de alcance contra mato encostando no arame, e geradores ou estações portáteis pedem cálculo de pico de partida.',
    ruralUtilityCards: [
      {
        categoryLabel: 'Eletrificador rural (rede, bivolt ou solar)',
        whenToUse: 'Contenção de gado, ovinos e rotação de piquetes em áreas produtivas.',
        specWatch: 'Priorizar energia em Joules + bom aterramento; atenção a modelos prediais fora do pasto.',
      },
      {
        categoryLabel: 'Geradores a gasolina (850W a 3,1 kW)',
        whenToUse: 'Segurar freezers, ordenhadeira, bombas leves e iluminação em quedas longas de rede.',
        specWatch: 'Compressores pedem pico de partida até 3x maior; nunca operar em galpão fechado.',
      },
      {
        categoryLabel: 'Estação portátil LFP (320Wh / 600W)',
        whenToUse: 'Manter roteador rural, celulares e notebooks em silêncio dentro da casa sede.',
        specWatch: 'Não atende chuveiro elétrico, solda nem bombas pesadas de poço.',
      },
    ],
    faqs: [
      {
        question: 'Posso usar central de cerca elétrica residencial (tipo JFL) para conter gado?',
        answer:
          'Não. Centrais perimetrais residenciais (como ECR 18 Plus) trabalham em padrão urbano com disparo de alarme para muros, sem a energia de pulso e robustez rural indicadas para pastejo.',
      },
      {
        question: 'Gerador de 850W (2T) segura geladeira ou freezer no sítio?',
        answer:
          'Em geral fica no limite ou falha no pico de partida do compressor. Para freezer e geladeira com segurança, considere faixas na linha de 3,0 kW / 3,1 kW com regulador AVR.',
      },
    ],
  },
};

export function PillarPage({ pillarId, onNavigate }: PillarPageProps) {
  const pillar = PILLARS.find((p) => p.id === pillarId)!;
  const guides = getGuidesByPillar(pillarId);
  const pillarArticles = getArticlesByPillar(pillarId);
  const uniqueProducts = getUniqueProductsByPillar(pillarId);
  const pillarStats = getPillarStats(pillarId);
  const content = PILLAR_CONTENT[pillarId];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 lg:py-12 space-y-11">
      {/* Breadcrumb + Byline */}
      <div className="space-y-2">
        <nav
          aria-label="Caminho de navegação"
          className="text-sm text-[#3D3A34] flex items-center gap-1.5 overflow-hidden whitespace-nowrap"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#1E4D2B] font-medium no-underline hover:underline focus-visible:underline underline-offset-4 shrink-0"
          >
            Início
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1C1B18] font-bold truncate">{pillar.shortTitle}</span>
        </nav>

        <AuthorByline
          updatedAtBr="18/12/2026"
          onNavigate={onNavigate}
          extraLabel={`${pillarStats.uniqueModelCount} modelos únicos · ${pillarStats.offerCount} ofertas`}
        />
      </div>

      {/* Hero Header */}
      <header className="grid gap-8 lg:grid-cols-12 lg:items-center border-b border-[#D6CFC2] pb-9">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">
            Pilar editorial · {pillar.shortTitle}
          </p>
          <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.12]">
            {pillar.title}
          </h1>
          <p className="text-base leading-[1.6] text-[#1C1B18]">{content.problemOpening}</p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 pt-1">
            {pillar.categories.map((cat) => {
              const generalLink = getCategoryGeneralLink(cat);
              if (!generalLink) return null;
              return (
                <AffiliateLink
                  key={cat}
                  item={generalLink}
                  label={`Catálogo: ${CATEGORY_LABELS[cat]}`}
                  variant="secondary"
                  className="w-full sm:w-auto"
                  pagePath={pillar.path}
                  trackingPosition="pillar-hero-category"
                />
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            imageKey={pillarId}
            priority
            className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] shadow-sm"
          />
        </div>
      </header>

      {/* Honest Construction Note on Pulverização */}
      {content.editorialConstructionNote && (
        <aside
          aria-label="Nota sobre construção editorial deste pilar"
          className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 shadow-sm flex items-start gap-3"
        >
          <Info className="h-5 w-5 shrink-0 text-[#C85A17] mt-0.5" aria-hidden="true" />
          <p className="text-base sm:text-sm leading-[1.6] text-[#1C1B18]">
            {content.editorialConstructionNote}
          </p>
        </aside>
      )}

      {/* Utility in the Field by Equipment Type */}
      <section aria-labelledby="pillar-utility-heading" className="space-y-4">
        <h2 id="pillar-utility-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
          Para que serve cada tipo no sítio ou chácara
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {content.ruralUtilityCards.map((card) => (
            <div
              key={card.categoryLabel}
              className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-3"
            >
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] leading-snug">
                {card.categoryLabel}
              </h3>
              <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
                <strong className="font-semibold text-[#1C1B18]">Onde entra:</strong> {card.whenToUse}
              </p>
              <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] border-t border-[#D6CFC2] pt-3">
                <strong className="font-semibold text-[#1C1B18]">O que vigiar:</strong> {card.specWatch}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparative Guides in this Pillar */}
      <section aria-labelledby="pillar-guides-heading" className="space-y-4">
        <div className="space-y-1.5">
          <h2 id="pillar-guides-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Guias comparativos deste pilar
          </h2>
          <p className="text-base leading-[1.6] text-[#3D3A34]">
            Cada guia reúne os modelos únicos da categoria com faixa recomendada, cenários de uso e
            checklist de entrega.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {guides.map((guide) => {
            const path = getGuidePath(guide.category);
            return (
              <div
                key={guide.slug}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-bold text-[#1E4D2B]">
                      {CATEGORY_LABELS[guide.category]}
                    </span>
                    <span className="rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2.5 py-0.5 text-xs font-semibold text-[#3D3A34]">
                      {guide.indexStatus === 'complete'
                        ? 'Guia completo'
                        : 'Em auditoria'}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1B18] leading-snug">{guide.title}</h3>
                  <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">{guide.directAnswer}</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 border-t border-[#D6CFC2] pt-4">
                  <span className="text-sm font-medium text-[#3D3A34] tabular-nums">
                    {guide.products.length} modelos únicos · Atualizado {guide.updatedAtBr}
                  </span>
                  <a
                    href={path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(path);
                    }}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#1E4D2B] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm hover:bg-[#15381F] min-h-[48px]"
                  >
                    <span>Abrir guia comparativo</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Product Analyses in Pillar */}
      {pillarArticles.length > 0 && (
        <section aria-labelledby="pillar-articles-heading" className="space-y-4">
          <h2 id="pillar-articles-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Análises dedicadas por modelo neste pilar
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {pillarArticles.map((art) => {
              const prod = getUniqueProductsByPillar(pillarId).find(
                (p) => p.primaryOfferId === art.linkId
              );
              const artPath = getArticlePath(art.slug);
              return (
                <div
                  key={art.slug}
                  className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex items-start gap-4"
                >
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={prod?.image}
                      productName={art.shortTitle}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-[#1E4D2B]">
                        {CATEGORY_LABELS[art.category]}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-semibold ${
                          prod?.indexStatus === 'complete'
                            ? 'bg-[#1E4D2B] text-white'
                            : 'bg-[#FEF6EE] text-[#C85A17] border border-[#D6CFC2]'
                        }`}
                      >
                        {prod?.indexStatus === 'complete'
                          ? 'Análise completa'
                          : 'Em verificação'}
                      </span>
                    </div>
                    <a
                      href={artPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(artPath);
                      }}
                      className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                    >
                      {art.shortTitle}
                    </a>
                    <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">{art.subtitle}</p>
                  </div>
                </div>
              );
            })}
            {pillarId === 'manutencao' && (() => {
              const nakasaki = getUniqueProductsByPillar(pillarId).find(
                (p) => p.primaryOfferId === 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina'
              );
              if (!nakasaki) return null;
              return (
                <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex items-start gap-4">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={nakasaki.image}
                      productName={nakasaki.confirmedDisplayName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-[#1E4D2B]">Roçadeiras a Gasolina</span>
                      <span className="rounded bg-[#FEF6EE] text-[#C85A17] border border-[#D6CFC2] px-2 py-0.5 text-xs font-semibold">
                        R$ 567,30
                      </span>
                    </div>
                    <a
                      href={NAKASAKI_78CC_PATH}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(NAKASAKI_78CC_PATH);
                      }}
                      className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                    >
                      Roçadeira Nakasaki 2T 78cc 3,8HP Profissional
                    </a>
                    <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">
                      Análise técnica objetiva para mato alto e capoeira densa, checklist do anúncio e comparativo rural.
                    </p>
                  </div>
                </div>
              );
            })()}
            {pillarId === 'manutencao' && (() => {
              const mestri = getUniqueProductsByPillar(pillarId).find(
                (p) => p.primaryOfferId === 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402'
              );
              if (!mestri) return null;
              return (
                <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex items-start gap-4">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={mestri.image}
                      productName={mestri.confirmedDisplayName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-[#1E4D2B]">Roçadeiras a Gasolina</span>
                      <span className="rounded bg-[#FEF6EE] text-[#C85A17] border border-[#D6CFC2] px-2 py-0.5 text-xs font-semibold">
                        R$ 515,04
                      </span>
                    </div>
                    <a
                      href={MESTRI_M402_PATH}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(MESTRI_M402_PATH);
                      }}
                      className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                    >
                      Roçadeira Mestri M-402 52cc 4 em 1
                    </a>
                    <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">
                      Versatilidade de entrada com tanque de 1.200 ml e 1.450 W declarados, checklist do anúncio e comparativo.
                    </p>
                  </div>
                </div>
              );
            })()}
            {pillarId === 'manutencao' && (() => {
              const fortg = getUniqueProductsByPillar(pillarId).find(
                (p) => p.primaryOfferId === 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina'
              );
              if (!fortg) return null;
              return (
                <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex items-start gap-4">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={fortg.image}
                      productName={fortg.confirmedDisplayName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-[#1E4D2B]">Roçadeiras a Gasolina</span>
                      <span className="rounded bg-[#FEF6EE] text-[#C85A17] border border-[#D6CFC2] px-2 py-0.5 text-xs font-semibold">
                        R$ 1.100,09
                      </span>
                    </div>
                    <a
                      href={FORTG_FG9130_PATH}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(FORTG_FG9130_PATH);
                      }}
                      className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                    >
                      Roçadeira Fortg FG9130 43cc 2T
                    </a>
                    <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">
                      Linha semi-profissional para rotinas contínuas de manutenção, checklist do anúncio e comparativo rural.
                    </p>
                  </div>
                </div>
              );
            })()}
            {pillarId === 'manutencao' && (() => {
              const tbt = getUniqueProductsByPillar(pillarId).find(
                (p) => p.primaryOfferId === 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools'
              );
              if (!tbt) return null;
              return (
                <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex items-start gap-4">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={tbt.image}
                      productName={tbt.confirmedDisplayName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-[#1E4D2B]">Roçadeiras a Gasolina</span>
                      <span className="rounded bg-[#FEF6EE] text-[#C85A17] border border-[#D6CFC2] px-2 py-0.5 text-xs font-semibold">
                        R$ 581,90
                      </span>
                    </div>
                    <a
                      href={THE_BLACK_TOOLS_52CC_PATH}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(THE_BLACK_TOOLS_52CC_PATH);
                      }}
                      className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                    >
                      Roçadeira The Black Tools 52cc 4 em 1
                    </a>
                    <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">
                      Rotação declarada de 9.500 RPM e tanque de 1.200 ml em proposta multifuncional, checklist do anúncio e comparativo.
                    </p>
                  </div>
                </div>
              );
            })()}
            {pillarId === 'manutencao' && (() => {
              const stihl = getUniqueProductsByPillar(pillarId).find(
                (p) => p.primaryOfferId === 'motosserra-gasolina-stihl-ms-162'
              );
              if (!stihl) return null;
              return (
                <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex items-start gap-4">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={stihl.image}
                      productName={stihl.confirmedDisplayName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-[#1E4D2B]">Motosserras a Gasolina</span>
                      <span className="rounded bg-[#FEF6EE] text-[#C85A17] border border-[#D6CFC2] px-2 py-0.5 text-xs font-semibold">
                        R$ 1.299,90
                      </span>
                    </div>
                    <a
                      href={STIHL_MS_162_PATH}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(STIHL_MS_162_PATH);
                      }}
                      className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                    >
                      Motosserra Stihl MS 162 a gasolina
                    </a>
                    <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34] line-clamp-3">
                      Marca consolidada para lenha e poda em pequenas propriedades, checklist do anúncio e comparativo rural.
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Full Unique Models Grid for Pillar */}
      <section aria-labelledby="pillar-models-heading" className="space-y-4">
        <div className="space-y-1.5">
          <h2 id="pillar-models-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
            Todos os {uniqueProducts.length} modelos únicos catalogados em {pillar.shortTitle}
          </h2>
          <p className="text-base leading-[1.6] text-[#3D3A34]">
            Visão completa sem duplicidade de modelo. Itens sem foto ou sem preço datado seguem
            aguardando auditoria individual.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {uniqueProducts.map((prod) => {
            const primaryOffer = getAffiliateItemById(prod.primaryOfferId);
            const article = getArticleByLinkId(prod.primaryOfferId);
            return (
              <div
                key={prod.id}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <ProductPhotoFrame
                    image={prod.image}
                    productName={prod.confirmedDisplayName}
                    compact
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-sm">
                      <span className="font-bold text-[#1E4D2B]">
                        {CATEGORY_LABELS[prod.category]}
                      </span>
                      <span className="text-[#3D3A34] font-semibold tabular-nums">
                        {prod.priceInfo ? prod.priceInfo.formattedRange : 'Preço pendente'}
                      </span>
                    </div>
                    {(() => {
                      const targetPath = article
                        ? getArticlePath(article.slug)
                        : prod.primaryOfferId ===
                            'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina'
                          ? NAKASAKI_78CC_PATH
                          : prod.primaryOfferId ===
                              'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402'
                            ? MESTRI_M402_PATH
                            : prod.primaryOfferId ===
                                'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina'
                              ? FORTG_FG9130_PATH
                              : prod.primaryOfferId ===
                                  'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools'
                                ? THE_BLACK_TOOLS_52CC_PATH
                                : prod.primaryOfferId === 'motosserra-gasolina-stihl-ms-162'
                                  ? STIHL_MS_162_PATH
                                  : null;
                      return targetPath ? (
                        <a
                          href={targetPath}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(targetPath);
                          }}
                          className="block font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 leading-snug"
                        >
                          {prod.confirmedDisplayName}
                        </a>
                      ) : (
                        <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                          {prod.confirmedDisplayName}
                        </h3>
                      );
                    })()}
                    <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">{prod.ruralUsefulness}</p>
                    {prod.brandStatus === 'generico' && (
                      <p className="text-sm font-semibold text-[#C85A17]">
                        Marca não informada na ficha
                      </p>
                    )}
                    {prod.scopeStatus === 'fora-de-escopo' && (
                      <p className="text-sm font-semibold text-[#C85A17]">
                        Alerta: escopo fora do uso rural típico
                      </p>
                    )}
                  </div>
                </div>

                {primaryOffer && (
                  <AffiliateLink
                    item={primaryOffer}
                    label="Ver oferta no Mercado Livre"
                    variant="secondary"
                    className="w-full"
                    pagePath={pillar.path}
                    trackingPosition="pillar-product-grid"
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Pillar FAQs */}
      <section aria-labelledby="pillar-faq-heading" className="mx-auto max-w-[760px] space-y-4">
        <h2 id="pillar-faq-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18]">
          Dúvidas frequentes em {pillar.shortTitle}
        </h2>
        <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
          {content.faqs.map((item, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1C1B18] hover:bg-[#FEF6EE]/60 min-h-[52px]"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#3D3A34]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-base leading-[1.6] text-[#1C1B18]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <AuthorSignatureCard updatedAtBr="18/12/2026" onNavigate={onNavigate} />
      <AffiliateDisclosure onNavigate={onNavigate} compact />
    </div>
  );
}
