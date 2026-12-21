import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  XCircle,
} from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AuthorByline } from '../components/AuthorSignature';
import { ExitIntentPopup } from '../components/ExitIntentPopup';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { getUniqueProductByOfferId } from '../data/catalog';
import { AFFILIATE_LINK_ATTRS, getAffiliateItemById } from '../utils/links';
import {
  FORTG_FG9130_PATH,
  MESTRI_M402_PATH,
  NAKASAKI_78CC_PATH,
  THE_BLACK_TOOLS_52CC_PATH,
} from '../utils/routing';
import { trackOutboundAffiliateClick } from '../utils/tracking';

interface TheBlackTools52ccPageProps {
  onNavigate: (path: string) => void;
}

export const THE_BLACK_TOOLS_52CC_OFFER_ID =
  'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools';

export const THE_BLACK_TOOLS_52CC_FAQS = [
  {
    question: 'Qual o preço de referência da Roçadeira The Black Tools 52cc 4 em 1?',
    answer:
      'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 581,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da The Black Tools 52cc antes de finalizar a compra?',
    answer:
      'Confirme a relação nominal de cada acessório e lâmina incluídos no kit (a foto oficial exibe lâmina de 3 pontas, lâmina de 2 pontas, serra circular, carretel de nylon, dosador, chaves, cinta e caixa identificada como BR0520 / 1,55 kW), o peso montado, o histórico público de reclamações do lote e as condições vigentes de frete e parcelamento.',
  },
  {
    question: 'Qual a diferença de preço para a Mestri M-402 52cc 4 em 1?',
    answer:
      'A The Black Tools 52cc 4 em 1 (R$ 581,90) fica R$ 66,86 acima da Mestri M-402 52cc 4 em 1 (R$ 515,04) na mesma tabela comparativa. Antes de escolher, compare a rotação nominal declarada (9.500 RPM na The Black Tools), a lista exata de lâminas/ponteiras e a disponibilidade de assistência técnica.',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a The Black Tools 52cc?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos práticos que exigem conferência antes do primeiro uso.',
  },
];

const DECLARED_SPECS = [
  {
    label: 'Cilindrada declarada',
    value: '52cc',
    support: 'Porte intermediário de entrada para roçada lateral e acabamento em chácara.',
  },
  {
    label: 'Configuração',
    value: 'Lateral 4 em 1',
    support: 'Proposta multifuncional para roçada lateral e tarefas combinadas no terreno.',
  },
  {
    label: 'Capacidade do tanque',
    value: '1.200 ml',
    support: 'Reservatório declarado amplo para reduzir paradas rápidas de abastecimento.',
  },
  {
    label: 'Rotação nominal declarada',
    value: '9.500 RPM',
    support: 'Recorte técnico informado na ficha principal para comparação direta.',
  },
];

const AD_PRESENT_ITEMS = [
  'Cilindrada declarada de 52cc no título e ficha principal.',
  'Configuração lateral 4 em 1 anunciada para uso multifuncional.',
  'Tanque com capacidade declarada de 1.200 ml.',
  'Rotação nominal declarada de 9.500 RPM.',
  'Menção a acessórios acompanhando o conjunto na página do anúncio.',
  'Oferta vinculada ao valor de referência de R$ 581,90.',
  'Imagem oficial do anúncio (exibe motor amarelo/preto, lâminas de 3 e 2 pontas, serra circular, carretel de nylon, dosador, ferramentas, cinta e caixa marcada BR0520 / 1,55 kW — confirmar no anúncio a lista exata incluída).',
];

const AD_MISSING_ITEMS = [
  'Relação nominal completa de cada acessório e lâmina incluído na caixa.',
  'Potência em HP ou kW confirmada na ficha textual (a caixa ilustrada mostra 1,55 kW).',
  'Peso total montado com haste e acessório.',
  'Histórico público de reclamações específicas do lote anunciado.',
  'Condições vigentes de frete e parcelamento para sua região.',
];

const PROS = [
  'Rotação nominal declarada de 9.500 RPM na ficha principal.',
  'Tanque com capacidade declarada de 1.200 ml para boa autonomia entre paradas.',
  'Proposta multifuncional 4 em 1 para roçada lateral, acabamento e tarefas variadas.',
];

const CONS = [
  'R$ 66,86 acima da Mestri M-402 52cc 4 em 1 na mesma tabela comparativa.',
  'Exigência de validar acoplamentos, lista real de lâminas e pós-venda na página da oferta.',
];

const CROSS_LINKS = [
  {
    title: 'Roçadeira Mestri M-402 52cc 4 em 1',
    price: 'R$ 515,04',
    reason: 'Alternativa mais barata (R$ 66,86 a menos) dentro da mesma cilindrada de 52cc.',
    internalPath: MESTRI_M402_PATH,
    internalLabel: 'Ver análise da Mestri M-402',
    offerUrl: 'https://meli.la/2HNuimR',
    offerId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
  },
  {
    title: 'Roçadeira Nakasaki 2T 78cc 3,8HP',
    price: 'R$ 567,30',
    reason: 'Para foco em maior cilindrada declarada na derrubada de mato alto e capoeira densa.',
    internalPath: NAKASAKI_78CC_PATH,
    internalLabel: 'Ver análise da Nakasaki 78cc',
    offerUrl: 'https://meli.la/2CoFDy9',
    offerId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
  },
  {
    title: 'Roçadeira Knakasaki 75cc + Motopoda',
    price: 'R$ 620,30',
    reason: 'Alternativa de alta cilindrada declarada com ponteira para poda aérea.',
    internalPath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    internalLabel: 'Comparar com a Knakasaki 75cc',
    offerUrl: 'https://meli.la/258fLDV',
    offerId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
  },
  {
    title: 'Roçadeira Fortg FG9130 43cc 2T',
    price: 'R$ 1.100,09',
    reason: 'Opção de linha semi-profissional para quem prioriza previsibilidade de catálogo.',
    internalPath: FORTG_FG9130_PATH,
    internalLabel: 'Ver análise da Fortg FG9130',
    offerUrl: 'https://meli.la/14Sg84S',
    offerId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
  },
  {
    title: 'Pulverizador Costal BPM200e The Black Tools',
    price: 'R$ 174,50',
    reason: 'Item complementar da mesma marca com tanque de 20 L para manejo agrícola.',
    internalPath: '/guias/pulverizadores-rurais/',
    internalLabel: 'Ver no guia de Pulverizadores',
    offerUrl: 'https://meli.la/2B6F4ZG',
    offerId: 'pulverizador-costal-bomba-maquina-20l-bpm200e-the-black-tools',
  },
];

export function TheBlackTools52ccPage({ onNavigate }: TheBlackTools52ccPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const product = getUniqueProductByOfferId(THE_BLACK_TOOLS_52CC_OFFER_ID)!;
  const offerItem = getAffiliateItemById(THE_BLACK_TOOLS_52CC_OFFER_ID)!;
  const priceLabel = product.priceInfo?.formattedRange ?? 'R$ 581,90';

  useEffect(() => {
    if (typeof window === 'undefined' || !heroRef.current) return;
    const target = heroRef.current;

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setShowStickyCta(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
        },
        { threshold: 0 }
      );
      observer.observe(target);
      return () => observer.disconnect();
    }

    const onScroll = () => {
      setShowStickyCta(target.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAffiliateClick = (
    position: string,
    itemId = offerItem.id,
    destination = offerItem.url
  ) => {
    trackOutboundAffiliateClick({
      pagePath: THE_BLACK_TOOLS_52CC_PATH,
      itemId,
      itemType: 'product',
      category: 'rocadeiras-gasolina',
      position,
      destination,
    });
  };

  return (
    <>
      <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 lg:py-12 space-y-11 pb-28 sm:pb-12">
        {/* BLOCO 1 — HERO (acima da dobra, sem assinatura ou contadores) */}
        <header
          ref={heroRef}
          className="grid gap-6 md:grid-cols-12 md:items-center border-b border-[#D6CFC2] pb-8"
        >
          <div className="md:col-span-7 space-y-4">
            <span className="inline-flex items-center rounded-md bg-[#1E4D2B] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Roçadeiras a Gasolina
            </span>

            <h1 className="font-display text-[clamp(1.75rem,6.5vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-[#1C1B18]">
              <a
                href={offerItem.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() => handleAffiliateClick('tbt-52cc-hero-title')}
                className="text-[#1C1B18] no-underline hover:text-[#1E4D2B] hover:underline focus-visible:underline underline-offset-4 transition-colors"
              >
                Roçadeira The Black Tools 52cc 4 em 1 vale a pena para sítio e chácara?
              </a>
            </h1>

            <div className="pt-1">
              <a
                href={offerItem.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() => handleAffiliateClick('tbt-52cc-hero-cta')}
                className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 sm:px-6 py-3.5 text-center text-[15px] sm:text-base font-bold text-white shadow-sm transition-transform duration-150 hover:bg-[#A64810] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
              >
                <span>
                  Ver oferta no Mercado Livre —{' '}
                  <span className="whitespace-nowrap">{priceLabel}</span>
                </span>
                <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <a
              href={offerItem.url}
              target={AFFILIATE_LINK_ATTRS.target}
              rel={AFFILIATE_LINK_ATTRS.rel}
              aria-label="Abrir oferta da Roçadeira Lateral 4 em 1 52cc The Black Tools no Mercado Livre"
              onClick={() => handleAffiliateClick('tbt-52cc-hero-photo')}
              className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
            >
              <ProductPhotoFrame
                image={product.image}
                productName={product.confirmedDisplayName}
                priority
              />
            </a>
            {product.image?.sourceNote && (
              <p className="mt-2 text-xs leading-relaxed text-[#3D3A34]">
                {product.image.sourceNote}
              </p>
            )}
          </div>
        </header>

        {/* BLOCO 2 — CONCLUSÃO EDITORIAL (logo abaixo da Hero) */}
        <section
          aria-labelledby="tbt-conclusion-heading"
          className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2.5"
        >
          <h2
            id="tbt-conclusion-heading"
            className="font-display text-lg font-bold text-[#1E4D2B]"
          >
            Conclusão editorial
          </h2>
          <p className="text-base leading-[1.6] text-[#1C1B18]">
            Para quem precisa cobrir roçada lateral, acabamento e tarefas multifuncionais em chácara
            na faixa de R$ 581,90, a The Black Tools 52cc 4 em 1 disputa espaço direto com kits
            equivalentes de entrada. O recorte técnico gira em torno da rotação nominal declarada de
            9.500 RPM e do reservatório de 1200ml, exigindo conferência do kit de ponteiras e da
            assistência antes da compra — sem simular testes presenciais.
          </p>
        </section>

        {/* FICHA TÉCNICA DECLARADA */}
        <section aria-labelledby="tbt-specs-heading" className="space-y-4">
          <h2
            id="tbt-specs-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
          >
            Ficha técnica declarada no anúncio
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {DECLARED_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-1.5"
              >
                <p className="text-[14px] sm:text-[15px] font-medium text-[#3D3A34]">
                  {spec.label}
                </p>
                <p className="font-display text-[19px] sm:text-[20px] font-bold text-[#1E4D2B] tabular-nums leading-snug">
                  {spec.value}
                </p>
                <p className="text-sm leading-[1.55] text-[#3D3A34]">{spec.support}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BLOCO 3 — O QUE ESTÁ E NÃO ESTÁ PRESENTE NO ANÚNCIO */}
        <section aria-labelledby="tbt-audit-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="tbt-audit-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              O que está e não está presente no anúncio do Mercado Livre
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Leitura objetiva do que aparece confirmado na ficha principal e do que exige
              conferência antes de concluir o pedido.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                <span>Presente na ficha e tabela</span>
              </h3>
              <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {AD_PRESENT_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#C85A17] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#C85A17]" aria-hidden="true" />
                <span>Ausente ou a confirmar antes da compra</span>
              </h3>
              <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {AD_MISSING_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* BLOCO 4 — PRÓS, CONTRAS E LINKS INTERNOS CRUZADOS */}
        <section aria-labelledby="tbt-pros-cons-heading" className="space-y-5">
          <h2
            id="tbt-pros-cons-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
          >
            Prós e contras objetivos
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E4D2B] flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                <span>Pontos a favor</span>
              </h3>
              <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {PROS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-bold text-[#C85A17] flex items-center gap-2">
                <XCircle className="h-5 w-5 shrink-0 text-[#C85A17]" aria-hidden="true" />
                <span>Pontos de atenção</span>
              </h3>
              <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
                {CONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-1">
            <a
              href={offerItem.url}
              target={AFFILIATE_LINK_ATTRS.target}
              rel={AFFILIATE_LINK_ATTRS.rel}
              onClick={() => handleAffiliateClick('tbt-52cc-mid-cta')}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 sm:px-6 py-3 text-center text-[15px] sm:text-base font-bold text-white shadow-sm transition-transform duration-150 hover:bg-[#A64810] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
            >
              <span>
                Conferir anúncio da The Black Tools 52cc —{' '}
                <span className="whitespace-nowrap">{priceLabel}</span>
              </span>
              <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* LINKS INTERNOS CRUZADOS OBRIGATÓRIOS */}
        <section aria-labelledby="tbt-related-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="tbt-related-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Comparativo direto com alternativas do catálogo
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Compare com a opção mais barata em 52cc, modelos de maior cilindrada declarada, linha
              semi-profissional e pulverizador complementar da mesma marca.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CROSS_LINKS.map((link) => {
              const linkedImage = getUniqueProductByOfferId(link.offerId)?.image;
              return (
                <div
                  key={link.title}
                  className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    {linkedImage && (
                      <div className="max-w-[180px] mb-1">
                        <ProductPhotoFrame image={linkedImage} productName={link.title} compact />
                      </div>
                    )}
                    <p className="text-[14px] font-bold text-[#C85A17] tabular-nums">{link.price}</p>
                    <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                      {link.title}
                    </h3>
                    <p className="text-base sm:text-[15px] leading-[1.6] text-[#3D3A34]">
                      {link.reason}
                    </p>
                  </div>
                <div className="space-y-2">
                  <a
                    href={link.internalPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.internalPath);
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] px-4 py-2.5 text-center text-sm font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
                  >
                    <span>{link.internalLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={link.offerUrl}
                    target={AFFILIATE_LINK_ATTRS.target}
                    rel={AFFILIATE_LINK_ATTRS.rel}
                    onClick={() =>
                      handleAffiliateClick('tbt-52cc-cross-offer', link.offerId, link.offerUrl)
                    }
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] px-4 py-2 text-center text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#C85A17] hover:text-[#C85A17] no-underline"
                  >
                    <span>Ver oferta no Mercado Livre</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-1 text-sm">
            <a
              href="/comparativo-equipamentos-rurais/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/comparativo-equipamentos-rurais/');
              }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#1E4D2B] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm hover:bg-[#15381F] no-underline"
            >
              <span>Ver matriz comparativa rural</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/manutencao/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/manutencao/');
              }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#D6CFC2] bg-white px-5 py-3 text-base sm:text-sm font-bold text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
            >
              <span>Voltar ao pilar Manutenção</span>
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="tbt-faq-heading" className="space-y-4">
          <h2
            id="tbt-faq-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
          >
            Perguntas frequentes
          </h2>
          <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
            {THE_BLACK_TOOLS_52CC_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="p-5 sm:p-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left font-display text-base sm:text-lg font-bold text-[#1C1B18] min-h-[44px]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-base leading-[1.6] text-[#3D3A34]">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* NAVEGAÇÃO + ASSINATURA DISCRETA + BLOCO 5 TRANSPARÊNCIA */}
        <div className="border-t border-[#D6CFC2] pt-6 space-y-4">
          <nav
            aria-label="Caminho de navegação"
            className="flex flex-wrap items-center gap-1.5 text-sm text-[#3D3A34]"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
            >
              Início
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/manutencao/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/manutencao/');
              }}
              className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
            >
              Manutenção
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1C1B18]">The Black Tools 52cc 4 em 1</span>
          </nav>

          <AuthorByline
            updatedAtBr="20/12/2026"
            onNavigate={onNavigate}
            extraLabel="Roçadeiras a Gasolina"
            hideDates
          />
        </div>

        <AffiliateDisclosure
          onNavigate={onNavigate}
          compact
          confirmedDateBr="20/12/2026"
        />
      </article>

      <StickyMobileCta
        visible={showStickyCta}
        shortTitle="The Black Tools 52cc 4 em 1"
        priceLabel={priceLabel}
        offerItem={offerItem}
        pagePath={THE_BLACK_TOOLS_52CC_PATH}
      />

      <ExitIntentPopup
        productName={product.confirmedDisplayName}
        priceLabel={priceLabel}
        collectedAtBr={product.priceInfo?.collectedAtBr}
        image={product.image}
        offerItem={offerItem}
        pagePath={THE_BLACK_TOOLS_52CC_PATH}
      />
    </>
  );
}
