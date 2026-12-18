import type { TechnicalGuide } from './guideTypes.ts';

export const ROCADEIRAS_GUIDE: TechnicalGuide = {
  category: 'rocadeiras-gasolina',
  pillar: 'manutencao',
  slug: 'rocadeiras-a-gasolina',
  title: 'Roçadeiras a Gasolina para Sítio e Chácara: Comparativo Técnico',
  shortTitle: 'Roçadeiras a Gasolina',
  metaDescription:
    'Comparativo de roçadeiras a gasolina de 43cc a 78cc (2T e kits 4 em 1 com motopoda) baseado em ficha técnica declarada e relatos de compradores.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Para manutenção periódica de capim alto, braquiária e limpeza de cercas em sítios de até 2 hectares, modelos laterais 2 tempos entre 43cc e 52cc atendem bem com menor peso operacional. Já áreas mais densas, rebrota lenhosa ou uso com acessório de motopoda exigem atenção redobrada à cilindrada real declarada, sistema de embreagem e disponibilidade de peças de reposição.',
  idealFor: [
    'Limpeza de aceiros, entorno de cercas, pomares e barrancos onde o carrinho não alcança.',
    'Propriedades que também precisam de poda alta eventual com haste acoplável (kits 4 em 1 ou motopoda).',
    'Gestores de chácaras sem rede elétrica próxima ao ponto de roçada.',
  ],
  scenarios: [
    {
      propertyProfile: 'Chácara até 1 hectare com manutenção mensal de gramado e cercas',
      recommendedChoice: 'Roçadeira lateral 43cc 2T (ex.: Fortg FG9130)',
      avoidIf: 'Se você precisa derrubar rebrota lenhosa grossa ou trabalhar o dia todo em pasto fechado.',
    },
    {
      propertyProfile: 'Sítio produtivo com pomar que exige roçada e poda eventual de galhos',
      recommendedChoice: 'Kits 52cc 4 em 1 ou modelos com motopoda acoplável (tanque 1200 ml)',
      avoidIf: 'Se o operador não quiser montar/lubrificar haste bipartida ou já possuir motosserra dedicada.',
    },
    {
      propertyProfile: 'Pasto sujo, braquiária alta e limpeza contínua de divisas',
      recommendedChoice: 'Motores de maior cilindrada declarada (75cc a 78cc com lâmina metálica)',
      avoidIf: 'Se o foco for apenas acabamento delicado ao redor de canteiros e jardins da sede.',
    },
  ],
  specChecklist: [
    {
      label: 'Cilindrada e motor (2T)',
      detail:
        'Motores 2 tempos funcionam com mistura de gasolina e óleo 2T na proporção indicada no manual do fabricante. Confira se o tanque declarado (ex.: 1200 ml) condiz com a autonomia desejada.',
    },
    {
      label: 'Configuração de acessórios (2 em 1 / 4 em 1)',
      detail:
        'Kits multifuncionais incluem lâmina, carretel de nylon e, em alguns anúncios, sabre de motopoda ou podador. Verifique o sistema de encaixe do eixo bipartido antes da compra.',
    },
    {
      label: 'Cinto de sustentação e guidão',
      detail:
        'O peso somado ao tanque cheio exige colete/cinto duplo bem ajustado para evitar sobrecarga lombar em jornadas acima de 40 minutos.',
    },
  ],
  buyerPatterns: [
    'Entre os pontos citados com frequência por compradores em modelos 2T de entrada e intermediários está a necessidade de ajuste fino de carburação e atenção à proporção correta de óleo 2T nas primeiras partidas.',
    'Em kits 4 em 1 com haste bipartida, relatos recorrentes apontam que a conferência do aperto dos parafusos e da lubrificação da caixa de engrenagens antes do primeiro uso evita folgas prematuras.',
    'Compradores também costumam mencionar que o carretel de nylon original de fábrica tende a ser simples, sendo comum a substituição por fio mais espesso ou lâmina de três pontas conforme o tipo de mato.',
  ],
  tableColumns: [
    { key: 'motor', label: 'Motor / Cilindrada' },
    { key: 'potencia', label: 'Potência / Rotação' },
    { key: 'tanque', label: 'Tanque / Formato' },
    { key: 'aplicacao', label: 'Destaque do anúncio' },
  ],
  products: [
    {
      linkId: 'rocadeira-2t-gasolina-aparador-motopoda',
      shortName: 'Yosaka 2T 63cc Aparador + Motopoda',
      idealProfile: 'Uso misto em chácara com roçada leve e poda alta ocasional.',
      declaredSpecs: {
        motor: '63cc (vs. 75 cc div.) · 2T',
        potencia: '3 hp (etiq. 3.5HP) · 12.000 rpm',
        tanque: '1,1 L / 1,2 L · 8,7 kg',
        aplicacao: 'Kit Yosaka com aparador + motopoda',
      },
      buyerNotes:
        'Com média de 4,3 de 5 em 249 avaliações (coleta 18/12/2026), compradores valorizam a versatilidade do conjunto e reforçam a conferência de aperto e mistura 25:1 (40 ml/L).',
      attentionPoint: 'Conferir divergências de ficha (63cc vs. 75 cc), mistura 25:1, lubrificação da corrente e aperto da haste bipartida antes de operar.',
    },
    {
      linkId: 'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda',
      shortName: 'Knakasaki 75cc 3.6HP + Motopoda',
      idealProfile: 'Capim fechado e limpeza de galhos baixos em pomares.',
      declaredSpecs: {
        motor: '75cc a gasolina',
        potencia: '3,6 HP declarados',
        tanque: 'Lateral multifuncional',
        aplicacao: 'Inclui motopoda no kit',
      },
      buyerNotes:
        'Relatos recorrentes destacam força elevada para capim denso, mas pedem atenção ao peso total e ao uso de cinto confortável.',
      attentionPoint: 'Conjunto mais pesado em jornadas longas; exige colete bem ajustado e mistura 2T correta.',
    },
    {
      linkId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
      shortName: 'Nakasaki 2T 78cc 3,8HP Profissional',
      idealProfile: 'Limpeza pesada de pasto sujo e vegetação alta.',
      declaredSpecs: {
        motor: '2T 78cc a gasolina',
        potencia: '3,8 HP declarados',
        tanque: 'Lateral linha pesada',
        aplicacao: 'Foco em roçada contínua',
      },
      buyerNotes:
        'Entre os comentários frequentes, usuários ressaltam boa entrega de torque e recomendam conferir aperto e mistura 2T rigorosa.',
      attentionPoint: 'Requer revisão inicial de parafusos e consumo mais alto compatível com a cilindrada declarada.',
    },
    {
      linkId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
      shortName: 'Mestri M-402 52cc 4 em 1',
      idealProfile: 'Manutenção versátil de sítio (grama, cerca viva e galhos).',
      declaredSpecs: {
        motor: '52cc a gasolina',
        potencia: '1450 W declarados',
        tanque: '1200 ml · Lateral',
        aplicacao: 'Conjunto 4 em 1 com acessórios',
      },
      buyerNotes:
        'Usuários citam o tanque de 1200 ml como prático para reduzir paradas e recomendam revisar a lubrificação da ponteira na montagem.',
      attentionPoint: 'Lubrificar a caixa de engrenagens na primeira montagem e conferir o encaixe de cada implemento.',
    },
    {
      linkId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
      shortName: 'Fortg FG9130 43cc 2T Semiprofissional',
      idealProfile: 'Chácaras e sítios com manutenção regular de gramados e cercas.',
      declaredSpecs: {
        motor: '43cc 2T a gasolina',
        potencia: 'Semiprofissional (ver anúncio)',
        tanque: 'Lateral tradicional',
        aplicacao: 'Conjunto focado em roçada',
      },
      buyerNotes:
        'Compradores apontam bom equilíbrio entre peso e consumo para roçadas rotineiras em terrenos médios.',
      attentionPoint: 'Para mato lenhoso ou uso diário intenso, modelos 52cc ou superiores dão mais folga de torque.',
    },
    {
      linkId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
      shortName: 'The Black Tools 52cc 4 em 1',
      idealProfile: 'Propriedades que buscam múltiplos implementos em um único motor.',
      declaredSpecs: {
        motor: '52cc a gasolina',
        potencia: '9500 RPM declarados',
        tanque: '1200 ml · Lateral',
        aplicacao: 'Kit 4 em 1 com acessórios',
      },
      buyerNotes:
        'Avaliações costumam mencionar bom custo por implemento incluso, reforçando o cuidado no alinhamento do eixo bipartido.',
      attentionPoint: 'Carretel original de fábrica costuma ser básico; considere fio de nylon reforçado.',
    },
  ],
  faqs: [
    {
      question: 'Qual a diferença prática entre roçadeira 43cc e 52cc (ou acima) para sítio?',
      answer:
        'Modelos de 43cc tendem a ser mais leves e econômicos para gramados altos e manutenção mensal. Acima de 52cc, há maior reserva de torque para capim muito fechado e uso com lâmina metálica, embora com maior peso e consumo.',
    },
    {
      question: 'Kits 4 em 1 com motopoda valem a pena?',
      answer:
        'São práticos para podas eventuais sem comprar uma segunda máquina dedicada, desde que o operador respeite o encaixe da haste bipartida, a lubrificação da corrente da motopoda e os limites de altura do equipamento.',
    },
  ],
};

export const MOTOSSERRAS_GUIDE: TechnicalGuide = {
  category: 'motosserras-gasolina',
  pillar: 'manutencao',
  slug: 'motosserras-a-gasolina',
  title: 'Motosserras a Gasolina para Sítio: Poda, Lenha e Corte Rural',
  shortTitle: 'Motosserras a Gasolina',
  metaDescription:
    'Comparativo de motosserras a gasolina Stihl, Husqvarna, Toyama e Mestri (35cc a 61,5cc) analisadas por sabre, potência e relatos de compradores.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Para podas em pomar, preparo de lenha e limpeza de galhos caídos em pequenas propriedades, motosserras leves entre 30cc e 40cc com sabre de 14" (como Stihl MS 162 e Husqvarna 120) oferecem maior controle e menor fadiga. Troncos de maior diâmetro e desdobro frequente justificam máquinas de 52cc a 61,5cc com sabres de 18" a 20".',
  idealFor: [
    'Poda de árvores frutíferas e limpeza de árvores caídas após chuvas e ventos.',
    'Corte de lenha para fogão a lenha, forno ou aquecimento no sítio.',
    'Desdobro e manejo de madeira em propriedades com demanda recorrente.',
  ],
  scenarios: [
    {
      propertyProfile: 'Chácara com pomar e lenha eventual para fogão ou lareira',
      recommendedChoice: 'Motosserra leve de entrada (Stihl MS 162 ou Husqvarna 120 35cc / sabre 14")',
      avoidIf: 'Se o objetivo frequente for derrubar ou desdobrar toras grossas acima de 35 cm.',
    },
    {
      propertyProfile: 'Sítio com limpeza de árvores caídas e mourões médios',
      recommendedChoice: 'Faixa de 52cc a 58cc com sabre de 18" a 20" (Toyama TCS58H ou Mestri 52cc)',
      avoidIf: 'Se o operador prioriza máquina leve para podas em altura ou uso esporádico.',
    },
    {
      propertyProfile: 'Manejo florestal intenso e madeira dura em fazenda',
      recommendedChoice: 'Motosserra robusta acima de 60cc (Husqvarna 61 61,5cc 3,9HP)',
      avoidIf: 'Se o uso for apenas jardinagem doméstica, onde o peso elevado cansa rapidamente.',
    },
  ],
  specChecklist: [
    {
      label: 'Tamanho do sabre (14", 18" ou 20")',
      detail:
        'Sabres menores reduzem o peso na ponta e facilitam podas. Sabres longos ampliam o alcance em toras espessas, mas exigem motor compatível.',
    },
    {
      label: 'Rede de assistência e peças de reposição',
      detail:
        'Corrente, sabre, filtro de ar e velas são itens de desgaste natural. Avalie a facilidade de encontrar peças compatíveis na sua região.',
    },
    {
      label: 'Documentação e licença ambiental (IBAMA / porte)',
      detail:
        'No Brasil, a posse e o uso de motosserra exigem cadastro/Licença para Porte e Uso (LPU) junto ao IBAMA conforme legislação vigente.',
    },
  ],
  buyerPatterns: [
    'Entre compradores de modelos consagrados de entrada (Stihl e Husqvarna), é recorrente o elogio à facilidade de partida e à estabilidade da marcha lenta quando usada mistura fresca de gasolina e óleo 2T.',
    'Em modelos de maior cilindrada e custo intermediário, avaliações costumam alertar para a necessidade de tensionar a corrente após os primeiros cortes e manter óleo lubrificante específico para corrente sempre abastecido.',
    'Usuários iniciantes frequentemente relatam que afiação inadequada da corrente — e não falta de potência do motor — é a principal causa de corte lento.',
  ],
  tableColumns: [
    { key: 'cilindrada', label: 'Cilindrada' },
    { key: 'potencia', label: 'Potência declarada' },
    { key: 'sabre', label: 'Sabre' },
    { key: 'perfil', label: 'Uso indicado' },
  ],
  products: [
    {
      linkId: 'motosserra-gasolina-stihl-ms-162',
      shortName: 'Stihl MS 162 a Gasolina',
      idealProfile: 'Poda, lenha doméstica e manutenção regular de chácaras.',
      declaredSpecs: {
        cilindrada: 'Conforme ficha Stihl (entrada)',
        potencia: 'Linha leve Stihl',
        sabre: 'Compacto para uso geral',
        perfil: 'Sítio e jardinagem rural',
      },
      buyerNotes:
        'Compradores destacam a confiabilidade da rede autorizada Stihl e a ergonomia favorável para cortes ocasionais.',
      attentionPoint: 'Exige registro/LPU no IBAMA e mistura fresca gasolina + óleo 2T na proporção do manual.',
    },
    {
      linkId: 'motosserra-husqvarna-120-35cc-gasolina-sabre-14pol',
      shortName: 'Husqvarna 120 35cc Sabre 14"',
      idealProfile: 'Poda, corte de lenha e pequenas propriedades.',
      declaredSpecs: {
        cilindrada: '35cc',
        potencia: '1,93 CV declarados',
        sabre: '14 polegadas',
        perfil: 'Pequenas propriedades',
      },
      buyerNotes:
        'Relatos frequentes apontam bom controle em cortes de lenha e galhos, destacando peso contido para uso no sítio.',
      attentionPoint: 'Sabre de 14" focado em poda e lenha fina; toras muito largas exigem cortes em duas etapas.',
    },
    {
      linkId: 'motosserra-toyama-tcs58h-18snb-gasolina-branco',
      shortName: 'Toyama TCS58H-18SNB',
      idealProfile: 'Corte de toras médias e serviço mais intenso na propriedade.',
      declaredSpecs: {
        cilindrada: 'Linha 58cc (ver anúncio)',
        potencia: 'Conforme ficha Toyama',
        sabre: '18 polegadas (código 18SNB)',
        perfil: 'Uso rural intermediário',
      },
      buyerNotes:
        'Entre os pontos citados por compradores estão a potência para toras médias e a necessidade de regulagem inicial cuidadosa.',
      attentionPoint: 'Verificar tensão da corrente após os primeiros cortes e manter óleo lubrificante sempre abastecido.',
    },
    {
      linkId: 'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri',
      shortName: 'Mestri 52cc Sabre 20" 3.0HP',
      idealProfile: 'Manejo de árvores caídas e toras de maior diâmetro.',
      declaredSpecs: {
        cilindrada: '52cc',
        potencia: '3,0 HP / 2,2 kW declarados',
        sabre: '20 polegadas',
        perfil: 'Corte de maior porte',
      },
      buyerNotes:
        'Usuários citam o sabre de 20" como diferencial para troncos largos e reforçam a conferência de tensão da corrente.',
      attentionPoint: 'Sabre longo de 20" exige mais atenção a contragolpe (kickback) e afiação regular da corrente.',
    },
    {
      linkId: 'motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol',
      shortName: 'Husqvarna 61 61,5cc 3,9HP Sabre 18"',
      idealProfile: 'Trabalho pesado, desdobro e uso intenso em fazendas/sítios.',
      declaredSpecs: {
        cilindrada: '61,5cc',
        potencia: '3,9 HP declarados',
        sabre: '18 polegadas',
        perfil: 'Profissional / linha pesada',
      },
      buyerNotes:
        'Avaliações recorrentes apontam robustez estrutural para jornadas longas, exigindo preparo físico pelo maior peso.',
      attentionPoint: 'Equipamento pesado para podas leves; ideal para quem realmente maneja madeira grossa com frequência.',
    },
  ],
  faqs: [
    {
      question: 'Motosserra de 35cc dá conta de cortar lenha no sítio?',
      answer:
        'Sim, para galhos e toras de diâmetro compatível com um sabre de 14 polegadas. Para troncos muito grossos e corte contínuo de madeira dura, modelos acima de 50cc oferecem maior folga.',
    },
    {
      question: 'Qual cuidado básico evita danos ao motor logo nos primeiros usos?',
      answer:
        'Utilizar gasolina de boa procedência misturada na proporção exata com óleo 2T para motores refrigerados a ar, além de manter o reservatório de óleo de corrente sempre abastecido.',
    },
  ],
};

export const CORTADORES_GUIDE: TechnicalGuide = {
  category: 'cortadores-grama',
  pillar: 'manutencao',
  slug: 'cortadores-e-tratores-de-grama',
  title: 'Cortadores e Tratores de Grama a Gasolina: Comparativo para Gramados Rurais',
  shortTitle: 'Cortadores e Tratores de Grama',
  metaDescription:
    'Comparativo de carrinhos cortadores de grama Trapp, Toyama, Tekna e Vonder (4HP a 7,5HP) e trator cortador Tekna 17HP para sítios e chácaras.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Em gramados planos ou suavemente ondulados de 800 m² a 4.000 m², carrinhos a gasolina 4 tempos entre 4 HP e 6,5 HP (especialmente modelos tracionados em terrenos inclinados) entregam acabamento uniforme com menos esforço que a roçadeira costal. Acima de 5.000 m² de área gramada aberta, o trator dirigível de 107 cm reduz drasticamente o tempo de trabalho.',
  idealFor: [
    'Manutenção visual de jardins extensos em volta da sede, piscina e áreas de lazer do sítio.',
    'Terrenos com desnível leve onde modelos com tração nas rodas facilitam a condução.',
    'Grandes gramados acima de meio hectare (opção de trator cortador dirigível).',
  ],
  scenarios: [
    {
      propertyProfile: 'Jardim plano ao redor da sede (até 1.000 m²) buscando zero aparas no chão',
      recommendedChoice: 'Carrinho 4T de 4 HP com cesto recolhedor (Tekna T430G40R)',
      avoidIf: 'Se a grama costuma crescer muito alta entre cortes, pois entope o recolhedor rápido.',
    },
    {
      propertyProfile: 'Chácara de 1.500 m² a 4.000 m² com leve declive ou gramado rústico',
      recommendedChoice: 'Carrinhos 6,5 HP a 7,5 HP com rodas grandes ou tração própria (Trapp / Vonder / Toyama)',
      avoidIf: 'Se o terreno tiver muitas pedras soltas, tocos baixos ou buracos fundos.',
    },
    {
      propertyProfile: 'Campo aberto, haras ou parque gramado acima de 5.000 m²',
      recommendedChoice: 'Trator cortador dirigível de 107 cm e 17 HP (Tekna)',
      avoidIf: 'Se houver obstáculos estreitos ou canteiros apertados onde o raio de giro não passa.',
    },
  ],
  specChecklist: [
    {
      label: 'Motor 4 Tempos (gasolina pura + óleo no cárter)',
      detail:
        'Diferente das roçadeiras 2T, esses cortadores usam motor 4T. É obrigatório conferir e completar o nível de óleo do cárter antes da primeira partida.',
    },
    {
      label: 'Tração própria vs. empurre manual',
      detail:
        'Em chácaras com rampas ou grama densa, a tração nas rodas reduz consideravelmente o cansaço em comparação a carrinhos de empurre livre.',
    },
    {
      label: 'Saída lateral vs. recolhedor',
      detail:
        'O recolhedor deixa o gramado limpo sem aparas soltas, mas exige paradas para esvaziar o cesto. Saída lateral rende mais em grama alta.',
    },
  ],
  buyerPatterns: [
    'Entre os relatos mais frequentes de compradores de cortadores 4T está a observação de que muitos modelos são enviados sem óleo no cárter por segurança de transporte, exigindo abastecimento antes de ligar.',
    'Em modelos com rodas traseiras maiores (como 12 polegadas), usuários citam maior facilidade para vencer pequenas irregularidades de gramados rurais.',
    'Para modelos com recolhedor, compradores apontam que grama muito alta ou molhada tende a encher o cesto rapidamente e exigir passadas mais lentas.',
  ],
  tableColumns: [
    { key: 'motor', label: 'Motor / Potência' },
    { key: 'corte', label: 'Faixa de corte' },
    { key: 'deslocamento', label: 'Deslocamento / Descarga' },
    { key: 'indicacao', label: 'Porte do gramado' },
  ],
  products: [
    {
      linkId: 'cortador-grama-gasolina-4hp-4t-recolhedor-tekna-t430g40r',
      shortName: 'Tekna T430G40R 4HP 4T c/ Recolhedor',
      idealProfile: 'Jardins residenciais e gramados menores em torno da sede.',
      declaredSpecs: {
        motor: '4 HP · 4 Tempos a gasolina',
        corte: 'Compacto (linha T430)',
        deslocamento: 'Com cesto recolhedor',
        indicacao: 'Áreas pequenas e médias',
      },
      buyerNotes:
        'Compradores valorizam o recolhedor para acabamento limpo próximo à casa, lembrando de evitar grama encharcada.',
      attentionPoint: 'Conferir e abastecer óleo 4T no cárter antes da partida; cesto exige esvaziamento frequente.',
    },
    {
      linkId: 'cortador-grama-gasolina-trapp-lf-600rm-6-5hp-4t-48cm',
      shortName: 'Trapp LF 600RM 6,5HP 48cm',
      idealProfile: 'Chácaras e áreas verdes com irregularidades leves.',
      declaredSpecs: {
        motor: '6,5 HP · 4 Tempos a gasolina',
        corte: '48 cm · 9 alturas de corte',
        deslocamento: 'Saída lateral · Rodas traseiras 12"',
        indicacao: 'Gramados médios a amplos',
      },
      buyerNotes:
        'Relatos recorrentes destacam as rodas traseiras de 12" e os 9 ajustes de altura como práticos em piso rural.',
      attentionPoint: 'Modelo de empurre manual; em rampas longas exige mais esforço que carrinhos tracionados.',
    },
    {
      linkId: 'cortador-grama-gasolina-6-5cv-196cc-4t-lf600g-trapp-verde',
      shortName: 'Trapp LF600G 6,5CV 196cc 4T',
      idealProfile: 'Corte frequente em gramados extensos com saída lateral.',
      declaredSpecs: {
        motor: '196cc · 6,5 CV · 4 Tempos',
        corte: 'Plataforma linha LF600',
        deslocamento: 'Empurre manual',
        indicacao: 'Jardins amplos planos',
      },
      buyerNotes:
        'Usuários costumam citar facilidade de reposição de peças Trapp e recomendam conferir o nível de óleo antes da partida.',
      attentionPoint: 'Costuma ser entregue sem óleo no cárter; ler manual do motor 4T antes de dar a partida.',
    },
    {
      linkId: 'carrinho-cortar-grama-gasolina-22pol-6-5hp-tracionado-vonder',
      shortName: 'Vonder 22" 6,5HP Tracionado',
      idealProfile: 'Terrenos extensos ou levemente inclinados.',
      declaredSpecs: {
        motor: '6,5 HP · 4 Tempos',
        corte: '22 polegadas (aprox. 55 cm)',
        deslocamento: 'Tracionado nas rodas',
        indicacao: 'Gramados médios/grandes com rampa',
      },
      buyerNotes:
        'Compradores apontam ganho real de conforto com a tração própria em áreas amplas e rampas suaves.',
      attentionPoint: 'Checar óleo 4T e manter a correia da tração livre de acúmulo de aparas úmidas.',
    },
    {
      linkId: 'cortador-grama-toyama-7-5hp-tracao-eletrica-tlm560trmse-75xp',
      shortName: 'Toyama TLM560TRMSE-75XP 7,5HP',
      idealProfile: 'Gramados amplos com busca por partida e tração facilitadas.',
      declaredSpecs: {
        motor: '7,5 HP · 4 Tempos',
        corte: 'Plataforma série 560',
        deslocamento: 'Com tração e partida elétrica (ver anúncio)',
        indicacao: 'Grandes chácaras',
      },
      buyerNotes:
        'Avaliações destacam a potência de 7,5 HP e a comodidade da tração para jornadas mais longas.',
      attentionPoint: 'Manter bateria de partida carregada em períodos sem uso e checar óleo antes do primeiro giro.',
    },
    {
      linkId: 'trator-cortador-grama-107cm-gasolina-dirigivel-17hp-tekna',
      shortName: 'Trator Cortador Tekna 107cm 17HP',
      idealProfile: 'Sítios, haras e campos extensos acima de 5.000 m².',
      declaredSpecs: {
        motor: '17 HP a gasolina',
        corte: '107 cm de largura',
        deslocamento: 'Dirigível (trator cortador)',
        indicacao: 'Grandes áreas abertas',
      },
      buyerNotes:
        'Compradores ressaltam a produtividade da plataforma de 107 cm, observando a necessidade de acesso amplo e terreno livre de pedras.',
      attentionPoint: 'Exige garagem coberta e terreno previamente limpo de tocos e pedras para preservar os eixos.',
    },
  ],
  faqs: [
    {
      question: 'Devo escolher cortador de grama 4T com ou sem tração?',
      answer:
        'Se o gramado for pequeno e plano, o modelo sem tração resolve com menor custo e manutenção mais simples. Para terrenos acima de 1.500 m² ou com aclives, a tração reduz bastante o esforço físico.',
    },
    {
      question: 'Por que o carrinho corta-grama substitui melhor a roçadeira no jardim da sede?',
      answer:
        'O carrinho mantém altura de corte uniforme pelas rodas e evita que pedriscos sejam lançados em alta velocidade com a mesma frequência de uma roçadeira lateral.',
    },
  ],
};

export const PULVERIZADORES_GUIDE: TechnicalGuide = {
  category: 'pulverizadores',
  pillar: 'pulverizacao',
  slug: 'pulverizadores-rurais',
  title: 'Pulverizadores Rurais: Comparativo Entre Manuais, Costais e Elétricos 12V',
  shortTitle: 'Pulverizadores Rurais',
  metaDescription:
    'Comparativo de pulverizadores de 2L a 20L (Vonder, Vila, The Black Tools e Brudden 12V) baseado em capacidade, acionamento e relatos de compradores.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-17',
  directAnswer:
    'Para aplicações pontuais em horta e mudas, pulverizadores de compressão prévia de 2 L resolvem sem peso nas costas. Em pomares, pastagens pequenas e controle de invasoras, o pulverizador costal elétrico de 20 L com bateria 12V (como o Brudden SS20B) mantém pressão constante sem bombeamento manual contínuo, reduzindo a fadiga do operador.',
  idealFor: [
    'Aplicação de defensivos, adubação foliar e caldas naturais em hortas, pomares e jardins.',
    'Controle localizado de plantas daninhas em pastos e aceiros de cerca.',
    'Sanitização de instalações rurais (galinheiros, currais e baias).',
  ],
  scenarios: [
    {
      propertyProfile: 'Horta doméstica, estufa pequena e vasos ao redor da casa',
      recommendedChoice: 'Compressão prévia portátil de 2 L (Vonder) sem peso nas costas',
      avoidIf: 'Se precisar cobrir dezenas de árvores frutíferas ou faixas de cerca inteiras.',
    },
    {
      propertyProfile: 'Pomar pequeno ou uso esporádico buscando menor peso cheio',
      recommendedChoice: 'Modelos intermediários de 10 L a 12 L (Lotus Plus 10L ou Vila 12L)',
      avoidIf: 'Se o rendimento exigir autonomia de 20 L por abastecimento no campo.',
    },
    {
      propertyProfile: 'Aplicação recorrente em pomar, pasto e cultivo produtivo (20 L)',
      recommendedChoice: 'Costal elétrico 12V (Brudden SS20B) ou costal manual 20 L (The Black Tools)',
      avoidIf: 'Se usar herbicida e adubo foliar no mesmo tanque — mantenha equipamentos separados.',
    },
  ],
  specChecklist: [
    {
      label: 'Tipo de acionamento (manual x compressão prévia x bateria 12V)',
      detail:
        'Nos costais manuais, é preciso bombear a alavanca constantemente durante a aplicação. Modelos elétricos 12V mantêm vazão estável com controle de pressão.',
    },
    {
      label: 'Capacidade real e peso cheio',
      detail:
        'Um tanque de 20 litros cheio adiciona cerca de 20 kg ao peso do equipamento vazio. Modelos de 10 L a 12 L podem ser mais confortáveis para quem tem restrição lombar.',
    },
    {
      label: 'Vedações, bicos e reposição',
      detail:
        'Anéis de vedação (o-rings), mangueira e ponteira de lança definem a durabilidade no contato com produtos agrícolas.',
    },
  ],
  buyerPatterns: [
    'Entre os pontos citados com frequência por compradores de pulverizadores manuais e costais está a necessidade de revisar o aperto das conexões e anéis de borracha antes de usar produtos químicos para evitar gotejamento nas costas.',
    'Em pulverizadores elétricos a bateria 12V, relatos recorrentes apontam grande ganho de produtividade por eliminar o bombeamento manual, mas recomendam não deixar a bateria descarregada por longos meses fora de uso.',
    'Compradores também destacam que lavar o reservatório e passar água limpa pela bomba após cada aplicação prolonga a vida útil dos bicos e vedações.',
  ],
  tableColumns: [
    { key: 'capacidade', label: 'Capacidade' },
    { key: 'acionamento', label: 'Acionamento' },
    { key: 'formato', label: 'Formato' },
    { key: 'uso', label: 'Aplicação típica' },
  ],
  products: [
    {
      linkId: 'pulverizador-manual-2l-compressao-previa-vonder-amarelo',
      shortName: 'Vonder 2L Compressão Prévia',
      idealProfile: 'Horta caseira, vasos, mudas e aplicações localizadas.',
      declaredSpecs: {
        capacidade: '2 Litros',
        acionamento: 'Compressão prévia manual',
        formato: 'Portátil de mão',
        uso: 'Jardinagem e horta',
      },
      buyerNotes:
        'Compradores elogiam a praticidade para pequenos canteiros e recomendam liberar a pressão antes de abrir o reservatório.',
      attentionPoint: 'Aliviar a válvula de pressão antes de desrosquear o bocal após o uso.',
    },
    {
      linkId: 'pulverizador-eletrico-10l-jardim-agricultura-plus-lotus',
      shortName: 'Lotus Plus Elétrico 10L',
      idealProfile: 'Hortas comerciais pequenas e pomares com menor carga nas costas.',
      declaredSpecs: {
        capacidade: '10 Litros',
        acionamento: 'Elétrico',
        formato: 'Costal / portátil',
        uso: 'Jardim e agricultura leve',
      },
      buyerNotes:
        'Usuários citam o volume de 10 L como alternativa mais leve em comparação aos tanques de 20 L.',
      attentionPoint: 'Enxaguar bomba e bicos com água limpa ao final de cada turno para evitar entupimentos.',
    },
    {
      linkId: 'pulverizador-costal-vila-12l-compressao-previa-manual-laranja',
      shortName: 'Vila 12L Compressão Prévia Costal',
      idealProfile: 'Sítios pequenos que dispensam bateria mantendo carga moderada.',
      declaredSpecs: {
        capacidade: '12 Litros',
        acionamento: 'Compressão prévia manual',
        formato: 'Costal',
        uso: 'Horta e pomar doméstico',
      },
      buyerNotes:
        'Avaliações costumam apontar equilíbrio de peso para uso eventual, pedindo atenção à vedação da tampa.',
      attentionPoint: 'Conferir anéis de vedação (o-rings) e aperto da mangueira com água antes de colocar calda.',
    },
    {
      linkId: 'pulverizador-costal-bomba-maquina-20l-bpm200e-the-black-tools',
      shortName: 'The Black Tools BPM200E 20L Manual',
      idealProfile: 'Uso rural geral sem dependência de recarga elétrica.',
      declaredSpecs: {
        capacidade: '20 Litros',
        acionamento: 'Alavanca manual',
        formato: 'Costal agrícola',
        uso: 'Manejo agrícola e pasto',
      },
      buyerNotes:
        'Entre os relatos frequentes, compradores citam boa capacidade por abastecimento e a importância de ajustar bem as alças.',
      attentionPoint: 'Tanque cheio pesa ~20 kg e exige bombeamento contínuo na alavanca durante a aplicação.',
    },
    {
      linkId: 'pulverizador-eletrico-costal-brudden-ss20b-20l-12v',
      shortName: 'Brudden SS20B 20L Elétrico 12V',
      idealProfile: 'Rotinas frequentes em pomares, lavouras pequenas e pastagens.',
      declaredSpecs: {
        capacidade: '20 Litros',
        acionamento: 'Elétrico · Bateria recarregável 12V',
        formato: 'Costal',
        uso: 'Agrícola contínuo',
      },
      buyerNotes:
        'Compradores destacam a pressão constante e a economia de esforço nos braços, além da facilidade de encontrar peças Brudden.',
      attentionPoint: 'Evitar deixar a bateria 12V descarregada por meses sem recarga de manutenção.',
    },
  ],
  faqs: [
    {
      question: 'Vale a pena investir em pulverizador elétrico 12V em vez do manual?',
      answer:
        'Para quem aplica mais de dois ou três tanques por dia ou cobre áreas maiores de pomar e pasto, o modelo 12V reduz significativamente o cansaço e entrega jato mais uniforme. Para uso eventual de um tanque por mês, o manual cumpre bem o papel.',
    },
    {
      question: 'Posso usar o mesmo pulverizador para herbicida e adubo foliar?',
      answer:
        'Não é recomendável: resíduos de herbicida podem prejudicar plantas sensíveis mesmo após lavagem. O ideal é manter tanques separados por tipo de produto.',
    },
  ],
};
