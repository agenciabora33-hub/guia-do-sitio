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
import { MESTRI_M402_PATH, NAKASAKI_78CC_PATH } from '../utils/routing';
import { trackOutboundAffiliateClick } from '../utils/tracking';

interface MestriM402PageProps {
  onNavigate: (path: string) => void;
}

export const MESTRI_M402_OFFER_ID = 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402';

export const MESTRI_M402_FAQS = [
  {
    question: 'Qual o preço de referência da Roçadeira Mestri M-402 52cc 4 em 1?',
    answer:
      'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 515,04. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da Mestri M-402 antes de finalizar a compra?',
    answer:
      'Confirme a lista exata de todas as ponteiras e acessórios incluídos no kit 4 em 1, o peso total montado, a proporção de mistura gasolina/óleo 2T indicada no manual, a disponibilidade de assistência técnica local e a identificação exata na caixa (a foto exibida no anúncio traz a inscrição MT402 e 2,8 kW).',
  },
  {
    question: 'Qual a diferença prática entre a Mestri M-402 52cc e modelos de 75cc–78cc?',
    answer:
      'A Mestri M-402 52cc foca em preço de entrada e versatilidade para roçada lateral e acabamento em chácaras menores. Para mato lenhoso denso e pastagem fechada com uso contínuo, modelos de maior cilindrada declarada como a Nakasaki 78cc ou a Knakasaki 75cc oferecem apelo de torque superior.',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a Mestri M-402?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia nas especificações declaradas no anúncio principal, imagem oficial e nos pontos práticos que exigem conferência antes do primeiro corte.',
  },
];

const DECLARED_SPECS = [
  {
    label: 'Cilindrada declarada',
    value: '52cc',
    support: 'Porte de entrada voltado a áreas mistas e acabamento em chácara.',
  },
  {
    label: 'Configuração',
    value: 'Lateral 4 em 1',
    support: 'Proposta multifuncional para roçada lateral e manutenção de bordas.',
  },
  {
    label: 'Capacidade do tanque',
    value: '1.200 ml',
    support: 'Tanque amplo declarado para intervalos maiores entre abastecimentos.',
  },
  {
    label: 'Potência declarada',
    value: '1.450 W',
    support: 'Confirmar etiqueta da máquina no recebimento (arte da caixa mostra 2,8 kW).',
  },
];

const AD_PRESENT_ITEMS = [
  'Cilindrada declarada de 52cc no título e ficha principal.',
  'Configuração lateral 4 em 1 anunciada para tarefas mistas.',
  'Tanque com capacidade declarada de 1.200 ml.',
  'Potência declarada de 1.450 W no título da oferta.',
  'Referência visual de acessórios na foto oficial (lâmina 3 pontas, carretel, dosador, chaves e cinta).',
  'Oferta vinculada ao valor de referência de R$ 515,04.',
];

const AD_MISSING_ITEMS = [
  'Lista textual exata de cada ponteira e acessório incluído no kit 4 em 1.',
  'Peso total montado com haste e acessório acoplado.',
  'Proporção exata de mistura gasolina/óleo 2T informada no manual.',
  'Disponibilidade de assistência técnica local e peças de reposição.',
  'Conferência de divergência visual na foto do anúncio (caixa mostra MT402 / 2,8 kW enquanto o título cita M-402 / 1.450 W).',
];

const PROS = [
  'Preço de entrada competitivo (R$ 515,04) para quem busca começar com um único equipamento.',
  'Versatilidade 4 em 1 voltada a áreas mistas, bordas e manutenção de chácara.',
  'Tanque de 1.200 ml declarado para reduzir paradas rápidas de abastecimento.',
];

const CONS = [
  'Necessidade de conferir acoplamentos, lista real de ponteiras e desgaste das peças no uso contínuo.',
  'Menor folga bruta em mato lenhoso denso frente a motores maiores (75cc–78cc).',
];

const CROSS_LINKS = [
  {
    title: 'Roçadeira Lateral 4 em 1 52cc The Black Tools',
    price: 'R$ 581,90',
    reason: 'Para comparar acabamento e especificação dentro da mesma faixa de 52cc.',
    internalPath: '/guias/rocadeiras-a-gasolina/',
    internalLabel: 'Ver no guia de Roçadeiras',
    offerUrl: 'https://meli.la/1EfJTwo',
    offerId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
  },
  {
    title: 'Roçadeira Nakasaki 2T 78cc 3,8HP',
    price: 'R$ 567,30',
    reason: 'Para foco em potência bruta na derrubada de mato alto e capoeira densa.',
    internalPath: NAKASAKI_78CC_PATH,
    internalLabel: 'Ver análise da Nakasaki 78cc',
    offerUrl: 'https://meli.la/2CoFDy9',
    offerId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
  },
  {
    title: 'Roçadeira Knakasaki 75cc + Motopoda',
    price: 'R$ 620,30',
    reason: 'Alternativa de alta cilindrada declarada com ponteira de poda aérea.',
    internalPath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    internalLabel: 'Comparar com a Knakasaki 75cc',
    offerUrl: 'https://meli.la/258fLDV',
    offerId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
  },
  {
    title: 'Motosserra 52cc Mestri',
    price: 'R$ 422,72',
    reason: 'Para corte dedicado de troncos, galhos grossos e preparo de lenha.',
    internalPath: '/guias/motosserras-a-gasolina/',
    internalLabel: 'Ver no guia de Motosserras',
    offerUrl: 'https://meli.la/1SXEWks',
    offerId: 'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri',
  },
];

export function MestriM402Page({ onNavigate }: MestriM402PageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const product = getUniqueProductByOfferId(MESTRI_M402_OFFER_ID)!;
  const offerItem = getAffiliateItemById(MESTRI_M402_OFFER_ID)!;
  const priceLabel = product.priceInfo?.formattedRange ?? 'R$ 515,04';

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
      pagePath: MESTRI_M402_PATH,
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
                onClick={() => handleAffiliateClick('mestri-m402-hero-title')}
                className="text-[#1C1B18] no-underline hover:text-[#1E4D2B] hover:underline focus-visible:underline underline-offset-4 transition-colors"
              >
                Roçadeira Mestri M-402 52cc 4 em 1 vale a pena para sítio e chácara?
              </a>
            </h1>

            <div className="pt-1">
              <a
                href={offerItem.url}
                target={AFFILIATE_LINK_ATTRS.target}
                rel={AFFILIATE_LINK_ATTRS.rel}
                onClick={() => handleAffiliateClick('mestri-m402-hero-cta')}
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
              aria-label="Abrir oferta da Roçadeira Mestri M-402 52cc 4 em 1 no Mercado Livre"
              onClick={() => handleAffiliateClick('mestri-m402-hero-photo')}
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
          aria-labelledby="mestri-conclusion-heading"
          className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2.5"
        >
          <h2
            id="mestri-conclusion-heading"
            className="font-display text-lg font-bold text-[#1E4D2B]"
          >
            Conclusão editorial
          </h2>
          <p className="text-base leading-[1.6] text-[#1C1B18]">
            Para quem busca um único equipamento multifuncional na faixa de R$ 515,04 para roçada
            lateral, acabamento de bordas e tarefas mistas em chácara, a Mestri M-402 52cc 4 em 1
            entrega versatilidade de entrada sem exigir compra separada de imediato. O ponto de
            atenção de qualquer conjunto 4 em 1 é o compromisso mecânico e ergonômico frente a
            máquinas dedicadas de maior cilindrada — sem simular testes presenciais.
          </p>
        </section>

        {/* FICHA TÉCNICA DECLARADA */}
        <section aria-labelledby="mestri-specs-heading" className="space-y-4">
          <h2
            id="mestri-specs-heading"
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
        <section aria-labelledby="mestri-audit-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="mestri-audit-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              O que está e não está presente no anúncio do Mercado Livre
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Leitura objetiva do que aparece confirmado na página da oferta e do que exige
              conferência antes do primeiro corte.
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
        <section aria-labelledby="mestri-pros-cons-heading" className="space-y-5">
          <h2
            id="mestri-pros-cons-heading"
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
              onClick={() => handleAffiliateClick('mestri-m402-mid-cta')}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 sm:px-6 py-3 text-center text-[15px] sm:text-base font-bold text-white shadow-sm transition-transform duration-150 hover:bg-[#A64810] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
            >
              <span>
                Conferir anúncio da Mestri M-402 —{' '}
                <span className="whitespace-nowrap">{priceLabel}</span>
              </span>
              <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* LINKS INTERNOS CRUZADOS OBRIGATÓRIOS */}
        <section aria-labelledby="mestri-related-heading" className="space-y-4">
          <div className="space-y-1.5">
            <h2
              id="mestri-related-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
            >
              Comparativo direto com alternativas do catálogo
            </h2>
            <p className="text-base leading-[1.6] text-[#3D3A34]">
              Compare acabamento na mesma cilindrada de 52cc, suba para maior potência bruta ou
              separe uma motosserra para corte de troncos.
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
                      handleAffiliateClick('mestri-m402-cross-offer', link.offerId, link.offerUrl)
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
        <section aria-labelledby="mestri-faq-heading" className="space-y-4">
          <h2
            id="mestri-faq-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug"
          >
            Perguntas frequentes
          </h2>
          <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
            {MESTRI_M402_FAQS.map((faq, idx) => {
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
            <span className="font-bold text-[#1C1B18]">Mestri M-402 52cc 4 em 1</span>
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
        shortTitle="Mestri M-402 52cc 4 em 1"
        priceLabel={priceLabel}
        offerItem={offerItem}
        pagePath={MESTRI_M402_PATH}
      />

      <ExitIntentPopup
        productName={product.confirmedDisplayName}
        priceLabel={priceLabel}
        collectedAtBr={product.priceInfo?.collectedAtBr}
        image={product.image}
        offerItem={offerItem}
        pagePath={MESTRI_M402_PATH}
      />
    </>
  );
}
