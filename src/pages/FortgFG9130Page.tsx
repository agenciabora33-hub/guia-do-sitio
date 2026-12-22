import { LandingProductTemplate, type LandingFaqItem, type LandingSpecItem } from '../components/LandingProductTemplate';
import type { NeutralEquipmentCardItem } from '../components/NeutralOtherEquipmentSection';
import { getUniqueProductByOfferId } from '../data/catalog';
import { getAffiliateItemById } from '../utils/links';
import { FORTG_FG9130_PATH, MESTRI_M402_PATH, NAKASAKI_78CC_PATH, THE_BLACK_TOOLS_52CC_PATH } from '../utils/routing';

interface FortgFG9130PageProps {
  onNavigate: (path: string) => void;
}

export const FORTG_FG9130_OFFER_ID =
  'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina';

export const FORTG_FG9130_FAQS: LandingFaqItem[] = [
  {
    question: 'Qual o preço de referência da Roçadeira Fortg FG9130 43cc 2T?',
    answer:
      'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 1.100,09. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da Fortg FG9130 antes de finalizar a compra?',
    answer:
      'Confirme a potência nominal declarada em HP/kW, a lista exata de acessórios de série incluídos (a foto oficial exibe motor laranja FORTG com ponteiras de motopoda, lâmina 3 pontas, aparador de cerca viva e carretel de nylon), o peso montado, o histórico público de avaliações do vendedor específico e as condições vigentes de frete e parcelamento.',
  },
  {
    question: 'Qual o perfil de uso declarado para a linha semi-profissional Fortg FG9130 43cc?',
    answer:
      'O anúncio identifica o modelo FG9130 como equipamento 2 tempos a gasolina de 43cc com posicionamento semi-profissional, voltado a rotinas frequentes de manutenção em chácaras e sítios.',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a Fortg FG9130?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
  },
];

const DECLARED_SPECS: LandingSpecItem[] = [
  {
    label: 'Modelo',
    value: 'FG9130',
    support: 'Identificação declarada na linha de equipamentos Fortg.',
  },
  {
    label: 'Cilindrada declarada',
    value: '43cc',
    support: 'Porte declarado para rotinas de manutenção em chácara e sítio.',
  },
  {
    label: 'Arquitetura do motor',
    value: '2 tempos a gasolina',
    support: 'Exige mistura correta de gasolina e óleo 2T conforme manual do fabricante.',
  },
  {
    label: 'Posicionamento',
    value: 'Semi-profissional',
    support: 'Identificação informada no título do anúncio no Mercado Livre.',
  },
];

const FIT_POINTS = [
  'Posicionamento semi-profissional declarado para a linha FG9130 em rotinas contínuas.',
  'Identificação clara de marca e código do modelo no título e na imagem do anúncio.',
  'Motor 2 tempos a gasolina com acesso direto às condições atuais da oferta no Mercado Livre.',
];

const ATTENTION_POINTS = [
  'Potência nominal em HP ou kW não consta detalhada no recorte textual verificado.',
  'Exigência de confirmar quais acessórios exibidos na foto acompanham efetivamente a versão vendida.',
  'Verificar histórico recente do vendedor e condições de frete para sua região antes de fechar o pedido.',
];

const AD_PRESENT_ITEMS = [
  'Modelo identificado como Fortg FG9130.',
  'Cilindrada declarada de 43cc na ficha principal.',
  'Arquitetura 2 tempos a gasolina.',
  'Posicionamento declarado como semi-profissional.',
  'Oferta vinculada ao valor verificado de R$ 1.100,09 em 20/12/2026.',
  'Imagem oficial do anúncio (exibe motor laranja FORTG com ponteiras de motopoda, lâmina 3 pontas, aparador de cerca viva e carretel de nylon).',
];

const AD_MISSING_ITEMS = [
  'Potência nominal declarada em HP ou kW.',
  'Itens exatos de série incluídos na caixa (lâmina, carretel, cinto, dosador e ponteiras).',
  'Peso total montado com haste e acessório.',
  'Histórico público de avaliações do vendedor específico.',
  'Manual oficial consolidado e condições vigentes de assistência local.',
];

const RECEIPT_CHECKLIST = [
  'Confirme se a etiqueta do equipamento e a embalagem trazem o código FG9130 conforme o anúncio.',
  'Confira cada ponteira, lâmina, carretel, cinto e ferramenta listados na descrição do vendedor.',
  'Inspecione travas das hastes, proteção de lâmina e vedação do tanque antes de preparar o combustível.',
  'Guarde nota fiscal, manual e caixa original para eventuais solicitações de garantia ou devolução.',
];

export function FortgFG9130Page({ onNavigate }: FortgFG9130PageProps) {
  const product = getUniqueProductByOfferId(FORTG_FG9130_OFFER_ID)!;
  const offerItem = getAffiliateItemById(FORTG_FG9130_OFFER_ID)!;

  const otherEquipment: NeutralEquipmentCardItem[] = [
    {
      id: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
      name: 'Roçadeira Nakasaki 2T 78cc 3,8HP',
      purpose: 'Roçadeira lateral a gasolina voltada a mato alto e limpeza pesada de terrenos.',
      image: getUniqueProductByOfferId('rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina')?.image,
      articlePath: NAKASAKI_78CC_PATH,
    },
    {
      id: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
      name: 'Roçadeira Mestri M-402 52cc 4 em 1',
      purpose: 'Equipamento lateral 4 em 1 com tanque de 1.200 ml para áreas mistas e acabamento.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402')?.image,
      articlePath: MESTRI_M402_PATH,
    },
    {
      id: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
      name: 'Roçadeira Knakasaki 75cc + Motopoda',
      purpose: 'Conjunto com motor 2T e ponteira para poda aérea e roçada ao nível do solo.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda')?.image,
      articlePath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    },
    {
      id: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
      name: 'Roçadeira Lateral 4 em 1 52cc The Black Tools',
      purpose: 'Equipamento lateral multifuncional 4 em 1 para manutenção de chácaras.',
      image: getUniqueProductByOfferId('rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools')?.image,
      articlePath: THE_BLACK_TOOLS_52CC_PATH,
    },
  ];

  return (
    <LandingProductTemplate
      product={product}
      offerItem={offerItem}
      pagePath={FORTG_FG9130_PATH}
      guidePath="/guias/rocadeiras-a-gasolina/"
      shortTitle="Fortg FG9130 43cc 2T"
      h1="Roçadeira Fortg FG9130 43cc 2T: ficha técnica e análise do anúncio"
      collectedAtBr="20/12/2026"
      summaryText="A Fortg FG9130 43cc é apresentada como roçadeira 2 tempos a gasolina de posicionamento semi-profissional para rotinas contínuas de manutenção em sítios e chácaras. Antes de finalizar a compra, confirme no anúncio a potência nominal em HP/kW, o peso montado e quais dos acessórios ilustrados na foto acompanham efetivamente a versão adquirida."
      specs={DECLARED_SPECS}
      fitPoints={FIT_POINTS}
      attentionPoints={ATTENTION_POINTS}
      adPresentItems={AD_PRESENT_ITEMS}
      adMissingItems={AD_MISSING_ITEMS}
      receiptChecklist={RECEIPT_CHECKLIST}
      faqs={FORTG_FG9130_FAQS}
      otherEquipment={otherEquipment}
      onNavigate={onNavigate}
    />
  );
}
