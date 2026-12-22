import { LandingProductTemplate, type LandingFaqItem, type LandingSpecItem } from '../components/LandingProductTemplate';
import type { NeutralEquipmentCardItem } from '../components/NeutralOtherEquipmentSection';
import { getUniqueProductByOfferId } from '../data/catalog';
import { getAffiliateItemById } from '../utils/links';
import { MESTRI_M402_PATH, NAKASAKI_78CC_PATH } from '../utils/routing';

interface Nakasaki78ccPageProps {
  onNavigate: (path: string) => void;
}

export const NAKASAKI_78CC_OFFER_ID = 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina';

export const NAKASAKI_78CC_FAQS: LandingFaqItem[] = [
  {
    question: 'Qual o preço de referência da Roçadeira Nakasaki 2T 78cc 3,8HP?',
    answer:
      'O valor verificado em 20/12/2026 para o anúncio principal no Mercado Livre é de R$ 567,30. Preço, frete e parcelamento podem mudar conforme região, estoque e condições vigentes do vendedor.',
  },
  {
    question: 'O que conferir no anúncio da Nakasaki 78cc antes de finalizar a compra?',
    answer:
      'Confirme a relação exata de lâminas e carretel incluídos no kit, o peso seco montado, o comprimento do eixo/guidão, a disponibilidade de peças de reposição na sua região e as condições vigentes de frete e parcelamento.',
  },
  {
    question: 'Para qual tipo de trabalho a Nakasaki 78cc é indicada segundo o anúncio?',
    answer:
      'A proposta declarada pelo vendedor é voltada a roçada ao nível do solo em mato alto, capoeira densa e limpeza de bordas em sítios e chácaras, utilizando motor 2 tempos a gasolina de 78cc e 3,8 HP declarados.',
  },
  {
    question: 'O Guia do Sítio realizou teste físico de campo na Nakasaki 78cc?',
    answer:
      'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura reúne apenas especificações declaradas no anúncio principal, imagem oficial e checagem objetiva dos itens que precisam ser confirmados antes do primeiro corte.',
  },
];

const DECLARED_SPECS: LandingSpecItem[] = [
  {
    label: 'Cilindrada declarada',
    value: '78cc',
    support: 'Porte declarado para limpeza de mato fechado e capoeira densa.',
  },
  {
    label: 'Potência declarada',
    value: '3,8 HP',
    support: 'Informação declarada no título do anúncio principal.',
  },
  {
    label: 'Arquitetura do motor',
    value: '2 tempos a gasolina',
    support: 'Exige mistura gasolina/óleo 2T conforme manual oficial do equipamento.',
  },
  {
    label: 'Valor verificado',
    value: 'R$ 567,30',
    support: 'Conferido em 20/12/2026; sujeito a alteração por estoque, frete ou parcelamento.',
  },
];

const FIT_POINTS = [
  'Configuração declarada de 78cc e 3,8 HP voltada a limpeza de mato alto e capoeira densa.',
  'Motor 2 tempos a gasolina com autonomia de campo sem depender de rede elétrica.',
  'Acesso direto ao anúncio ativo no Mercado Livre para conferir estoque e condições atuais.',
];

const ATTENTION_POINTS = [
  'Maior exigência física em jornadas longas devido ao porte de um motor 2T de 78cc.',
  'Necessidade de conferir acessórios incluídos, marca estampada na caixa e pós-venda antes do pedido.',
  'Exige uso de mistura correta gasolina/óleo 2T e EPIs completos durante toda a operação.',
];

const AD_PRESENT_ITEMS = [
  'Cilindrada declarada de 78cc no título e ficha principal.',
  'Potência declarada de 3,8HP para limpeza pesada.',
  'Arquitetura 2 tempos a gasolina.',
  'Oferta vinculada ao valor verificado de R$ 567,30 em 20/12/2026.',
  'Imagem oficial do anúncio (alerta visual: a arte exibida traz a identidade LED.TOOLS; confirme marca e série na caixa no recebimento).',
];

const AD_MISSING_ITEMS = [
  'Relação exata de lâminas e carretel inclusos no kit.',
  'Peso seco montado do conjunto.',
  'Comprimento exato do eixo e largura do guidão.',
  'Divergência visual entre o nome Nakasaki no título e a marca LED.TOOLS na foto oficial.',
  'Procedência, manual oficial e oferta de peças de reposição na sua região.',
];

const RECEIPT_CHECKLIST = [
  'Confira se a marca e o modelo gravados na caixa e no motor correspondem ao anúncio comprado.',
  'Verifique lâminas, carretel de nylon, cinta de sustentação, chaves e dosador de mistura antes de abastecer.',
  'Inspecione mangueiras de combustível, gatilho de aceleração, proteção de lâmina e parafusos de fixação.',
  'Guarde nota fiscal, manual e embalagem original até concluir a primeira checagem funcional.',
];

export function Nakasaki78ccPage({ onNavigate }: Nakasaki78ccPageProps) {
  const product = getUniqueProductByOfferId(NAKASAKI_78CC_OFFER_ID)!;
  const offerItem = getAffiliateItemById(NAKASAKI_78CC_OFFER_ID)!;

  const otherEquipment: NeutralEquipmentCardItem[] = [
    {
      id: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
      name: 'Roçadeira Knakasaki 75cc + Motopoda',
      purpose: 'Conjunto com motor 2T e ponteira de motopoda para poda de galhos e roçada no solo.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda')?.image,
      articlePath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    },
    {
      id: 'rocadeira-2t-gasolina-aparador-motopoda',
      name: 'Roçadeira Yosaka 63cc Aparador + Motopoda',
      purpose: 'Kit multifuncional 2T para limpeza de mato, cerca viva e poda aérea.',
      image: getUniqueProductByOfferId('rocadeira-2t-gasolina-aparador-motopoda')?.image,
      articlePath: '/artigos/rocadeira-2t-aparador-motopoda/',
    },
    {
      id: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
      name: 'Roçadeira 4 em 1 52cc Mestri M-402',
      purpose: 'Equipamento lateral 4 em 1 para manutenção de chácaras e áreas mistas.',
      image: getUniqueProductByOfferId('rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402')?.image,
      articlePath: MESTRI_M402_PATH,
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
      pagePath={NAKASAKI_78CC_PATH}
      guidePath="/guias/rocadeiras-a-gasolina/"
      shortTitle="Nakasaki 2T 78cc 3,8HP"
      h1="Roçadeira Nakasaki 2T 78cc 3,8HP Profissional Gasolina: ficha técnica e análise do anúncio"
      collectedAtBr="20/12/2026"
      summaryText="Segundo as informações declaradas pelo vendedor, a Nakasaki 78cc 3,8HP é uma roçadeira lateral 2 tempos a gasolina voltada a mato alto, capoeira densa e limpeza de bordas. Antes da compra, é indispensável confirmar a lista exata de lâminas e carretel, o peso montado, a marca exibida na embalagem (foto mostra LED.TOOLS) e a disponibilidade de peças de reposição na sua região."
      specs={DECLARED_SPECS}
      fitPoints={FIT_POINTS}
      attentionPoints={ATTENTION_POINTS}
      adPresentItems={AD_PRESENT_ITEMS}
      adMissingItems={AD_MISSING_ITEMS}
      receiptChecklist={RECEIPT_CHECKLIST}
      faqs={NAKASAKI_78CC_FAQS}
      otherEquipment={otherEquipment}
      onNavigate={onNavigate}
    />
  );
}
