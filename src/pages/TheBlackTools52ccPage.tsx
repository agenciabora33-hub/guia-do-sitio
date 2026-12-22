import { LandingProductTemplate, type LandingFaqItem, type LandingSpecItem } from '../components/LandingProductTemplate';
import type { NeutralEquipmentCardItem } from '../components/NeutralOtherEquipmentSection';
import { getUniqueProductByOfferId } from '../data/catalog';
import { getAffiliateItemById } from '../utils/links';
import {
  FORTG_FG9130_PATH,
  MESTRI_M402_PATH,
  NAKASAKI_78CC_PATH,
  THE_BLACK_TOOLS_52CC_PATH,
} from '../utils/routing';

interface TheBlackTools52ccPageProps {
  onNavigate: (path: string) => void;
}

export const THE_BLACK_TOOLS_52CC_OFFER_ID =
  'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools';

export const THE_BLACK_TOOLS_52CC_FAQS: LandingFaqItem[] = [
  {
    question: 'Qual o preço de referência da Roçadeira The Black Tools 52cc 4 em 1?',
    answer:
      'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 581,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da The Black Tools 52cc antes de finalizar a compra?',
    answer:
      'Confirme a relação nominal de cada acessório e lâmina incluídos no kit (a foto oficial exibe lâmina de 3 pontas, lâmina de 2 pontas, serra circular, carretel de nylon, dosador, chaves, cinta e caixa identificada como BR0520 / 1,55 kW), o peso montado, o histórico público de reclamações do lote e as condições vigentes de frete e parcelamento.',
  },
  {
    question: 'Quais dados técnicos aparecem declarados no anúncio da The Black Tools 52cc?',
    answer:
      'Na ficha consultada constam cilindrada de 52cc, configuração lateral 4 em 1, tanque de 1.200 ml e rotação nominal de 9.500 RPM. A imagem da caixa traz ainda a marcação BR0520 e 1,55 kW, que devem ser confirmados no recebimento.',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a The Black Tools 52cc?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos práticos que exigem conferência antes do primeiro uso.',
  },
];

const DECLARED_SPECS: LandingSpecItem[] = [
  {
    label: 'Cilindrada declarada',
    value: '52cc',
    support: 'Porte declarado para roçada lateral e acabamento em chácara.',
  },
  {
    label: 'Configuração',
    value: 'Lateral 4 em 1',
    support: 'Proposta multifuncional para tarefas combinadas no terreno.',
  },
  {
    label: 'Capacidade do tanque',
    value: '1.200 ml',
    support: 'Reservatório declarado na ficha principal do anúncio.',
  },
  {
    label: 'Rotação nominal declarada',
    value: '9.500 RPM',
    support: 'Dado técnico informado pelo vendedor para este modelo.',
  },
];

const FIT_POINTS = [
  'Rotação nominal declarada de 9.500 RPM e tanque de 1.200 ml na ficha principal.',
  'Proposta multifuncional 4 em 1 voltada a roçada lateral, acabamento e tarefas variadas.',
  'Imagem oficial ilustrando diferentes tipos de lâminas, carretel, dosador, chaves e cinta.',
];

const ATTENTION_POINTS = [
  'Potência em HP ou kW não está confirmada na ficha textual (caixa ilustrada indica 1,55 kW).',
  'Confirmar a lista nominal de acessórios e ponteiras incluídos na versão anunciada.',
  'Checar histórico de avaliações do lote e disponibilidade de assistência antes do pedido.',
];

const AD_PRESENT_ITEMS = [
  'Cilindrada declarada de 52cc no título e ficha principal.',
  'Configuração lateral 4 em 1 anunciada para uso multifuncional.',
  'Tanque com capacidade declarada de 1.200 ml.',
  'Rotação nominal declarada de 9.500 RPM.',
  'Menção a acessórios acompanhando o conjunto na página do anúncio.',
  'Oferta vinculada ao valor verificado de R$ 581,90 em 20/12/2026.',
  'Imagem oficial exibindo lâminas de 3 e 2 pontas, serra circular, carretel, dosador, chaves, cinta e caixa marcada BR0520 / 1,55 kW.',
];

const AD_MISSING_ITEMS = [
  'Relação nominal completa de cada acessório e lâmina incluído na caixa.',
  'Potência em HP ou kW confirmada na ficha textual (caixa ilustrada mostra 1,55 kW).',
  'Peso total montado com haste e acessório.',
  'Histórico público de reclamações específicas do lote anunciado.',
  'Manual oficial do fabricante consolidado para esta leitura.',
];

const RECEIPT_CHECKLIST = [
  'Confirme se a caixa e a etiqueta do motor trazem a identificação BR0520 / 1,55 kW ou equivalente do anúncio.',
  'Verifique cada lâmina, serra circular, carretel de nylon, cinta, dosador e conjunto de ferramentas.',
  'Confira o encaixe das travas da haste, a proteção de corte e o estado das mangueiras antes de abastecer.',
  'Guarde nota fiscal, manual e embalagem original até concluir a conferência inicial.',
];

export function TheBlackTools52ccPage({ onNavigate }: TheBlackTools52ccPageProps) {
  const product = getUniqueProductByOfferId(THE_BLACK_TOOLS_52CC_OFFER_ID)!;
  const offerItem = getAffiliateItemById(THE_BLACK_TOOLS_52CC_OFFER_ID)!;

  const otherEquipment: NeutralEquipmentCardItem[] = [
    {
      id: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
      name: 'Roçadeira Mestri M-402 52cc 4 em 1',
      purpose: 'Equipamento lateral 4 em 1 com tanque de 1.200 ml para áreas mistas e acabamento.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402')?.image,
      articlePath: MESTRI_M402_PATH,
    },
    {
      id: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
      name: 'Roçadeira Nakasaki 2T 78cc 3,8HP',
      purpose: 'Roçadeira lateral a gasolina voltada a mato alto e limpeza pesada de terrenos.',
      image: getUniqueProductByOfferId('rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina')?.image,
      articlePath: NAKASAKI_78CC_PATH,
    },
    {
      id: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
      name: 'Roçadeira Knakasaki 75cc + Motopoda',
      purpose: 'Conjunto com motor 2T e ponteira para poda aérea e roçada ao nível do solo.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda')?.image,
      articlePath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    },
    {
      id: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
      name: 'Roçadeira Fortg FG9130 43cc 2T',
      purpose: 'Roçadeira 2T com posicionamento semi-profissional para manutenção frequente.',
      image: getUniqueProductByOfferId('rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina')?.image,
      articlePath: FORTG_FG9130_PATH,
    },
  ];

  return (
    <LandingProductTemplate
      product={product}
      offerItem={offerItem}
      pagePath={THE_BLACK_TOOLS_52CC_PATH}
      guidePath="/guias/rocadeiras-a-gasolina/"
      shortTitle="The Black Tools 52cc 4 em 1"
      h1="Roçadeira The Black Tools 52cc 4 em 1: ficha técnica e análise do anúncio"
      collectedAtBr="20/12/2026"
      summaryText="A The Black Tools 52cc 4 em 1 é anunciada para roçada lateral, acabamento e tarefas multifuncionais em sítios e chácaras, com rotação nominal declarada de 9.500 RPM e reservatório de 1.200 ml. Antes de fechar a compra, confira a relação nominal de acessórios incluídos e valide a etiqueta do modelo na caixa (foto exibe BR0520 / 1,55 kW)."
      specs={DECLARED_SPECS}
      fitPoints={FIT_POINTS}
      attentionPoints={ATTENTION_POINTS}
      adPresentItems={AD_PRESENT_ITEMS}
      adMissingItems={AD_MISSING_ITEMS}
      receiptChecklist={RECEIPT_CHECKLIST}
      faqs={THE_BLACK_TOOLS_52CC_FAQS}
      otherEquipment={otherEquipment}
      onNavigate={onNavigate}
    />
  );
}
