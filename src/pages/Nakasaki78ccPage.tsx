import {
  LandingProductTemplate,
  type LandingFaqItem,
  type LandingSentimentBlock,
  type LandingSpecItem,
} from '../components/LandingProductTemplate';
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
    question: 'Qual o preço verificado da Roçadeira Nakasaki 2T 78cc 3,8HP?',
    answer:
      'Na verificação de 22/12/2026, o anúncio oficial da loja Led Tools no Mercado Livre exibe R$ 567,30 (parcelamento exibido em 10x R$ 56,73 sem juros, sobre preço cheio riscado de R$ 769). Preços, frete e campanhas podem mudar na data da compra.',
  },
  {
    question: 'Qual a mistura de óleo recomendada na descrição da Nakasaki 78cc?',
    answer:
      'A descrição do anúncio recomenda 1 litro de gasolina para 40 ml de óleo 2 tempos (API-TC / Lubrax) e inclui o alerta expresso do vendedor para não utilizar óleo Stihl ou Castrol neste motor.',
  },
  {
    question: 'Quais itens acompanham o kit segundo a descrição do anúncio?',
    answer:
      'Constam na descrição: 1x roçadeira lateral 78cc Nakasaki, 1x lâmina 3 pontas, 1x carretel de nylon, 1x cinto de sustentação, 1x galão de mistura, 1x óculos de proteção, 1x óleo 2 tempos Lubrax 200 ml e 1x kit de montagem com parafusos, chaves e ferramentas.',
  },
  {
    question: 'Qual a garantia e política de devolução informadas?',
    answer:
      'O vendedor declara 3 meses de garantia na descrição do anúncio, além de Envio FULL, devolução grátis em 30 dias e Compra Garantida pela plataforma Mercado Livre. Guarde a NF-e emitida pela loja oficial Led Tools.',
  },
  {
    question: 'Qual é o percentual de avaliações de 1 estrela deste anúncio?',
    answer:
      'Percentual de 1★ não divulgado numericamente na coleta de 22/12/2026 (escala: +1000 vendidos). Não publicamos estimativas quando a captura do anúncio não exibe a contagem exata.',
  },
];

const BUYER_SENTIMENT: LandingSentimentBlock[] = [
  {
    kind: 'positivo',
    label: 'Pontos positivos recorrentes',
    subtitle: 'Elogios práticos ao conjunto e uso em campo',
    summary:
      'Comentários no anúncio costumam destacar o conjunto pronto para iniciar a roçada (com óleo 2T Lubrax, óculos e galão inclusos) e o desempenho da motorização 2T em mato alto.',
  },
  {
    kind: 'atencao',
    label: 'Pontos de atenção na prática',
    subtitle: 'Cuidados de montagem, mistura e conferência inicial',
    summary:
      'Exige conferir aperto dos parafusos da haste bipartida (26×8 mm, 9 estrias), seguir a proporção 1 L de gasolina para 40 ml de óleo 2T API-TC / Lubrax e respeitar o uso completo de EPIs.',
  },
  {
    kind: 'critico',
    label: 'Críticas e problemas registrados',
    subtitle: 'Percentual de 1★ não divulgado numericamente na coleta de 22/12/2026 (escala: +1000 vendidos)',
    summary:
      'A captura oficial desta coleta não exibiu o número exato de avaliações de 1 estrela; portanto, nenhum percentual foi estimado ou inventado.',
  },
];

const DECLARED_SPECS: LandingSpecItem[] = [
  {
    label: 'Marca / Motor',
    value: 'KNakasaki · 2T · 78 cc · 3,8 hp',
    support: 'Rotação máxima declarada de até 10.000 RPM.',
  },
  {
    label: 'Tanque de combustível',
    value: '1 L',
    support: 'Capacidade declarada na ficha técnica do anúncio.',
  },
  {
    label: 'Mistura recomendada',
    value: '1 L : 40 ml (API-TC / Lubrax)',
    support: 'Observação do vendedor: não utilizar óleo Stihl/Castrol neste motor.',
  },
  {
    label: 'Tubo / Eixo',
    value: 'Bipartido · 26×8 mm · 9 estrias',
    support: 'Facilita transporte e armazenamento entre áreas do sítio.',
  },
  {
    label: 'Transmissão',
    value: 'Encaixe 26,4 mm · rosca M10',
    support: 'Especificação útil para conferência de ponteiras e reposição.',
  },
  {
    label: 'Carburador',
    value: 'Tipo diafragma',
    support: 'Padrão comum em motores portáteis 2 tempos a gasolina.',
  },
  {
    label: 'Rotação das lâminas',
    value: 'Anti-horária',
    support: 'Sentido observado na posição de trabalho do operador.',
  },
  {
    label: 'Preço verificado',
    value: 'R$ 567,30',
    support: 'Parcelamento exibido: 10x R$ 56,73 sem juros (preço cheio riscado R$ 769).',
  },
];

const FIT_POINTS = [
  'Motorização 2 tempos declarada de 78 cc e 3,8 hp (até 10.000 RPM) voltada a mato alto e limpeza de bordas em sítios e chácaras.',
  'Conjunto entregue com acessórios de partida: lâmina 3 pontas, carretel de nylon, cinto, galão, óculos e óleo 2T Lubrax 200 ml.',
  'Logística Envio FULL, NF-e verificada da loja oficial Led Tools, devolução grátis em 30 dias e Compra Garantida Mercado Livre.',
];

const ATTENTION_POINTS = [
  'Seguir estritamente a recomendação do vendedor quanto ao óleo 2 tempos (API-TC / Lubrax na proporção 1 L para 40 ml, evitando óleo Stihl/Castrol).',
  'Usar EPIs obrigatórios durante toda a roçada: óculos incluso na caixa, além de protetor auricular, botas e calça comprida recomendados.',
  'Em jornadas longas, planejar pausas e ajuste adequado do cinto de sustentação devido ao porte do conjunto 78 cc.',
];

const AD_PRESENT_ITEMS = [
  '1x Roçadeira lateral 78cc Nakasaki (motor 2T, 3,8 hp, até 10.000 RPM).',
  '1x Lâmina 3 pontas e 1x carretel de nylon.',
  '1x Cinto de sustentação, 1x galão de mistura e 1x óculos de proteção.',
  '1x Óleo 2 tempos Lubrax 200 ml.',
  '1x Kit de montagem (parafusos, chaves e ferramentas).',
  'Garantia de 3 meses declarada pelo vendedor, NF-e verificada e Envio FULL.',
];

const AD_MISSING_ITEMS = [
  'Atenção ao óleo recomendado na descrição: evitar óleo Stihl/Castrol conforme alerta expresso do vendedor.',
  'Checagem da gravação da cilindrada e etiqueta no motor ao abrir a caixa antes de abastecer.',
  'Peso seco montado e comprimento total do conjunto não constavam detalhados na ficha desta captura.',
  'Manual oficial completo em PDF do fabricante não anexado na base — não inventamos procedimentos fora da descrição.',
  'Contagem numérica exata de avaliações de 1 estrela não divulgada na captura desta coleta.',
];

const RECEIPT_CHECKLIST = [
  'Confira se todos os 8 itens descritos vieram na caixa (roçadeira, lâmina 3 pontas, carretel, cinto, galão, óculos, óleo Lubrax 200 ml e kit de montagem).',
  'Verifique a etiqueta e a gravação da cilindrada no motor antes de abastecer combustível.',
  'Cheque o encaixe e o aperto dos parafusos da haste bipartida (26×8 mm, 9 estrias), guidão, transmissão (rosca M10) e proteção de lâmina.',
  'Prepare a mistura de 1 L de gasolina para 40 ml de óleo 2 tempos API-TC / Lubrax e utilize óculos, protetor auricular, botas e calça comprida.',
  'Guarde a nota fiscal (NF-e) da loja oficial Led Tools e acione a devolução grátis em até 30 dias se houver falta de item ou divergência.',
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
      h1="Roçadeira a Gasolina Profissional Nakasaki 2T 78cc 3,8hp: ficha técnica e análise do anúncio"
      collectedAtBr="22/12/2026"
      summaryText="Anunciada pela loja oficial Led Tools (+100 mil vendas, Envio FULL e NF-e verificada), a Roçadeira KNakasaki 2T 78cc 3,8hp declara motor até 10.000 RPM, tanque de 1 L, haste bipartida de 26×8 mm (9 estrias) e kit com óleo 2T Lubrax 200 ml e óculos de proteção. Antes de ligar, confira os 8 itens da caixa, valide a etiqueta de cilindrada e siga a mistura de 1 L de gasolina para 40 ml de óleo 2T API-TC / Lubrax."
      buyerSentiment={BUYER_SENTIMENT}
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
