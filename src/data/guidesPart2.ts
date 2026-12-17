import type { TechnicalGuide } from './guideTypes';

export const BOMBAS_PRESSURIZADORAS_GUIDE: TechnicalGuide = {
  category: 'bombas-pressurizadoras',
  pillar: 'agua-irrigacao',
  slug: 'bombas-pressurizadoras',
  title: 'Bombas Pressurizadoras para Sede Rural e Chácaras: Comparativo Técnico',
  shortTitle: 'Bombas Pressurizadoras',
  metaDescription:
    'Comparativo de bombas pressurizadoras Vonder, JST, Tssaper, Komeco e Foxlux (120W a 1/2 CV) por vazão, tensão 220V, ruído e acionamento.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Em casas de sítio onde a caixa d’água fica baixa ou no mesmo nível dos chuveiros e torneiras, bombas compactas de 120 W com fluxostato (como Tssaper TBFL120 e Komeco TP 40 G4) atendem de 1 a 2 pontos simultâneos em silêncio. Para alimentar vários banheiros ou torneiras externas ao mesmo tempo, bombas de 320 W a 1/2 CV (Foxlux 360W, JST P300 ou Vonder com pressostato) entregam maior vazão e pressão.',
  idealFor: [
    'Chuveiros, aquecedores a gás/solar e torneiras da sede com baixa pressão por gravidade.',
    'Sistemas de água quente e fria onde o modelo suporte temperatura elevada (ex.: Komeco 90°C).',
    'Pontos de uso que exigem acionamento automático ao abrir o registro.',
  ],
  specChecklist: [
    {
      label: 'Tensão elétrica do imóvel (127V vs. 220V)',
      detail:
        'Grande parte das pressurizadoras de linha rural/residencial catalogadas opera em 220V. Confirme a tensão da rede do sítio antes da compra.',
    },
    {
      label: 'Fluxostato vs. Pressostato',
      detail:
        'O fluxostato liga com a passagem mínima de água (precisa de um pequeno desnível inicial da caixa). O pressostato mantém a tubulação pressurizada e aciona pela queda de pressão.',
    },
    {
      label: 'Vazão (L/h) e altura manométrica (mca)',
      detail:
        'Modelos de 120 W costumam entregar cerca de 1.600 L/h para uso interno leve; modelos de 320 W a 360 W chegam a 3.600 L/h e 12 mca ou mais.',
    },
  ],
  buyerPatterns: [
    'Entre os pontos citados com frequência por compradores de bombas de 120 W com fluxostato está a necessidade de ter uma vazão mínima natural para disparar o sensor; quando a caixa está abaixo do chuveiro, a bomba pode não acionar no automático.',
    'Usuários de bombas compactas destacam o baixo nível de ruído como vantagem para instalação próxima a quartos e banheiros.',
    'Em bombas mais potentes com pressostato, relatos recorrentes lembram da importância de verificar vazamentos em registros e boias, pois qualquer goteira faz a bomba armar repetidamente.',
  ],
  tableColumns: [
    { key: 'potencia', label: 'Potência' },
    { key: 'vazao', label: 'Vazão / Pressão' },
    { key: 'tensao', label: 'Tensão / Temp.' },
    { key: 'controle', label: 'Acionamento' },
  ],
  products: [
    {
      linkId: 'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v1',
      shortName: 'Tssaper TBFL120 120W (Oferta A)',
      idealProfile: '1 a 2 pontos internos (chuveiro e torneira) com baixa pressão.',
      declaredSpecs: {
        potencia: '120 W',
        vazao: '1.600 L/h declarados',
        tensao: 'Água quente e fria (ver voltagem)',
        controle: 'Automático · Baixo ruído',
      },
      buyerNotes:
        'Compradores destacam operação silenciosa e instalação simples logo abaixo da caixa d’água.',
    },
    {
      linkId: 'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2',
      shortName: 'Tssaper TBFL120 120W (Oferta B)',
      idealProfile: 'Mesma especificação TBFL120 para comparação de anúncio no Mercado Livre.',
      declaredSpecs: {
        potencia: '120 W',
        vazao: '1.600 L/h declarados',
        tensao: 'Água quente e fria',
        controle: 'Automático · Silenciosa',
      },
      buyerNotes:
        'Permite conferir disponibilidade de frete, voltagem e garantia entre vendedores do mesmo modelo.',
    },
    {
      linkId: 'mini-bomba-hidraulica-120w-komeco-220v-tp-40-g4',
      shortName: 'Komeco TP 40 G4 120W 220V',
      idealProfile: 'Aquecedores de passagem, sistema solar e torneiras até 90°C.',
      declaredSpecs: {
        potencia: '120 W',
        vazao: 'Compacta com redutor para 1/2"',
        tensao: '220V · Água quente até 90°C',
        controle: 'Automático',
      },
      buyerNotes:
        'Relatos recorrentes apontam compatibilidade confiável com aquecedores solares e de passagem em 220V.',
    },
    {
      linkId: 'bomba-pressurizadora-jst-p300-220v-320w',
      shortName: 'JST P300 320W 220V Compacta',
      idealProfile: 'Casas de sítio com múltiplos pontos simultâneos.',
      declaredSpecs: {
        potencia: '320 W',
        vazao: 'Linha intermediária compacta',
        tensao: '220V',
        controle: 'Silenciosa (conforme anúncio)',
      },
      buyerNotes:
        'Usuários costumam buscar essa faixa de 320 W quando modelos de 120 W não suprem dois chuveiros juntos.',
    },
    {
      linkId: 'bomba-pressurizadora-agua-foxlux-360w-220v-3600lh-12mca',
      shortName: 'Foxlux 360W 220V 3600L/h 12mca',
      idealProfile: 'Redes residenciais rurais com maior perda de carga.',
      declaredSpecs: {
        potencia: '360 W',
        vazao: '3.600 L/h · 12 mca',
        tensao: '220V',
        controle: 'Automático (ver anúncio)',
      },
      buyerNotes:
        'Compradores ressaltam a vazão declarada de 3.600 L/h como suficiente para abastecimento doméstico amplo.',
    },
    {
      linkId: 'bomba-pressurizadora-1-2cv-pressostato-vonder',
      shortName: 'Vonder 1/2 CV com Pressostato',
      idealProfile: 'Pressurização geral de sede e pontos externos de lavagem.',
      declaredSpecs: {
        potencia: '1/2 CV (aprox. 370 W)',
        vazao: 'Pressurização contínua',
        tensao: 'Verificar opção 127V/220V no anúncio',
        controle: 'Pressostato integrado',
      },
      buyerNotes:
        'Avaliações lembram que sistemas com pressostato exigem tubulação sem microvazamentos para evitar acionamentos em vazio.',
    },
  ],
  faqs: [
    {
      question: 'Bomba pressurizadora de 120W serve para puxar água de cisterna?',
      answer:
        'Não. Pressurizadoras compactas de 120 W são projetadas para trabalhar afogadas após a caixa d’água, aumentando a pressão da rede já alimentada por gravidade. Para puxar água de poço ou cisterna, utilize bomba submersa ou centrífuga autoescorvante.',
    },
    {
      question: 'O que acontece se houver vazamento no vaso sanitário em bomba com pressostato?',
      answer:
        'Como o pressostato detecta queda de pressão na linha fechada, um pequeno vazamento contínuo fará a bomba ligar e desligar em ciclos frequentes.',
    },
  ],
};

export const BOMBAS_SUBMERSAS_GUIDE: TechnicalGuide = {
  category: 'bombas-submersas',
  pillar: 'agua-irrigacao',
  slug: 'bombas-submersas',
  title: 'Bombas Submersas e Submersíveis para Poço e Drenagem Rural',
  shortTitle: 'Bombas Submersas e Submersíveis',
  metaDescription:
    'Comparativo de bombas submersas tipo caneta, vibratórias de poço (Meg 2100) e submersível de drenagem 1200W para sítios e chácaras.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'A escolha depende diretamente do tipo de captação: poços tubulares estreitos exigem bomba tipo caneta (como a JST2 de 2,5" com alcance declarado de até 32 m); poços caipiras ou cisternas rasas de água limpa aceitam bombas vibratórias de 320 W; já esgotamento de reservatórios, enxurradas ou água com partículas requer bomba submersível de drenagem com boia automática (como a TOHWPEF 1200W).',
  idealFor: [
    'Captação de água em poço semiartesiano estreito (bomba caneta).',
    'Transferência de água limpa de poço caipira ou cisterna para caixa elevada.',
    'Drenagem de cisternas, fossas de água pluvial, lagos ou áreas alagadas com boia de nível.',
  ],
  specChecklist: [
    {
      label: 'Diâmetro do poço e recalque (MCA)',
      detail:
        'Confira o diâmetro externo da bomba caneta (ex.: 2,5") frente ao revestimento do poço e considere a soma da profundidade com o desnível até a caixa d’água.',
    },
    {
      label: 'Água limpa vs. água suja com sólidos',
      detail:
        'Bombas de poço vibratórias e canetas não toleram areia grossa ou barro em suspensão, que travam o rotor ou desgastam o diafragma.',
    },
    {
      label: 'Proteção contra funcionamento a seco',
      detail:
        'Modelos com boia automática desligam o motor quando o nível baixa, evitando queima por falta de refrigeração da água.',
    },
  ],
  buyerPatterns: [
    'Em bombas submersas de poço com parafusos em aço inox (como a linha Meg 2100), compradores frequentemente citam a vantagem contra corrosão em contato prolongado com a água, mas recomendam instalar corda de segurança além da mangueira.',
    'Para bombas tipo caneta de 1/4 HP, usuários apontam a importância de conferir o comprimento de cabo elétrico necessário e a proteção contra surtos elétricos no campo.',
    'Em bombas submersíveis de drenagem para água suja, relatos recorrentes destacam que a boia automática precisa de espaço livre no reservatório para subir e descer sem enroscar na parede.',
  ],
  tableColumns: [
    { key: 'tipo', label: 'Aplicação / Tipo' },
    { key: 'potencia', label: 'Potência' },
    { key: 'alcance', label: 'Vazão / Altura' },
    { key: 'construcao', label: 'Construção / Recurso' },
  ],
  products: [
    {
      linkId: 'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst',
      shortName: 'Bomba Caneta JST2 2,5" 1/4HP',
      idealProfile: 'Poços tubulares estreitos com necessidade de até 32 m de elevação.',
      declaredSpecs: {
        tipo: 'Submersa tipo caneta 2,5"',
        potencia: '1/4 HP · Monofásica',
        alcance: '50 L/min · até 32 m declarados',
        construcao: 'Formato cilíndrico estreito',
      },
      buyerNotes:
        'Compradores destacam o encaixe em poços de menor diâmetro e reforçam o dimensionamento correto do cabo submerso.',
    },
    {
      linkId: 'bomba-submersivel-tohwpef-agua-limpa-suja-1200w-boia',
      shortName: 'TOHWPEF 1200W Água Limpa/Suja',
      idealProfile: 'Drenagem rápida de cisternas, açudes, porões e água com detritos leves.',
      declaredSpecs: {
        tipo: 'Submersível de drenagem',
        potencia: '1200 W',
        alcance: 'Alta vazão para drenagem',
        construcao: 'Boia automática de nível',
      },
      buyerNotes:
        'Relatos recorrentes valorizam a boia automática de desligamento e lembram de manter o compartimento livre para o curso da boia.',
    },
    {
      linkId: 'bomba-submersa-meg-2100-poco-320w-aco-inox-3-4',
      shortName: 'Meg 2100 Poço 320W Inox 3/4"',
      idealProfile: 'Captação econômica em poço caipira e cisterna de água limpa.',
      declaredSpecs: {
        tipo: 'Submersa vibratória de poço',
        potencia: '320 W',
        alcance: 'Saída 3/4" (ver tabela de MCA)',
        construcao: 'Parafusos em aço inox',
      },
      buyerNotes:
        'Usuários citam os parafusos em aço inox como ponto positivo contra ferrugem e recomendam evitar toque da carcaça na parede do poço.',
    },
    {
      linkId: 'bomba-agua-submersa-megbombas-2100-parafusos-aco-inox',
      shortName: 'Megbombas 2100 Parafusos Inox',
      idealProfile: 'Opção complementar da linha 2100 para comparação de anúncio.',
      declaredSpecs: {
        tipo: 'Submersa de poço',
        potencia: 'Linha 2100 (ver anúncio)',
        alcance: 'Uso em poço e cisterna',
        construcao: 'Parafusos em aço inox',
      },
      buyerNotes:
        'Útil para comparar voltagem (127V/220V), kit de instalação e condições de entrega no Mercado Livre.',
    },
  ],
  faqs: [
    {
      question: 'Qual a diferença entre bomba submersa (caneta/poço) e submersível (drenagem)?',
      answer:
        'No uso comercial brasileiro, bombas submersas de poço são feitas para elevar água limpa a alturas maiores (caixas elevadas), enquanto bombas submersíveis de drenagem privilegiam grande volume de água em baixa altura e costumam aceitar sólidos leves.',
    },
    {
      question: 'Bomba vibratória pode ficar encostada no fundo de areia?',
      answer:
        'Não. Ela deve ficar suspensa por corda acima do fundo para não succionar areia ou lodo, o que danifica rapidamente a ventosa e as válvulas internas.',
    },
  ],
};

export const CERCA_ELETRICA_GUIDE: TechnicalGuide = {
  category: 'cerca-eletrica',
  pillar: 'cerca-energia',
  slug: 'cerca-eletrica-rural',
  title: 'Eletrificadores e Centrais de Cerca Elétrica Rural: Guia Comparativo',
  shortTitle: 'Cerca Elétrica Rural',
  metaDescription:
    'Comparativo de eletrificadores rurais Fortek, Sentinela, PPCR, Solar 50km e central JFL ECR-18 Plus para contenção de gado e segurança da sede.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Para piquetes próximos ou cercas pequenas de até 2 km lineares, eletrificadores compactos (como Fortek EF400 2,2 km) são suficientes se o isolamento estiver bem feito. Em pastagens amplas, divisa com vegetação encostando no fio ou locais sem energia elétrica da rede, priorize aparelhos com maior reserva de alcance nominal (30 km a 50 km) ou opção solar com bateria. Já para o perímetro residencial da sede, a central JFL ECR-18 Plus segue padrão predial com alarme.',
  idealFor: [
    'Divisão de piquetes de pastagem rotacionada para bovinos, equinos ou ovinos.',
    'Proteção de lavouras e hortas contra invasão de animais.',
    'Monitoramento perimetral da casa sede com central de cerca elétrica com sirene/bateria.',
  ],
  specChecklist: [
    {
      label: 'Alcance nominal vs. alcance real no campo',
      detail:
        'O alcance em quilômetros anunciado (ex.: 30 km, 40 km, 50 km) considera condições ideais. Capim encostando no arame, isoladores trincados e aterramento fraco reduzem drasticamente a distância efetiva.',
    },
    {
      label: 'Aterramento é metade do funcionamento',
      detail:
        'Sem hastes de aterramento adequadas ao solo (especialmente em regiões secas), mesmo eletrificadores potentes entregam choque fraco na cerca.',
    },
    {
      label: 'Uso rural (gado) x uso residencial (sede)',
      detail:
        'Eletrificadores rurais trabalham com maior energia por pulso (Joules) para vencer fugas de vegetação; centrais residenciais como JFL ECR-18 Plus são voltadas a muros com fio de aço inox e disparo de alarme.',
    },
  ],
  buyerPatterns: [
    'Entre os relatos mais comuns de compradores de eletrificadores rurais está a frustração inicial causada não pelo aparelho, mas por aterramento com apenas uma haste curta ou isoladores improvisados em madeira úmida.',
    'Em eletrificadores solares com bateria integrada, usuários destacam a independência da rede elétrica para piquetes afastados, recomendando posicionar o painel voltado ao norte com incidência solar livre de sombra.',
    'Na central JFL ECR-18 Plus, compradores costumam apontar facilidade de integração com sensores e sirene para proteção da sede do sítio.',
  ],
  tableColumns: [
    { key: 'alcance', label: 'Alcance declarado' },
    { key: 'alimentacao', label: 'Alimentação' },
    { key: 'tipo', label: 'Categoria de uso' },
    { key: 'recurso', label: 'Recurso principal' },
  ],
  products: [
    {
      linkId: 'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km',
      shortName: 'Fortek EF400 2,2 km Rural',
      idealProfile: 'Pequenos piquetes, hortas e chácaras de perímetro curto.',
      declaredSpecs: {
        alcance: '2,2 km declarados',
        alimentacao: 'Rede elétrica (ver tensão no anúncio)',
        tipo: 'Eletrificador rural compacto',
        recurso: 'Instalação simples em áreas curtas',
      },
      buyerNotes:
        'Compradores apontam bom funcionamento em cercas curtas e limpas, com custo acessível.',
    },
    {
      linkId: 'eletrificador-cerca-eletrica-gado-30km-ppcr',
      shortName: 'Eletrificador Gado 30 km PPCR',
      idealProfile: 'Manejo de gado em piquetes médios com maior reserva de potência.',
      declaredSpecs: {
        alcance: '30 km declarados',
        alimentacao: 'Conforme ficha do vendedor',
        tipo: 'Eletrificador rural para gado',
        recurso: 'Folga de potência para fugas leves',
      },
      buyerNotes:
        'Usuários citam boa resposta na contenção de bovinos quando o aterramento segue o mínimo recomendado pelo fabricante.',
    },
    {
      linkId: 'eletrificador-cerca-eletrica-rural-38km-sentinela',
      shortName: 'Sentinela 38 km Rural Automático',
      idealProfile: 'Propriedades rurais com múltiplas subdivisões de pasto.',
      declaredSpecs: {
        alcance: '38 km declarados',
        alimentacao: 'Bivolt automático (ver anúncio)',
        tipo: 'Eletrificador rural',
        recurso: 'Maior alcance nominal',
      },
      buyerNotes:
        'Relatos recorrentes destacam a praticidade do ajuste automático e recomendam uso de para-raios na linha rural.',
    },
    {
      linkId: 'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km',
      shortName: 'Fortek 40 km 127/220V',
      idealProfile: 'Cercas extensas com necessidade de energia estável.',
      declaredSpecs: {
        alcance: '40 km declarados',
        alimentacao: '127/220V',
        tipo: 'Eletrificador rural',
        recurso: 'Chaveamento 127/220V',
      },
      buyerNotes:
        'Avaliações ressaltam boa intensidade de pulso e reforçam atenção à capina sob o fio inferior.',
    },
    {
      linkId: 'eletrificador-solar-cerca-eletrica-rural-50km-bateria',
      shortName: 'Eletrificador Solar 50 km c/ Bateria',
      idealProfile: 'Áreas remotas do sítio sem energia da concessionária.',
      declaredSpecs: {
        alcance: '50 km declarados',
        alimentacao: 'Placa solar + bateria inclusa',
        tipo: 'Eletrificador solar autônomo',
        recurso: 'Independência de rede elétrica',
      },
      buyerNotes:
        'Compradores elogiam a autonomia em piquetes distantes, lembrando de limpar o painel solar periodicamente.',
    },
    {
      linkId: 'central-cerca-eletrica-ecr-18-plus-jfl-bateria-12v-branco',
      shortName: 'Central JFL ECR-18 Plus c/ Bateria 12V',
      idealProfile: 'Muros, portões e proteção perimetral da casa sede.',
      declaredSpecs: {
        alcance: 'Uso perimetral residencial/comercial',
        alimentacao: 'Rede + bateria backup 12V',
        tipo: 'Central de cerca com alarme',
        recurso: 'Monitoramento e disparo de sirene',
      },
      buyerNotes:
        'Usuários destacam confiabilidade da marca JFL e a autonomia garantida pela bateria 12V durante quedas de energia.',
    },
  ],
  faqs: [
    {
      question: 'Posso usar central residencial (como JFL ECR-18) para segurar gado no pasto?',
      answer:
        'Não é o equipamento adequado. Centrais residenciais têm baixa energia por pulso e disparam alarme em contato com mato. Para gado, utilize eletrificadores rurais dimensionados para manejo animal.',
    },
    {
      question: 'Por que escolher um aparelho de 30 km a 50 km para uma cerca de apenas 3 km?',
      answer:
        'A margem extra de potência compensa perdas naturais causadas por umidade, poeira nos isoladores e encoste ocasional de capim, mantendo o pulso eficiente ao longo de todo o perímetro.',
    },
  ],
};

export const GERADORES_GUIDE: TechnicalGuide = {
  category: 'geradores-energia',
  pillar: 'cerca-energia',
  slug: 'geradores-e-estacoes-de-energia',
  title: 'Geradores a Gasolina e Estações de Energia Portáteis para Sítios',
  shortTitle: 'Geradores e Estações de Energia',
  metaDescription:
    'Comparativo entre geradores a gasolina Toyama (850W a 3,1kW AVR), partida elétrica 3000W, gerador 24V e estação portátil Bluetti 320Wh/600W.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Para manter freezer, geladeira, iluminação e bombas leves funcionando em quedas prolongadas de energia na zona rural, geradores a gasolina com regulador AVR na faixa de 3.000 W (como o Toyama TG3100CXR) oferecem tensão mais estável e reserva para picos de partida. Já para silêncio absoluto dentro da casa, notebooks, roteadores e equipamentos sensíveis de baixa potência, uma estação portátil LFP/solar como a Bluetti 320Wh/600W evita ruído e combustível.',
  idealFor: [
    'Contingência em regiões rurais com quedas frequentes de energia após temporais.',
    'Alimentação de ferramentas elétricas em pontos da propriedade sem rede elétrica.',
    'Backup silencioso para internet via satélite, iluminação LED e eletrônicos na sede.',
  ],
  specChecklist: [
    {
      label: 'Pico de partida (motores e compressores)',
      detail:
        'Geladeiras, freezers e bombas d’água consomem de 2x a 3x a potência nominal no instante da partida. Dimensione o gerador considerando essa folga.',
    },
    {
      label: 'Regulador AVR e tensão (110V, 127V, 220V ou bivolt)',
      detail:
        'O AVR ajuda a estabilizar a tensão de saída. Em geradores bivolt com chave seletora, confira sempre a posição da chave e a redução de corrente por tomada.',
    },
    {
      label: 'Estação a bateria vs. gerador a combustão',
      detail:
        'Estações portáteis não produzem gases tóxicos e operam em silêncio dentro de casa, mas têm capacidade limitada em Wh; geradores a gasolina sustentam cargas maiores enquanto houver combustível.',
    },
  ],
  buyerPatterns: [
    'Compradores de geradores na faixa de 850 W costumam alertar que eles atendem iluminação e pequenas ferramentas, mas não suportam bombas de poço ou geladeiras grandes com pico de partida elevado.',
    'Nos modelos de 3,0 kW a 3,1 kW, avaliações destacam a necessidade de troca de óleo após as primeiras horas de amaciamento e uso de gasolina fresca (evitando combustível parado no carburador por meses).',
    'Em estações de energia portáteis como a Bluetti, usuários elogiam o silêncio e a portabilidade para internet rural e cargas leves, observando o limite de 600 W de potência contínua.',
  ],
  tableColumns: [
    { key: 'potencia', label: 'Potência / Capacidade' },
    { key: 'fonte', label: 'Fonte / Motor' },
    { key: 'tensao', label: 'Tensão de saída' },
    { key: 'destaque', label: 'Perfil de uso' },
  ],
  products: [
    {
      linkId: 'estacao-energia-premium-30-v2-bluetti-solar-320wh-600w-127v',
      shortName: 'Estação Bluetti 320Wh 600W 127V',
      idealProfile: 'Backup silencioso para internet rural, notebook e iluminação LED.',
      declaredSpecs: {
        potencia: '600 W · Bateria 320 Wh',
        fonte: 'Bateria portátil / recarga solar',
        tensao: '127V',
        destaque: 'Zero ruído e uso interno seguro',
      },
      buyerNotes:
        'Compradores ressaltam o silêncio total dentro da sede e a praticidade para manter roteador e eletrônicos ativos.',
    },
    {
      linkId: 'gerador-gasolina-toyama-tg950th-110-850w-monofasico',
      shortName: 'Toyama TG950TH-110 850W',
      idealProfile: 'Iluminação básica, carregadores e pequenas cargas 110V em campo.',
      declaredSpecs: {
        potencia: '850 W máximos (ver nominal)',
        fonte: 'Motor 2T a gasolina',
        tensao: '110V monofásico',
        destaque: 'Compacto e leve para transporte',
      },
      buyerNotes:
        'Relatos frequentes reforçam que se trata de gerador leve para cargas baixas, exigindo mistura 2T e não indicado para motores pesados.',
    },
    {
      linkId: 'gerador-inteligente-24v-1800w-caminhao-motorhome',
      shortName: 'Gerador Inteligente 24V 1800W',
      idealProfile: 'Bancos de baterias 24V, sistemas off-grid e apoio em veículos.',
      declaredSpecs: {
        potencia: '1800 W',
        fonte: 'Sistema gerador 24V',
        tensao: '24V DC (ver aplicação)',
        destaque: 'Voltado a bancos 24V / motorhome',
      },
      buyerNotes:
        'Compradores apontam necessidade de verificar compatibilidade elétrica com sistemas 24V antes da instalação.',
    },
    {
      linkId: 'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico',
      shortName: 'Toyama TG3100CXR 3,1 kW (Oferta A)',
      idealProfile: 'Backup residencial rural (geladeira, freezer e iluminação).',
      declaredSpecs: {
        potencia: '3,1 kW',
        fonte: 'Motor 4T a gasolina',
        tensao: 'Bivolt monofásico',
        destaque: 'Linha intermediária consolidada',
      },
      buyerNotes:
        'Usuários destacam estabilidade para eletrodomésticos essenciais da sede e facilidade de manutenção preventiva.',
    },
    {
      linkId: 'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-avr-115v-230v',
      shortName: 'Toyama TG3100CXR AVR 115V/230V (Oferta B)',
      idealProfile: 'Mesma faixa 3,1 kW com destaque explícito para regulador AVR.',
      declaredSpecs: {
        potencia: '3,1 kW',
        fonte: 'Gasolina 4T com AVR',
        tensao: 'Bivolt 115V / 230V',
        destaque: 'Regulador automático de tensão AVR',
      },
      buyerNotes:
        'Permite comparar condições de entrega e garantia do TG3100CXR AVR entre lojistas.',
    },
    {
      linkId: 'gerador-energia-3-75kva-3000w-partida-eletrica',
      shortName: 'Gerador 3,75 kVA 3000W Partida Elétrica',
      idealProfile: 'Quem precisa de acionamento facilitado na chave durante quedas de luz.',
      declaredSpecs: {
        potencia: '3,75 kVA / 3000 W',
        fonte: 'Gasolina com partida elétrica',
        tensao: 'Consultar seletor 110V/220V no anúncio',
        destaque: 'Partida elétrica',
      },
      buyerNotes:
        'Avaliações valorizam a partida elétrica para evitar esforço no retrátil em acionamentos noturnos ou sob chuva.',
    },
  ],
  faqs: [
    {
      question: 'Posso ligar um gerador a gasolina dentro da varanda fechada ou garagem?',
      answer:
        'Nunca. Geradores a combustão emitem monóxido de carbono e devem operar exclusivamente em área externa ventilada, protegidos da chuva direta sem confinamento.',
    },
    {
      question: 'Estação de energia de 600W toca geladeira de sítio?',
      answer:
        'Embora algumas geladeiras inverter modernas fiquem abaixo de 600 W em regime contínuo, compressores convencionais podem ter picos de partida superiores e drenar uma bateria de 320 Wh em poucas horas. Para geladeira e freezer, geradores de 3.000 W são mais seguros.',
    },
  ],
};
