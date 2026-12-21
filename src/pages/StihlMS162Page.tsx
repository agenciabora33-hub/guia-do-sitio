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
import { STIHL_MS_162_PATH } from '../utils/routing';
import { trackOutboundAffiliateClick } from '../utils/tracking';

interface StihlMS162PageProps {
  onNavigate: (path: string) => void;
}

export const STIHL_MS_162_OFFER_ID = 'motosserra-gasolina-stihl-ms-162';

export const STIHL_MS_162_FAQS = [
  {
    question: 'Qual o preço de referência da Motosserra Stihl MS 162 a gasolina?',
    answer:
      'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 1.299,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da Stihl MS 162 antes de finalizar a compra?',
    answer:
      'Confirme o tamanho exato do sabre e o passo da corrente incluídos no kit, a potência nominal em kW/cv, o peso seco, se a versão enviada corresponde à MS 162 padrão ou à MS 162 C (inscrição exibida na foto oficial), além do histórico público do vendedor e das condições de frete e parcelamento.',
  },
  {
    question: 'Quando vale escolher a Stihl MS 162 frente a modelos mais baratos?',
    answer:
      'A Stihl MS 162 faz sentido para quem prioriza marca consolidada, previsibilidade de assistência técnica e valor de revenda no corte de lenha e poda em pequenas propriedades. Se o foco for menor investimento inicial, vale comparar a Husqvarna 120 (R$ 925,00), a Toyama TCS58H (R$ 642,00) ou a Mestri 52cc (R$ 422,72).',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a Stihl MS 162?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia na identificação do modelo na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
  },
];

const DECLARED_SPECS = [
  {
    label: 'Marca e modelo',
    value: 'Stihl MS 162',
    support: 'Linha consolidada para corte de lenha, poda e manutenção em pequenas propriedades.',
  },
  {
    label: 'Alimentação',
    value: 'A gasolina',
    support: 'Autonomia de campo sem depender de tomada elétrica ou bateria.',
  },
  {
    label: 'Categoria',
    value: 'Motosserra',
    support: 'Uso indicado para manutenção residencial/rural, lenha e galhos.',
  },
  {
    label: 'Preço de referência',
    value: 'R$ 1.299,90',
    support: 'Confirmar frete, parcelamento e versão exata do sabre no anúncio.',
  },
];

const AD_PRESENT_ITEMS = [
  'Identificação clara do modelo Stihl MS 162.',
  'Alimentação a gasolina informada na ficha principal.',
  'Oferta vinculada ao valor de referência de R$ 1.299,90.',
  'Imagem oficial do anúncio (exibe motosserra laranja/branca com sabre Stihl Light e inscrição MS 162 C na lateral — confirmar no anúncio qual versão exata é enviada).',
];

const AD_MISSING_ITEMS = [
  'Tamanho exato do sabre e passo da corrente incluídos no kit.',
  'Potência nominal declarada em kW ou cv.',
  'Peso seco informado na ficha técnica do anúncio.',
  'Histórico público de reclamações específicas do vendedor.',
  'Condições vigentes de frete e parcelamento para sua região.',
];

const PROS = [
  'Força de marca consolidada e ampla rede de suporte e assistência Stihl.',
  'Ótima opção de catálogo para manutenção residencial/rural, poda e corte de lenha.',
  'Clique direto para conferir a oferta atual e confirmar os itens do kit no Mercado Livre.',
];

const CONS = [
  'Valor (R$ 1.299,90) superior ao de alternativas de entrada como a Mestri 52cc e a Toyama TCS58H.',
  'Exigência de conferir tamanho de sabre, passo da corrente e itens inclusos antes de fechar o pedido.',
];

const CROSS_LINKS = [
  {
    title: 'Motosserra Husqvarna 120 35cc Sabre 14 Pol',
    price: 'R$ 925,00',
    reason: 'Concorrente direta de marca tradicional por menor valor na tabela.',
    internalPath: '/guias/motosserras-a-gasolina/',
    internalLabel: 'Ver no guia de Motosserras',
    offerUrl: 'https://meli.la/1gnddoo',
    offerId: 'motosserra-husqvarna-120-35cc-gasolina-sabre-14pol',
  },
  {
    title: 'Motosserra Toyama TCS58H-18SNB',
    price: 'R$ 642,00',
    reason: 'Alternativa intermediária com sabre maior para toras médias no sítio.',
    internalPath: '/guias/motosserras-a-gasolina/',
    internalLabel: 'Comparar no guia de Motosserras',
    offerUrl: 'https://meli.la/17p1ScW',
    offerId: 'motosserra-toyama-tcs58h-18snb-gasolina-branco',
  },
  {
    title: 'Motosserra 52cc 20 Pol Mestri',
    price: 'R$ 422,72',
    reason: 'Entrada econômica para quem prioriza menor ticket inicial em 52cc.',
    internalPath: '/guias/motosserras-a-gasolina/',
    internalLabel: 'Ver no guia de Motosserras',
    offerUrl: 'https://meli.la/1SXEWks',
    offerId: 'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri',
  },
  {
    title: 'Motosserra Husqvarna 61 61,5cc 3,9HP',
    price: 'R$ 3.069,00',
    reason: 'Opção voltada a uso profissional pesado em toras espessas e madeira dura.',
    internalPath: '/guias/motosserras-a-gasolina/',
    internalLabel: 'Comparar no guia de Motosserras',
    offerUrl: 'https://meli.la/2vLJw4g',
    offerId: 'motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol',
  },
];

export function StihlMS162Page({ onNavigate }: StihlMS162PageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const product = getUniqueProductByOfferId(STIHL_MS_162_OFFER_ID)!;
  const offerItem = getAffiliateItemById(STIHL_MS_162_OFFER_ID)!;
  const priceLabel = product.priceInfo?.formattedRange ?? 'R$ 1.299,90';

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
      pagePath: STIHL_MS_162_PATH,
      itemId,
      itemType: 'product',
      category: 'motosserras-gasolina',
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
              Motosserras a Gasolina
            </span>

            <h1 className="font-display text-[clamp(1.75rem,6.5vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-[#1C1B18]">
              <a
                href={offerItem.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() => handleAffiliateClick('stihl-ms162-hero-title')}
                className="text-[#1C1B18] no-underline hover:text-[#1E4D2B] hover:underline focus-visible:underline underline-offset-4 transition-colors"
              >
                Motosserra Stihl MS 162 a gasolina vale a pena para sítio e chácara?
              </a>
            </h1>

            <div className="pt-1">
              <a
                href={offerItem.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() => handleAffiliateClick('stihl-ms162-hero-cta')}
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
              aria-label="Abrir oferta da Motosserra a Gasolina Stihl MS 162 no Mercado Livre"
              onClick={() => handleAffiliateClick('stihl-ms162-hero-photo')}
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
          aria-labelledby="stihl-conclusion-heading"
          className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2.5"
        >
          <h2
            id="stihl-conclusion-heading"
            className="font-display text-lg font-bold text-[#1E4D2B]"
          >
            Conclusão editorial
          </h2>
          <p className="text-base leading-[1.6] text-[#1C1B18]">
            A Stihl MS 162 (R$ 1.299,90) é a escolha natural para quem prioriza marca consolidada,
            previsibilidade de assistência e revenda em vez do menor ticket possível para corte de
            lenha e poda em pequenas propriedades. Frente a modelos de entrada bem mais baratos ou a
            opções de maior cilindrada na mesma tabela, o foco aqui é confiabilidade de catálogo —
            sem simular testes presenciais.
          </p>
        </section>

        {/* FICHA TÉCNICA DECLARADA */}
        <section aria-labelledby="stihl-specs-heading" className="space-y-4">
          <h2
            id="stihl-specs-heading"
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
        <section aria-labelledby="stihl-audit-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="stihl-audit-heading"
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
        <section aria-labelledby="stihl-pros-cons-heading" className="space-y-5">
          <h2
            id="stihl-pros-cons-heading"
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
              onClick={() => handleAffiliateClick('stihl-ms162-mid-cta')}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 sm:px-6 py-3 text-center text-[15px] sm:text-base font-bold text-white shadow-sm transition-transform duration-150 hover:bg-[#A64810] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
            >
              <span>
                Conferir anúncio da Stihl MS 162 —{' '}
                <span className="whitespace-nowrap">{priceLabel}</span>
              </span>
              <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* LINKS INTERNOS CRUZADOS OBRIGATÓRIOS */}
        <section aria-labelledby="stihl-related-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="stihl-related-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Comparativo direto com alternativas do catálogo
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Compare com a concorrente tradicional Husqvarna 120, opções econômicas e intermediárias
              e uma motosserra profissional de maior cilindrada.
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
                      handleAffiliateClick('stihl-ms162-cross-offer', link.offerId, link.offerUrl)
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
        <section aria-labelledby="stihl-faq-heading" className="space-y-4">
          <h2
            id="stihl-faq-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
          >
            Perguntas frequentes
          </h2>
          <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
            {STIHL_MS_162_FAQS.map((faq, idx) => {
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
            <span className="font-bold text-[#1C1B18]">Stihl MS 162</span>
          </nav>

          <AuthorByline
            updatedAtBr="20/12/2026"
            onNavigate={onNavigate}
            extraLabel="Motosserras a Gasolina"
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
        shortTitle="Stihl MS 162"
        priceLabel={priceLabel}
        offerItem={offerItem}
        pagePath={STIHL_MS_162_PATH}
      />

      <ExitIntentPopup
        productName={product.confirmedDisplayName}
        priceLabel={priceLabel}
        collectedAtBr={product.priceInfo?.collectedAtBr}
        image={product.image}
        offerItem={offerItem}
        pagePath={STIHL_MS_162_PATH}
      />
    </>
  );
}
