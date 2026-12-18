import type { ArticleFaq } from './articles.ts';

export interface YosakaSpecRow {
  label: string;
  value: string;
  isDivergent?: boolean;
  note?: string;
}

export interface YosakaSentimentBlock {
  kind: 'positivo' | 'atencao' | 'critico';
  label: string;
  subtitle: string;
  summary: string;
}

export interface YosakaComparisonRow {
  linkId: string;
  name: string;
  isCurrent?: boolean;
  articleSlug?: string;
  displacement: string;
  power: string;
  weightOrTank: string;
  kitFormat: string;
  bestFor: string;
}

export const YOSAKA_63CC_SEO = {
  title: 'Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc: vale a pena? | Guia do Sítio',
  description:
    'Análise técnica da Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc no Mercado Livre: ficha com divergências, resumo de 249 avaliações e quando o kit compensa.',
  canonicalPath: '/artigos/rocadeira-2t-aparador-motopoda/',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-18',
};

export const YOSAKA_63CC_ARTICLE_FAQS: ArticleFaq[] = [
  {
    question: 'A motopoda vem no kit?',
    answer:
      'Sim, o anúncio principal oferece o conjunto multifuncional com roçadeira lateral e acessório acoplável de motopoda no eixo bipartido. Como vendedores do Mercado Livre podem alternar variações de kit no mesmo catálogo, confirme na seleção ativa do carrinho que o sabre e a corrente da motopoda constam nos itens inclusos.',
  },
  {
    question: 'Qual a mistura de óleo na gasolina?',
    answer:
      'A proporção indicada na ficha é 25:1 — o equivalente a 40 ml de óleo 2 tempos específico para motores refrigerados a ar para cada 1 litro de gasolina comum. Nunca utilize óleo 4 tempos ou de motor náutico, e prepare apenas a quantidade que pretende usar em até duas semanas.',
  },
  {
    question: 'O arnês (cinto de sustentação) vem incluso?',
    answer:
      'Anúncios desse kit costumam citar alça ou cinto de sustentação básico, mas o modelo exato (cinto simples de um ombro ou colete duplo acolchoado) não está padronizado nem detalhado com clareza antes da compra. Em equipamentos com 8,7 kg declarados, um cinto duplo faz diferença real no conforto lombar.',
  },
  {
    question: 'Qual a garantia desse equipamento?',
    answer:
      'A garantia legal no Brasil é de 90 dias para bens duráveis, além da política de devolução de até 30 dias do Mercado Livre após o recebimento caso falte alguma peça ou haja avaria. Como a rede de assistência da marca varia conforme a região, guarde a nota fiscal emitida pelo vendedor.',
  },
  {
    question: 'Ela serve para mato alto e capim fechado?',
    answer:
      'Sim, para limpeza periódica de braquiária, capim-colonião e aceiros em chácaras de até 1,5 hectare utilizando a lâmina metálica e respeitando pausas de resfriamento. Já para derrubada contínua de rebrota lenhosa grossa ou jornadas diárias em pasto muito fechado, uma roçadeira dedicada sem haste bipartida tende a entregar menor vibração.',
  },
  {
    question: 'Por que a cilindrada aparece como 63cc e 75 cc no mesmo anúncio?',
    answer:
      'O anúncio apresenta divergência entre campos: a ficha técnica estruturada registra 63cc e 3 hp (com tanque de 1,1 L), enquanto partes do título/variação citam 75 cc, uma foto de etiqueta exibe 3.5HP e a descrição menciona 1,2 L. Na prática de compra, considere o conjunto como um motor 2T intermediário/forte da faixa de 63cc e confira a plaqueta recebida dentro do prazo de devolução.',
  },
  {
    question: 'O que conferir assim que a entrega chegar?',
    answer:
      'Antes de colocar gasolina no tanque, confira todos os volumes recebidos (motor, haste bipartida, carretel, lâmina e conjunto da motopoda), verifique se o pino trava da haste encaixa sem folga, cheque o aperto de parafusos externos e registre fotos da caixa caso precise acionar troca na janela de 30 dias.',
  },
];

export const YOSAKA_63CC_DATA = {
  breadcrumbLabel: 'Roçadeira 2T Aparador + Motopoda Yosaka 63cc',
  h1: 'Roçadeira 2 Tempos a Gasolina Aparador + Motopoda Yosaka 63cc: quando o kit compensa',
  subtitle:
    'Análise baseada na ficha técnica declarada, nas divergências entre título, descrição e etiqueta e no resumo de 249 avaliações de compradores.',
  authorName: 'Cláudio Ribeiro',
  authorCredential: 'Jornalista e editor técnico',
  updatedAtDisplay: '18/12/2026',
  heroVerdict:
    'O kit Yosaka 63cc atende chácaras de até 1,5 ha que precisam roçar mato e podar galhos eventuais com um único motor. Compensa no uso mensal, desde que você confira as divergências de ficha na entrega e faça o aperto e a mistura 25:1 corretamente.',
  reviewSummary: {
    rating: '4,3 de 5',
    totalRatings: '249 avaliações',
    totalComments: '111 comentários',
    collectedAt: '18/12/2026',
    catalogNotice:
      'Média referente ao catálogo agregado do anúncio no Mercado Livre, incluindo variações e kits próximos.',
  },
  heroHighlights: [
    {
      label: 'Para quem é',
      text: 'Chácaras até ~1,5 ha com roçada mensal e poda leve.',
    },
    {
      label: 'Ponto forte',
      text: 'Aparador, lâmina e motopoda no mesmo eixo bipartido.',
    },
    {
      label: 'Ponto crítico',
      text: 'Divergências (63cc vs. 75 cc) e aperto obrigatório antes de usar.',
    },
  ],
  quickVerdictParagraphs: [
    'Para proprietários de chácaras pequenas e médias que alternam manutenção de aceiros, entorno de cercas e poda eventual de galhos baixos em pomares, o kit Yosaka 2T resolve duas frentes ocupando o espaço de uma única máquina no galpão.',
    'Ele não substitui uma roçadeira florestal pesada nem uma motosserra dedicada para corte diário de toras. O ganho está na multifuncionalidade: você paga por um conjunto único e evita manter dois motores parados por semanas entre manutenções — desde que faça a conferência inicial de parafusos, lubrificação e mistura 25:1.',
  ],
  specRows: [
    { label: 'Marca / Modelo', value: 'Yosaka (kit roçadeira 2T + motopoda)' },
    { label: 'Tipo de motor', value: '2 tempos a gasolina, monocilíndrico, refrigerado a ar' },
    {
      label: 'Cilindrada declarada',
      value: '63cc (ficha técnica) vs. 75 cc (título/variação)',
      isDivergent: true,
      note: 'Divergência entre tabela técnica e título comercial do anúncio.',
    },
    {
      label: 'Potência declarada',
      value: '3 hp (ficha técnica) vs. 3.5HP (etiqueta em foto)',
      isDivergent: true,
      note: 'Divergência entre especificação escrita e imagem ilustrativa do cárter.',
    },
    { label: 'Rotação máxima declarada', value: '12.000 rpm' },
    {
      label: 'Capacidade do tanque',
      value: '1,1 L (ficha técnica) vs. 1,2 L (descrição)',
      isDivergent: true,
      note: 'Pequena divergência de 100 ml entre blocos do mesmo anúncio.',
    },
    { label: 'Peso declarado', value: '8,7 kg' },
    { label: 'Mistura recomendada', value: '25:1 (40 ml de óleo 2T por litro de gasolina)' },
    { label: 'Eixo de transmissão', value: 'Haste bipartida acoplável (uso lateral)' },
  ] satisfies YosakaSpecRow[],
  includedItems: [
    'Motor 2 tempos a gasolina (conjunto principal Yosaka)',
    'Haste bipartida com empunhadura/guidão e pino trava',
    'Cabeçote carretel de nylon para acabamento em grama',
    'Lâmina metálica para capim alto e vegetação fibrosa',
    'Ponteira acoplável de motopoda com sabre e corrente',
    'Recipiente dosador de mistura e chaves básicas de montagem (conforme kit)',
  ],
  unconfirmedItems: [
    'Tipo exato de cinto/arnês incluso (ombro simples ou colete duplo acolchoado)',
    'Bitola e qualidade real do fio de nylon carregado de fábrica',
    'Especificação de fabricante do carburador e da vela instalados',
    'Inclusão ou volume de óleo específico para lubrificação da corrente da motopoda',
    'Cobertura de assistência técnica presencial Yosaka fora dos grandes centros',
  ],
  unclearAlertPoints: [
    'Cilindrada aparece como 63cc na ficha técnica e como 75 cc em variações do título (divergência).',
    'Potência informada é de 3 hp na tabela, mas fotos do produto mostram adesivo 3.5HP (divergência).',
    'Tanque consta como 1,1 L na ficha estruturada e 1,2 L no texto descritivo (divergência).',
    'A nota 4,3 (249 avaliações) reflete o catálogo agregado do anúncio, incluindo variações próximas.',
    'Preço, estoque e prazo de envio variam diariamente no Mercado Livre conforme vendedor e CEP.',
  ],
  buyerSentiment: [
    {
      kind: 'positivo',
      label: 'Pontos positivos recorrentes',
      subtitle: 'Maioria das avaliações de 4 e 5 estrelas',
      summary:
        'Compradores destacam o custo por conjunto completo (roçadeira + motopoda), boa força do motor após regulagem inicial para capim médio e facilidade de guardar a haste bipartida no carro.',
    },
    {
      kind: 'atencao',
      label: 'Pontos de atenção na prática',
      subtitle: 'Relatos comuns mesmo entre clientes satisfeitos',
      summary:
        'Exige conferir aperto de parafusos e alinhamento do pino trava antes de ligar, respeitar a mistura 25:1 (40 ml/L), lubrificar a caixa de engrenagens e frequentemente trocar o fio de nylon original por um fio mais espesso.',
    },
    {
      kind: 'critico',
      label: 'Críticas registradas',
      subtitle: '15 comentários de 1 estrela e 6 de 2 estrelas (em 111 comentários)',
      summary:
        'Queixas pontuais concentram-se em dificuldade de partida inicial (afogador/carburação), folga ou aquecimento no acoplamento da haste quando mal alinhada e itens faltantes ou trocados na conferência da caixa.',
    },
  ] satisfies YosakaSentimentBlock[],
  worthItList: [
    'Você precisa alternar roçada ao redor de cercas/pomar e poda ocasional de galhos até média altura.',
    'Seu terreno tem até cerca de 1,5 hectare com manutenção mensal ou quinzenal, não diária.',
    'Você prefere ter um único motor para guardar e manter em dia em vez de duas máquinas paradas.',
    'Você está disposto a fazer a conferência de montagem, aperto e mistura 25:1 antes do primeiro giro.',
  ],
  notWorthItList: [
    'A rotina envolve pasto muito fechado todos os dias ou derrubada frequente de madeira grossa.',
    'Você busca equipamento com ficha técnica 100% homogênea e rede autorizada local tradicional.',
    'O operador tem restrição lombar para trabalhar com conjunto de 8,7 kg declarados sem cinto duplo.',
    'Você já possui motosserra dedicada e precisa apenas de roçadeira lateral de haste inteiriça.',
  ],
  comparisonRows: [
    {
      linkId: 'rocadeira-2t-gasolina-aparador-motopoda',
      name: 'Yosaka 2T Aparador + Motopoda',
      isCurrent: true,
      displacement: '63cc (vs. 75 cc div.)',
      power: '3 hp (3.5HP etiq.)',
      weightOrTank: '8,7 kg · 1,1 L / 1,2 L',
      kitFormat: 'Haste bipartida + motopoda',
      bestFor: 'Uso misto em chácara com roçada e poda ocasional',
    },
    {
      linkId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
      name: 'Knakasaki 75cc + Motopoda',
      articleSlug: 'rocadeira-knakasaki-75cc-motopoda',
      displacement: '75cc',
      power: '3,6 HP',
      weightOrTank: 'Lateral multifuncional',
      kitFormat: 'Haste bipartida + motopoda',
      bestFor: 'Capim mais fechado + poda de galhos baixos',
    },
    {
      linkId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
      name: 'Nakasaki 2T 78cc Profissional',
      displacement: '78cc',
      power: '3,8 HP',
      weightOrTank: 'Lateral linha pesada',
      kitFormat: 'Roçadeira dedicada',
      bestFor: 'Roçada contínua em pasto sujo e braquiária',
    },
    {
      linkId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
      name: 'Mestri M-402 52cc 4 em 1',
      displacement: '52cc',
      power: '1.450 W declarados',
      weightOrTank: '1,2 L · Lateral',
      kitFormat: 'Kit 4 em 1 completo',
      bestFor: 'Manutenção versátil (grama, cerca viva e galhos)',
    },
    {
      linkId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
      name: 'Fortg FG9130 43cc 2T',
      displacement: '43cc',
      power: 'Semiprofissional (n/d)',
      weightOrTank: 'Lateral tradicional',
      kitFormat: 'Roçadeira dedicada',
      bestFor: 'Terrenos médios com foco em menor peso operacional',
    },
  ] satisfies YosakaComparisonRow[],
  receiptChecklist: [
    'Confira todos os volumes e itens da caixa assim que receber, comparando com a lista do pedido antes de abrir o combustível.',
    'Inspecione carcaça, tanque (1,1 L / 1,2 L) e proteção da lâmina em busca de trincas ou amassados de transporte.',
    'Encaixe a haste bipartida e teste o pino trava e o aperto dos parafusos do guidão e da ponteira para garantir ausência de folga.',
    'Prepare a mistura exatamente em 25:1 (40 ml de óleo 2T por litro de gasolina) e abasteça o óleo específico da corrente antes de testar a motopoda.',
    'Guarde a nota fiscal e registre fotos da desembalagem: se faltar peça ou houver divergência incompatível com o pedido, solicite a devolução dentro da janela de 30 dias da plataforma.',
  ],
};
