import type { TechnicalGuide } from './guideTypes.ts';

export const BOMBAS_PRESSURIZADORAS_GUIDE: TechnicalGuide = {
  category: 'bombas-pressurizadoras',
  pillar: 'agua-irrigacao',
  slug: 'bombas-pressurizadoras',
  title: 'Bombas Pressurizadoras para Sede Rural e Chácaras: Comparativo Técnico',
  shortTitle: 'Bombas Pressurizadoras',
  metaDescription:
    'Comparativo de 5 modelos únicos de bombas pressurizadoras (Vonder, JST P300, Tssaper TBFL120 unificado, Komeco e Foxlux) — vazão, 220V e pendências.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Em casas de sítio onde a caixa d’água fica baixa, bombas compactas de 120 W (Tssaper TBFL120 ou Komeco TP 40 G4) reforçam 1 ou 2 pontos próximos com pouco ruído. Para múltiplos banheiros ou torneiras simultâneas, suba para a faixa de 320 W a 1/2 CV (JST P300 com 15 mca / 3.400 L/h máx., Foxlux 360W ou Vonder).',
  idealFor: [
    'Chuveiros, aquecedores a gás/solar e torneiras da sede com pressão fraca por gravidade.',
    'Linhas de água quente e fria compatíveis com cada modelo.',
    'Redes hidráulicas onde o acionamento automático ao abrir o registro resolve a rotina.',
  ],
  scenarios: [
    {
      propertyProfile: 'Banheiro único ou aquecedor com caixa logo acima da laje',
      recommendedChoice: 'Modelos de 120 W (Tssaper TBFL120 ou Komeco TP 40 G4 220V até 90 °C)',
      avoidIf: 'Se não houver desnível mínimo inicial para disparar o fluxostato.',
    },
    {
      propertyProfile: 'Casa rural 220V com 2 banheiros e cozinha usados juntos',
      recommendedChoice: 'JST P300 320W (15 mca / 3.400 L/h máx.) ou Foxlux 360W (3.600 L/h)',
      avoidIf: 'Se a propriedade só tiver rede 127V sem circuito 220V.',
    },
    {
      propertyProfile: 'Sede ampla com lavagem externa e rede pressurizada',
      recommendedChoice: 'Vonder 1/2 CV com pressostato',
      avoidIf: 'Se houver goteiras em vasos sanitários ou registros, que disparam o pressostato.',
    },
  ],
  specChecklist: [
    {
      label: 'Tensão da rede rural (127V vs. 220V)',
      detail: 'Diversos modelos da lista operam exclusivamente em 220V — confirme antes da compra.',
    },
    {
      label: 'Filtro na entrada da sucção',
      detail: 'Na JST P300 e em redes vindas de poço, filtro antes da bomba protege rotor e sensor de sujeira.',
    },
    {
      label: 'Fluxostato vs. pressostato',
      detail: 'Fluxostato precisa de passagem mínima natural para ligar; pressostato exige tubulação sem vazamentos.',
    },
  ],
  buyerPatterns: [
    'A JST P300 soma nota 4,7 no cartão e mais de 10 mil vendidos com exigência de filtro indispensável (coleta parcial; comentários detalhados, loja e preço pendentes).',
    'Os dois anúncios da Tssaper TBFL120 foram unificados em um único modelo neste guia (oferta principal e secundária).',
  ],
  unclearAdsPatterns: [
    'Anúncios frequentemente exibem vazão máxima em ponto zero sem curva de perda por altura ou curvas.',
    'Nem toda oferta deixa claro se conexões redutoras ou filtro vêm inclusos na caixa.',
  ],
  receiptChecklist: [
    'Confirme na placa do motor se a tensão recebida (127V ou 220V) bate com o ponto da casa.',
    'Instale filtro na entrada e verifique o sentido da seta hidráulica antes de energizar.',
  ],
  tableColumns: [
    { key: 'potencia', label: 'Potência' },
    { key: 'vazao', label: 'Vazão / Pressão' },
    { key: 'tensao', label: 'Tensão / Temp.' },
    { key: 'controle', label: 'Acionamento / Obs.' },
  ],
  products: [
    {
      linkId: 'bomba-pressurizadora-1-2cv-pressostato-vonder',
      shortName: 'Vonder 1/2 CV com Pressostato',
      bestForBadge: 'Rede geral da sede c/ pressostato',
      idealProfile: 'Sede ampla e lavagem externa.',
      declaredSpecs: {
        potencia: '1/2 CV',
        vazao: 'Pendente de verificação na ficha',
        tensao: 'Pendente de verificação (127V/220V)',
        controle: 'Pressostato integrado',
      },
      accessoriesNote: 'Conexões e manual pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e loja pendente.',
      attentionPoint: 'Qualquer microvazamento em vaso/registro faz o pressostato armar.',
    },
    {
      linkId: 'bomba-pressurizadora-jst-p300-220v-320w',
      shortName: 'JST P300 320W 220V Compacta',
      bestForBadge: 'Coleta parcial · Múltiplos pontos 220V',
      idealProfile: '2 ou mais pontos simultâneos na casa.',
      declaredSpecs: {
        potencia: '320 W',
        vazao: '3.400 L/h máx. · 15 mca máx.',
        tensao: '220V',
        controle: 'Compacta silenciosa · Filtro obrigatório',
      },
      accessoriesNote: 'Filtro na entrada é indispensável; confirmar se acompanha a caixa.',
      warrantyReturnNote: 'Garantia, devolução, loja e faixa de preço pendentes.',
      buyerNotes: 'Nota 4,7 no cartão (+10 mil vendidos); leitura de comentários pendente.',
      attentionPoint: 'Exige rede 220V e filtro obrigatório antes da entrada de água.',
    },
    {
      linkId: 'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2',
      shortName: 'Tssaper TBFL120 120W 1600L/h',
      bestForBadge: 'Modelo unificado (2 ofertas) · 1–2 pontos',
      idealProfile: '1 chuveiro ou torneira com baixo ruído.',
      declaredSpecs: {
        potencia: '120 W',
        vazao: '1.600 L/h',
        tensao: 'Água quente/fria · Tensão pendente',
        controle: 'Silenciosa (ver ficha)',
      },
      accessoriesNote: 'Itens inclusos pendentes de varredura (possui oferta secundária no catálogo).',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Sem varredura completa registrada até 18/12/2026.',
      attentionPoint: 'Confirmar tensão (127V/220V) e temperatura máxima em água quente.',
    },
    {
      linkId: 'mini-bomba-hidraulica-120w-komeco-220v-tp-40-g4',
      shortName: 'Komeco TP 40 G4 120W 220V',
      bestForBadge: 'Água quente até 90 °C (solar/gás)',
      idealProfile: 'Aquecedores de passagem e sistema solar.',
      declaredSpecs: {
        potencia: '120 W',
        vazao: 'Redutor 1/2" · Vazão pendente',
        tensao: '220V · Até 90 °C',
        controle: 'Automático',
      },
      accessoriesNote: 'Redutor para 1/2" citado no título; lista completa pendente.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e loja pendente.',
      attentionPoint: 'Modelo exclusivo 220V.',
    },
    {
      linkId: 'bomba-pressurizadora-agua-foxlux-360w-220v-3600lh-12mca',
      shortName: 'Foxlux 360W 220V 3600L/h 12mca',
      bestForBadge: 'Alta vazão declarada 3.600 L/h',
      idealProfile: 'Redes rurais 220V com maior perda de carga.',
      declaredSpecs: {
        potencia: '360 W',
        vazao: '3.600 L/h · 12 mca',
        tensao: '220V',
        controle: 'Pendente de verificação na ficha',
      },
      accessoriesNote: 'Acessórios e conexões pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa de avaliações e loja pendente.',
      attentionPoint: 'Confirmar tensão 220V e diâmetro adequado de entrada para não cavitar.',
    },
  ],
  faqs: [
    {
      question: 'Quantos modelos de bombas pressurizadoras existem de fato no guia?',
      answer:
        'São 5 modelos únicos cobrindo 6 ofertas catalogadas no Mercado Livre, pois a Tssaper TBFL120 possui duas ofertas unificadas em oferta principal e secundária.',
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
    'Comparativo de 3 modelos únicos (JST2 Caneta, TOHWPEF 1200W Drenagem e Megbombas 2100 unificada) para poço tubular, caipira e enxurrada.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Cada captação exige um tipo diferente: poços tubulares estreitos pedem bomba caneta (JST2 2,5" 1/4 HP até 32 m nominais); poço caipira ou cisterna limpa usa bomba vibratória (Megbombas 2100 320 W unificada); já enxurradas e reservatórios com sólidos leves exigem bomba submersível de drenagem (TOHWPEF 1200W com boia).',
  idealFor: [
    'Poço semiartesiano estreito (bomba tipo caneta 2,5").',
    'Poço caipira ou cisterna de água limpa até ~20 m de desnível.',
    'Esgotamento de enxurrada, lagos e cisternas com detritos leves.',
  ],
  scenarios: [
    {
      propertyProfile: 'Poço tubular estreito (3"+) até 32 m totais de elevação',
      recommendedChoice: 'Bomba Submersa Caneta JST2 2,5" 1/4 HP',
      avoidIf: 'Se houver muita areia em suspensão.',
    },
    {
      propertyProfile: 'Poço caipira ou cisterna de água limpa',
      recommendedChoice: 'Megbombas 2100 320W Inox (2 ofertas unificadas)',
      avoidIf: 'Se encostar no fundo de lodo ou areia.',
    },
    {
      propertyProfile: 'Drenagem de enxurrada, tanque ou área alagada',
      recommendedChoice: 'Submersível TOHWPEF 1200W com boia automática',
      avoidIf: 'Se precisar vencer grande altura manométrica.',
    },
  ],
  specChecklist: [
    {
      label: 'Diâmetro do poço e altura manométrica total (MCA)',
      detail: 'Some profundidade da água + altura até a caixa d’água + perdas da tubulação.',
    },
    {
      label: 'Água limpa vs. sólidos em suspensão',
      detail: 'Bombas caneta e vibratórias sofrem desgaste rápido com areia ou barro.',
    },
  ],
  buyerPatterns: [
    'Os dois anúncios da Megbombas 2100 (Meg 2100 / Megbombas 2100) foram unificados em 1 modelo único neste guia; pesquisa completa de preços, lojas e avaliações segue pendente.',
  ],
  unclearAdsPatterns: [
    'Comprimento de cabo elétrico incluso e necessidade de control box externo nem sempre ficam claros antes da leitura completa.',
  ],
  receiptChecklist: [
    'Confirme tensão (127V vs. 220V) na etiqueta e prenda corda de segurança na alça superior — nunca pelo cabo elétrico.',
    'Cheque o comprimento do cabo elétrico enviado e a necessidade de válvula de retenção antes de descer ao poço.',
  ],
  tableColumns: [
    { key: 'tipo', label: 'Tipo / Aplicação' },
    { key: 'potencia', label: 'Potência' },
    { key: 'alcance', label: 'Vazão / Altura' },
    { key: 'construcao', label: 'Construção' },
  ],
  products: [
    {
      linkId: 'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst',
      shortName: 'Bomba Caneta JST2 2,5" 1/4HP',
      bestForBadge: 'Poço tubular estreito 2,5"',
      idealProfile: 'Captação limpa em tubo fino até 32 m nominais.',
      declaredSpecs: {
        tipo: 'Caneta 2,5" · Monofásica',
        potencia: '1/4 HP',
        alcance: '50 L/min · até 32 m nominais',
        construcao: 'Corpo cilíndrico estreito',
      },
      accessoriesNote: 'Metragem do cabo elétrico e caixa de comando pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa de avaliações e vendedor pendente.',
      attentionPoint: 'Não tolera areia grossa nem funcionar a seco.',
    },
    {
      linkId: 'bomba-submersivel-tohwpef-agua-limpa-suja-1200w-boia',
      shortName: 'TOHWPEF 1200W Água Limpa/Suja',
      bestForBadge: 'Melhor para drenagem rápida',
      idealProfile: 'Esgotamento de enxurrada, lagos e cisternas.',
      declaredSpecs: {
        tipo: 'Submersível de drenagem',
        potencia: '1.200 W',
        alcance: 'Pendente de verificação na ficha',
        construcao: 'Boia automática de nível',
      },
      accessoriesNote: 'Adaptadores de mangueira e tamanho máximo de sólidos pendentes.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa de avaliações e vendedor pendente.',
      attentionPoint: 'Boia automática precisa de espaço livre no poço para desarmar.',
    },
    {
      linkId: 'bomba-submersa-meg-2100-poco-320w-aco-inox-3-4',
      shortName: 'Megbombas 2100 320W Inox 3/4"',
      bestForBadge: 'Modelo unificado (2 ofertas) · Poço caipira',
      idealProfile: 'Poço caipira ou cisterna rasa limpa.',
      declaredSpecs: {
        tipo: 'Vibratória de poço',
        potencia: '320 W',
        alcance: 'Saída 3/4" · MCA pendente',
        construcao: 'Parafusos em aço inox',
      },
      accessoriesNote: 'Kit de instalação e voltagem exata variam entre a oferta principal e secundária.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa de avaliações e vendedor pendente.',
      attentionPoint: 'Suspender centralizada longe de paredes e fundo arenoso.',
    },
  ],
  faqs: [
    {
      question: 'Por que aparecem 3 modelos em vez de 4 linhas?',
      answer:
        'Unificamos as duas ofertas da Megbombas 2100 (oferta principal e oferta secundária) em um único modelo para evitar contagem duplicada.',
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
    'Comparativo de 6 modelos catalogados: Fortek EF400 (0,52 J / 0,41 J), Fortek 40km, opções genéricas 30–50 km sinalizadas e alerta sobre central predial JFL.',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Para horta e piquetes curtos junto da tomada, o Fortek EF400 entrega 0,52 J acumulados e 0,41 J liberados (não serve para placa solar). Pastos extensos exigem reserva nominal maior e aterramento bem feito. Já a central JFL ECR-18 Plus é predial/residencial com sirene — fora de escopo para contenção de gado.',
  idealFor: [
    'Pequenos piquetes, hortas e pomares próximos da rede elétrica.',
    'Subdivisões de pastagem para gado (verificando Joules reais e aterramento).',
    'Piquetes remotos sem energia da concessionária (opção solar — confirmar marca antes).',
  ],
  scenarios: [
    {
      propertyProfile: 'Horta ou piquete curto junto à rede elétrica (sem solar)',
      recommendedChoice: 'Fortek EF400 (0,52 J acumulados / 0,41 J liberados)',
      avoidIf: 'Se precisar de placa solar ou vencer mato alto em quilômetros de pasto.',
    },
    {
      propertyProfile: 'Piquetes de gado ligados à rede elétrica',
      recommendedChoice: 'Fortek 40 km 127/220V (após confirmar Joules reais na ficha)',
      avoidIf: 'Se tentar instalar sem conjunto adequado de hastes de aterramento.',
    },
    {
      propertyProfile: 'Apenas muros e portões residenciais da sede',
      recommendedChoice: 'Central JFL ECR-18 Plus (sinalizada como fora de escopo de pasto)',
      avoidIf: 'Nunca use central predial para gado ou pastagem rural.',
    },
  ],
  specChecklist: [
    {
      label: 'Energia real em Joules > alcance em km no título',
      detail: 'Títulos inflados em km enganam (ex.: divergência 2,2 km vs. 40 km no EF400). Compare Joules liberados.',
    },
    {
      label: 'Modelos sem marca clara (genéricos)',
      detail: 'Três anúncios de 30 km, 38 km e 50 km da planilha vêm sem fabricante confirmado e ficam marcados como genéricos até varredura.',
    },
  ],
  buyerPatterns: [
    'No Fortek EF400 já confirmamos 0,52 J acumulados, 0,41 J liberados, divergência 2,2 km vs. 40 km, ausência de aterramento e incompatibilidade solar.',
    'Central JFL ECR-18 Plus foi marcada explicitamente como fora do escopo de contenção rural.',
  ],
  unclearAdsPatterns: [
    'Falta recorrente de indicação destacada de Joules reais frente a quilômetros comerciais.',
    'Ausência de hastes de aterramento nos kits — item essencial vendido separado.',
  ],
  receiptChecklist: [
    'Confira na etiqueta energia em Joules, posição 127V/220V e instale desvio de raios + aterramento conforme manual.',
    'Teste a vedação da caixa e a distância segura entre o cabo de saída e a linha telefônica ou de rede elétrica.',
  ],
  tableColumns: [
    { key: 'alcance', label: 'Alcance / Energia' },
    { key: 'alimentacao', label: 'Alimentação' },
    { key: 'marcaStatus', label: 'Marca / Escopo' },
    { key: 'recurso', label: 'Observação técnica' },
  ],
  products: [
    {
      linkId: 'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km',
      shortName: 'Fortek EF400 2,2 km Rural',
      bestForBadge: 'Coleta parcial · Hortas e cercas curtas',
      idealProfile: 'Cercas curtas perto da rede (não aceita solar).',
      declaredSpecs: {
        alcance: '0,52 J acum. / 0,41 J lib. · 2,2 km vs. 40 km (div.)',
        alimentacao: 'Rede elétrica (não serve para placa solar)',
        marcaStatus: 'Fortek (confirmada · Rural)',
        recurso: 'Sem aterramento incluso',
      },
      accessoriesNote: 'Itens inclusos declarados na ficha; sem haste de aterramento.',
      warrantyReturnNote: 'Garantia declarada na ficha; devolução, loja e preço pendentes.',
      buyerNotes: 'Coleta parcial de especificações concluída; avaliações e loja pendentes.',
      attentionPoint: 'Divergência 2,2 km vs. 40 km e incompatibilidade com placa solar.',
    },
    {
      linkId: 'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km',
      shortName: 'Fortek 40 km 127/220V',
      bestForBadge: 'Piquetes médios em rede 127/220V',
      idealProfile: 'Subdivisão de pastagem ligada à rede.',
      declaredSpecs: {
        alcance: '40 km nominais · Joules pendentes',
        alimentacao: '127V / 220V',
        marcaStatus: 'Fortek (confirmada · Rural)',
        recurso: 'Pendente de varredura',
      },
      accessoriesNote: 'Lista de acessórios e Joules exatos pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa pendente até varredura do anúncio.',
      attentionPoint: 'Confirmar Joules liberados e chave seletora 127/220V antes de energizar.',
    },
    {
      linkId: 'eletrificador-cerca-eletrica-rural-38km-sentinela',
      shortName: 'Sentinela 38 km Rural (Genérico)',
      bestForBadge: 'Alerta: Marca/fabricante não confirmado',
      idealProfile: 'Sujeito à confirmação de fabricante e Joules.',
      declaredSpecs: {
        alcance: '38 km nominais · Joules pendentes',
        alimentacao: 'Pendente de verificação na ficha',
        marcaStatus: 'Genérico (Sentinela sem fabricante claro)',
        recurso: 'Pendente de varredura',
      },
      accessoriesNote: 'Aterramento e itens pendentes de verificação.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Aguarda varredura para confirmar fabricante real e Joules.',
      attentionPoint: 'Alerta de modelo genérico / sem marca industrial confirmada até varredura.',
    },
    {
      linkId: 'eletrificador-cerca-eletrica-gado-30km-ppcr',
      shortName: 'Eletrificador Gado 30 km PPCR (Genérico)',
      bestForBadge: 'Alerta: Sigla sem fabricante confirmado',
      idealProfile: 'Sujeito à confirmação de marca e Joules.',
      declaredSpecs: {
        alcance: '30 km nominais · Joules pendentes',
        alimentacao: 'Pendente de verificação na ficha',
        marcaStatus: 'Genérico (PPCR sem marca confirmada)',
        recurso: 'Pendente de varredura',
      },
      accessoriesNote: 'Aterramento e itens pendentes de verificação.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Aguarda varredura completa do anúncio.',
      attentionPoint: 'Alerta de item sem marca confirmada; checar Joules reais no anúncio.',
    },
    {
      linkId: 'eletrificador-solar-cerca-eletrica-rural-50km-bateria',
      shortName: 'Eletrificador Solar 50 km c/ Bateria (Genérico)',
      bestForBadge: 'Alerta: Solar 50 km sem marca na planilha',
      idealProfile: 'Áreas sem rede (sujeito à confirmação de placa/bateria).',
      declaredSpecs: {
        alcance: '50 km nominais · Joules pendentes',
        alimentacao: 'Painel solar + bateria inclusa',
        marcaStatus: 'Genérico (sem marca na planilha)',
        recurso: 'Pendente de varredura',
      },
      accessoriesNote: 'Capacidade da bateria e potência do painel solar pendentes.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Aguarda varredura completa do anúncio.',
      attentionPoint: 'Alerta de modelo sem marca confirmada na planilha; verificar assistência.',
    },
    {
      linkId: 'central-cerca-eletrica-ecr-18-plus-jfl-bateria-12v-branco',
      shortName: 'Central JFL ECR-18 Plus c/ Bateria 12V',
      bestForBadge: 'Fora do escopo de pasto (Uso predial)',
      idealProfile: 'Apenas muros residenciais da sede com alarme.',
      declaredSpecs: {
        alcance: 'Perimetral residencial/predial',
        alimentacao: 'Rede + bateria backup 12V',
        marcaStatus: 'JFL (Fora do escopo rural/pasto)',
        recurso: 'Alarme com sirene (uso em muros)',
      },
      accessoriesNote: 'Central de alarme predial; não inclui kit de pastagem.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Classificada fora do escopo agropecuário para evitar erro de compra.',
      attentionPoint: 'Fora de escopo rural: nunca utilize para contenção de gado ou piquetes.',
    },
  ],
  faqs: [
    {
      question: 'Posso usar a central JFL ECR-18 Plus para cerca de gado?',
      answer:
        'Não. Ela é uma central predial/residencial de alarme marcada aqui como fora de escopo para pastagem.',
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
    'Comparativo de 5 modelos únicos (Toyama TG3100CXR unificado 3 kW/3,1 kW, Bluetti 320Wh/600W, Toyama 850W, genérico 3000W e alerta 24V caminhão fora de escopo).',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-18',
  publishedAtBr: '01/12/2026',
  updatedAtBr: '18/12/2026',
  indexStatus: 'pending',
  directAnswer:
    'Para manter geladeira e freezer durante apagões no sítio, geradores 4T bivolt com 3,0 kW nominais / 3,1 kW máximos (como o Toyama TG3100CXR unificado) oferecem reserva segura de partida. Para silêncio total dentro de casa com internet e notebooks, escolha a estação portátil Bluetti 320Wh/600W. O modelo 24V para caminhão/motorhome fica sinalizado fora de escopo AC residencial.',
  idealFor: [
    'Contingência para freezer, geladeira e iluminação na sede durante tempestades.',
    'Backup interno silencioso para Starlink/roteador e notebooks.',
    'Ferramentas elétricas pontuais longe de tomadas da propriedade.',
  ],
  scenarios: [
    {
      propertyProfile: 'Internet, notebook e luz LED dentro da casa sem barulho',
      recommendedChoice: 'Estação Bluetti 320Wh 600W 127V',
      avoidIf: 'Se precisar ligar freezer grande ou chuveiro elétrico.',
    },
    {
      propertyProfile: 'Geladeira, freezer e iluminação básica em apagões',
      recommendedChoice: 'Toyama TG3100CXR (3,0 kW nominais / 3,1 kW máx. · garantia 6 meses)',
      avoidIf: 'Se não houver área externa ventilada para operar a gasolina.',
    },
    {
      propertyProfile: 'Cargas mínimas 110V em campo',
      recommendedChoice: 'Toyama TG950TH-110 850W 2T',
      avoidIf: 'Se houver motores de geladeira, bombas ou aparelhos 220V.',
    },
  ],
  specChecklist: [
    {
      label: 'Potência nominal vs. potência máxima',
      detail: 'No TG3100CXR já confirmamos 3 kW nominais (trabalho contínuo) contra 3,1 kW máximos de pico.',
    },
    {
      label: 'Itens fora de escopo e genéricos',
      detail: 'Gerador 24V de caminhão/motorhome não atende rede AC 127/220V; modelo 3000W sem marca vai sinalizado como genérico.',
    },
  ],
  buyerPatterns: [
    'No Toyama TG3100CXR (unificado em 1 modelo com 2 ofertas), coleta preliminar aponta nota 4,8 (72 avaliações / 34 comentários em amostra nota 5) e garantia de 6 meses; críticas, preço e loja seguem pendentes.',
  ],
  unclearAdsPatterns: [
    'Títulos costumam evidenciar apenas kVA ou pico máximo em vez da potência contínua nominal.',
    'Motores 4T chegam sem óleo lubrificante no cárter.',
  ],
  receiptChecklist: [
    'Complete o óleo do cárter em geradores 4T antes da primeira partida e confira o seletor 115V/230V.',
    'Nunca conecte o gerador em tomada comum sem chave reversora nem opere em ambiente fechado.',
  ],
  tableColumns: [
    { key: 'potencia', label: 'Potência' },
    { key: 'fonte', label: 'Fonte / Motor' },
    { key: 'tensao', label: 'Tensão' },
    { key: 'marcaStatus', label: 'Marca / Escopo' },
  ],
  products: [
    {
      linkId: 'estacao-energia-premium-30-v2-bluetti-solar-320wh-600w-127v',
      shortName: 'Bluetti Premium 30 V2 320Wh 600W',
      bestForBadge: 'Melhor silencioso para internet/LED',
      idealProfile: 'Backup interno silencioso até 600 W.',
      declaredSpecs: {
        potencia: '600 W · Bateria 320 Wh',
        fonte: 'Estação portátil LFP / solar',
        tensao: '127V',
        marcaStatus: 'Bluetti (confirmada · Rural)',
      },
      accessoriesNote: 'Cabos inclusos e tempo de recarga solar pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa pendente.',
      attentionPoint: 'Limite contínuo de 600 W em 127V; não toca equipamentos térmicos.',
    },
    {
      linkId: 'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico',
      shortName: 'Toyama TG3100CXR 3,1 kW Bivolt',
      bestForBadge: 'Modelo unificado (2 ofertas) · Coleta parcial',
      idealProfile: 'Geladeira, freezer e iluminação em apagões.',
      declaredSpecs: {
        potencia: '3,0 kW nominais / 3,1 kW máx.',
        fonte: '4T a gasolina',
        tensao: 'Bivolt 115V / 230V',
        marcaStatus: 'Toyama (confirmada · Rural)',
      },
      accessoriesNote: 'Possui 2 ofertas no catálogo (oferta secundária com destaque AVR).',
      warrantyReturnNote: 'Garantia 6 meses confirmada; devolução, loja e preço pendentes.',
      buyerNotes: 'Nota 4,8 preliminar (72 avaliações / 34 comentários nota 5); falta ler críticas.',
      attentionPoint: 'Chega seco (abastecer óleo 4T antes) e operar só em local aberto.',
    },
    {
      linkId: 'gerador-energia-3-75kva-3000w-partida-eletrica',
      shortName: 'Gerador 3,75 kVA 3000W Partida Elétrica (Genérico)',
      bestForBadge: 'Alerta: Sem marca confirmada na planilha',
      idealProfile: 'Partida na chave (sujeito à confirmação de fabricante).',
      declaredSpecs: {
        potencia: '3,75 kVA / 3.000 W',
        fonte: 'Partida elétrica (ver ficha)',
        tensao: 'Pendente de verificação na ficha',
        marcaStatus: 'Genérico (sem marca na planilha)',
      },
      accessoriesNote: 'Bateria de partida e acessórios pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa pendente.',
      attentionPoint: 'Modelo sem fabricante confirmado na planilha; checar peças de reposição.',
    },
    {
      linkId: 'gerador-gasolina-toyama-tg950th-110-850w-monofasico',
      shortName: 'Toyama TG950TH-110 850W',
      bestForBadge: 'Compacto leve apenas 110V',
      idealProfile: 'Cargas pequenas pontuais em 110V.',
      declaredSpecs: {
        potencia: '850 W máximos',
        fonte: '2T a gasolina',
        tensao: '110V monofásico',
        marcaStatus: 'Toyama (confirmada · Rural)',
      },
      accessoriesNote: 'Itens inclusos pendentes de varredura.',
      warrantyReturnNote: 'Garantia, devolução, loja e preço pendentes de coleta.',
      buyerNotes: 'Pesquisa completa pendente.',
      attentionPoint: 'Motor 2T (exige óleo na gasolina), só 110V e não toca geladeira grande.',
    },
    {
      linkId: 'gerador-inteligente-24v-1800w-caminhao-motorhome',
      shortName: 'Gerador Inteligente 24V 1800W Caminhão',
      bestForBadge: 'Fora do escopo rural AC (Uso 24V caminhão)',
      idealProfile: 'Apenas recarga de banco 24V DC veicular.',
      declaredSpecs: {
        potencia: '1.800 W',
        fonte: 'Gerador veicular 24V',
        tensao: '24V DC (não é 127/220V AC)',
        marcaStatus: 'Genérico · Fora de escopo rural',
      },
      accessoriesNote: 'Item mantido apenas por rastreabilidade da base fechada.',
      warrantyReturnNote: 'Pesquisa não priorizada por estar fora do escopo AC residencial.',
      buyerNotes: 'Sinalizado para evitar compra equivocada para casa do sítio.',
      attentionPoint: 'Fora de escopo rural padrão: é equipamento 24V para caminhão/motorhome.',
    },
  ],
  faqs: [
    {
      question: 'Por que o gerador 24V de caminhão está marcado como fora de escopo?',
      answer:
        'Porque ele opera para sistemas 24V DC de caminhão/motorhome e não substitui geradores 127/220V AC para eletrodomésticos de sítio. Mantivemos a sinalização para proteger o leitor sem adulterar a contagem da base fechada.',
    },
  ],
};
