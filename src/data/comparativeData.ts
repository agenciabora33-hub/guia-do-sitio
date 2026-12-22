export interface ComparativeRow {
  category: string;
  model: string;
  articlePath?: string;
  offerId?: string;
  spec: string;
  application: string;
  property: string;
}

export interface ComparativeFaq {
  question: string;
  answer: string;
}

export const COMPARATIVE_TABLE_ROWS: ComparativeRow[] = [
  {
    category: 'Roçadeira a Gasolina',
    model: 'Nakasaki 2T 78cc 3,8HP Profissional',
    articlePath: '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/',
    offerId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
    spec: 'Motor 2T 78cc (3,8 HP declarados) · R$ 567,30',
    application: 'Derrubada de mato alto, capoeira densa e limpeza de bordas',
    property: 'Sítios e pastagens com roçada pesada frequente',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'Mestri M-402 52cc Lateral 4 em 1',
    articlePath: '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/',
    offerId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
    spec: '52cc, 1.450 W declarados, tanque 1.200 ml · R$ 515,04',
    application: 'Roçada lateral, acabamento de bordas e tarefas mistas',
    property: 'Chácaras e sítios pequenos buscando versatilidade de entrada',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'Fortg FG9130 43cc Semi-Profissional',
    articlePath: '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/',
    offerId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
    spec: '43cc 2T, linha semi-profissional · R$ 1.100,09',
    application: 'Rotinas contínuas de manutenção em sítio e chácara',
    property: 'Quem prioriza marca reconhecida e previsibilidade de catálogo',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'The Black Tools 52cc Lateral 4 em 1',
    articlePath: '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/',
    offerId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
    spec: '52cc, 9.500 RPM declarados, tanque 1.200 ml · R$ 581,90',
    application: 'Roçada lateral, acabamento e tarefas multifuncionais',
    property: 'Chácaras e sítios buscando kit 4 em 1 na faixa intermediária de entrada',
  },
  {
    category: 'Roçadeira a Gasolina',
    model: 'Knakasaki 75cc 3,6 HP Motopoda',
    articlePath: '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    offerId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
    spec: 'Motor 75cc (3,6 hp), tanque 1 L, ~9 kg, 26 mm / 9 estrias · R$ 603,98',
    application: 'Limpeza de capim fechado, braquiária e poda de galhos (Loja oficial Led Home)',
    property: 'Sítios de médio porte com rebrota lenhosa e pomar',
  },
  {
    category: 'Roçadeira 2 Tempos',
    model: 'Yosaka 63cc Aparador + Motopoda',
    articlePath: '/artigos/rocadeira-2t-aparador-motopoda/',
    offerId: 'rocadeira-2t-gasolina-aparador-motopoda',
    spec: 'Motor 63cc 2T (mistura 25:1) + kit versátil',
    application: 'Manutenção mensal de cercas, bordas e pequenas podas',
    property: 'Chácaras de fim de semana de uso periódico',
  },
  {
    category: 'Motosserra a Gasolina',
    model: 'Stihl MS 162',
    articlePath: '/manutencao/motosserra-a-gasolina-stihl-ms-162/',
    offerId: 'motosserra-gasolina-stihl-ms-162',
    spec: 'Alimentação a gasolina · R$ 1.299,90',
    application: 'Poda em pomar, lenha e corte de galhos caídos',
    property: 'Pequenas propriedades e áreas de cultivo',
  },
  {
    category: 'Motosserra a Gasolina',
    model: 'Husqvarna 120 35cc / 14"',
    spec: 'Motor 35cc, sabre de 14" · R$ 925,00',
    application: 'Poda leve, lenha e manutenção periódica',
    property: 'Quem busca marca tradicional por menor valor inicial',
  },
  {
    category: 'Bomba Pressurizadora',
    model: 'Tssaper TBFL120 120W',
    spec: '120W, vazão 1.600 L/h, fluxostato automático',
    application: 'Pressurização silenciosa de 1 ou 2 pontos (chuveiro/torneira)',
    property: 'Casas de sítio com caixa d’água logo acima da laje',
  },
  {
    category: 'Bomba Pressurizadora',
    model: 'JST P300 220V 320W',
    articlePath: '/artigos/bomba-pressurizadora-jst-p300-320w/',
    spec: '320W, 220V, operação intermediária pós-caixa',
    application: 'Alimentação simultânea de múltiplos banheiros e cozinha',
    property: 'Sede rural com uso concomitante de pontos de água',
  },
  {
    category: 'Bomba Submersa Caneta',
    model: 'JST2 2,5" 1/4HP',
    articlePath: '/guias/bombas-submersas/',
    spec: 'Diâmetro 2,5", elevação 32m, vazão 50 L/min',
    application: 'Captação de água limpa em poços tubulares estreitos (≥3")',
    property: 'Poços profundos onde bomba vibratória não cabe',
  },
  {
    category: 'Bomba Submersível Drenagem',
    model: 'TOHWPEF 1200W',
    articlePath: '/guias/bombas-submersas/',
    spec: '1200W, boia de nível automática',
    application: 'Esgotamento de reservatórios, enxurradas e água suja',
    property: 'Drenagem de emergência e manejo de tanques',
  },
  {
    category: 'Pulverizador Costal Elétrico',
    model: 'Brudden SS20B 20L',
    spec: 'Tanque 20L, bateria 12V recarregável',
    application: 'Pulverização contínua em hortas e pomares sem bombeamento manual',
    property: 'Horticultura e manejo agrícola de médio alcance',
  },
  {
    category: 'Eletrificador de Cerca',
    model: 'Fortek EF400 2,2 km',
    articlePath: '/artigos/eletrificador-cerca-fortek-ef400-2-2km/',
    spec: 'Alcance nominal 2,2 km',
    application: 'Proteção de hortas, galinheiros e piquetes curtos limpos',
    property: 'Pequenas áreas próximas à tomada da sede',
  },
  {
    category: 'Eletrificador de Potência',
    model: 'Fortek 40 km 127/220V',
    spec: 'Alcance nominal 40 km bivolt',
    application: 'Contenção de bovinos e equinos em piquetes maiores com vegetação',
    property: 'Pastagens médias e grandes com perdas na linha',
  },
  {
    category: 'Gerador a Gasolina',
    model: 'Toyama TG3100CXR 3,1 kW',
    articlePath: '/guias/geradores-e-estacoes-de-energia/',
    spec: '3,1 kW max, motor 4T bivolt com AVR',
    application: 'Suporte a geladeira, freezer, lâmpadas LED e bombas leves',
    property: 'Contingência residencial rural em quedas pós-temporal',
  },
  {
    category: 'Estação de Energia',
    model: 'Bluetti 320Wh / 600W',
    articlePath: '/guias/geradores-e-estacoes-de-energia/',
    spec: 'Bateria LiFePO4 320Wh, inversor 600W',
    application: 'Alimentação silenciosa de notebooks, roteadores e eletrônicos',
    property: 'Trabalho remoto e eletrônicos sensíveis no campo',
  },
];

export const COMPARATIVE_FAQS: ComparativeFaq[] = [
  {
    question: 'Como escolher entre uma roçadeira lateral comum e um kit com motopoda?',
    answer:
      'Se a propriedade exige apenas a roçada de grama e capim rasteiro, a roçadeira lateral comum entre 43cc e 52cc é suficiente e mais leve. No entanto, se houver necessidade frequente de aparar galhos baixos de pomares ou cercas vivas, o kit multifuncional com haste bipartida e motopoda (como os modelos de 63cc ou 75cc) evita a compra e manutenção de um segundo motor dedicado.',
  },
  {
    question: 'Por que a bomba pressurizadora de 120W não liga ao abrir a torneira?',
    answer:
      'Modelos compactos de 120W com fluxostato (como a Tssaper TBFL120) necessitam de um fluxo mínimo de água passando pela tubulação para acionar o sensor magnético. Se a caixa d’água estiver no mesmo nível da torneira ou se houver tubulação obstruída sem gravidade inicial, o fluxostato não dispara. Nesses casos, exige-se ajuste de altura ou o uso de bombas com acionamento por pressostato.',
  },
  {
    question: 'Qual a vantagem da bomba caneta de 2,5 polegadas em relação à bomba vibratória tipo sapo?',
    answer:
      'A bomba tipo caneta de 2,5" (como a JST2 1/4HP) foi projetada especificamente para entrar em tubos de revestimento estreitos de 3 polegadas ou mais em poços profundos, entregando água limpa com vazão constante de até 50 L/min a 32 metros de altura. As bombas vibratórias comuns possuem diâmetro maior e travam em tubos estreitos, além de suspenderem areia no fundo do poço.',
  },
  {
    question: 'O que considerar ao comprar um gerador a gasolina para o sítio?',
    answer:
      'O fator crítico no dimensionamento de geradores para uso rural é a corrente de partida dos motores elétricos (compressores de geladeira, freezer e bombas d’água), que pode demandar até o triplo da potência nominal de operação. Um gerador de 3,1 kW com regulador automático de tensão (AVR), como o Toyama TG3100CXR, oferece a folga necessária para suportar esses picos de partida sem queimar os eletrodomésticos.',
  },
  {
    question: 'Qual o critério técnico de avaliação adotado pelo Guia do Sítio?',
    answer:
      'O Guia do Sítio não realiza nem simula testes presenciais de campo não executados. Todas as nossas análises fundamentam-se no estudo detalhado das especificações técnicas declaradas pelos fabricantes e no mapeamento de relatos e avaliações de compradores verificados no Mercado Livre. As indicações de compra contêm links de afiliados que direcionam ao vendedor oficial sem alterar o valor final para o comprador.',
  },
];
