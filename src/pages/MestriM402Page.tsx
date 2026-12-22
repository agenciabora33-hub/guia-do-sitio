import { LandingProductTemplate, type LandingFaqItem, type LandingSpecItem } from '../components/LandingProductTemplate';
import type { NeutralEquipmentCardItem } from '../components/NeutralOtherEquipmentSection';
import { getUniqueProductByOfferId } from '../data/catalog';
import { getAffiliateItemById } from '../utils/links';
import { MESTRI_M402_PATH, NAKASAKI_78CC_PATH, THE_BLACK_TOOLS_52CC_PATH } from '../utils/routing';

interface MestriM402PageProps {
  onNavigate: (path: string) => void;
}

export const MESTRI_M402_OFFER_ID = 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402';

export const MESTRI_M402_FAQS: LandingFaqItem[] = [
  {
    question: 'Qual o preço de referência da Roçadeira Mestri M-402 52cc 4 em 1?',
    answer:
      'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 515,04. Valores, frete e parcelamento podem mudar conforme região, estoque e condições do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da Mestri M-402 antes de finalizar a compra?',
    answer:
      'Confirme a lista exata de todas as ponteiras e acessórios incluídos no kit 4 em 1, o peso total montado, a proporção de mistura gasolina/óleo 2T indicada no manual, a disponibilidade de assistência técnica local e a identificação exata na caixa (a foto exibida no anúncio traz a inscrição MT402 e 2,8 kW).',
  },
  {
    question: 'Para qual rotina de manutenção a Mestri M-402 52cc 4 em 1 é declarada?',
    answer:
      'O anúncio posiciona a Mestri M-402 52cc 4 em 1 para tarefas variadas em chácaras e sítios, como roçada lateral, acabamento de bordas e limpeza de áreas mistas com um conjunto multifuncional.',
  },
  {
    question: 'O Guia do Sítio realizou testes físicos com a Mestri M-402?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia nas especificações declaradas no anúncio principal, imagem oficial e nos pontos práticos que exigem conferência antes do primeiro corte.',
  },
];

const DECLARED_SPECS: LandingSpecItem[] = [
  {
    label: 'Cilindrada declarada',
    value: '52cc',
    support: 'Porte voltado a áreas mistas e acabamento em chácara ou sítio.',
  },
  {
    label: 'Configuração',
    value: 'Lateral 4 em 1',
    support: 'Proposta multifuncional para roçada lateral e manutenção de bordas.',
  },
  {
    label: 'Capacidade do tanque',
    value: '1.200 ml',
    support: 'Capacidade de reservatório declarada na ficha principal do anúncio.',
  },
  {
    label: 'Potência declarada',
    value: '1.450 W',
    support: 'Conferir etiqueta no recebimento (arte da caixa na foto exibe MT402 / 2,8 kW).',
  },
];

const FIT_POINTS = [
  'Configuração lateral 4 em 1 declarada para áreas mistas, bordas e manutenção de chácara.',
  'Tanque com capacidade declarada de 1.200 ml.',
  'Referência visual na foto oficial exibindo lâmina de 3 pontas, carretel, dosador, chaves e cinta.',
];

const ATTENTION_POINTS = [
  'Divergência visual entre o título (M-402 / 1.450 W) e a inscrição da caixa na foto (MT402 / 2,8 kW).',
  'Necessidade de confirmar por escrito a lista exata de ponteiras incluídas no kit 4 em 1.',
  'Checar disponibilidade de peças de acoplamento, assistência técnica e manual oficial antes do uso.',
];

const AD_PRESENT_ITEMS = [
  'Cilindrada declarada de 52cc no título e ficha principal.',
  'Configuração lateral 4 em 1 anunciada para tarefas mistas.',
  'Tanque com capacidade declarada de 1.200 ml.',
  'Potência declarada de 1.450 W no título da oferta.',
  'Referência visual de acessórios na foto oficial (lâmina 3 pontas, carretel, dosador, chaves e cinta).',
  'Oferta vinculada ao valor verificado de R$ 515,04 em 20/12/2026.',
];

const AD_MISSING_ITEMS = [
  'Lista textual exata de cada ponteira e acessório incluído no kit 4 em 1.',
  'Peso total montado com haste e acessório acoplado.',
  'Proporção exata de mistura gasolina/óleo 2T informada no manual.',
  'Disponibilidade de assistência técnica local e peças de reposição.',
  'Conferência da divergência visual entre título (M-402 / 1.450 W) e caixa ilustrada (MT402 / 2,8 kW).',
];

const RECEIPT_CHECKLIST = [
  'Compare o código do modelo e a potência gravados na caixa e na plaqueta do motor com os dados do anúncio.',
  'Confira todas as ponteiras, lâminas, carretel, cinta, dosador e ferramentas incluídas na embalagem.',
  'Teste o travamento dos engates da haste bipartida e inspecione a proteção de corte antes de ligar.',
  'Guarde nota fiscal, manual e caixa original para eventuais solicitações de garantia ou devolução.',
];

export function MestriM402Page({ onNavigate }: MestriM402PageProps) {
  const product = getUniqueProductByOfferId(MESTRI_M402_OFFER_ID)!;
  const offerItem = getAffiliateItemById(MESTRI_M402_OFFER_ID)!;

  const otherEquipment: NeutralEquipmentCardItem[] = [
    {
      id: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
      name: 'Roçadeira Lateral 4 em 1 52cc The Black Tools',
      purpose: 'Equipamento lateral multifuncional 4 em 1 para manutenção de chácaras e áreas verdes.',
      image: getUniqueProductByOfferId('rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools')?.image,
      articlePath: THE_BLACK_TOOLS_52CC_PATH,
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
      purpose: 'Conjunto com motor 2T e ponteira de motopoda para poda aérea e roçada.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda')?.image,
      articlePath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    },
    {
      id: 'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri',
      name: 'Motosserra 52cc Mestri',
      purpose: 'Ferramenta dedicada ao corte de troncos, galhos grossos e preparo de lenha.',
      image: getUniqueProductByOfferId('motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri')?.image,
      offerItem: getAffiliateItemById('motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri'),
    },
  ];

  return (
    <LandingProductTemplate
      product={product}
      offerItem={offerItem}
      pagePath={MESTRI_M402_PATH}
      guidePath="/guias/rocadeiras-a-gasolina/"
      shortTitle="Mestri M-402 52cc 4 em 1"
      h1="Roçadeira Mestri M-402 52cc 4 em 1: ficha técnica e análise do anúncio"
      collectedAtBr="20/12/2026"
      summaryText="A Mestri M-402 52cc 4 em 1 é anunciada como um equipamento lateral multifuncional com tanque de 1.200 ml para manutenção de bordas e áreas mistas em chácara ou sítio. Antes da compra, confirme a lista textual completa de ponteiras, o peso montado e a divergência visual entre título (M-402 / 1.450 W) e caixa ilustrada na foto (MT402 / 2,8 kW)."
      specs={DECLARED_SPECS}
      fitPoints={FIT_POINTS}
      attentionPoints={ATTENTION_POINTS}
      adPresentItems={AD_PRESENT_ITEMS}
      adMissingItems={AD_MISSING_ITEMS}
      receiptChecklist={RECEIPT_CHECKLIST}
      faqs={MESTRI_M402_FAQS}
      otherEquipment={otherEquipment}
      onNavigate={onNavigate}
    />
  );
}
