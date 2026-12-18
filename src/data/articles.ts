import type { CategoryId, PillarId } from '../utils/links.ts';

export interface ArticleSpecItem {
  label: string;
  value: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface PriorityArticle {
  linkId: string;
  slug: string;
  pillar: PillarId;
  category: CategoryId;
  title: string;
  shortTitle: string;
  searchIntent: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  directAnswer: string;
  idealScenarios: string[];
  avoidScenarios: string[];
  declaredSpecs: ArticleSpecItem[];
  buyerInsights: string[];
  attentionPoint: string;
  faqs: ArticleFaq[];
}

export const ALL_ARTICLES: PriorityArticle[] = [
  {
    linkId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
    slug: 'rocadeira-knakasaki-75cc-motopoda',
    pillar: 'manutencao',
    category: 'rocadeiras-gasolina',
    title: 'Roçadeira Knakasaki 75cc 3,6 HP com Motopoda: Vale a Pena para Sítio e Pasto?',
    shortTitle: 'Roçadeira Knakasaki 75cc + Motopoda',
    searchIntent: 'roçadeira gasolina 75cc knakasaki motopoda para sítio e pasto',
    metaDescription:
      'Análise técnica da Roçadeira Gasolina 75cc 3,6 HP Knakasaki + Motopoda: especificações declaradas, uso em capim alto e poda de galhos no sítio.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'A Knakasaki 75cc 3,6 HP com kit motopoda faz sentido para quem precisa enfrentar capim fechado, braquiária alta e galhos baixos de pomar em um único conjunto motorizado. Em comparação com modelos de 43cc, entrega maior reserva de força declarada para lâmina metálica, exigindo em contrapartida cinto bem ajustado pelo peso maior da máquina.',
    idealScenarios: [
      'Limpeza de pasto sujo, braquiária alta e bordas de cerca em chácaras e sítios.',
      'Propriedades com pomar que demandam poda eventual de galhos baixos sem comprar motosserra separada.',
      'Operações com lâmina de três pontas ou disco em vegetação mais densa.',
    ],
    avoidScenarios: [
      'Se você busca apenas acabamento leve de gramado residencial pequeno ao redor da casa.',
      'Se o operador tem restrição lombar para jornadas longas com conjunto de maior cilindrada e acessório acoplável.',
    ],
    declaredSpecs: [
      { label: 'Cilindrada declarada', value: '75cc (motor 2 tempos a gasolina)' },
      { label: 'Potência anunciada', value: '3,6 HP' },
      { label: 'Configuração', value: 'Roçadeira lateral + haste de motopoda' },
      { label: 'Combustível', value: 'Gasolina comum + óleo 2T (proporção do manual)' },
    ],
    buyerInsights: [
      'Compradores costumam ressaltar a força do motor em capim alto e rebrota densa quando a carburação e a mistura 2T estão corretamente reguladas.',
      'Relatos frequentes destacam a utilidade prática do acessório de motopoda para podas pontuais, desde que a corrente receba lubrificação adequada antes do corte.',
      'Usuários recomendam conferir o aperto de todos os parafusos da haste bipartida e do guidão antes do primeiro dia de serviço pesado.',
    ],
    attentionPoint:
      'Conjunto mais pesado que roçadeiras de 43cc em jornadas longas; ajuste o colete/cinto duplo nos dois ombros e confira a mistura 2T antes de ligar.',
    faqs: [
      {
        question: 'A motopoda da Knakasaki 75cc substitui uma motosserra tradicional?',
        answer:
          'Ela atende muito bem podas altas e galhos de diâmetro moderado em pomar e bordas de cerca, mas não substitui uma motosserra dedicada para derrubada de árvores ou corte contínuo de toras grossas.',
      },
      {
        question: 'Qual óleo usar na roçadeira 75cc 2 tempos?',
        answer:
          'Utilize exclusivamente óleo 2 tempos específico para motores refrigerados a ar (nunca óleo de motor náutico ou 4 tempos), seguindo exatamente a proporção de mistura informada no manual que acompanha o kit.',
      },
      {
        question: 'Posso usar lâmina metálica e fio de nylon nesse modelo?',
        answer:
          'Sim. Roçadeiras laterais desse porte operam com carretel de nylon para grama próxima a cercas e obstáculos e com lâmina metálica para capim alto e vegetação fibrosa.',
      },
    ],
  },
  {
    linkId: 'rocadeira-2t-gasolina-aparador-motopoda',
    slug: 'rocadeira-2t-aparador-motopoda',
    pillar: 'manutencao',
    category: 'rocadeiras-gasolina',
    title: 'Roçadeira 2 Tempos a Gasolina Aparador + Motopoda Yosaka 63cc: quando o kit compensa',
    shortTitle: 'Roçadeira 2T Aparador + Motopoda Yosaka 63cc',
    searchIntent: 'roçadeira 2 tempos a gasolina aparador e motopoda yosaka 63cc vale a pena',
    metaDescription:
      'Análise técnica da Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc no Mercado Livre: ficha com divergências, resumo de 249 avaliações e quando o kit compensa.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    directAnswer:
      'O kit Yosaka 63cc entrega versatilidade para quem precisa roçar mato ao redor de cercas e fazer podas eventuais no pomar com um único motor. Compensa em chácaras de uso mensal, desde que o comprador confira as divergências de ficha na entrega e monte a haste bipartida com aperto e mistura 25:1 rigorosos.',
    idealScenarios: [
      'Chácaras e sítios até ~1,5 hectare com roçada periódica ao redor de cercas e poda eventual de galhos.',
      'Proprietários que preferem economizar espaço no galpão mantendo um único motor 2T em uso regular.',
      'Limpeza periódica de aceiros e galhos baixos em pomares domésticos com pausa entre turnos.',
    ],
    avoidScenarios: [
      'Uso florestal diário, pasto fechado contínuo ou derrubada frequente de madeira grossa.',
      'Quem busca ficha técnica 100% homogênea e rede autorizada local padronizada.',
    ],
    declaredSpecs: [
      { label: 'Marca / Cilindrada', value: 'Yosaka · 63cc (ficha) vs. 75 cc (título — divergência)' },
      { label: 'Potência declarada', value: '3 hp (ficha) vs. etiqueta 3.5HP (divergência)' },
      { label: 'Rotação / Peso / Tanque', value: '12.000 rpm · 8,7 kg · 1,1 L vs. 1,2 L' },
      { label: 'Mistura recomendada', value: '25:1 (40 ml de óleo 2T por litro de gasolina)' },
    ],
    buyerInsights: [
      'Compradores valorizam o custo de reunir roçadeira, lâmina e motopoda em um conjunto único com eixo bipartido fácil de transportar.',
      'Avaliações apontam que conferir aperto da haste bipartida, mistura 25:1 (40 ml/L) e lubrificação da ponteira antes de ligar evita folgas e vibração excessiva.',
      'Registros críticos (15 comentários de 1 estrela e 6 de 2 estrelas) concentram-se em dificuldade na partida inicial, ajuste de afogador/carburação ou peças faltantes na conferência da caixa.',
    ],
    attentionPoint:
      'Confira divergências de ficha (63cc vs. 75 cc, 3 hp vs. 3.5HP e tanque 1,1 L vs. 1,2 L) e valide todos os acessórios na entrega antes de abastecer.',
    faqs: [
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
    ],
  },
  {
    linkId: 'bomba-pressurizadora-jst-p300-220v-320w',
    slug: 'bomba-pressurizadora-jst-p300-320w',
    pillar: 'agua-irrigacao',
    category: 'bombas-pressurizadoras',
    title: 'Bomba Pressurizadora JST P300 220V 320W: Para Casas de Sítio com Múltiplos Pontos',
    shortTitle: 'Bomba Pressurizadora JST P300 320W',
    searchIntent: 'bomba pressurizadora jst p300 220v 320w silenciosa para chácara',
    metaDescription:
      'Ficha técnica declarada e critérios de compra da Bomba Pressurizadora JST P300 220V 320W: quando escolher 320W no lugar de 120W na sede do sítio.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'A JST P300 de 320W em 220V ocupa o degrau intermediário ideal para casas de sítio onde modelos compactos de 120W ficam fracos ao abrir dois chuveiros ou torneira de cozinha ao mesmo tempo. É voltada a instalações hidráulicas pós-caixa que buscam ganho real de pressão sem o ruído elevado de bombas periféricas comuns.',
    idealScenarios: [
      'Casas rurais com dois banheiros ou uso simultâneo de chuveiro, máquina de lavar e torneira.',
      'Propriedades com caixa d’água baixa onde a gravidade não entrega pressão suficiente para ducha ou aquecedor.',
      'Instalações próximas a dormitórios onde o funcionamento silencioso faz diferença.',
    ],
    avoidScenarios: [
      'Imóveis rurais atendidos exclusivamente por rede elétrica 127V sem circuito 220V.',
      'Captação de água de poço ou cisterna subterrânea (não é bomba autoescorvante nem submersa).',
    ],
    declaredSpecs: [
      { label: 'Potência declarada', value: '320 W' },
      { label: 'Tensão elétrica', value: '220V monofásico' },
      { label: 'Perfil acústico', value: 'Compacta silenciosa (conforme fabricante)' },
      { label: 'Aplicação', value: 'Pressurização de rede hidráulica pós-caixa' },
    ],
    buyerInsights: [
      'Compradores costumam migrar para a faixa de 320W quando percebem que bombas de 120W atendem bem apenas um ponto aberto por vez.',
      'Relatos técnicos recorrentes reforçam a instalação de registro de passagem e válvula de retenção conforme o esquema hidráulico para evitar retorno para a caixa.',
      'Em áreas rurais com oscilação elétrica, usuários recomendam disjuntor exclusivo compatível com o circuito 220V.',
    ],
    attentionPoint:
      'Opera exclusivamente em 220V e deve trabalhar sempre afogada após a saída da caixa d’água — nunca utilize a seco ou para puxar água de cisterna baixa.',
    faqs: [
      {
        question: 'Qual a vantagem da JST P300 de 320W frente a uma bomba de 120W?',
        answer:
          'Com 320W, há maior reserva hidráulica para segurar dois pontos de consumo simultâneos (como dois banheiros ou banheiro + cozinha) sem queda brusca de jato.',
      },
      {
        question: 'Posso instalar em sítio com energia apenas 127V?',
        answer:
          'Não diretamente. Este modelo é declarado em 220V; usar em 127V compromete o funcionamento ou exige adequação elétrica/autotransformador dimensionado.',
      },
      {
        question: 'Ela serve para irrigar horta grande diretamente do açude?',
        answer:
          'Não é a função dela. Para captação em açude ou poço com distância longa, utilize bomba centrífuga ou bomba submersa específica.',
      },
    ],
  },
  {
    linkId: 'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2',
    slug: 'bomba-pressurizadora-tssaper-tbfl120-120w',
    pillar: 'agua-irrigacao',
    category: 'bombas-pressurizadoras',
    title: 'Bomba Pressurizadora Tssaper TBFL120 120W 1600L/h: Para Chuveiro e Água Quente/Fria',
    shortTitle: 'Pressurizadora Tssaper TBFL120 120W',
    searchIntent: 'bomba pressurizadora tssaper tbfl120 120w 1600lh agua quente e fria',
    metaDescription:
      'Entenda quando a Tssaper TBFL120 120W 1600L/h resolve baixa pressão em chuveiros e torneiras do sítio, e o papel do fluxostato em água quente e fria.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'A Tssaper TBFL120 (120W e 1.600 L/h declarados) foi projetada para dar pressão silenciosa a 1 ou 2 pontos internos — como chuveiro, torneira ou aquecedor de passagem — em casas de chácara onde a caixa d’água fica logo acima da laje. Compatível com água quente e fria, exige um pequeno fluxo natural inicial para disparar o fluxostato.',
    idealScenarios: [
      'Banheiro único ou suíte principal onde o chuveiro sai fraco por caixa d’água baixa.',
      'Torneiras e misturadores de cozinha com água fria ou linha aquecida.',
      'Instalações dentro do forro ou ao lado da caixa onde o baixo ruído é indispensável.',
    ],
    avoidScenarios: [
      'Quando a caixa d’água está abaixo ou exatamente nivelada sem vazão mínima para acionar o fluxostato no automático.',
      'Residências rurais grandes que abrem três ou quatro pontos de água ao mesmo tempo.',
    ],
    declaredSpecs: [
      { label: 'Potência declarada', value: '120 W' },
      { label: 'Vazão máxima anunciada', value: '1.600 L/h' },
      { label: 'Compatibilidade térmica', value: 'Água quente e fria (conforme anúncio)' },
      { label: 'Perfil operacional', value: 'Silenciosa com acionamento automático' },
    ],
    buyerInsights: [
      'Compradores destacam que a operação quase imperceptível permite instalar próximo a quartos sem incômodo noturno.',
      'O ponto mais citado nas avaliações é conferir se existe um filete mínimo de passagem natural antes da bomba ligar; sem esse desnível mínimo, o fluxostato não arma no modo automático.',
      'Usuários também reforçam conferir a tensão selecionada no anúncio antes de finalizar a compra.',
    ],
    attentionPoint:
      'Por trabalhar com sensor de fluxo (fluxostato), precisa de pequeno desnível/vazão inicial para acionar sozinha e exige confirmação da voltagem no anúncio.',
    faqs: [
      {
        question: '1.600 L/h dá conta de um chuveiro e uma torneira ao mesmo tempo?',
        answer:
          'Atende um chuveiro com folga ou um ponto principal mais uma torneira de uso leve. Para múltiplos banheiros simultâneos, modelos de 320W a 360W são mais indicados.',
      },
      {
        question: 'A bomba TBFL120 fica ligada o tempo todo na energia?',
        answer:
          'Ela permanece energizada em espera e aciona o motor apenas quando detecta passagem de água ao abrir o registro, desligando ao fechar.',
      },
      {
        question: 'Posso usar antes de um aquecedor a gás no sítio?',
        answer:
          'Sim, pressurizadoras de 120W ajudam a atingir a vazão mínima necessária para acionar o aquecedor a gás quando a caixa tem pouca altura, respeitando o sentido da seta hidráulica.',
      },
    ],
  },
  {
    linkId: 'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst',
    slug: 'bomba-submersa-caneta-jst2-1-4hp',
    pillar: 'agua-irrigacao',
    category: 'bombas-submersas',
    title: 'Bomba Submersa Caneta JST2 2,5" 1/4HP (50L / 32m): Quando Usar em Poço Estreito',
    shortTitle: 'Bomba Caneta JST2 2,5" 1/4HP',
    searchIntent: 'bomba submersa caneta jst2 2.5 polegadas 1/4hp 32m poço artesiano',
    metaDescription:
      'Análise técnica da Bomba Submersa Caneta JST2 2,5" 1/4HP 50L 32m Monofásica: aplicação em poços tubulares estreitos, altura manométrica e proteção.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'A Bomba Submersa Caneta JST2 de 2,5 polegadas e 1/4 HP é indicada para poços tubulares estreitos (com revestimento a partir de 3 polegadas) que demandam elevação de água limpa até uma altura total declarada de 32 metros e vazão nominal de 50 L/min. É a solução correta quando bombas vibratórias tradicionais não cabem no diâmetro do tubo.',
    idealScenarios: [
      'Poços semiartesianos estreitos onde apenas bombas tipo caneta de 2,5" descem com folga.',
      'Abastecimento de caixa d’água elevada na sede ou reservatório de horta a partir de água limpa.',
      'Substituição econômica em poços rasos a médios dentro do limite de 32 m de recalque total.',
    ],
    avoidScenarios: [
      'Poços novos ainda com muita areia em suspensão ou drenagem de água barrenta/suja.',
      'Poços fundos cujo desnível total (lâmina d’água + subida até a caixa + perdas) ultrapasse a faixa de 32 m.',
    ],
    declaredSpecs: [
      { label: 'Formato / Diâmetro', value: 'Submersa tipo caneta · 2,5 polegadas' },
      { label: 'Potência declarada', value: '1/4 HP · Monofásica' },
      { label: 'Vazão / Altura nominal', value: '50 L/min · até 32 m declarados' },
      { label: 'Fluido indicado', value: 'Água limpa (isenta de areia grossa)' },
    ],
    buyerInsights: [
      'Compradores escolhem o corpo estreito de 2,5" justamente para poços revestidos com tubo fino onde outros modelos ficam presos.',
      'Relatos recorrentes ressaltam a importância de calcular o comprimento correto do cabo elétrico submersível com emenda bem vedada (termo-retrátil/autofusão).',
      'Usuários recomendam instalar sempre cabo de aço ou corda resistente presa à alça superior da bomba, jamais sustentando o peso pelo fio elétrico.',
    ],
    attentionPoint:
      'Não opera a seco nem tolera excesso de areia; some a profundidade da água até a altura da caixa d’água (MCA) e use proteção elétrica contra surtos rurais.',
    faqs: [
      {
        question: 'Uma bomba caneta de 32m funciona em um poço de 30m de profundidade?',
        answer:
          'Se a água estiver a 30 metros e ainda precisar subir mais 5 metros até a caixa d’água na torre, a altura manométrica total (MCA) somará mais de 35 metros, deixando a vazão muito baixa ou nula no topo. Sempre some desnível + caixa + perdas da tubulação.',
      },
      {
        question: 'Qual a diferença da bomba caneta JST2 para uma bomba sapo/vibratória?',
        answer:
          'A bomba caneta tem diâmetro bem menor (2,5") para entrar em poços tubulares estreitos e trabalha com rotor centrífugo multiestágio mais silencioso, enquanto a vibratória é mais larga e própria para poço caipira ou cisterna.',
      },
      {
        question: 'Posso usar a JST2 para esvaziar açude ou água suja?',
        answer:
          'Não. Partículas sólidas, barro e folhas travam o rotor de bombas tipo caneta. Para água suja ou drenagem, use uma bomba submersível de drenagem.',
      },
    ],
  },
  {
    linkId: 'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico',
    slug: 'gerador-toyama-tg3100cxr-3-1kw',
    pillar: 'cerca-energia',
    category: 'geradores-energia',
    title: 'Gerador Toyama TG3100CXR 3,1 kW Bivolt: Como Dimensionar para Geladeira e Freezer no Sítio',
    shortTitle: 'Gerador Toyama TG3100CXR 3,1 kW',
    searchIntent: 'gerador portátil toyama tg3100cxr bivolt 3.1 kw para sítio',
    metaDescription:
      'Guia técnico do Gerador Portátil Toyama TG3100CXR 3,1 kW Bivolt a gasolina: cargas suportadas no sítio, picos de partida, chave bivolt e cuidados 4T.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'O Toyama TG3100CXR de 3,1 kW bivolt é um dos formatos mais equilibrados para contingência residencial rural: tem folga para segurar geladeira, freezer, iluminação LED e eletrônicos essenciais da sede durante quedas de energia após temporais, onde geradores pequenos de 850W não suportam o pico de partida do compressor.',
    idealScenarios: [
      'Backup de energia na sede do sítio para freezer, geladeira, roteador e lâmpadas.',
      'Uso eventual de ferramentas elétricas (furadeira, lixadeira ou serra leve) longe da rede elétrica.',
      'Propriedades em zonas rurais sujeitas a apagões de várias horas.',
    ],
    avoidScenarios: [
      'Alimentar cargas pesadas simultâneas como chuveiro elétrico de 5500W, máquina de solda grande ou motor trifásico.',
      'Uso dentro de cômodos fechados ou varandas sem circulação aberta de ar.',
    ],
    declaredSpecs: [
      { label: 'Potência máxima declarada', value: '3,1 kW' },
      { label: 'Motorização', value: '4 Tempos a gasolina (óleo no cárter separado)' },
      { label: 'Tensão de saída', value: 'Bivolt monofásico (115V / 230V via seletor)' },
      { label: 'Aplicação', value: 'Portátil para backup residencial e ferramentas' },
    ],
    buyerInsights: [
      'Compradores destacam a estabilidade da linha 3,1 kW da Toyama para segurar geladeira e freezer sem desarmar com facilidade na partida.',
      'Relato unânime em geradores 4T: o equipamento costuma chegar seco para transporte, sendo obrigatório colocar óleo no cárter antes de puxar a partida.',
      'Usuários experientes recomendam ligar um equipamento por vez (primeiro o freezer/geladeira, depois iluminação) e checar a chave seletora de tensão antes de plugar cargas.',
    ],
    attentionPoint:
      'Abasteça óleo 4T antes da primeira partida, confira a chave seletora 115V/230V e opere sempre ao ar livre ventilado por conta do monóxido de carbono.',
    faqs: [
      {
        question: 'O gerador Toyama TG3100CXR 3,1 kW toca chuveiro elétrico?',
        answer:
          'Não. Chuveiros elétricos comuns consomem de 4.500 W a 7.500 W de forma contínua, muito acima da capacidade de um gerador de 3,1 kW.',
      },
      {
        question: 'Posso ligar direto na tomada da casa do sítio?',
        answer:
          'Nunca ligue o gerador direto em uma tomada comum sem chave reversora instalada por eletricista, pois há risco grave de choque na rede da concessionária e queima do equipamento quando a luz voltar.',
      },
      {
        question: 'Qual manutenção evita problemas quando o gerador passa meses parado?',
        answer:
          'Realizar a primeira troca de óleo após o amaciamento indicado no manual, acionar o motor por alguns minutos mensalmente e evitar gasolina envelhecida no carburador.',
      },
    ],
  },
  {
    linkId: 'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km',
    slug: 'eletrificador-cerca-fortek-ef400-2-2km',
    pillar: 'cerca-energia',
    category: 'cerca-eletrica',
    title: 'Eletrificador Fortek EF400 2,2 km: Para Pequenos Piquetes, Hortas e Chácaras',
    shortTitle: 'Eletrificador Fortek EF400 2,2 km',
    searchIntent: 'eletrificador cerca elétrica rural fortek ef400 2.2km vale a pena',
    metaDescription:
      'Análise do Eletrificador de Cerca Elétrica Rural Fortek EF400 2,2 km: quando a faixa de 2,2 km atende bem no sítio e cuidados essenciais de aterramento.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'O Fortek EF400 (alcance nominal declarado de 2,2 km) é uma opção compacta e econômica pensada para cercas curtas e limpas — como proteção de horta, pomar, galinheiro ou piquete próximo à tomada da sede. Não foi dimensionado para quilômetros de pasto sujo com capim encostando no arame.',
    idealScenarios: [
      'Cercas elétricas curtas em volta de hortas, canteiros ou pomar contra cães, suínos ou gado solto.',
      'Pequeno piquete próximo ao curral ou sede com energia elétrica disponível.',
      'Chácaras com perímetro linear bem abaixo de 1 km real e manutenção frequente da vegetação sob o fio.',
    ],
    avoidScenarios: [
      'Divisões extensas de pastagem ou cercas com muita braquiária encostando nos fios.',
      'Locais distantes sem ponto de energia da concessionária.',
    ],
    declaredSpecs: [
      { label: 'Alcance linear declarado', value: '2,2 km (condições ideais de isolamento)' },
      { label: 'Categoria', value: 'Eletrificador de cerca elétrica rural compacto' },
      { label: 'Marca', value: 'Fortek' },
      { label: 'Aplicação', value: 'Pequenos perímetros rurais e chácaras' },
    ],
    buyerInsights: [
      'Compradores avaliam bem o custo-benefício quando utilizado exatamente dentro do limite de pequenas chácaras e piquetes curtos.',
      'Queixas comuns de choque fraco em aparelhos compactos costumam estar ligadas a aterramento insuficiente (apenas uma haste curta ou solo muito seco) ou arame encostado em madeira sem isolador.',
      'Usuários recomendam manter roçada constante abaixo do fio inferior para evitar perda de tensão para o solo.',
    ],
    attentionPoint:
      'Alcance de 2,2 km considera linha limpa e bem isolada; mantenha o mato aparado sob o arame e faça aterramento adequado conforme manual.',
    faqs: [
      {
        question: 'Um eletrificador de 2,2 km serve para uma cerca com 2 km de extensão real?',
        answer:
          'Na prática rural, trabalha muito no limite. Se a cerca tiver 2 km lineares com mais de um fio e alguma vegetação tocando, o ideal é escolher um modelo de maior alcance (como 30 km ou 40 km) para manter o pulso forte.',
      },
      {
        question: 'Posso usar arame farpado no eletrificador Fortek EF400?',
        answer:
          'Não é recomendado. O padrão seguro e eficiente para cerca elétrica rural é arame liso galvanizado específico com isoladores plásticos ou de porcelana de boa qualidade.',
      },
      {
        question: 'Quantas hastes de aterramento devo instalar?',
        answer:
          'Siga o mínimo especificado no manual do aparelho; mesmo em cercas pequenas, garantir hastes bem cravadas em solo firme (preferencialmente úmido) define a força real do pulso.',
      },
    ],
  },
  {
    linkId: 'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km',
    slug: 'eletrificador-cerca-fortek-40km',
    pillar: 'cerca-energia',
    category: 'cerca-eletrica',
    title: 'Eletrificador Fortek 40 km 127/220V: Potência para Pastagens e Piquetes Maiores',
    shortTitle: 'Eletrificador Fortek 40 km 127/220V',
    searchIntent: 'eletrificador cerca elétrica rural fortek 40km 127 220v gado',
    metaDescription:
      'Especificações declaradas e orientações práticas do Eletrificador Cerca Elétrica Fortek 40 km 127/220V para contenção de gado e pastagens no sítio.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    directAnswer:
      'O eletrificador Fortek de 40 km (127/220V) atende propriedades que precisam de margem real de energia na linha para conter bovinos e equinos em piquetes médios e grandes. A folga nominal de 40 km compensa perdas inevitáveis causadas por umidade, poeira nos isoladores e contato ocasional de capim no fio.',
    idealScenarios: [
      'Contenção de gado em piquetes rotacionados ou divisas maiores de sítio e fazenda.',
      'Propriedades onde modelos compactos (2 a 5 km) perderam força por umidade ou fuga em vegetação.',
      'Instalações ligadas à rede elétrica com necessidade de compatibilidade 127V ou 220V.',
    ],
    avoidScenarios: [
      'Piquetes isolados no meio da mata sem rede elétrica (prefira modelo solar com bateria).',
      'Muros residenciais urbanos com alarme integrado (para sede, use central predial com sirene).',
    ],
    declaredSpecs: [
      { label: 'Alcance linear declarado', value: '40 km (condições ideais)' },
      { label: 'Alimentação elétrica', value: '127V / 220V' },
      { label: 'Categoria', value: 'Eletrificador rural de médio/alto alcance' },
      { label: 'Uso indicado', value: 'Contenção de gado e subdivisão de pastos' },
    ],
    buyerInsights: [
      'Compradores destacam a resposta perceptivelmente mais firme no pulso em comparação a eletrificadores de entrada quando o aterramento segue o padrão recomendado.',
      'Avaliações reforçam verificar a seleção correta entre 127V e 220V antes de energizar o equipamento.',
      'Em zonas rurais abertas, usuários recomendam instalar protetor/desviador de raios na linha da cerca para preservar a placa interna durante tempestades.',
    ],
    attentionPoint:
      'Confira a tensão (127V ou 220V) antes de ligar, capriche no conjunto de hastes de aterramento e utilize para-raios dedicado na linha da cerca.',
    faqs: [
      {
        question: 'Se minha cerca tem apenas 4 km de arame, um aparelho de 40 km machuca o animal?',
        answer:
          'O choque da cerca elétrica rural trabalha com pulsos curtos de alta tensão e baixa corrente contínua para efeito psicológico de respeito ao limite, não letal. A folga de 40 km serve para manter o pulso eficiente mesmo quando há perdas naturais por capim e umidade.',
      },
      {
        question: 'Por que o aparelho liga na luz, mas a cerca fica sem choque na ponta?',
        answer:
          'Na grande maioria dos casos relatados no campo, o problema está em emenda oxidada de arame, isolador rachado encostando em mourão úmido ou aterramento subdimensionado perto do aparelho.',
      },
      {
        question: 'Devo instalar o aparelho dentro de abrigo?',
        answer:
          'Sim. Mesmo com carcaça resistente, instalar o eletrificador protegido da chuva direta e do sol forte prolonga a vida útil dos componentes eletrônicos.',
      },
    ],
  },
];

export const ARTICLES_BY_SLUG: Record<string, PriorityArticle> = ALL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.slug] = article;
    return acc;
  },
  {} as Record<string, PriorityArticle>
);

export const ARTICLES_BY_LINK_ID: Record<string, PriorityArticle> = ALL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.linkId] = article;
    return acc;
  },
  {} as Record<string, PriorityArticle>
);

export function getArticleByLinkId(linkId: string): PriorityArticle | undefined {
  return ARTICLES_BY_LINK_ID[linkId];
}

export function getArticlesByPillar(pillar: PillarId): PriorityArticle[] {
  return ALL_ARTICLES.filter((article) => article.pillar === pillar);
}

export function getArticlesByCategory(category: CategoryId): PriorityArticle[] {
  return ALL_ARTICLES.filter((article) => article.category === category);
}
