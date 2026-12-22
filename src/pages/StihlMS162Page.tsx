import { LandingProductTemplate, type LandingFaqItem, type LandingSpecItem } from '../components/LandingProductTemplate';
import type { NeutralEquipmentCardItem } from '../components/NeutralOtherEquipmentSection';
import { getUniqueProductByOfferId } from '../data/catalog';
import { getAffiliateItemById } from '../utils/links';
import { STIHL_MS_162_PATH } from '../utils/routing';

interface StihlMS162PageProps {
  onNavigate: (path: string) => void;
}

export const STIHL_MS_162_OFFER_ID = 'motosserra-gasolina-stihl-ms-162';

export const STIHL_MS_162_FAQS: LandingFaqItem[] = [
  {
    question: 'Qual o preço de referência da Motosserra Stihl MS 162 a gasolina?',
    answer:
      'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 1.299,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da Stihl MS 162 antes de finalizar a compra?',
    answer:
      'Confirme o tamanho exato do sabre e o passo da corrente incluídos no kit, a potência nominal em kW/cv, o peso seco, se a versão enviada corresponde à MS 162 padrão ou à MS 162 C (inscrição exibida na foto oficial), além do histórico público do vendedor e das condições de frete e parcelamento.',
  },
  {
    question: 'Para quais tarefas a Motosserra Stihl MS 162 é voltada?',
    answer:
      'A linha MS 162 da Stihl é voltada a corte de lenha, poda de galhos e manutenção residencial ou rural em pequenas propriedades, utilizando motor a gasolina para autonomia fora da rede elétrica.',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a Stihl MS 162?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia na identificação do modelo na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
  },
];

const DECLARED_SPECS: LandingSpecItem[] = [
  {
    label: 'Marca e modelo',
    value: 'Stihl MS 162',
    support: 'Equipamento voltado a corte de lenha, poda e manutenção em pequenas propriedades.',
  },
  {
    label: 'Alimentação',
    value: 'A gasolina',
    support: 'Autonomia de campo sem depender de tomada elétrica ou bateria.',
  },
  {
    label: 'Categoria',
    value: 'Motosserra',
    support: 'Uso indicado para manutenção rural, manejo de lenha e poda de galhos.',
  },
  {
    label: 'Valor verificado',
    value: 'R$ 1.299,90',
    support: 'Conferido em 20/12/2026; confirme frete, parcelamento e versão exata do sabre.',
  },
];

const FIT_POINTS = [
  'Identificação clara de marca e modelo consolidado no título e na ficha principal.',
  'Alimentação a gasolina para uso em áreas sem ponto de energia próximo.',
  'Aplicação direta em corte de lenha, poda e manutenção de pequenas propriedades.',
];

const ATTENTION_POINTS = [
  'Alerta visual: a foto oficial exibe a inscrição MS 162 C na lateral; confirme se o anúncio envia a versão padrão ou C.',
  'Tamanho exato do sabre, passo da corrente, potência em kW/cv e peso seco precisam ser confirmados no anúncio.',
  'Lembrete legal: no Brasil, motosserras exigem registro/porte de licença junto ao IBAMA para uso regular.',
];

const AD_PRESENT_ITEMS = [
  'Identificação clara do modelo Stihl MS 162.',
  'Alimentação a gasolina informada na ficha principal.',
  'Oferta vinculada ao valor verificado de R$ 1.299,90 em 20/12/2026.',
  'Imagem oficial exibindo motosserra com sabre Stihl Light e inscrição MS 162 C na lateral.',
];

const AD_MISSING_ITEMS = [
  'Tamanho exato do sabre e passo da corrente incluídos no kit.',
  'Potência nominal declarada em kW ou cv.',
  'Peso seco informado na ficha técnica do anúncio.',
  'Confirmação textual da versão exata enviada (MS 162 vs. MS 162 C).',
  'Histórico público detalhado de avaliações do vendedor específico.',
];

const RECEIPT_CHECKLIST = [
  'Confirme se a versão gravada na carcaça corresponde à descrita no anúncio (MS 162 ou MS 162 C).',
  'Verifique o comprimento do sabre, a corrente, a capa protetora e o manual oficial do fabricante.',
  'Confira o funcionamento da trava do freio de corrente e a vedação das tampas de combustível e óleo de corrente.',
  'Guarde nota fiscal e documentação para registro aplicável, garantia e eventual suporte técnico.',
];

export function StihlMS162Page({ onNavigate }: StihlMS162PageProps) {
  const product = getUniqueProductByOfferId(STIHL_MS_162_OFFER_ID)!;
  const offerItem = getAffiliateItemById(STIHL_MS_162_OFFER_ID)!;

  const otherEquipment: NeutralEquipmentCardItem[] = [
    {
      id: 'motosserra-husqvarna-120-35cc-gasolina-sabre-14pol',
      name: 'Motosserra Husqvarna 120 35cc Sabre 14 Pol',
      purpose: 'Motosserra a gasolina com sabre de 14 polegadas para poda e lenha em pequenas áreas.',
      image: getUniqueProductByOfferId('motosserra-husqvarna-120-35cc-gasolina-sabre-14pol')?.image,
      offerItem: getAffiliateItemById('motosserra-husqvarna-120-35cc-gasolina-sabre-14pol'),
    },
    {
      id: 'motosserra-toyama-tcs58h-18snb-gasolina-branco',
      name: 'Motosserra Toyama TCS58H-18SNB',
      purpose: 'Equipamento a gasolina voltado a corte de toras médias e rotina rural.',
      image: getUniqueProductByOfferId('motosserra-toyama-tcs58h-18snb-gasolina-branco')?.image,
      offerItem: getAffiliateItemById('motosserra-toyama-tcs58h-18snb-gasolina-branco'),
    },
    {
      id: 'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri',
      name: 'Motosserra 52cc 20 Pol Mestri',
      purpose: 'Motosserra a gasolina com sabre de 20 polegadas para manejo de troncos e lenha.',
      image: getUniqueProductByOfferId('motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri')?.image,
      offerItem: getAffiliateItemById('motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri'),
    },
    {
      id: 'motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol',
      name: 'Motosserra Husqvarna 61 61,5cc 3,9HP',
      purpose: 'Motosserra de 61,5cc com sabre de 18 polegadas voltada a uso intenso em madeira densa.',
      image: getUniqueProductByOfferId('motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol')?.image,
      offerItem: getAffiliateItemById('motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol'),
    },
  ];

  return (
    <LandingProductTemplate
      product={product}
      offerItem={offerItem}
      pagePath={STIHL_MS_162_PATH}
      guidePath="/guias/motosserras-a-gasolina/"
      shortTitle="Stihl MS 162"
      h1="Motosserra Stihl MS 162 a gasolina: ficha técnica e análise do anúncio"
      collectedAtBr="20/12/2026"
      summaryText="A Motosserra Stihl MS 162 a gasolina é voltada a corte de lenha, poda de galhos e manutenção em pequenas propriedades. Antes de finalizar a compra, confirme no anúncio o tamanho exato do sabre, o passo da corrente, a potência nominal e se a versão enviada corresponde à MS 162 padrão ou à MS 162 C exibida na foto oficial."
      specs={DECLARED_SPECS}
      fitPoints={FIT_POINTS}
      attentionPoints={ATTENTION_POINTS}
      adPresentItems={AD_PRESENT_ITEMS}
      adMissingItems={AD_MISSING_ITEMS}
      receiptChecklist={RECEIPT_CHECKLIST}
      faqs={STIHL_MS_162_FAQS}
      otherEquipment={otherEquipment}
      onNavigate={onNavigate}
    />
  );
}
