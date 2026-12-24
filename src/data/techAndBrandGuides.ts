import type { PillarId } from '../utils/links.ts';

export interface TechGuideFaq {
  question: string;
  answer: string;
}

export interface TechGuideCriterion {
  label: string;
  optionA: string;
  optionB: string;
}

export interface TechGuideRecord {
  slug: string;
  pillar: PillarId;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  optionALabel: string;
  optionBLabel: string;
  directAnswer: string;
  chooseAWhen: string[];
  chooseBWhen: string[];
  criteria: TechGuideCriterion[];
  checklist: string[];
  faqs: TechGuideFaq[];
  relatedCategoryPath: string;
  relatedCategoryLabel: string;
  publishedAt: string;
  updatedAt: string;
}

export interface BrandGuideRecord {
  slug: string;
  brandName: string;
  matchBrands: string[];
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  focusAreas: string[];
  buyingChecklist: string[];
  publishedAt: string;
  updatedAt: string;
}

export interface InstitutionalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InstitutionalPageRecord {
  slug: 'politica-de-afiliados' | 'contato' | 'privacidade';
  path: '/politica-de-afiliados/' | '/contato/' | '/privacidade/';
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  updatedAt: string;
  updatedAtBr: string;
  sections: InstitutionalSection[];
}

export const TECH_GUIDES: TechGuideRecord[] = [
  {
    slug: 'rocadeira-43cc-ou-52cc',
    pillar: 'manutencao',
    title: 'Roçadeira 43cc ou 52cc: como dimensionar para o sítio',
    shortTitle: 'Roçadeira 43cc ou 52cc',
    seoTitle: 'Roçadeira 43cc ou 52cc: qual escolher? | Guia do Sítio',
    seoDescription:
      'Entenda a diferença técnica entre roçadeiras 43cc e 52cc: peso, torque, tipo de vegetação, consumo e critérios objetivos para acertar no sítio.',
    optionALabel: 'Motorização 43cc (2 tempos)',
    optionBLabel: 'Motorização 52cc (2 tempos)',
    directAnswer:
      'A escolha entre 43cc e 52cc depende da densidade da vegetação e do tempo contínuo de operação. Motores 43cc tendem a equilibrar peso menor e ergonomia para manutenção periódica de quintais e chácaras, enquanto motores 52cc entregam folga de torque para capim fechado e uso com lâmina metálica.',
    chooseAWhen: [
      'A área tem manutenção recorrente com grama alta e mato fino.',
      'Você prioriza menor fadiga nos braços e nos ombros durante sessões curtas.',
      'O corte será feito majoritariamente com fio de nylon.',
    ],
    chooseBWhen: [
      'Há capim grosso, braquiária densa ou rebrotas lenhosas leves.',
      'O equipamento operará com lâmina de 3 pontas ou disco de serra.',
      'Você precisa de reserva de rotação para evitar engasgos sob carga.',
    ],
    criteria: [
      {
        label: 'Peso e ergonomia',
        optionA: 'Geralmente mais leve e fácil de manobrar em declives e perto de cercas.',
        optionB: 'Exige cinto bem regulado e apoio de ombro reforçado em jornadas longas.',
      },
      {
        label: 'Torque sob carga',
        optionA: 'Adequado para mato ralo a médio; pode cair rotação em touceiras fechadas.',
        optionB: 'Maior reserva de cilindrada para vegetação densa e lâminas metálicas.',
      },
      {
        label: 'Consumo e mistura 2T',
        optionA: 'Consumo geralmente moderado; sempre seguir a proporção óleo/gasolina do manual.',
        optionB: 'Tende a consumir mais combustível por hora em aceleração máxima.',
      },
    ],
    checklist: [
      'Confirme a potência nominal em kW ou HP e a proporção de óleo 2 tempos indicada pelo fabricante.',
      'Verifique o tipo de haste (inteiriça ou bipartida) e o diâmetro do eixo antes de acoplar ponteiras.',
      'Confira se acompanha cinto de sustentação, óculos de proteção e ferramentas de montagem.',
    ],
    faqs: [
      {
        question: 'Roçadeira 52cc gasta muito mais gasolina que uma 43cc?',
        answer:
          'O consumo depende da abertura do acelerador e da resistência do mato. Em mato fechado, um motor 52cc tende a beber um pouco mais por hora, mas pode concluir a mesma área em menos passadas.',
      },
      {
        question: 'Posso usar lâmina metálica em roçadeira 43cc?',
        answer:
          'Muitas roçadeiras 43cc aceitam lâmina de 3 pontas se o manual autorizar e o protetor correto estiver instalado. Confirme sempre as recomendações de segurança do fabricante.',
      },
      {
        question: 'A cilindrada sozinha define a durabilidade da máquina?',
        answer:
          'Não. Qualidade de carburador, filtragem de ar, mistura correta de óleo 2T e reaperto periódico dos parafusos pesam tanto quanto a cilindrada nominal.',
      },
    ],
    relatedCategoryPath: '/guias/rocadeiras-a-gasolina/',
    relatedCategoryLabel: 'Ver guia de Roçadeiras a Gasolina',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'motosserra-uso-leve-ou-profissional',
    pillar: 'manutencao',
    title: 'Motosserra de uso leve ou profissional: guia de decisão',
    shortTitle: 'Motosserra leve ou profissional',
    seoTitle: 'Motosserra leve ou profissional no sítio | Guia do Sítio',
    seoDescription:
      'Saiba diferenciar motosserras de uso ocasional e linhas robustas para sítio: cilindrada, tamanho de sabre, segurança, lubrificação e manutenção.',
    optionALabel: 'Uso ocasional / residencial rural',
    optionBLabel: 'Uso intensivo / semi ou profissional',
    directAnswer:
      'Motosserras compactas (na faixa de 30cc a 40cc com sabres de 14" a 16") atendem podas, limpeza de pomar e preparo esporádico de lenha com menos peso. Já linhas acima de 50cc com sabres maiores suportam jornadas prolongadas e troncos de maior diâmetro.',
    chooseAWhen: [
      'A rotina envolve podas eventuais, galhos secos e corte de lenha fina.',
      'Você prefere partida mais fácil, corpo leve e transporte simples.',
      'Não há necessidade de cortar toras grossas em sequência.',
    ],
    chooseBWhen: [
      'Há corte frequente de toras médias a grossas ou manejo contínuo na propriedade.',
      'Você precisa de sabre mais longo (18" ou superior) com reserva de motor.',
      'A disponibilidade de peças de reposição e assistência local é prioridade.',
    ],
    criteria: [
      {
        label: 'Sabre e passo de corrente',
        optionA: 'Sabres curtos facilitam controle em podas e reduzem esforço do motor.',
        optionB: 'Sabres mais longos exigem motor forte e atenção redobrada ao rebote.',
      },
      {
        label: 'Ergonomia e segurança',
        optionA: 'Menor peso seco; essencial usar luvas, óculos, protetor auricular e perneira.',
        optionB: 'Mais pesada; freio de corrente, sistema antivibração e trava do gatilho são indispensáveis.',
      },
      {
        label: 'Manutenção e lubrificação',
        optionA: 'Manter corrente afiada e reservatório de óleo de sabre sempre abastecido.',
        optionB: 'Exige limpeza constante do filtro de ar, ajuste da tensão da corrente e afiação periódica.',
      },
    ],
    checklist: [
      'Verifique a cilindrada real, comprimento do sabre em polegadas e passo/calibre da corrente.',
      'Confirme o funcionamento do freio de corrente antes do primeiro corte.',
      'Cheque a rede de assistência técnica e o cadastro obrigatório no órgão ambiental aplicável.',
    ],
    faqs: [
      {
        question: 'Um sabre maior sempre corta melhor?',
        answer:
          'Não. Um sabre longo demais para a potência do motor reduz a velocidade da corrente, aquece o conjunto e aumenta o risco de travamento e rebote.',
      },
      {
        question: 'Qual óleo vai na corrente da motosserra?',
        answer:
          'Utilize óleo lubrificante específico para sabre e corrente conforme orientação do manual do fabricante. Não misture com o óleo 2 tempos do combustível.',
      },
      {
        question: 'Quais itens de proteção são obrigatórios na operação?',
        answer:
          'Capacete com viseira, protetor auricular, óculos, luvas resistentes, calça ou perneira de proteção anticorte e botina fechada.',
      },
    ],
    relatedCategoryPath: '/guias/motosserras-a-gasolina/',
    relatedCategoryLabel: 'Ver guia de Motosserras a Gasolina',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'pulverizador-manual-ou-eletrico',
    pillar: 'pulverizacao',
    title: 'Pulverizador manual ou elétrico 12V: qual atende melhor',
    shortTitle: 'Pulverizador manual ou elétrico',
    seoTitle: 'Pulverizador manual ou elétrico 12V? | Guia do Sítio',
    seoDescription:
      'Compare conceitualmente pulverizadores manuais e elétricos 12V: pressão constante, autonomia, peso nas costas, limpeza e manutenção no campo.',
    optionALabel: 'Manual / compressão prévia ou costal',
    optionBLabel: 'Elétrico costal com bateria 12V',
    directAnswer:
      'Pulverizadores manuais dispensam bateria e funcionam bem em hortas pequenas, jardins e aplicações pontuais. Modelos elétricos 12V mantêm pressão mais estável com menos esforço físico em pomares, cercas e áreas maiores, desde que a bateria seja mantida carregada.',
    chooseAWhen: [
      'As aplicações são rápidas, localizadas e de baixo volume diário.',
      'Você prefere simplicidade mecânica sem depender de recarga elétrica.',
      'O equipamento ficará guardado por semanas entre uma aplicação e outra.',
    ],
    chooseBWhen: [
      'Você precisa cobrir grandes canteiros, pastagens ou várias linhas de pomar.',
      'O bombeamento manual causa cansaço repetitivo no ombro e no braço.',
      'A uniformidade de gota e pressão constante são importantes na calda.',
    ],
    criteria: [
      {
        label: 'Esforço operacional',
        optionA: 'Requer bombeamento contínuo com alavanca ou pressurização prévia.',
        optionB: 'Bombeamento automatizado pela bomba elétrica; operador controla apenas o gatilho.',
      },
      {
        label: 'Manutenção e armazenagem',
        optionA: 'Foco em vedações, anéis O-ring, bicos e enxágue após cada uso.',
        optionB: 'Além de vedações e bicos, exige recarga periódica para preservar a bateria 12V.',
      },
      {
        label: 'Disponibilidade de uso',
        optionA: 'Pronto para uso a qualquer momento sem depender de tomada.',
        optionB: 'Ideal deixar a carga completa na véspera da aplicação.',
      },
    ],
    checklist: [
      'Confirme a capacidade do tanque em litros, pressão máxima (bar/psi) e tipos de bico inclusos.',
      'Em modelos elétricos, verifique tensão do carregador, capacidade da bateria (Ah) e autonomia declarada.',
      'Use sempre EPIs compatíveis com o produto aplicado e lave o tanque após terminar.',
    ],
    faqs: [
      {
        question: 'Posso usar água sanitária ou produtos ácidos em qualquer pulverizador?',
        answer:
          'Não sem checar a compatibilidade química das vedações no manual. Produtos corrosivos podem ressecar borrachas e comprometer a bomba.',
      },
      {
        question: 'Quanto tempo dura a bateria de um pulverizador 12V?',
        answer:
          'A autonomia varia conforme a amperagem-hora (Ah), o bico selecionado e a pressão regulada. Confirme sempre a especificação declarada pelo fabricante.',
      },
      {
        question: 'É necessário usar filtro no abastecimento?',
        answer:
          'Sim. Usar a peneira do bocal evita sujeiras e partículas que entopem o bico e danificam o diafragma ou êmbolo.',
      },
    ],
    relatedCategoryPath: '/guias/pulverizadores-rurais/',
    relatedCategoryLabel: 'Ver guia de Pulverizadores Rurais',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'bomba-submersa-caneta-ou-periferica',
    pillar: 'agua-irrigacao',
    title: 'Bomba submersa caneta ou periférica: entenda a diferença',
    shortTitle: 'Bomba caneta ou periférica',
    seoTitle: 'Bomba caneta ou periférica para poço? | Guia do Sítio',
    seoDescription:
      'Entenda quando usar bomba submersa tipo caneta e quando escolher bomba de superfície ou drenagem: poço tubular, profundidade, vazão e tensão.',
    optionALabel: 'Bomba submersa tipo caneta',
    optionBLabel: 'Bomba de superfície / periférica',
    directAnswer:
      'A bomba submersa tipo caneta trabalha mergulhada dentro de poços tubulares estreitos e vence profundidades maiores com boa eficiência. Já a bomba periférica fica fora da água e depende de limite físico de sucção (normalmente até cerca de 7 a 8 metros de desnível).',
    chooseAWhen: [
      'A captação vem de poço artesiano ou semiartesiano estreito (3" ou 4").',
      'O nível dinâmico da água está abaixo do limite de sucção das bombas externas.',
      'Você deseja reduzir ruído na área externa da casa ou jardim.',
    ],
    chooseBWhen: [
      'A água vem de cisterna rasa, reservatório inferior ou caixa térrea.',
      'O acesso para manutenção externa fora do poço facilita o dia a dia.',
      'O desnível de sucção está claramente abaixo do limite nominal da ficha.',
    ],
    criteria: [
      {
        label: 'Limite de profundidade',
        optionA: 'Opera submersa empurrando a coluna de água; ideal para poços profundos.',
        optionB: 'Limitada pela física da sucção atmosférica em desníveis curtos.',
      },
      {
        label: 'Proteção contra trabalho a seco',
        optionA: 'Essencial checar nível mínimo, cabo de aço de sustentação e proteção elétrica.',
        optionB: 'Exige escorva inicial e válvula de pé confiável para evitar entrada de ar.',
      },
      {
        label: 'Bitola e instalação',
        optionA: 'Diâmetro externo em polegadas deve entrar com folga no revestimento do poço.',
        optionB: 'Requer tubulação de sucção bem vedada e abrigo contra chuva e sol direto.',
      },
    ],
    checklist: [
      'Meça o diâmetro interno do poço, o nível estático/dinâmico e a distância total até a caixa d’água.',
      'Converta perdas de carga horizontais e curvas em metros de coluna de água (mca) ao ler a curva da bomba.',
      'Confirme tensão (127V ou 220V), seção do cabo elétrico e uso de disjuntor/proteção adequados.',
    ],
    faqs: [
      {
        question: 'Uma bomba caneta pode rodar fora da água para teste?',
        answer:
          'Não. Bombas submersas dependem da água para arrefecimento e lubrificação interna; ligar a seco pode danificar o motor em segundos.',
      },
      {
        question: 'O que significa altura manométrica (mca)?',
        answer:
          'É a altura total equivalente que a bomba consegue elevar a água somando o desnível vertical e as perdas por atrito em tubos, curvas e registros.',
      },
      {
        question: 'Preciso de cabo de aço ou corda náutica para sustentar a bomba?',
        answer:
          'Sim. Nunca suspenda a bomba submersa apenas pelo cabo elétrico; utilize cabo de aço ou corda apropriada conforme orientação do fabricante.',
      },
    ],
    relatedCategoryPath: '/guias/bombas-submersas/',
    relatedCategoryLabel: 'Ver guia de Bombas Submersas',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'gerador-a-gasolina-ou-estacao-solar',
    pillar: 'cerca-energia',
    title: 'Gerador a gasolina ou estação solar portátil no sítio',
    shortTitle: 'Gerador ou estação solar',
    seoTitle: 'Gerador a gasolina ou estação solar? | Guia do Sítio',
    seoDescription:
      'Veja as diferenças práticas entre gerador a gasolina e estação de energia portátil: ruído, pico de partida, recarga solar, manutenção e uso rural.',
    optionALabel: 'Gerador a gasolina (com AVR)',
    optionBLabel: 'Estação portátil a bateria (LFP)',
    directAnswer:
      'Geradores a gasolina oferecem maior potência contínua por longas horas para bombas, freezers e ferramentas, exigindo combustível, troca de óleo e uso em área ventilada. Estações portáteis são silenciosas, seguras em ambientes internos e ideais para iluminação, roteadores, notebooks e recargas leves.',
    chooseAWhen: [
      'Você precisa alimentar geladeira, freezer, bomba d’água ou ferramentas motorizadas.',
      'As quedas de energia costumam durar muitas horas ou mais de um dia.',
      'Há local externo ventilado e seguro para operação e armazenamento de combustível.',
    ],
    chooseBWhen: [
      'O foco é silêncio total dentro da sede para Wi-Fi, celulares, lâmpadas LED e trabalho remoto.',
      'Você prefere zero manutenção de motor, óleo ou cheiro de fumaça.',
      'Deseja recarga complementar via painel solar compatível ou tomada comum.',
    ],
    criteria: [
      {
        label: 'Ruído e gases',
        optionA: 'Alto nível sonoro e emissão de gases; nunca operar em ambiente fechado.',
        optionB: 'Operação praticamente silenciosa e livre de emissões no uso.',
      },
      {
        label: 'Potência de partida',
        optionA: 'Lida melhor com picos indutivos de motores, desde que respeite a margem nominal.',
        optionB: 'Limitada pelo inversor interno em watts e pela capacidade total em Wh.',
      },
      {
        label: 'Autonomia e abastecimento',
        optionA: 'Reabastecimento rápido com gasolina; exige cuidado com combustível envelhecido.',
        optionB: 'Autonomia limitada aos Wh armazenados até a próxima recarga na rede ou painel solar.',
      },
    ],
    checklist: [
      'Diferencie potência nominal (contínua) de potência de pico ao somar os equipamentos.',
      'Confirme a tensão de saída (127V, 220V ou bivolt) e o tipo de onda exigido por eletrônicos sensíveis.',
      'Em falta de rede elétrica, utilize chave reversora instalada por eletricista para evitar retorno na rede.',
    ],
    faqs: [
      {
        question: 'Posso ligar um gerador a gasolina diretamente em uma tomada da casa?',
        answer:
          'Não. Isso gera risco grave de choque elétrico, incêndio e retorno de energia para a rede externa. Use extensões adequadas ou chave de transferência instalada por profissional.',
      },
      {
        question: 'Estação portátil substitui gerador para bomba de poço?',
        answer:
          'Somente se a potência contínua e de pico do inversor suportarem a partida da bomba e a capacidade em Wh atender o tempo de bombeamento.',
      },
      {
        question: 'Por que esvaziar a gasolina quando o gerador fica parado?',
        answer:
          'A gasolina brasileira com etanol absorve umidade e pode entupir o carburador após semanas de inatividade, dificultando a partida em emergências.',
      },
    ],
    relatedCategoryPath: '/guias/geradores-e-estacoes-de-energia/',
    relatedCategoryLabel: 'Ver guia de Geradores e Estações',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'eletrificador-solar-ou-rede-eletrica',
    pillar: 'cerca-energia',
    title: 'Eletrificador solar ou rede elétrica: como escolher',
    shortTitle: 'Eletrificador solar ou rede',
    seoTitle: 'Eletrificador solar ou rede elétrica? | Guia do Sítio',
    seoDescription:
      'Compare conceitualmente eletrificadores de cerca rural solares e ligados à rede: autonomia em piquetes afastados, aterramento e manutenção.',
    optionALabel: 'Alimentação por rede (127V/220V)',
    optionBLabel: 'Alimentação solar com bateria',
    directAnswer:
      'Eletrificadores ligados à rede 127V/220V costumam ser a alternativa mais prática perto do curral ou da sede, mantendo energia estável enquanto houver energia elétrica. Modelos solares atendem piquetes distantes sem fiação, exigindo painel posicionado ao sol e bateria dimensionada.',
    chooseAWhen: [
      'A cerca começa próxima a uma tomada abrigada e protegida contra umidade.',
      'A propriedade tem rede elétrica estável na região do curral.',
      'Você prefere não se preocupar com autonomia em períodos longos de chuva.',
    ],
    chooseBWhen: [
      'O piquete fica longe da sede e levar energia elétrica seria caro ou inviável.',
      'A propriedade sofre quedas frequentes de energia na zona rural.',
      'Há boa incidência solar direta sem sombreamento de árvores.',
    ],
    criteria: [
      {
        label: 'Energia de pulso e alcance',
        optionA: 'Avalie sempre Joules de saída e comprimento real de fio, não apenas o alcance máximo do anúncio.',
        optionB: 'A autonomia noturna depende diretamente do equilíbrio entre Joules, placa solar e bateria.',
      },
      {
        label: 'Aterramento e isolamento',
        optionA: 'Exige hastes de aterramento bem instaladas e isoladores adequados.',
        optionB: 'Idêntico: aterramento ruim reduz drasticamente a eficiência do choque em qualquer sistema.',
      },
      {
        label: 'Proteção contra descargas',
        optionA: 'Instale para-raios de cerca e protetor de surto na alimentação.',
        optionB: 'Instale o aparelho protegido de chuva direta e faça revisão periódica dos bornes.',
      },
    ],
    checklist: [
      'Calcule a quilometragem real somando o comprimento de todos os fios e o tipo de animal contido.',
      'Verifique a distância do aterramento em relação ao aterramento da rede residencial (evite interferências).',
      'Mantenha o mato aparado sob a cerca para evitar fuga de corrente e queda de tensão.',
    ],
    faqs: [
      {
        question: 'Um eletrificador de 40 km funciona igual se tiver capim encostando no fio?',
        answer:
          'Não. A vegetação úmida encostada nos arames desvia parte do pulso para o solo, reduzindo a tensão efetiva em toda a linha.',
      },
      {
        question: 'Quantas hastes de aterramento devo instalar?',
        answer:
          'A quantidade varia conforme a energia do aparelho e a umidade do solo. Siga sempre a recomendação mínima do manual do fabricante.',
      },
      {
        question: 'Painel solar carrega em dias nublados?',
        answer:
          'Carrega com rendimento reduzido. Por isso é essencial verificar a autonomia declarada da bateria sem sol direto.',
      },
    ],
    relatedCategoryPath: '/guias/cerca-eletrica-rural/',
    relatedCategoryLabel: 'Ver guia de Cerca Elétrica Rural',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'cortador-de-grama-ou-trator-dirigivel',
    pillar: 'manutencao',
    title: 'Cortador de grama ou trator dirigível: guia rural',
    shortTitle: 'Cortador ou trator dirigível',
    seoTitle: 'Cortador de grama ou trator dirigível? | Guia do Sítio',
    seoDescription:
      'Entenda quando vale usar carrinho cortador a gasolina e quando um trator dirigível compensa no gramado rural: largura de corte, relevo e manutenção.',
    optionALabel: 'Cortador de grama (empurrar / tracionado)',
    optionBLabel: 'Trator cortador dirigível',
    directAnswer:
      'Cortadores tipo carrinho atendem gramados menores, jardins com canteiros, árvores próximas e corredores estreitos, com guarda e transporte simples. Tratores dirigíveis aceleram muito o corte em áreas amplas e abertas, mas exigem espaço de manobra, rampa de guarda e manutenção mais complexa.',
    chooseAWhen: [
      'A área gramada é pequena a média ou cheia de obstáculos e canteiros.',
      'Você tem pouco espaço no galpão para guardar equipamentos maiores.',
      'Há trechos inclinados ou bordas próximas de muros e piscinas.',
    ],
    chooseBWhen: [
      'O gramado aberto ultrapassa facilmente alguns milhares de metros quadrados.',
      'O tempo gasto empurrando carrinho toda semana tornou-se inviável.',
      'O terreno é majoritariamente plano e livre de tocos, pedras e valas.',
    ],
    criteria: [
      {
        label: 'Largura de corte e rendimento',
        optionA: 'Plataformas compactas oferecem acabamento preciso entre obstáculos.',
        optionB: 'Plataformas largas cobrem áreas extensas em menos voltas.',
      },
      {
        label: 'Armazenamento e transporte',
        optionA: 'Cabe em depósitos comuns; manutenção básica de óleo, filtro e lâmina.',
        optionB: 'Exige abrigo coberto, espaço de giro e atenção a correias, bateria e pneus.',
      },
      {
        label: 'Segurança em inclinações',
        optionA: 'Modelos tracionados ajudam no esforço, mas exigem cautela em barrancos.',
        optionB: 'Respeite sempre o limite de inclinação do manual para evitar tombamento.',
      },
    ],
    checklist: [
      'Avalie a área útil de gramado livre de pedras, raízes altas e inclinações severas.',
      'Verifique se o recolhedor ou saída lateral atende à sua preferência de manejo.',
      'Confirme a disponibilidade local de lâminas, correias e óleo 4 tempos especificado.',
    ],
    faqs: [
      {
        question: 'Cortador tracionado faz muita diferença?',
        answer:
          'Sim. A tração reduz o esforço físico em terrenos levemente inclinados ou gramados maiores sem exigir o espaço de um trator.',
      },
      {
        question: 'Posso cortar mato alto e braquiária com cortador de grama?',
        answer:
          'Não é o ideal. Grama muito alta ou capim duro sobrecarrega a lâmina e a correia; nesses casos, use uma roçadeira primeiro.',
      },
      {
        question: 'Trator dirigível precisa de troca de óleo como carro?',
        answer:
          'Sim. Motores 4 tempos exigem verificação periódica de nível, troca de óleo e limpeza do filtro de ar conforme o horímetro ou calendário do manual.',
      },
    ],
    relatedCategoryPath: '/guias/cortadores-e-tratores-de-grama/',
    relatedCategoryLabel: 'Ver guia de Cortadores e Tratores',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
];

export const BRAND_GUIDES: BrandGuideRecord[] = [
  {
    slug: 'marca-toyama',
    brandName: 'Toyama',
    matchBrands: ['Toyama'],
    title: 'Equipamentos Toyama para sítio: modelos catalogados',
    shortTitle: 'Marca Toyama',
    seoTitle: 'Equipamentos Toyama no catálogo | Guia do Sítio',
    seoDescription:
      'Veja os modelos Toyama catalogados no Guia do Sítio: motosserra, geradores portáteis e cortador de grama com dados verificados e pontos de atenção.',
    summary:
      'A Toyama aparece no catálogo do Guia do Sítio em frentes distintas de manutenção rural e energia de apoio. Abaixo reunimos apenas os modelos presentes na base ativa, sem comparar anúncios entre si.',
    focusAreas: ['Geradores a gasolina para apoio rural', 'Motosserras e corte de lenha', 'Cortadores de grama tracionados'],
    buyingChecklist: [
      'Confirme a tensão exata (127V, 220V ou bivolt) e o tipo de partida antes de fechar o pedido.',
      'Guarde a nota fiscal e confira a rede de assistência técnica autorizada mais próxima da propriedade.',
      'Siga rigorosamente o manual sobre amaciamento, óleo especificado e mistura de combustível.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-husqvarna',
    brandName: 'Husqvarna',
    matchBrands: ['Husqvarna'],
    title: 'Equipamentos Husqvarna para sítio: modelos catalogados',
    shortTitle: 'Marca Husqvarna',
    seoTitle: 'Equipamentos Husqvarna no catálogo | Guia do Sítio',
    seoDescription:
      'Consulte os modelos Husqvarna presentes no Guia do Sítio, com foco em motosserras a gasolina, especificações declaradas e cuidados na compra.',
    summary:
      'A linha Husqvarna catalogada reúne motosserras voltadas a diferentes portes de corte em propriedades rurais. Confira cada ficha individual e os pontos objetivos para confirmar antes da entrega.',
    focusAreas: ['Podas e manejo de pomar', 'Corte de lenha e troncos', 'Ergonomia e peças de reposição'],
    buyingChecklist: [
      'Verifique se o vendedor emite nota fiscal para registro e validação da garantia oficial.',
      'Confirme tamanho de sabre, passo de corrente e kit de chaves incluídos na embalagem.',
      'Utilize óleo 2 tempos e óleo de corrente especificados no manual do fabricante.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-trapp',
    brandName: 'Trapp',
    matchBrands: ['Trapp'],
    title: 'Equipamentos Trapp para sítio: modelos catalogados',
    shortTitle: 'Marca Trapp',
    seoTitle: 'Equipamentos Trapp no catálogo | Guia do Sítio',
    seoDescription:
      'Veja os cortadores de grama Trapp catalogados no Guia do Sítio com especificações declaradas, faixas de uso e checklist objetivo de recebimento.',
    summary:
      'A Trapp figura no catálogo do Guia do Sítio na categoria de cortadores de grama a gasolina 4 tempos. Consulte os modelos ativos individualmente antes de definir o equipamento para o seu gramado.',
    focusAreas: ['Cortadores de grama 4 tempos', 'Manutenção de gramados de chácara', 'Faixa de corte e recolhimento'],
    buyingChecklist: [
      'Confirme se o equipamento vem sem óleo no cárter (comum em motores 4T enviados por transportadora).',
      'Cheque a largura de corte, níveis de regulagem de altura e existência de recolhedor no anúncio.',
      'Verifique disponibilidade local de lâminas e peças de desgaste.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-tekna',
    brandName: 'Tekna',
    matchBrands: ['Tekna'],
    title: 'Equipamentos Tekna para sítio: modelos catalogados',
    shortTitle: 'Marca Tekna',
    seoTitle: 'Equipamentos Tekna no catálogo | Guia do Sítio',
    seoDescription:
      'Consulte os modelos Tekna catalogados no Guia do Sítio: cortador de grama e trator dirigível com foco técnico e orientações de conferência.',
    summary:
      'A Tekna conta com equipamentos de corte de grama de portes diferentes no catálogo. Abaixo você acessa cada item ativo de forma isolada, com acesso direto à ficha da categoria e ao anúncio.',
    focusAreas: ['Cortadores de grama 4T com recolhedor', 'Tratores cortadores dirigíveis', 'Manutenção de áreas amplas'],
    buyingChecklist: [
      'Confirme prazo de entrega, frete e acesso para descarga no caso de equipamentos maiores.',
      'Verifique óleo recomendado, montagem inicial e ativação de garantia com o vendedor.',
      'Antes do primeiro corte, cheque reaperto dos parafusos da plataforma e pressão dos pneus.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-vonder',
    brandName: 'Vonder',
    matchBrands: ['Vonder'],
    title: 'Equipamentos Vonder para sítio: modelos catalogados',
    shortTitle: 'Marca Vonder',
    seoTitle: 'Equipamentos Vonder no catálogo | Guia do Sítio',
    seoDescription:
      'Veja os itens Vonder catalogados no Guia do Sítio em pulverização, pressurização de água e corte de grama, com fichas neutras e checklist.',
    summary:
      'A Vonder está presente em três frentes práticas do dia a dia rural no nosso catálogo: pulverização manual, pressurização residencial e corte de grama. Cada modelo é apresentado separadamente abaixo.',
    focusAreas: ['Pulverização manual de pequeno porte', 'Pressurização de água na sede', 'Cortadores tracionados'],
    buyingChecklist: [
      'Confirme a tensão elétrica nos modelos com motor elétrico (127V ou 220V).',
      'Cheque vedações, conexões e acessórios de série assim que abrir a embalagem.',
      'Mantenha manual e nota fiscal guardados para acionar suporte se necessário.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-the-black-tools',
    brandName: 'The Black Tools',
    matchBrands: ['The Black Tools'],
    title: 'Equipamentos The Black Tools no catálogo rural',
    shortTitle: 'Marca The Black Tools',
    seoTitle: 'The Black Tools no catálogo rural | Guia do Sítio',
    seoDescription:
      'Consulte os modelos The Black Tools catalogados no Guia do Sítio: roçadeira lateral 52cc e pulverizador costal com checklist de compra.',
    summary:
      'Os modelos da The Black Tools catalogados atendem manutenção de terreno e pulverização agrícola. Abaixo exibimos os itens ativos com acesso às fichas técnicas e verificações essenciais.',
    focusAreas: ['Roçada lateral e kits multifuncionais', 'Pulverização costal agrícola'],
    buyingChecklist: [
      'Confirme a lista exata de ponteiras, bicos e acessórios descritos no anúncio.',
      'Cheque a marcação gravada na caixa e no manual no ato do recebimento.',
      'Verifique a política de devolução e garantia declarada pelo vendedor.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-mestri',
    brandName: 'Mestri',
    matchBrands: ['Mestri'],
    title: 'Equipamentos Mestri para sítio: modelos catalogados',
    shortTitle: 'Marca Mestri',
    seoTitle: 'Equipamentos Mestri no catálogo | Guia do Sítio',
    seoDescription:
      'Veja os modelos Mestri catalogados no Guia do Sítio: roçadeira 52cc 4 em 1 e motosserra 52cc com alertas objetivos de conferência antes da compra.',
    summary:
      'A Mestri aparece no catálogo com dois equipamentos 2 tempos de 52cc voltados à manutenção rural. Confira cada modelo em separado e os cuidados recomendados na entrega.',
    focusAreas: ['Roçadeira lateral 52cc multifuncional', 'Motosserra a gasolina 52cc'],
    buyingChecklist: [
      'Confirme potência nominal, código gravado no corpo da máquina e proporção de mistura 2T.',
      'Confira o kit completo de ferramentas, lâminas e proteções ao abrir a embalagem.',
      'Valide reputação atual do vendedor e prazo de garantia informado no anúncio.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-fortek',
    brandName: 'Fortek',
    matchBrands: ['Fortek'],
    title: 'Eletrificadores Fortek para cerca rural: catálogo',
    shortTitle: 'Marca Fortek',
    seoTitle: 'Eletrificadores Fortek no catálogo | Guia do Sítio',
    seoDescription:
      'Consulte os eletrificadores de cerca elétrica rural Fortek catalogados no Guia do Sítio: alcances nominais, tensões e cuidados de instalação.',
    summary:
      'A Fortek integra o pilar de Cerca e Energia com modelos de alcances nominais diferentes para piquetes, hortas e pastagens. Abaixo estão os registros individuais da nossa base.',
    focusAreas: ['Cerca elétrica para pequenos piquetes e hortas', 'Cerca elétrica para áreas maiores'],
    buyingChecklist: [
      'Confirme a energia de pulso (Joules), alcance real recomendado e tensão de alimentação.',
      'Planeje aterramento dedicado e proteção contra descargas atmosféricas antes de energizar.',
      'Confira isoladores e sinalização de cerca eletrificada obrigatória junto ao perímetro.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    slug: 'marca-jst',
    brandName: 'JST',
    matchBrands: ['JST'],
    title: 'Bombas JST para água rural: modelos catalogados',
    shortTitle: 'Marca JST',
    seoTitle: 'Bombas JST para água no catálogo | Guia do Sítio',
    seoDescription:
      'Veja as bombas JST catalogadas no Guia do Sítio: pressurizadora para casa de sítio e bomba submersa tipo caneta para poço tubular estreito.',
    summary:
      'A JST reúne no catálogo uma bomba pressurizadora voltada à sede rural e uma bomba submersa tipo caneta para poços tubulares estreitos. Consulte os detalhes individuais de cada uma abaixo.',
    focusAreas: ['Pressurização residencial rural', 'Captação em poço tubular estreito'],
    buyingChecklist: [
      'Verifique tensão (127V ou 220V), vazão em L/h ou L/min e altura manométrica em mca.',
      'Confirme o diâmetro interno do poço ou as bitolas de entrada/saída da tubulação existente.',
      'Nunca acione bombas submersas a seco durante testes rápidos.',
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
];

export const INSTITUTIONAL_PAGES: InstitutionalPageRecord[] = [
  {
    slug: 'politica-de-afiliados',
    path: '/politica-de-afiliados/',
    title: 'Política de Afiliados e Transparência Comercial',
    shortTitle: 'Política de Afiliados',
    seoTitle: 'Política de Afiliados e Transparência | Guia do Sítio',
    seoDescription:
      'Entenda como o Guia do Sítio mantém independência editorial usando o Programa de Afiliados do Mercado Livre, sem custo extra para o comprador.',
    intro:
      'O Guia do Sítio participa exclusivamente do Programa de Afiliados do Mercado Livre. Quando você acessa uma oferta por um botão comercial do portal e conclui uma compra qualificada, podemos receber uma comissão paga pela plataforma — sem nenhum acréscimo no valor pago por você.',
    updatedAt: '2026-12-24',
    updatedAtBr: '24/12/2026',
    sections: [
      {
        heading: 'Independência editorial e critérios objetivos',
        paragraphs: [
          'Nenhum fabricante ou loja paga para aparecer com avaliação favorável no Guia do Sítio. As páginas reúnem especificações declaradas publicamente, alertas de divergência encontrados nos anúncios e pontos de atenção que exigem conferência antes do pedido.',
          'Não publicamos testes físicos fictícios nem simulamos medições de laboratório. Quando uma informação não está confirmada em fonte pública, sinalizamos explicitamente a pendência.',
        ],
      },
      {
        heading: 'Preços datados e verificação final no anúncio',
        paragraphs: [
          'Valores, parcelamentos, frete e disponibilidade de estoque no Mercado Livre podem mudar a qualquer momento conforme região e campanhas do vendedor. Por isso exibimos a data da coleta junto às referências de preço e recomendamos confirmar todas as condições diretamente na página do anúncio antes de pagar.',
        ],
      },
      {
        heading: 'Organização neutra sem publicidade comparativa',
        paragraphs: [
          'Em conformidade com as diretrizes do Programa de Afiliados do Mercado Livre e do CONAR, cada análise individual trata exclusivamente daquele modelo e os guias de categoria organizam os equipamentos por cenário de uso, sem confrontar anúncios comerciais específicos em disputas promocionais.',
        ],
      },
    ],
  },
  {
    slug: 'contato',
    path: '/contato/',
    title: 'Contato Editorial — Guia do Sítio',
    shortTitle: 'Contato',
    seoTitle: 'Contato Editorial do Portal | Guia do Sítio',
    seoDescription:
      'Saiba como entrar em contato com a equipe editorial do Guia do Sítio para correções técnicas, dúvidas sobre análises ou sinalização de preços.',
    intro:
      'Encontrou alguma informação desatualizada, divergência de ficha técnica ou oferta encerrada? Valorizamos retornos diretos de leitores, produtores e proprietários de sítio para manter o catálogo confiável.',
    updatedAt: '2026-12-24',
    updatedAtBr: '24/12/2026',
    sections: [
      {
        heading: 'Canais oficiais do portal',
        paragraphs: [
          'O responsável editorial do Guia do Sítio é Cláudio Ribeiro (jornalista, publicitário e criador de conteúdo autônomo). Para enviar sugestões de revisão, solicitações de correção ou dúvidas sobre o conteúdo publicado, utilize os canais abaixo:',
        ],
        bullets: [
          'Instagram oficial: @guiadositio (mensagens diretas para avisos rápidos de erro ou sugestão de pauta).',
          'Site da agência responsável pela estratégia digital: boradigitalstrategy.com.br.',
        ],
      },
      {
        heading: 'O que o portal não faz',
        paragraphs: [
          'O Guia do Sítio não realiza vendas diretas, não emite nota fiscal de equipamentos, não processa entregas e não presta suporte técnico de garantia de fabricantes. Para troca, reembolso, rastreio ou garantia, entre em contato diretamente com o vendedor ou com o atendimento oficial do Mercado Livre na sua conta.',
        ],
      },
    ],
  },
  {
    slug: 'privacidade',
    path: '/privacidade/',
    title: 'Política de Privacidade e Uso de Dados',
    shortTitle: 'Privacidade',
    seoTitle: 'Política de Privacidade e Dados | Guia do Sítio',
    seoDescription:
      'Conheça como o Guia do Sítio trata navegação, preferências locais e cliques externos para o Mercado Livre com foco em simplicidade e LGPD.',
    intro:
      'O Guia do Sítio foi estruturado para funcionar como uma leitura leve, sem exigir cadastro, login, CPF ou dados de pagamento dos visitantes.',
    updatedAt: '2026-12-24',
    updatedAtBr: '24/12/2026',
    sections: [
      {
        heading: 'Dados armazenados localmente no seu navegador',
        paragraphs: [
          'Alguns recursos simples, como o registro da sua resposta na enquete de utilidade (“Este conteúdo ajudou você? Sim / Não”) ou o controle de exibição de avisos na sessão, utilizam apenas o armazenamento local do próprio navegador (localStorage/sessionStorage), sem identificar você pessoalmente.',
        ],
      },
      {
        heading: 'Redirecionamento para sites externos',
        paragraphs: [
          'Ao clicar em botões que levam ao Mercado Livre ou a páginas externas citadas no rodapé, você sai do domínio guiadositio.com.br e passa a estar sujeito às políticas de privacidade e aos termos do serviço acessado. Nunca solicitamos senhas ou dados bancários dentro do nosso portal.',
        ],
      },
      {
        heading: 'Direitos do titular (LGPD)',
        paragraphs: [
          'Em respeito à Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode limpar preferências locais a qualquer momento nas configurações do navegador. Caso deseje esclarecer dúvidas sobre esta política, fale conosco pelos canais indicados na página de Contato.',
        ],
      },
    ],
  },
];

export const TECH_GUIDE_BY_SLUG = new Map(TECH_GUIDES.map((g) => [g.slug, g]));
export const BRAND_GUIDE_BY_SLUG = new Map(BRAND_GUIDES.map((b) => [b.slug, b]));
export const INSTITUTIONAL_BY_SLUG = new Map(INSTITUTIONAL_PAGES.map((p) => [p.slug, p]));
