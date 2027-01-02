export interface Category {
  slug: string;
  name: string;
  shortDesc: string;
  seoTitle: string;
  metaDescription: string;
  fallbackCode: string;
  fallbackUrl: string;
  techGuideSlug: string;
}

export interface Product {
  code: string;
  slug: string;
  categorySlug: string;
  brand: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  price: string;
  priceNum: number;
  originalPrice?: string;
  discountPercent?: number;
  couponText?: string;
  priceDate: string;
  updatedAt?: string;
  affiliateUrl: string;
  imageUrl: string;
  summaryAnswer: string;
  manualUrl: string | null;
  manualNote: string;
  thermometer: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  avoidIf: string;
  h1Title?: string;
  specs?: Array<{ label: string; value: string }>;
  extraManualUrl?: string;
  extraManualLabel?: string;
  extraManualLinks?: Array<{ url: string; label: string }>;
  customFaqs?: Array<{ question: string; answer: string }>;
  safetyAlerts?: Array<{ title: string; text: string }>;
  showWhereToBuyBlock?: boolean;
  sku?: string;
  gtin13?: string;
  availability?: 'https://schema.org/InStock' | 'https://schema.org/LimitedAvailability';
  trustIndicators?: {
    rows: Array<{ label: string; value: string }>;
    editorNote: string;
    checkedDate: string;
  };
  videoYoutubeUrl?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoUploadDate?: string;
  videoHeading?: string;
  videoCaption?: string;
  videoAriaLabel?: string;
  publishedAt?: string;
  omitReturnPolicy?: boolean;
  relatedLinks?: Array<{ href: string; label: string }>;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'rocadeiras-a-gasolina',
    name: 'Roçadeiras a Gasolina',
    shortDesc: 'Modelos laterais 2T e 4T de 25,4cc a 78cc para capim alto, cerca e limpeza periódica de chácaras e sítios.',
    seoTitle: 'Roçadeiras a Gasolina: Guia de Compra | Guia do Sítio',
    metaDescription: 'Guia completo de roçadeiras a gasolina 43cc, 52cc, 75cc e 78cc para sítios e chácaras. Fotos reais, manuais verificados e fichas técnicas.',
    fallbackCode: '001',
    fallbackUrl: 'https://meli.la/1xggEvP',
    techGuideSlug: 'rocadeira-43cc-ou-52cc',
  },
  {
    slug: 'motosserras-a-gasolina',
    name: 'Motosserras a Gasolina',
    shortDesc: 'Motosserras para poda, lenha e manejo de toras, com checagem de sabre, potência e manual oficial.',
    seoTitle: 'Motosserras a Gasolina: Guia de Compra | Guia do Sítio',
    metaDescription: 'Análises independentes de motosserras a gasolina de 30cc a 61,5cc com manuais oficiais, relatos reais de compradores e fichas técnicas.',
    fallbackCode: '008',
    fallbackUrl: 'https://meli.la/2K8uhgg',
    techGuideSlug: 'motosserra-uso-leve-ou-profissional',
  },
  {
    slug: 'cortadores-e-tratores-de-grama',
    name: 'Cortadores e Tratores de Grama',
    shortDesc: 'Carrinhos 4T com e sem tração e trator dirigível de 17 HP para gramados de pequeno a grande porte.',
    seoTitle: 'Cortadores e Tratores de Grama | Guia do Sítio',
    metaDescription: 'Cortadores de grama a gasolina e trator dirigível para sítios e chácaras. Manuais verificados, fichas técnicas e análises técnicas completas.',
    fallbackCode: '044',
    fallbackUrl: 'https://meli.la/1HFXXV4',
    techGuideSlug: 'cortador-de-grama-ou-trator-dirigivel',
  },
  {
    slug: 'pulverizadores-rurais',
    name: 'Pulverizadores Rurais',
    shortDesc: 'Opções manuais de 2L, 12L e 20L e modelos elétricos a bateria 12V para hortas, jardins e pomares.',
    seoTitle: 'Pulverizadores Rurais: Guia de Compra | Guia do Sítio',
    metaDescription: 'Pulverizadores costais manuais e elétricos a bateria 12V para hortas, pomares e lavouras. Fotos reais, manuais e fichas técnicas.',
    fallbackCode: '015',
    fallbackUrl: 'https://meli.la/2ff1XSK',
    techGuideSlug: 'pulverizador-manual-ou-eletrico',
  },
  {
    slug: 'bombas-pressurizadoras',
    name: 'Bombas Pressurizadoras',
    shortDesc: 'Pressurizadores pós-caixa e para aquecedores solares/gás, com checagem de vazão, mca e temperatura.',
    seoTitle: 'Bombas Pressurizadoras: Como Escolher | Guia do Sítio',
    metaDescription: 'Bombas pressurizadoras para chuveiros, torneiras e água quente em sítios. Confronto manual vs anúncio e análise técnica completa.',
    fallbackCode: '021',
    fallbackUrl: 'https://meli.la/14JZg1G',
    techGuideSlug: 'como-escolher-bomba-pressurizadora',
  },
  {
    slug: 'bombas-submersas',
    name: 'Bombas Submersas',
    shortDesc: 'Bombas caneta para poços estreitos, vibratórias para poço caipira e submersíveis para drenagem.',
    seoTitle: 'Bombas Submersas para Poço: Guia | Guia do Sítio',
    metaDescription: 'Bombas submersas caneta, vibratória e para água suja em sítios e chácaras. Manuais oficiais, limites reais e análises técnicas completas.',
    fallbackCode: '028',
    fallbackUrl: 'https://meli.la/27MP2fZ',
    techGuideSlug: 'bomba-submersa-caneta-ou-periferica',
  },
  {
    slug: 'geradores-e-estacoes-de-energia',
    name: 'Geradores e Estações de Energia',
    shortDesc: 'Geradores a gasolina 2T/4T e estação solar portátil LiFePO4 para backup elétrico em quedas de luz.',
    seoTitle: 'Geradores e Estações de Energia | Guia do Sítio',
    metaDescription: 'Geradores a gasolina e estação de energia portátil para quedas de luz no sítio. Manuais, potência real (kVA vs kW) e fichas técnicas.',
    fallbackCode: '032',
    fallbackUrl: 'https://meli.la/19LrN7M',
    techGuideSlug: 'gerador-a-gasolina-ou-estacao-solar',
  },
  {
    slug: 'cerca-eletrica-rural',
    name: 'Cerca Elétrica Rural',
    shortDesc: 'Eletrificadores bivolt e solar com alerta claro entre km comercial, alcance linear real e joules.',
    seoTitle: 'Cerca Elétrica Rural: Guia de Compra | Guia do Sítio',
    metaDescription: 'Eletrificadores de cerca elétrica rural bivolt e solar. Alcance linear real, joules, alertas de aterramento e fichas técnicas.',
    fallbackCode: '037',
    fallbackUrl: 'https://meli.la/2xXpM2Q',
    techGuideSlug: 'eletrificador-solar-ou-rede-eletrica',
  },
  {
    slug: 'cercamento-rural',
    name: 'Cercamento Rural',
    shortDesc: 'Arames farpados e cercas convencionais sem eletricidade para divisas, pastos e contenção de animais de grande porte.',
    seoTitle: 'Cercamento Rural: Arames e Guias | Guia do Sítio',
    metaDescription: 'Guia de cercamento rural convencional (sem eletricidade): arame farpado, normas ABNT, alertas de segurança e fichas técnicas.',
    fallbackCode: '053',
    fallbackUrl: 'https://meli.la/2MBmvZ9',
    techGuideSlug: 'arame-farpado-ou-liso',
  },
  {
    slug: 'trituradores-e-compostagem',
    name: 'Trituradores e Compostagem',
    shortDesc: 'Trituradores de galhos elétricos para transformar podas, folhas e restos de horta em composto orgânico.',
    seoTitle: 'Trituradores e Compostagem: Guia | Guia do Sítio',
    metaDescription: 'Guia de trituradores de galhos e compostagem para sítios e chácaras. Fichas oficiais, erros de anúncio e análises completas.',
    fallbackCode: '056',
    fallbackUrl: 'https://meli.la/31FRkbh',
    techGuideSlug: 'triturador-de-galhos-como-escolher',
  },
  {
    slug: 'rocadeiras-a-bateria',
    name: 'Roçadeiras a Bateria',
    shortDesc: 'Modelos leves a bateria de lítio para acabamento de grama baixa, bordas e manutenção rápida de quintais e jardins.',
    seoTitle: 'Roçadeiras a Bateria: Guia de Compra | Guia do Sítio',
    metaDescription: 'Guia de roçadeiras a bateria para jardins e quintais pequenos: baterias 21V, ausência de manuais, relatos reais e fichas técnicas.',
    fallbackCode: '062',
    fallbackUrl: 'https://meli.la/1wvMBt6',
    techGuideSlug: 'rocadeira-a-gasolina-eletrica-ou-bateria',
  },
  {
    slug: 'sopradores-de-folhas',
    name: 'Sopradores de Folhas',
    shortDesc: 'Sopradores de folhas a gasolina e a bateria para limpeza de pátios, chácaras e sítios.',
    seoTitle: 'Sopradores de Folhas: Guia de Compra | Guia do Sítio',
    metaDescription: 'Guia de sopradores de folhas a gasolina e a bateria para sítios e chácaras: velocidade de ar, vazão real, autonomia e alertas de ficha.',
    fallbackCode: '082',
    fallbackUrl: 'https://meli.la/18UULXA',
    techGuideSlug: 'soprador-de-folhas-como-escolher',
  },
  {
    slug: 'fossas-e-biodigestores',
    name: 'Fossas e Biodigestores',
    shortDesc:
      'Equipamentos para tratamento de esgoto doméstico em propriedades rurais sem rede pública, avaliados por capacidade diária, norma técnica, cuidados de instalação e reputação do vendedor.',
    seoTitle: 'Fossas e Biodigestores para Sítio e Chácara - Guia do Sítio',
    metaDescription:
      'Guias e análises de fossas sépticas biodigestoras para sítios, chácaras e áreas rurais sem rede de esgoto: capacidade, instalação e alertas.',
    fallbackCode: '086',
    fallbackUrl: 'https://meli.la/2WEFEw6',
    techGuideSlug: 'bomba-submersa-caneta-ou-periferica',
  },
];

export const PRODUCTS: Product[] = [
  {
    code: '002',
    slug: 'rocadeira-2t-aparador-motopoda',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Genérica / Kit Multifuncional',
    name: 'Roçadeira 2T a Gasolina Aparador + Motopoda',
    seoTitle: 'Roçadeira 2T com Motopoda e Aparador Vale a Pena?',
    metaDescription: 'Análise da roçadeira multifuncional 2 tempos com aparador e motopoda: limites práticos, segurança, avaliações reais e o que conferir antes.',
    price: 'R$ 757,15',
    priceNum: 757.15,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/16M6krM',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_692066-MLB122978103649_122026-F-rocadeira-2-tempos-a-gasolina-aparador--motopoda-promocao-.webp',
    summaryAnswer: 'Indicada para chácaras e sítios pequenos que precisam alternar entre roçagem de capim e poda ocasional de galhos com um único motor. Exige conferência cuidadosa de marca, cilindrada e peças recebidas na entrega.',
    manualUrl: null,
    manualNote: 'Não foi localizado manual PDF oficial público na internet ([nao verificado]). Há divergências internas no próprio anúncio: cilindrada (63cc na ficha vs 75cc no título/variação), potência (3 HP na ficha vs 3,5 HP na etiqueta) e tanque (1,1 L vs 1,2 L). Mistura declarada de 25:1 e peso de 8,7 kg.',
    thermometer: 'Em kits multifuncionais dessa faixa, compradores elogiam a praticidade da haste bipartida e dos múltiplos implementos. O ponto crítico está na ausência de manual oficial confiável e na variação de marca/especificação entre envios; conferir todos os encaixes e parafusos antes da primeira partida.',
    pros: ['Kit 2 em 1 (aparador + motopoda) em um único motor', 'Haste bipartida facilita transporte e guarda'],
    cons: ['Sem manual oficial público verificável', 'Divergência de cilindrada/potência entre título e ficha'],
    bestFor: 'Uso ocasional em sítios pequenos com capim médio e podas pontuais.',
    avoidIf: 'Você trabalha diariamente com prestação de serviço ou exige assistência autorizada local.',
  },
  {
    code: '003',
    slug: 'rocadeira-knakasaki-75cc-motopoda',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Knakasaki',
    name: 'Roçadeira Gasolina 75cc 3,6 HP Knakasaki + Motopoda',
    seoTitle: 'Roçadeira Knakasaki 75cc Motopoda é Boa? Análise',
    metaDescription: 'Análise da roçadeira Knakasaki 75cc com motopoda: relatos reais de compradores, pontos de atenção no pós-venda e preço de R$ 620,30.',
    price: 'R$ 620,30',
    priceNum: 620.3,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/258fLDV',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_682896-MLA101345814633_122025-F.webp',
    summaryAnswer: 'Serve para limpeza periódica de quintais grandes e chácaras com capim alto pelo baixo custo inicial. Não é recomendada para uso diário intenso nem para quem depende de suporte ativo da marca no Brasil.',
    manualUrl: null,
    manualNote: 'Sem manual PDF oficial público localizado ([nao verificado]). Compradores relatam que o manual impresso da caixa pode divergir da versão enviada. Ficha do marketplace declara 75cc, 3,6 HP, tanque de 1,2 L (variando para 1 L em kits), disco 25 cm e nylon 35 cm.',
    thermometer: 'Compradores destacam força para capim alto e bom rendimento em uso doméstico/ocasional. Porém, há queixas recorrentes sobre peças plásticas frágeis (carretel/proteção), alto consumo e risco de pós-venda: no Reclame Aqui a marca Nakasaki consta como Não Recomendada (0% de respostas entre 01/06/2026 e 30/11/2026). Conferir se motopoda e cinto vieram na caixa ao receber.',
    pros: ['Boa força declarada para capim alto pelo preço', 'Acompanha kit com disco 3 pontas, nylon e motopoda'],
    cons: ['Reputação crítica no Reclame Aqui (0% respondidas)', 'Manual impresso e acessórios plásticos recebem críticas'],
    bestFor: 'Uso ocasional aceitando eventual troca de carretel e apoio direto do vendedor dentro do prazo de devolução.',
    avoidIf: 'Você precisa de máquina robusta para uso profissional diário ou garantia de rede autorizada.',
  },
  {
    code: '079',
    slug: 'rocadeira-nakasaki-2t-78cc-3hp',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'K Nakasaki',
    name: 'Roçadeira Lateral Gasolina Nakasaki 2T Profissional 78cc',
    h1Title: 'Roçadeira Nakasaki 2T 78cc é Boa? Análise Completa para Sítio e Chácara',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Roçadeira Nakasaki 2T 78cc é Boa? Vale a Pena?',
    metaDescription:
      'Análise da roçadeira lateral Nakasaki 2T 78cc (3/3,8 HP): vendas, loja Platinum, 1.579 avaliações e alertas sobre 75cc vs 78cc no Mercado Livre.',
    price: 'R$ 562,00',
    priceNum: 562,
    priceDate: '30/12/2026',
    updatedAt: '31/12/2026',
    affiliateUrl: 'https://meli.la/19YePnH',
    videoYoutubeUrl: 'https://youtu.be/SeYyeZYLSBo',
    videoTitle: 'Roçadeira Nakasaki 2T 78cc Vale a Pena? Análise Completa no ML',
    videoDescription:
      'Análise completa do anúncio da Roçadeira Lateral a Gasolina Nakasaki 2T no Mercado Livre: vendas, reputação da loja, ficha técnica, divergências e comentários reais de compradores.',
    videoUploadDate: '2026-12-31T10:30:51-03:00',
    imageUrl:
      'https://http2.mlstatic.com/D_NQ_NP_2X_665420-MLB120778577088_112026-F-rocadeira-lateral-gasolina-nakasaki-2t-profissional-78cc-3hp.webp',
    summaryAnswer:
      'A Nakasaki 2T 78cc é uma roçadeira lateral a gasolina com lâmina de 3 pontas, carretel de nylon, tubo bipartido e cinto de sustentação, indicada para roçagens ocasionais de mato alto, capim grosso e acabamento em quintais, chácaras e pequenos sítios. É a 5ª mais vendida entre roçadeiras a combustão no Mercado Livre (+5 mil vendidos, 4,7/5 em 1.585 avaliações), comercializada por loja MercadoLíder Platinum (+100 mil vendas), mas exige atenção às inconsistências internas do anúncio (78cc vs 75cc, 3 HP vs 3,8 HP e óleo 2T não listado nos itens inclusos) e à ausência de manual oficial online.',
    manualUrl: null,
    manualNote:
      '**Manual oficial em PDF não localizado publicamente** para a marca K Nakasaki nesta coleta — confira sempre o manual impresso enviado na caixa e a etiqueta de cilindrada no motor antes de abastecer. **Confronto direto com o anúncio do Mercado Livre em 29/12/2026:** (1) **78cc vs 75cc e 3 HP vs 3,8 HP** — o próprio anúncio contradiz a si mesmo entre título (78cc, 3 hp), ficha técnica (78cc, 3,8 hp) e lista de itens inclusos/comentário mais votado (75cc), algo recorrente em importações dessa linha; (2) **Conferir o óleo na caixa** — a descrição menciona "Lubrax incluso", mas a lista de Itens Inclusos não relaciona frasco de óleo 2T; confirme ao receber antes do primeiro uso e respeite a proporção indicada (1 L : 40 ml, API-TC); (3) **EPIs obrigatórios** — a lista de itens inclusos não menciona óculos, caneleira ou protetor auricular; providencie EPIs completos antes de operar.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,7/5 em 1.579 avaliações** (**779 comentários de compradores** e **+5 mil vendidos** — selo MAIS VENDIDO, 5º em A Combustão na consulta de 29/12/2026). Pontos positivos recorrentes: compradores elogiam força do motor, economia de combustível, qualidade percebida e bom desempenho em mato denso. Alertas práticos e fontes externas: o comentário mais votado (95 úteis) confirma a nomenclatura 75 cilindradas. Não foi possível abrir o filtro completo de avaliações de 1 a 3 estrelas nesta sessão. Fontes externas da categoria alertam para fragilidade do carretel de nylon original e cuidado com peças/suporte técnico em uso intenso. Oferta em 29/12/2026: **R$ 562,00** (**26% OFF com cupom sobre R$ 769,00**; 10x de R$ 56,20 sem juros; **+25 disponíveis**; frete grátis para todo o país conforme CEP, devolução grátis em 30 dias, Compra Garantida e 3 meses de garantia do vendedor). Vendedor: **Led Home** (Loja Oficial no ML, **MercadoLíder Platinum**, +100 mil vendas, +252,3 mil seguidores, +100 produtos; Bom atendimento, Entrega no prazo — descrição cita também LED TOOLS e Equipe Home House; **não é Loja Oficial da fabricante K Nakasaki**).',
    trustIndicators: {
      checkedDate: '29/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+5 mil vendidos (selo: MAIS VENDIDO — 5º em A Combustão)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Led Home — Loja Oficial, MercadoLíder Platinum com +100 mil vendas (+252,3 mil seguidores; Bom atendimento; Entrega no prazo — não é Loja Oficial K Nakasaki)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,7 / 5 em 1.579 avaliações (779 comentários de compradores)',
        },
      ],
      editorNote:
        'Os indicadores comerciais do anúncio são muito fortes: +5 mil unidades vendidas (top 5 da categoria a combustão no ML), 4,7/5 em 1.579 avaliações reais e venda pela loja Led Home, que é MercadoLíder Platinum com mais de 100 mil entregas, frete grátis e devolução em 30 dias. O ponto de cautela não está no vendedor, mas sim na documentação: o próprio anúncio mistura 78cc e 75cc, 3 HP e 3,8 HP, não tem manual oficial em PDF público e oferece apenas 3 meses de garantia do vendedor.',
    },
    pros: [
      'Altíssimo volume e nota no ML: +5 mil vendidos, 5ª mais vendida da categoria e 4,7/5 em 1.579 avaliações, com loja MercadoLíder Platinum (+100 mil vendas)',
      'Preço de entrada competitivo (R$ 562,00 em 30/12/2026): 10x de R$ 56,20 sem juros, frete grátis e devolução grátis em 30 dias',
      'Conjunto prático para iniciar: inclui lâmina de 3 pontas, carretel de nylon, cinto de sustentação, galão de mistura e kit de montagem, com tubo bipartido que facilita transporte e armazenamento',
      'Trava de gatilho e carburador tipo diafragma',
    ],
    cons: [
      'Inconsistência de cilindrada e potência no próprio anúncio: título diz 78cc 3hp, ficha técnica diz 78cc 3,8hp, mas a lista de itens inclusos e o comentário mais votado citam 75cc',
      'Divergência sobre óleo 2T incluso: o texto da descrição cita "Lubrax incluso", mas a lista oficial de Itens Inclusos não lista frasco de óleo',
      'Manual oficial em PDF ausente (não localizado publicamente) e garantia curta de apenas 3 meses do vendedor',
      'Acessórios de entrada e suporte limitado: relatos externos sobre roçadeiras Nakasaki apontam fragilidade em acessórios (como carretel de nylon) e atenção extra à disponibilidade de peças/assistência para uso intenso',
    ],
    bestFor:
      'Proprietários de quintais, chácaras e pequenos sítios que buscam uma roçadeira lateral de preço de entrada para roçagens esporádicas/ocasionais com lâmina de 3 pontas e nylon.',
    avoidIf:
      'Quem faz roçada profissional diária ou remunerada, precisa de rede ampla de assistência técnica autorizada ou exige ficha técnica auditada com manual oficial em PDF.',
    safetyAlerts: [
      {
        title: 'Confira a cilindrada real e a documentação na caixa',
        text: 'Como o anúncio mistura **78cc e 75cc** (e **3 HP contra 3,8 HP**) e não possui manual oficial em PDF público, confira a **etiqueta gravada no motor** e o manual impresso enviado na embalagem antes de colocar o equipamento em operação.',
      },
      {
        title: 'Mistura 2 tempos e confirmação do óleo Lubrax na embalagem',
        text: 'A descrição cita "Lubrax incluso", mas a lista de itens inclusos não lista frasco de óleo. Confirme na abertura da caixa e respeite a proporção indicada pelo vendedor: **1 L de gasolina para 40 ml de óleo 2T API-TC** (a descrição recomenda evitar óleo Stihl/Castrol).',
      },
      {
        title: 'Providencie EPIs completos antes de operar',
        text: 'A lista de itens inclusos não menciona **óculos de proteção, caneleira ou protetor auricular**. Utilize sempre equipamento de proteção individual completo ao trabalhar com lâmina de 3 pontas ou carretel de nylon.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'K NAKASAKI / Lateral Profissional 2T 78cc' },
      {
        label: 'Cilindrada',
        value: 'DIVERGÊNCIA: título/ficha dizem 78 cc; Itens Inclusos e comentário citam 75 cc',
      },
      {
        label: 'Potência do motor',
        value: 'DIVERGÊNCIA: título diz 3 hp; ficha e descrição dizem 3,8 hp',
      },
      {
        label: 'Rotação / Tanque / Motor',
        value: '12.000 RPM / 1 L / 2 tempos, carburador diafragma',
      },
      {
        label: 'Mistura de combustível',
        value: '1 L de gasolina : 40 ml de óleo 2T API-TC (descrição recomenda evitar óleo Stihl/Castrol)',
      },
      {
        label: 'Tubo / Eixo / Transmissão',
        value: 'Bipartido / 26 × 9 mm (9 estrias) / encaixe 25,4 mm, rosca M10',
      },
      { label: 'Sentido de rotação', value: 'Anti-horário (visto pelo operador)' },
      { label: 'Peso / Ruído (dB)', value: 'Não informado no anúncio' },
      {
        label: 'Itens inclusos listados',
        value:
          'Lâmina 3 pontas, carretel de nylon, cinto, galão de mistura e kit de montagem (óleo Lubrax citado no texto, mas ausente na lista)',
      },
      { label: 'Garantia exibida', value: '3 meses (garantia do vendedor)' },
    ],
    customFaqs: [
      {
        question: 'Qual é a mistura de combustível indicada para a Nakasaki 2T 78cc?',
        answer:
          'Segundo a descrição do anúncio, 1 litro de gasolina para 40 ml de óleo 2 tempos API-TC (o vendedor alerta para confirmar o óleo recomendado e evitar óleo Stihl/Castrol).',
      },
      {
        question: 'A roçadeira Nakasaki 2T deste anúncio tem 75cc ou 78cc?',
        answer:
          'Há divergência no próprio anúncio: o título e a ficha técnica listam 78cc, mas a lista de Itens Inclusos e o comentário mais votado citam 75cc. Confira a gravação/etiqueta no motor ao receber.',
      },
      {
        question: 'A Nakasaki 2T 78cc vem com óleo 2T e óculos de proteção?',
        answer:
          'A descrição menciona "Lubrax incluso", mas a lista de Itens Inclusos não lista nem óleo 2T nem óculos de proteção — confirme na abertura da caixa antes de operar.',
      },
      {
        question: 'Qual é a garantia oferecida neste anúncio?',
        answer:
          '3 meses de garantia do vendedor (com frete grátis e devolução grátis em 30 dias pelo Mercado Livre).',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '005',
    slug: 'rocadeira-mestri-m402-52cc-4em1',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Mestri',
    name: 'Roçadeira Mestri M-402 52cc Lateral 4 em 1',
    seoTitle: 'Roçadeira Mestri M-402 52cc é Boa? Análise',
    metaDescription: 'Análise da roçadeira Mestri M-402 52cc 4 em 1: divergência entre 1450W e 3,81 HP, avaliações de compradores e preço de R$ 515,04.',
    price: 'R$ 515,04',
    priceNum: 515.04,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2HNuimR',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_725032-MLA117500663655_092026-F.webp',
    summaryAnswer: 'Boa opção de entrada para manutenção doméstica de quintais grandes e chácaras, com tanque de 1,2 L e kit de acessórios completo. Considere a potência real mais próxima de 1.450 W (~1,94 HP), e não 3,81 HP.',
    manualUrl: null,
    manualNote: 'A importadora oficial (MESTRi Ferramentas / BJ GO Imports) lista o modelo M402, mas não há PDF público de manual localizado ([nao verificado]). **Divergência encontrada:** o título informa **1.450 W** (~1,94 HP), enquanto a ficha do marketplace exibe **3,81 HP** — inconsistência técnica importante.',
    thermometer: 'Na página do produto há forte aprovação (nota 4,7 em 415 avaliações), com elogios à economia, embalagem e acabamento para a faixa de preço. A principal crítica recorrente é a falta de instruções claras de montagem dentro da caixa; vale lubrificar a ponteira antes do uso e conferir apertos.',
    pros: ['Bom custo-benefício com kit 4 em 1 e acessórios inclusos', 'Tanque de 1,2 L oferece boa autonomia em uso leve'],
    cons: ['Divergência entre 1.450 W (título) e 3,81 HP (ficha)', 'Falta de instruções detalhadas de montagem'],
    bestFor: 'Manutenção periódica de gramados maiores, beiras de cerca e canteiros.',
    avoidIf: 'Você precisa de mais de 3 HP reais certificados ou rede de assistência local.',
  },
  {
    code: '006',
    slug: 'rocadeira-fortg-fg9130-43cc-2t',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'FortG',
    name: 'Roçadeira FortG FG9130 43cc 2T Multifuncional',
    seoTitle: 'Roçadeira FortG FG9130 43cc é Boa? Análise e Manual',
    metaDescription: 'Análise da roçadeira FortG FG9130 43cc com manual oficial em PDF: uso recomendado hobby vs anúncio, avaliações e preço de R$ 1.100,09.',
    price: 'R$ 1.100,09',
    priceNum: 1100.09,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/14Sg84S',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_605618-MLA99498151410_112025-F.webp',
    summaryAnswer: 'Ideal para quem quer um kit multifuncional documentado com manual oficial em português (roçadeira, podador de galhos e cerca viva) para uso hobby em chácaras. Não é equipamento para jornada profissional diária.',
    manualUrl: 'https://fortg.com.br/produto/download-manual/fg9130-5ddbd8f87bdc8.pdf',
    manualNote: '**Manual oficial encontrado.** Confirma 43cc, 1,50 kW (2 HP a 6.500 rpm), mistura 25:1, tanque 1 L e tubo 26 mm (eixo 9 estrias). **Divergência importante:** o anúncio chama de "Semi-Profissional", mas a página oficial da FortG classifica explicitamente como **uso recomendado: Hobby**.',
    thermometer: 'Bem avaliada em varejo especializado (4,5 em 156 avaliações na Loja do Mecânico), destacando versatilidade do kit e partida macia. No Reclame Aqui há registros pontuais de dificuldade de contato com a assistência FortG e pedidos de troca — respeite o regime hobby para evitar sobrecarga.',
    pros: ['Manual oficial em PDF e especificações consistentes', 'Kit multifuncional completo (roçadeira, cerca viva e podador)'],
    cons: ['Anunciada como semi-profissional, mas classificada como Hobby pela marca', 'Queixas pontuais de lentidão no contato com assistência'],
    bestFor: 'Proprietários de chácaras que fazem roçada leve/média e podas ocasionais.',
    avoidIf: 'Você pretende operar o dia inteiro em regime profissional contínuo.',
  },
  {
    code: '007',
    slug: 'rocadeira-the-black-tools-bro520-52cc',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'The Black Tools',
    name: 'Roçadeira The Black Tools 52cc 4 em 1 (BRO520)',
    seoTitle: 'Roçadeira The Black Tools 52cc é Boa? Análise',
    metaDescription: 'Análise da roçadeira The Black Tools BRO520 52cc 4 em 1: potência verificada, alertas sobre ferramentas do kit e preço de R$ 581,90.',
    price: 'R$ 581,90',
    priceNum: 581.9,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1EfJTwo',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_926335-MLA99491802638_112025-F.webp',
    summaryAnswer: 'Atende bem a limpeza de capim alto e moitas em sítios pequenos e médios com tanque de 1,2 L e 2,11 HP declarados. Tenha ferramentas próprias na montagem e faça revisão periódica dos parafusos.',
    manualUrl: null,
    manualNote: 'Não há PDF oficial público localizado para a BRO520 ([nao verificado]). Distribuidora confirma 52cc, 1,55 kW (~2,11 HP), 9.500 rpm, tanque 1.200 ml e garantia declarada de 180 dias no ML. O dado de "120 horas contínuas" citado por uma loja é incompatível com motores 2T.',
    thermometer: 'Compradores elogiam a força para vegetação mista e boa autonomia do tanque. Entre as críticas reais: manual impresso desatualizado, chaves frágeis no kit de montagem e queixas pontuais de assistência técnica no Reclame Aqui (Ismafer / The Black Tools). Use chaves próprias de boa qualidade.',
    pros: ['Boa relação entre 52cc (2,11 HP) e kit 4 em 1 com cinto', 'Tanque de 1,2 L e garantia declarada de 180 dias'],
    cons: ['Manual impresso costuma vir desatualizado', 'Ferramentas do kit e lâmina original descritas como frágeis'],
    bestFor: 'Uso rural moderado em sítios pequenos e médios.',
    avoidIf: 'Você busca assistência técnica presencial ágil e operação intensiva diária.',
  },
  {
    code: '009',
    slug: 'motosserra-a-gasolina-stihl-ms-162',
    categorySlug: 'motosserras-a-gasolina',
    brand: 'STIHL',
    name: 'Motosserra a Gasolina Stihl MS 162',
    seoTitle: 'Motosserra Stihl MS 162 é Boa? Manual e Avaliações',
    metaDescription: 'Vale a pena comprar a motosserra Stihl MS 162? Confira ficha técnica, manual oficial, relatos reais de donos e cuidados com o vendedor.',
    price: 'R$ 1.299,90',
    priceNum: 1299.9,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2BdoHXe',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_919115-MLA99968211193_112025-F.webp',
    summaryAnswer: 'Referência em leveza (4,5 kg sem corte), ergonomia e rede de assistência para poda, lenha e manutenção de sítios pequenos. Exige registro obrigatório no IBAMA por ser motosserra a gasolina.',
    manualUrl: 'https://stihlferramentas.vteximg.com.br/arquivos/motosserra-ms-162-172-manual-de-instru%C3%A7%C3%A3o.pdf',
    manualNote: '**Manual oficial encontrado.** O título do anúncio omite quase toda a ficha técnica, mas o manual/loja oficial confirma: 30,1 cm³, 1,3 kW, sabre Light 30 cm (12"), corrente 61 PMM3 (3/8" P), 4,5 kg sem corte, tanques translúcidos (396 ml comb. / 280 ml óleo) e 100 dB(A). Atenção ao preço: compare sempre com o valor atual do anúncio.',
    thermometer: 'Amplamente elogiada pela facilidade de partida, baixo peso, sistema antivibração e facilidade de achar peças/assistência no Brasil. O principal limite é o sabre curto (12") e 1,3 kW: não é indicada para toras grossas ou derrubada pesada. Lembre-se da licença obrigatória do IBAMA (Lei 7.803/89).',
    pros: ['Manual oficial completo e ampla rede de assistência STIHL', 'Leve (4,5 kg), ergonômica e com tanques translúcidos'],
    cons: ['Sabre de 12" limita o corte de troncos grossos', 'Exige registro obrigatório no IBAMA'],
    bestFor: 'Poda de árvores, corte de lenha fina/média e manutenção de sítios pequenos.',
    avoidIf: 'Você precisa cortar toras largas em madeira muito dura ou derrubada florestal pesada.',
  },
  {
    code: '010',
    slug: 'motosserra-vulcan-vsl550-55cc-18pol',
    categorySlug: 'motosserras-a-gasolina',
    brand: 'Vulcan',
    name: 'Motosserra Vulcan VSL550 55cc 3 HP Sabre 18"',
    seoTitle: 'Motosserra Vulcan VSL550 55cc é Boa? Análise',
    metaDescription: 'Análise da motosserra Vulcan VSL550 55cc 3 HP com sabre de 18": ficha técnica, uso rural indicado e preço de R$ 855,99.',
    price: 'R$ 855,99',
    priceNum: 855.99,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1RxzLMn',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_920917-MLA100035742735_122025-F.webp',
    summaryAnswer: 'Indicada para corte de toras médias e preparação de lenha em propriedades rurais com motor de 55cc e sabre de 18". Exige licença obrigatória no IBAMA e conferência de afiação e lubrificação da corrente.',
    manualUrl: null,
    manualNote: 'Manual PDF público específico da VSL550 não localizado nas buscas abertas ([nao verificado]). Ficha do anúncio confirma motor 2T 55cc, 3 HP e sabre de 18". Recomenda-se conferir na entrega a proporção de óleo 2T e a política de garantia da Vulcan.',
    thermometer: 'A linha Vulcan costuma ter boa aceitação em uso rural intermediário por oferecer cilindrada alta (55cc) com preço acessível frente a marcas premium. Pontos de atenção incluem conferir aperto da corrente, usar óleo específico de corrente e verificar assistência técnica autorizada na sua cidade. Registro no IBAMA obrigatório.',
    pros: ['Boa potência declarada (55cc / 3 HP) com sabre de 18"', 'Posicionamento de preço acessível para corte de toras médias'],
    cons: ['Manual PDF público não confirmado online', 'Exige registro no IBAMA e cuidado na regulagem de óleo 2T'],
    bestFor: 'Corte de lenha, mourões e toras médias em sítios e chácaras.',
    avoidIf: 'Você precisa apenas de podas leves ou exige operação industrial contínua.',
  },
  {
    code: '011',
    slug: 'motosserra-toyama-tcs58h-18snb',
    categorySlug: 'motosserras-a-gasolina',
    brand: 'Toyama',
    name: 'Motosserra Toyama TCS58H-18SNB Sabre 18"',
    seoTitle: 'Motosserra Toyama TCS58H-18SNB é Boa? Análise',
    metaDescription: 'Análise da motosserra Toyama TCS58H-18SNB (54,4cc, 3,2 HP, sabre 18"): uso ocasional da linha H, ficha oficial e preço de R$ 642,00.',
    price: 'R$ 642,00',
    priceNum: 642.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/17p1ScW',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_852288-MLA112550205370_062026-F.webp',
    summaryAnswer: 'Ótimo equilíbrio entre força (54,4cc / 3,2 HP) e preço para serviços leves a médios de poda, lenha e mourões em chácaras. A própria Toyama classifica a Linha H para uso ocasional.',
    manualUrl: 'https://toyama.com.br/produto/motosserra-a-gasolina-tcs58h-18snb/',
    manualNote: '**Página oficial encontrada.** Confirma código 400-006, motor 2T de **54,4 cc**, **3,2 HP** (12.000 rpm), sabre de **18" ponta rolante**, corrente 3/8" x .058", tanque 0,55 L e óleo da corrente 0,26 L. Esclarece também: **Linha H — Indicada para uso ocasional**.',
    thermometer: 'A Toyama possui boa presença de peças e revendas no Brasil. Compradores gostam da força para madeira média e do sabre de 18", desde que respeitem o ciclo de uso ocasional, usem gasolina nova com óleo 2T correto e façam o registro obrigatório no IBAMA.',
    pros: ['Ficha oficial clara e marca com boa disponibilidade de peças', 'Motor de 54,4cc / 3,2 HP com sabre 18" ponta rolante'],
    cons: ['Linha H voltada a uso ocasional (não é florestal intensiva)', 'Registro no IBAMA obrigatório antes do uso'],
    bestFor: 'Preparo de lenha, palanques e podas ocasionais em sítios e chácaras.',
    avoidIf: 'Você vai operar em derrubada florestal pesada todos os dias.',
  },
  {
    code: '012',
    slug: 'motosserra-mestri-52cc-20pol-3hp',
    categorySlug: 'motosserras-a-gasolina',
    brand: 'Mestri',
    name: 'Motosserra Mestri 52cc 20" 3,0 HP / 2,2 kW',
    seoTitle: 'Motosserra Mestri 52cc 20" é Boa? Análise',
    metaDescription: 'Análise da motosserra Mestri 52cc sabre 20" (3,0 HP / 2,2 kW): cuidados com sabre longo, verificação de manual e preço de R$ 422,72.',
    price: 'R$ 422,72',
    priceNum: 422.72,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1SXEWks',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_899067-MLA117500948409_092026-F.webp',
    summaryAnswer: 'Motosserra de baixo custo com sabre de 20" e 52cc declarados para cortes eventuais de lenha e troncos em pequenas áreas. Não deve ser tratada como equipamento profissional pesado apesar do título do anúncio.',
    manualUrl: null,
    manualNote: 'A marca MESTRi lista o modelo MT404 no site oficial, mas não há PDF público de manual localizado ([nao verificado]). O anúncio declara 52cc, sabre de 20" e 3,0 HP / 2,2 kW; confirme proporção de mistura 2T e itens inclusos no recebimento.',
    thermometer: 'O preço muito baixo atrai quem corta madeira esporadicamente. Atenção prática: um sabre de 20" exige corrente bem afiada e boa lubrificação para não forçar um motor de 52cc de entrada. Confira rede de suporte na sua região e faça o registro no IBAMA.',
    pros: ['Menor preço de entrada da lista com sabre de 20"', 'Potência declarada de 2,2 kW (3,0 HP)'],
    cons: ['Rótulo "Profissional" no título exige cautela — uso real é ocasional', 'Sem PDF oficial público nem ampla rede autorizada'],
    bestFor: 'Cortes ocasionais de troncos e lenha com orçamento restrito.',
    avoidIf: 'Você trabalha profissionalmente com manejo florestal ou precisa de assistência imediata.',
  },
  {
    code: '013',
    slug: 'motosserra-husqvarna-120-35cc-14pol',
    categorySlug: 'motosserras-a-gasolina',
    brand: 'Husqvarna',
    name: 'Motosserra Husqvarna 120 35cc Sabre 14"',
    seoTitle: 'Motosserra Husqvarna 120 35cc é Boa? Análise',
    metaDescription: 'Análise da motosserra Husqvarna 120 Mark II (35cc, sabre 14") com página oficial de manuais, perfil de uso e preço de R$ 925,00.',
    price: 'R$ 925,00',
    priceNum: 925.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1gnddoo',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_735962-MLA114059794709_072026-F.webp',
    summaryAnswer: 'Excelente opção para poda, corte de lenha e manutenção regular em chácaras e pequenas propriedades, combinando marca tradicional, sabre de 14" e documentação oficial completa.',
    manualUrl: 'https://www.husqvarna.com/br/suporte/motosserra/motosserra-husqvarna-120-mark-ii/',
    manualNote: '**Suporte e manuais oficiais encontrados no site da Husqvarna Brasil.** A linha 120 Mark II traz sabre de 14" (3/8" H37) e manual atualizado. Atenção ao anúncio: confirme se trata da versão 35cc/1,93 cv ou Mark II 38cc e lembre-se do registro obrigatório no IBAMA.',
    thermometer: 'A Husqvarna é reconhecida pela ergonomia, peças de reposição acessíveis e durabilidade do conjunto. Usuários elogiam facilidade de manuseio em podas e lenha residencial; o sabre de 14" e o motor de entrada não são feitos para derrubada comercial de grandes árvores.',
    pros: ['Marca consolidada com manual oficial e suporte Husqvarna Brasil', 'Sabre de 14" equilibrado para poda e lenha em pequenas áreas'],
    cons: ['Não indicada para derrubada florestal pesada', 'Registro no IBAMA obrigatório'],
    bestFor: 'Chácaras, sítios pequenos e serviços regulares de poda e lenha.',
    avoidIf: 'Você precisa de motor acima de 55cc para madeira muito densa e grossa.',
  },
  {
    code: '014',
    slug: 'motosserra-husqvarna-61-61-5cc-18pol',
    categorySlug: 'motosserras-a-gasolina',
    brand: 'Husqvarna',
    name: 'Motosserra Husqvarna 61 61,5cc 3,9 HP Sabre 18"',
    seoTitle: 'Motosserra Husqvarna 61 61,5cc é Boa? Análise',
    metaDescription: 'Análise da motosserra profissional Husqvarna 61 (61,5cc, 3,9 HP, sabre 18") com manual oficial PDF, vibração e preço de R$ 3.069,00.',
    price: 'R$ 3.069,00',
    priceNum: 3069.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2vLJw4g',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_860645-MLA119868379533_102026-F.webp',
    summaryAnswer: 'Clássico profissional de 61,5cc e 3,9 HP para corte intenso em madeira densa, toras e trabalho pesado no campo. Investimento alto justificado por cárter em magnésio, virabrequim em 3 peças e ampla reposição.',
    manualUrl: 'https://www.taqi.com.br/file/general/motosserra-husqvarna-61-sabre-18-62-cc-1469-manual.pdf',
    manualNote: '**Manual oficial encontrado (PDF em português)** + suporte em `husqvarna.com/br/suporte/motosserra/motosserra-husqvarna-61/`. Confirma 61,5 cm³, 3,9 HP (2,9 kW), torque máx. 2,7 Nm, tanque comb. 0,75 L, óleo 0,45 L, mistura 50:1, corrente H42 3/8" 1,5 mm e nível sonoro 102 dB(A) no ouvido.',
    thermometer: 'Amplamente consolidada entre produtores rurais e profissionais pela robustez mecânica (cárter de magnésio, sistema LowVib e freio por inércia) e facilidade de achar peças em todo o Brasil. Peso e nível de vibração (6,2 / 6,9 m/s²) exigem EPI completo e porte físico para uso prolongado. Registro no IBAMA obrigatório.',
    pros: ['Construção profissional (cárter em magnésio e virabrequim 3 peças)', 'Manual completo e enorme disponibilidade de peças no Brasil'],
    cons: ['Preço elevado para quem só faz poda ocasional', 'Equipamento pesado, ruidoso (102 dB(A)) e exige registro no IBAMA'],
    bestFor: 'Corte intenso de toras, madeira densa e uso profissional contínuo no sítio ou fazenda.',
    avoidIf: 'Você só precisa cortar galhos pequenos e lenha eventual no jardim.',
  },
  {
    code: '016',
    slug: 'pulverizador-costal-vila-12l-manual',
    categorySlug: 'pulverizadores-rurais',
    brand: 'Vila',
    name: 'Pulverizador Costal Manual Vila 12L',
    seoTitle: 'Pulverizador Costal Vila 12L é Bom? Análise',
    metaDescription: 'Análise do pulverizador costal manual Vila 12L: ficha técnica, alerta sobre compressão prévia e preço de R$ 149,99.',
    price: 'R$ 149,99',
    priceNum: 149.99,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1DLSau3',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_663144-MLA122210475825_112026-F.webp',
    summaryAnswer: 'Adequado para hortas, jardins e pequenos pomares onde se busca menor peso nas costas (12 L cheio) e operação manual simples sem depender de bateria ou tomada.',
    manualUrl: null,
    manualNote: 'Não foi localizado PDF de manual público ([nao verificado]). Pressão máxima, peso vazio e comprimento da lança não são informados no título; garantia comercial de 90 dias em anúncios. Atenção ao termo "compressão prévia": confira na etiqueta se é bomba contínua de alavanca.',
    thermometer: 'Não há volume expressivo de reclamações nominais indexadas para este modelo. A marca trabalha com peças de reposição (lança e acessórios) compatíveis entre as versões 12 L e 20 L. Enxaguar tanque, mangueira e bicos após cada uso prolonga vedações.',
    pros: ['Mais leve cheio nas costas do que tanques de 20 L', 'Independe de tomada ou recarga de bateria'],
    cons: ['Sem manual PDF público com pressão/vazão declaradas', 'Exige bombeamento manual constante'],
    bestFor: 'Pequenos pomares, hortas e jardins residenciais.',
    avoidIf: 'Você precisa pulverizar grandes áreas contínuas ou exige ficha técnica de pressão certificada.',
  },
  {
    code: '017',
    slug: 'pulverizador-eletrico-brudden-ss20b-20l',
    categorySlug: 'pulverizadores-rurais',
    brand: 'Brudden',
    name: 'Pulverizador Elétrico Costal Brudden SS20B 20L',
    seoTitle: 'Pulverizador Brudden SS20B 20L é Bom? Análise',
    metaDescription: 'Análise do pulverizador elétrico costal Brudden SS20B 20L (2 em 1) com manual oficial em PDF, bateria 12V e preço de R$ 369,00.',
    price: 'R$ 369,00',
    priceNum: 369.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/21neRTD',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_892173-MLA119177005026_112026-F.webp',
    summaryAnswer: 'Equipamento 2 em 1 (elétrico 12V + manual por alavanca) muito prático para pomares, lavouras pequenas e aceiros, evitando bombeamento no braço sem ficar refém se a bateria acabar.',
    manualUrl: 'https://brudden.net.br/downloads-brudden/manual%20novo/SS20B%20PTG%20-%20ESP%208504998.pdf',
    manualNote: '**Manual oficial encontrado (PDF).** Confirma tanque de 20 L, bateria 12 V 8 Ah (aceita 7 ou 9 Ah), carregador bivolt (recarga ~8 h), pressão de 2 a 4,5 bar, vazão máx. 3,1 L/min, fusível 10 A, peso máx. 5,8 kg e temp. máx. 40 °C. **Restrição:** proíbe solventes, corrosivos, inflamáveis e pós insolúveis.',
    thermometer: 'A Brudden tem reputação "Boa" no Reclame Aqui (nota 7,8/10) e rede de assistência. Compradores elogiam o conforto da pulverização contínua. As reclamações pontuais envolvem bateria perdendo carga se guardada descarregada e bomba elétrica parando após mau uso químico — mantenha a bateria carregada e use fusível exato de 10 A.',
    pros: ['Manual oficial completo e sistema 2 em 1 (elétrico + manual)', 'Carregador bivolt e pressão regulada de 2 a 4,5 bar'],
    cons: ['Proibido para solventes, pós insolúveis ou líquidos acima de 40 °C', 'Relatos pontuais de falha de bateria ou assistência distante'],
    bestFor: 'Pomares, hortas comerciais pequenas e propriedades rurais que querem ganho de produtividade.',
    avoidIf: 'Você aplica produtos em pó insolúveis, solventes ou deixa o equipamento guardado sem recarga.',
  },
  {
    code: '018',
    slug: 'pulverizador-costal-the-black-tools-bpm200e-20l',
    categorySlug: 'pulverizadores-rurais',
    brand: 'The Black Tools',
    name: 'Pulverizador Costal Manual 20L BPM200E The Black Tools',
    seoTitle: 'Pulverizador The Black Tools BPM200E é Bom?',
    metaDescription: 'Análise do pulverizador costal manual 20L BPM200E The Black Tools: link do manual oficial PDF, garantia e preço de R$ 174,50.',
    price: 'R$ 174,50',
    priceNum: 174.5,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2B6F4ZG',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_611192-MLA105472601803_012026-F.webp',
    summaryAnswer: 'Indicado para sítios e chácaras que precisam de tanque de 20 L com acionamento manual simples, sem custo de bateria nem manutenção elétrica.',
    manualUrl: 'https://ajuda.theblacktools.com.br/produtos/25175/manual.pdf',
    manualNote: '**Link de manual oficial encontrado (PDF / SKU 25175).** O anúncio confirma capacidade de 20 L, uso agrícola/residencial e garantia de 90 dias, mas omite pressão máxima, peso líquido e comprimento de mangueira/lança — consulte o PDF para conferência completa.',
    thermometer: 'Sem pico expressivo de reclamações específicas do BPM200E indexadas na web. Pontos práticos: 20 L cheios superam 20 kg nas costas; enxágue bem tanque, mangueira e bicos após defensivos e verifique vedações antes da safra.',
    pros: ['Boa capacidade (20 L) com manutenção mecânica simples', 'Manual oficial disponível em PDF para download'],
    cons: ['Título omite pressão máxima, peso vazio e detalhes dos bicos', 'Tanque cheio fica pesado para longas caminhadas'],
    bestFor: 'Aplicação ocasional em quintais, hortas e áreas médias sem energia elétrica.',
    avoidIf: 'Você não pode carregar >20 kg nas costas ou prefere bombeamento elétrico contínuo.',
  },
  {
    code: '019',
    slug: 'pulverizador-manual-vonder-2l',
    categorySlug: 'pulverizadores-rurais',
    brand: 'Vonder',
    name: 'Pulverizador Manual 2 Litros Compressão Prévia Vonder',
    seoTitle: 'Pulverizador Vonder 2L Compressão Prévia é Bom?',
    metaDescription: 'Análise do pulverizador manual Vonder 2L (62.40.200.200): dados oficiais, compatibilidade química (álcool 70%) e preço de R$ 52,00.',
    price: 'R$ 52,00',
    priceNum: 52.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2Lwiqdw',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_858421-MLA121616098361_112026-F.webp',
    summaryAnswer: 'Perfeito para jardinagem doméstica, vasos, pequenas hortas e aplicação pontual de soluções aquosas ou álcool 70% líquido, com apenas 0,44 kg vazio.',
    manualUrl: 'https://www.vonder.com.br/produto/pulverizador_2_litros_compresso_prvia_vonder/12730',
    manualNote: '**Página oficial encontrada (cód. 62.40.200.200).** Confirma 2 L, válvula de alívio, trava de gatilho contínuo, bico regulável e peso real de **0,440 kg** (alguns varejistas listam errado como 1 kg). **Restrição química:** permite álcool 70% líquido; proíbe solventes, ácidos, inflamáveis e tintas.',
    thermometer: 'Bem aceito pelo baixo custo, leveza e trava de jato contínuo sem ficar apertando o gatilho. Lembre de aliviar a pressão interna na válvula após o uso e nunca aplicar solventes ou tintas para não danificar o-rings.',
    pros: ['Muito leve (0,44 kg), barato e com válvula de alívio', 'Trava no gatilho para pulverização contínua'],
    cons: ['Capacidade limitada a 2 L (não serve para áreas maiores)', 'Não aceita solventes, ácidos, tintas ou álcool em gel'],
    bestFor: 'Vasos, pequenas hortas, jardins e limpeza localizada.',
    avoidIf: 'Você precisa cobrir pomares, gramados grandes ou aplicar produtos corrosivos.',
  },
  {
    code: '020',
    slug: 'pulverizador-eletrico-lotus-plus-10l',
    categorySlug: 'pulverizadores-rurais',
    brand: 'Lotus',
    name: 'Pulverizador Elétrico 10L Plus Lotus',
    seoTitle: 'Pulverizador Elétrico Lotus Plus 10L é Bom?',
    metaDescription: 'Análise do pulverizador elétrico Lotus Plus 10L (bateria lítio 12V): autonomia, alerta de garantia e preço de R$ 329,00.',
    price: 'R$ 329,00',
    priceNum: 329.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2vLMBSQ',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_650121-MLA111565868958_062026-F.webp',
    summaryAnswer: 'Boa alternativa elétrica mais leve (10 L) com bateria de lítio 12V e carregador bivolt para jardins, hortas e pequenas chácaras. Atenção ao prazo de garantia exibido em anúncios.',
    manualUrl: null,
    manualNote: 'Não foi localizado manual PDF oficial público ([nao verificado]). Ficha comercial (ref. 42824) informa bateria lítio 12 V 1,8 Ah, motor 35 W, vazão de 1,5–1,61 L/min (bico único) até 3,0 L/min (duplo) e autonomia até 3 h. **Alerta:** alguns anúncios listam apenas 30 dias de garantia de fábrica (abaixo do prazo legal de 90 dias do CDC).',
    thermometer: 'Amostras de avaliações no catálogo do Mercado Livre mostram boa satisfação inicial pela leveza. Porém, há registro no Reclame Aqui citando dificuldade de suporte para acionar garantia. Guarde a nota fiscal e carregue totalmente antes de armazenar.',
    pros: ['Mais leve que costais de 20 L, com bateria de lítio 12 V', 'Carregador bivolt e modos manual/automático'],
    cons: ['Sem manual PDF público online', 'Relato pontual de suporte lento na garantia'],
    bestFor: 'Jardins, hortas e propriedades pequenas que buscam pulverizador elétrico compacto.',
    avoidIf: 'Você precisa de tanque de 20 L ou assistência técnica presencial ampla.',
  },
  {
    code: '022',
    slug: 'bomba-pressurizadora-vonder-1-2cv-pressostato',
    categorySlug: 'bombas-pressurizadoras',
    brand: 'Vonder',
    name: 'Bomba Pressurizadora 1/2 CV com Pressostato Vonder',
    seoTitle: 'Bomba Pressurizadora Vonder 1/2 CV é Boa? Análise',
    metaDescription: 'Análise da bomba pressurizadora Vonder 1/2 CV (BPV 375 + pressostato) com manual PDF, pressão de 25 mca e preço de R$ 484,03.',
    price: 'R$ 484,03',
    priceNum: 484.03,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/14yQTNW',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_741887-MLA92708494915_092025-F.webp',
    summaryAnswer: 'Indicada para residências e sítios que precisam de pressurização robusta (até 25 mca e 33 L/min) para múltiplos chuveiros e torneiras com água fria até 40 °C.',
    manualUrl: 'https://www.vonder.com.br/estatico/vonder/documentos/6686100012/Manual%20de%20Instru%C3%A7%C3%B5es.pdf',
    manualNote: '**Manual oficial encontrado (BPV 375, cód. 66.86.100.012).** Confirma 1/2 CV (máx. 540 W em 127 V / 480 W em 220 V), chave seletora de tensão (**sai de fábrica em 220 V!**), 25 mca, sucção máx. 8 m, conexões 1", **água máx. 40 °C na bomba** e garantia de 12 meses.',
    thermometer: 'Compradores elogiam o ganho real de pressão em 2+ chuveiros e o acionamento eficiente mesmo em baixa vazão. Entre as ressalvas: não tem regulagem fina de pressão, gera ruído perceptível se instalada em forro de madeira e há queixas pontuais de SAC lento no Reclame Aqui. Confira a chave 127/220 V antes de ligar.',
    pros: ['Pressão forte (25 mca) para vários pontos simultâneos', 'Manual oficial completo, proteção contra trabalho a seco e 12 meses de garantia'],
    cons: ['Limitada a água fria (máx. 40 °C na bomba)', 'Ruído maior que modelos compactos e sai de fábrica em 220 V'],
    bestFor: 'Casas e sítios com múltiplos banheiros/torneiras de água fria.',
    avoidIf: 'Você precisa pressurizar água quente acima de 40 °C ou quer instalação silenciosa perto do quarto.',
  },
  {
    code: '023',
    slug: 'bomba-pressurizadora-jst-p300-320w',
    categorySlug: 'bombas-pressurizadoras',
    brand: 'JST',
    name: 'Bomba Pressurizadora JST P300 220V 320W',
    seoTitle: 'Bomba Pressurizadora JST P300 320W é Boa? Análise',
    metaDescription: 'Análise da bomba pressurizadora JST P300 320W 220V: exigência de filtro prévio, ruído baixo, relatos reais e preço de R$ 324,79.',
    price: 'R$ 324,79',
    priceNum: 324.79,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2eVscKF',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_792823-MLA99964704183_112025-F.webp',
    summaryAnswer: 'Pressurizador silencioso pós-caixa (gravidade) indicado para até 4 pontos simultâneos e aquecedores até 60 °C em rede 220 V. Exige filtro retentor de partículas antes da entrada.',
    manualUrl: 'https://jstmaquinas.com.br/index.php/produtos/pressurizador-de-agua-para-chuveiro-e-torneira-p300-jst/',
    manualNote: 'Sem PDF separado; **página oficial do fabricante encontrada.** Confirma 320 W, 3.400 L/h, 15 mca, água máx. 60 °C, IP44 e 4,5 kg. **Omissões no título:** **não suga água de poço ou rua** (apenas pós-caixa cheia), exige **filtro tipo Y/polipropileno na entrada** e purga do ar antes da partida.',
    thermometer: 'Alto volume de vendas e elogios pelo baixo ruído e bom reforço em chuveiros/torneiras. No Reclame Aqui existem queixas isoladas de parada antes de 6 meses e falha no fluxostato automático. Nunca ligue a seco nem instale exposta ao sol/chuva.',
    pros: ['Compacta, silenciosa e suporta até 60 °C', 'Boa vazão declarada (3.400 L/h) e pressão de 15 mca'],
    cons: ['Exige filtro prévio obrigatório na entrada', 'Não suga de cisterna/rua e versão do lote é 220 V fixa (não bivolt)'],
    bestFor: 'Casas e sítios com caixa d\'água elevada precisando reforçar até 4 pontos.',
    avoidIf: 'Você precisa sugar água de baixo nível ou não quer instalar filtro retentor.',
  },
  {
    code: '025',
    slug: 'bomba-pressurizadora-komeco-tp40-g4-120w',
    categorySlug: 'bombas-pressurizadoras',
    brand: 'Komeco',
    name: 'Bomba Pressurizadora Komeco TP 40 G4 120W 220V',
    seoTitle: 'Komeco TP 40 G4 120W é Boa? Análise e Manual',
    metaDescription: 'Análise da mini bomba pressurizadora Komeco TP 40 G4 120W (água quente até 90°C) com manual oficial PDF, bronze vs ferro e análise técnica.',
    price: 'R$ 289,13',
    priceNum: 289.13,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/24vAFZh',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_899896-MLA121277477519_112026-F.webp',
    summaryAnswer: 'Uma das opções mais silenciosas e consagradas para aquecedores a gás, energia solar e chuveiros com água quente até 90 °C. Exige vazão mínima de 2 L/min para acionar no automático.',
    manualUrl: 'https://www.komeco.com.br/arquivos/manuais/bombas-pressurizadores/bomba-de-circulacao/manual-bomba-tp-40.pdf',
    manualNote: '**Manual oficial em PDF encontrado.** Confirma 120 W, 11 mca, 30 L/min (1.800 L/h), vazão mínima de acionamento de **2 L/min**, água máx. **90 °C**, conexões 3/4" com redução 1/2" e 2,8 kg. **Alerta:** existe versão em **ferro fundido** (sujeita a água amarelada) e versão em **bronze** — confira antes de comprar.',
    thermometer: 'Mais de 14 mil avaliações no catálogo do ML elogiam silêncio extremo e facilidade de instalação. Reclamações concentram-se em oxidação/ferrugem na versão ferro fundido e não acionamento em pontos de microvazão (<2 L/min, como filtros). Usuários recomendam instalar bypass para não faltar água em queda de luz.',
    pros: ['Muito silenciosa e suporta água quente até 90 °C', 'Manual e datasheet oficiais disponíveis em PDF'],
    cons: ['Versão ferro fundido pode soltar ferrugem com o tempo', 'Não aciona em automático com vazão abaixo de 2 L/min'],
    bestFor: 'Sistemas solares, aquecedores a gás e duchas com baixa pressão.',
    avoidIf: 'Você busca pressurizar torneiras/purificadores de microvazão ou pressão acima de 11 mca.',
  },
  {
    code: '026',
    slug: 'bomba-pressurizadora-foxlux-360w-220v',
    categorySlug: 'bombas-pressurizadoras',
    brand: 'Foxlux',
    name: 'Bomba Pressurizadora Foxlux 360W 220V (Item 64.34)',
    seoTitle: 'Bomba Pressurizadora Foxlux 360W é Boa? Análise',
    metaDescription: 'Análise da bomba pressurizadora Foxlux 360W 220V (item 64.34): alerta de divergência entre anúncio e site oficial e preço de R$ 333,00.',
    price: 'R$ 333,00',
    priceNum: 333.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1ymcZNU',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_642114-MLA113771807905_062026-F.webp',
    summaryAnswer: 'Compacta e automática com fluxostato incorporado para reforço doméstico em rede 220 V. Atenção redobrada: há divergência clara de vazão e pressão entre o anúncio e o site oficial da Foxlux.',
    manualUrl: 'https://www.foxlux.com.br/produto/bomba-pressurizadora/',
    manualNote: '**Página oficial encontrada (Item 64.34 — 220 V 360 W).** **Divergência crítica:** o anúncio declara **3.600 L/h e 12 mca**, enquanto o site oficial da Foxlux informa **vazão máxima de 1.800 L/h e pressão máxima de 9 mca**, com **6 meses de garantia**.',
    thermometer: 'Por conta da divergência nos dados de ficha entre marketplace e fabricante, avalie sua necessidade pelos números oficiais da Foxlux (9 mca / 1.800 L/h) antes de fechar compra. Confirme também a tensão 220 V fixa e a presença de fluxostato adequado ao seu encanamento.',
    pros: ['Compacta, silenciosa e já vem com fluxostato incorporado', 'Página oficial da marca clara sobre garantia de 6 meses'],
    cons: ['Divergência grande: anúncio diz 3.600 L/h e 12 mca, site diz 1.800 L/h e 9 mca', 'Somente 220 V nesta versão (Item 64.34)'],
    bestFor: 'Pontos residenciais leves de água em rede 220 V onde 9 mca atendem.',
    avoidIf: 'Seu projeto depende estritamente dos 12 mca ou 3.600 L/h escritos no título do anúncio.',
  },
  {
    code: '027',
    slug: 'bomba-pressurizadora-tssaper-tbfl120-120w',
    categorySlug: 'bombas-pressurizadoras',
    brand: 'Tssaper',
    name: 'Bomba Pressurizadora Tssaper TBFL120 120W',
    seoTitle: 'Pressurizadora Tssaper TBFL120 120W é Boa?',
    metaDescription: 'Análise da bomba pressurizadora Tssaper TBFL120 120W (1600 L/h, quente e fria): uso indicado, cuidados de instalação e preço de R$ 171,99.',
    price: 'R$ 171,99',
    priceNum: 171.99,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1qNrmJf',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_828597-MLA99481276186_112025-F.webp',
    summaryAnswer: 'Opção econômica (120 W, 1.600 L/h) para dar reforço silencioso em um chuveiro ou torneira com baixa pressão em sistemas de água quente e fria pós-caixa.',
    manualUrl: null,
    manualNote: 'Manual PDF oficial público não encontrado ([nao verificado]). O anúncio oficial da Tssaper declara 120 W, 1.600 L/h e compatibilidade com água quente e fria; confirme temperatura máxima, voltagem correta (127 V ou 220 V) e prazo de garantia na etiqueta antes de instalar.',
    thermometer: 'A família TBFL120 acumula alto volume de vendas (+10 mil em listagens similares) pelo preço muito acessível e operação silenciosa para chuveiro único. Em casas com vários pontos simultâneos, a potência de 120 W tende a ficar no limite.',
    pros: ['Preço de entrada muito baixo com mais de 10 mil vendidos na linha', 'Compacta e silenciosa para água quente e fria'],
    cons: ['Sem PDF oficial público com temperatura máxima exata', 'Potência modesta (120 W) — indicada para 1 ponto ou uso leve'],
    bestFor: 'Reforçar um chuveiro ou torneira específica pós-caixa d\'água.',
    avoidIf: 'Você quer pressurizar a casa inteira com vários chuveiros abertos ao mesmo tempo.',
  },
  {
    code: '029',
    slug: 'bomba-submersa-caneta-jst2-1-4hp',
    categorySlug: 'bombas-submersas',
    brand: 'JST',
    name: 'Bomba Submersa Caneta JST2 2,5" 1/4 HP',
    seoTitle: 'Bomba Submersa Caneta JST2 1/4 HP é Boa? Análise',
    metaDescription: 'Análise da bomba submersa caneta JST2 2,5" 1/4 HP (50 L/min, 32 mca) com manual oficial PDF, uso em poço de 75 mm e preço de R$ 443,13.',
    price: 'R$ 443,13',
    priceNum: 443.13,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/18M3Qi7',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_811780-MLA79576619273_092024-F.webp',
    summaryAnswer: 'Indicada para poços tubulares estreitos (diâmetro a partir de 75 mm) com água limpa, elevando até 32 mca e vazão máxima de 3.000 L/h sem precisar de caixa de comando externa.',
    manualUrl: 'https://jstmaquinas.com.br/wp-content/uploads/2024/08/MANUAL-JST2.pdf',
    manualNote: '**Manual oficial em PDF encontrado.** Confirma 2,5" (63,5 mm), 1/4 HP, 8 estágios, 32 mca máx., 50 L/min (3.000 L/h), recalque 1", carcaça inox, 71 cm, 5,2 kg, capacitor interno e cabo de 1,5 m (não bivolt). **Alerta do manual:** obrigatória camisa indutora de fluxo em poços maiores que 5".',
    thermometer: 'Bem avaliada para poços estreitos e cisternas com água limpa. O manual alerta para não suspender a bomba pelo cabo elétrico e proíbe totalmente uso com areia ou sólidos em suspensão (que desgastam rapidamente os estágios).',
    pros: ['Manual oficial PDF detalhado e carcaça em aço inox', 'Cabe em tubos de 75 mm e dispensa caixa de comando'],
    cons: ['Somente água limpa (proibido areia/sólidos)', 'Cabo de apenas 1,5 m e não é bivolt'],
    bestFor: 'Abastecimento de água limpa em poços tubulares estreitos de até 32 mca.',
    avoidIf: 'Sua água tem areia/barro ou você precisa de grande vazão acima de 3.000 L/h.',
  },
  {
    code: '030',
    slug: 'bomba-submersivel-tohwpef-1200w-boia',
    categorySlug: 'bombas-submersas',
    brand: 'TOHWPEF',
    name: 'Bomba Submersível TOHWPEF 1200W com Boia',
    seoTitle: 'Bomba Submersível TOHWPEF 1200W é Boa? Análise',
    metaDescription: 'Análise da bomba submersível TOHWPEF 1200W (água limpa e suja) com boia automática: relatos reais sobre altura e pós-venda.',
    price: 'R$ 383,53',
    priceNum: 383.53,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/11skA5y',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_945529-MLA119976833485_102026-F.webp',
    summaryAnswer: 'Serve para drenar grandes volumes e transferir água limpa ou suja no sítio (poços abertos, enchentes, tanques) graças ao corpo metálico e boia automática. Não confie cegamente na altura máxima anunciada.',
    manualUrl: null,
    manualNote: 'Não foi localizado manual PDF oficial nem site de fabricante com rede de assistência no Brasil ([nao verificado]). A marca não informa loja oficial de peças no país; garantia e suporte ficam vinculados ao vendedor do marketplace.',
    thermometer: 'Análises e relatos de compradores elogiam força, vazão e construção metálica para drenagem. Porém, há críticas recorrentes dizendo que ela **não atinge a altura manométrica anunciada** na prática, além da ausência de rede autorizada no Brasil.',
    pros: ['Boa força para drenagem de água limpa e suja com boia', 'Corpo metálico robusto para transferência de volume'],
    cons: ['Relatos de não atingir a altura máxima declarada', 'Sem rede de assistência ou peças oficiais no Brasil'],
    bestFor: 'Drenagem eventual de poços, reservatórios, valas e transferência de água suja.',
    avoidIf: 'Você precisa de altura de recalque próxima ao limite anunciado ou assistência autorizada local.',
  },
  {
    code: '031',
    slug: 'bomba-submersa-megbombas-2100-inox',
    categorySlug: 'bombas-submersas',
    brand: 'Megbombas',
    name: 'Bomba Submersa Megbombas 2100 320W Inox',
    seoTitle: 'Bomba Submersa Megbombas 2100 é Boa? Análise',
    metaDescription: 'Análise da bomba submersa vibratória Megbombas 2100 (320W, parafusos inox): limite de ciclo contínuo, ruído e preço de R$ 247,38.',
    price: 'R$ 247,38',
    priceNum: 247.38,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/33Z2Dhy',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_965538-MLA107519386739_022026-F.webp',
    summaryAnswer: 'Bomba vibratória (tipo sapo) compacta de 320 W indicada para água limpa em poços caipiras e cisternas a partir de 150 mm. Não é silenciosa e precisa respeitar pausas de operação.',
    manualUrl: null,
    manualNote: 'Não foi localizado PDF público direto, mas o anúncio oficial informa: **320 W**, saída 3/4", poços de 150 mm, cabo 2 m, imersão máx. 50 m e **somente água limpa**. **Regra de ciclo:** máximo de **30 a 40 min ligada** com pausa obrigatória de 30 min. Obs.: o campo "1.950 L/min" na ficha do ML é erro evidente (refere-se a L/h).',
    thermometer: 'Entre as mais vendidas da categoria de vibratórias pelo preço e parafusos em inox anticorrosão. Exige mangueira preta rígida e proibição total de areia, barro ou resíduos. Não espere funcionamento silencioso.',
    pros: ['Preço baixo, parafusos em inox e alta procura na categoria', 'Compacta (300 mm) para poços a partir de 150 mm'],
    cons: ['Ruído/vibração altos e limite de 30–40 min contínuos', 'Somente água limpa; ficha do ML troca L/h por L/min'],
    bestFor: 'Bombeamento intermitente de água limpa em poços caipiras e cisternas.',
    avoidIf: 'Você precisa deixar a bomba ligada o dia todo ou bombear água com barro/areia.',
  },
  {
    code: '033',
    slug: 'estacao-energia-bluetti-premium-30-v2',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'BLUETTI',
    name: 'Estação de Energia BLUETTI Premium 30 V2 320Wh 600W',
    seoTitle: 'BLUETTI Premium 30 V2 320Wh é Boa? Análise',
    metaDescription: 'Análise da estação solar BLUETTI Premium 30 V2 (320Wh, 600W, LiFePO4) com manual oficial PDF, função UPS e preço de R$ 2.286,00.',
    price: 'R$ 2.286,00',
    priceNum: 2286.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2B45xci',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_912891-MLA116833360833_082026-F.webp',
    summaryAnswer: 'Backup silencioso (<30 dB) e interno para internet, notebook, iluminação, TV e CPAP em quedas curtas de energia, com recarga rápida e bateria LiFePO4 de longa vida.',
    manualUrl: 'https://energia.soldigital.com.br/manuais/premium-30-v2-manual-br.pdf',
    manualNote: '**Manual PT-BR oficial encontrado (PDF).** Confirma 320 Wh LiFePO4, saída CA 600 W contínuos (1.500 W só no modo Power Lifting para cargas resistivas), UPS ≤10 ms, USB-C 140 W, ~4,3 kg e 5 anos de garantia com NF. **Omissões no título:** bateria **não expansível**, IP20 (sem resistência à água) e **painel/cabo solar vendidos à parte**.',
    thermometer: 'Compradores elogiam silêncio, função nobreak instantânea e recarga em ~50 min até 80%. Principais limitações reais: não sustenta geladeira a noite inteira (~2–4 h), não toca aparelhos >600 W e há reclamação recente no Reclame Aqui sobre ausência de cabo solar na caixa. Exija nota fiscal para garantia nacional.',
    pros: ['Manual oficial PT-BR, bateria LiFePO4 (3.000 ciclos) e UPS ≤10 ms', 'Silenciosa, leve (~4,3 kg) e recarga rápida na tomada'],
    cons: ['Painel e cabo solar não inclusos no pacote padrão', 'Autonomia limitada para geladeira e não expansível'],
    bestFor: 'Manter roteador, notebooks, luzes, ventilador e CPAP em apagões curtos.',
    avoidIf: 'Você precisa segurar geladeira/freezer por toda a noite ou equipamentos acima de 600 W.',
  },
  {
    code: '074',
    slug: 'gerador-toyama-tg3100cxr-bivolt',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'Toyama',
    name: 'Gerador Portátil Toyama TG3100CXR Bivolt 3,1kW',
    h1Title: 'Gerador Toyama TG3100CXR 3,1kW é Bom? Análise Completa para Sítio e Emergências',
    sku: '201-025',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Gerador Toyama TG3100CXR 3,1kW é Bom? Vale a Pena?',
    metaDescription:
      'Veja se o gerador Toyama TG3100CXR 3,1 kW dá conta de geladeira e bomba: ficha conferida, manual, avaliações reais e cuidados na compra.',
    price: 'R$ 1.699,00',
    priceNum: 1699.0,
    priceDate: '28/12/2026',
    affiliateUrl: 'https://meli.la/1BJTnJ2',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_858665-MLA113771763025_062026-F.webp',
    summaryAnswer:
      'O Toyama TG3100CXR Bivolt é um gerador portátil a gasolina de 2,8 kW nominais (3,1 kW máximos), motor 4 tempos, AVR e saída 115V/230V, indicado para manter geladeiras, freezers, iluminação, ventiladores e ferramentas básicas durante quedas de energia em sítios, chácaras e residências. É o 1º mais vendido da categoria no Mercado Livre (+10 mil vendidos, 4,8/5 em 2.910 avaliações), vendido por uma loja MercadoLíder Platinum com +500 mil vendas, mas exige atenção à falta de rodinhas nos seus 50–52 kg e às divergências de ficha técnica antes da compra.',
    manualUrl: 'https://toyama.com.br/manuais/TY_TG_LT_M_MA_R021.pdf',
    manualNote:
      '**Manual oficial em PDF encontrado** (`TY_TG_LT_M_MA_R021.pdf`, hospedado pela Toyama Brasil). **Confronto direto com o anúncio do Mercado Livre em 28/12/2026:** (1) **Erros claros na ficha do ML** — anuncia comprimento de **6 cm** (erro de digitação; embalagem oficial de **605 × 435 × 450 mm**) e **voltagem da bateria: 220V**, mesmo com partida manual retrátil **sem bateria**; (2) **Divergência tripla no tanque** — ficha do ML lista **9 L**, descrição do ML e Loja Toyama informam **15 L**, e o site institucional da Toyama cita **11,2 L** (confira o tanque e o manual recebido na caixa antes do primeiro abastecimento); (3) **Divergência na cilindrada** — **196 cc** na descrição ML/Loja Toyama contra **212 cc** em outra página da marca; (4) **Regra crítica de amaciamento e ventilação** — opere em área ventilada com mínimo de 1 m livre em todos os lados, nunca em ambientes fechados ou molhados, e nas 2 primeiras horas rode sem carga em baixa rotação.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,8/5 em 2.910 avaliações** (**1.229 comentários de compradores** e **+10 mil vendidos** — selo MAIS VENDIDO, 1º em Geradores de Energia Elétricos na consulta de 28/12/2026). Pontos positivos recorrentes: compradores confirmam que toca **freezer horizontal, geladeira, iluminação LED e até compressor** sem dificuldade, além de elogiar economia e durabilidade (há relato de **1,5 ano rodando 8 h por dia uma vez por semana**). Alertas práticos e Reclame Aqui: o comentário mais votado (**324 votos úteis**) destaca que **50 kg sem rodinhas** dificulta bastante o deslocamento (comprador precisou adaptar carrinho de duas rodas). Não foi possível abrir o filtro de avaliações de 1 a 3 estrelas nesta sessão. No **Reclame Aqui** (2022 a 04/2026), há relatos pontuais de vazamento de combustível durante o amaciamento, encharcamento do carburador e demora na garantia. Oferta em 28/12/2026: **R$ 1.699,00** (10% OFF sobre R$ 1.901,81, **10x R$ 169,90 sem juros**, +10 disponíveis, frete grátis nacional conforme CEP, devolução grátis em 30 dias, Compra Garantida e 3 meses de garantia de fábrica exibidos). Vendedor: **Dutra Maquinas** (MercadoLíder Platinum, +500 mil vendas, +53,9 mil seguidores — Loja Oficial Dutra Maquinas no ML, **não é Loja Oficial Toyama**).',
    trustIndicators: {
      checkedDate: '28/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+10 mil vendidos (selo: MAIS VENDIDO — 1º em Geradores de Energia Elétricos)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Dutra Maquinas — MercadoLíder Platinum com +500 mil vendas (+53,9 mil seguidores; Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,8 / 5 em 2.910 avaliações (1.229 comentários de compradores)',
        },
      ],
      editorNote:
        'Em equipamentos a combustão de ticket mais alto, volume real de vendas + reputação da loja + base grande de avaliações pesam muito na confiança da compra. Aqui os três indicadores são muito fortes: trata-se de um modelo já validado por mais de 10 mil vendas, com 4,8/5 em quase 3 mil avaliações, comercializado por uma loja MercadoLíder Platinum com mais de 500 mil entregas. Os principais pontos de cautela não estão na confiabilidade da loja, mas sim na garantia curta exibida (3 meses), na ausência de rodinhas para deslocar 50–52 kg e nos erros de digitação na ficha do Mercado Livre.',
    },
    pros: [
      'Altíssima validação de mercado: +10 mil vendidos, 4,8/5 em 2.910 avaliações e loja Dutra Maquinas (+500 mil vendas, MercadoLíder Platinum)',
      'Bivolt com chave seletora (115V/230V), regulador eletrônico AVR, voltímetro e carregador auxiliar 12VDC 8A',
      'Motor 4 tempos sem mistura de óleo na gasolina, com filtro de ar duplo elemento e autonomia declarada de até 7,5 h',
      'Relatos positivos de uso contínuo: compradores confirmam 1,5 ano rodando 8 h semanais com geladeira, freezer e iluminação LED',
    ],
    cons: [
      'Sem rodinhas de fábrica (50–52 kg): alerta nº 1 dos compradores (324 votos úteis), exige duas pessoas ou carrinho adaptado',
      'Garantia exibida de apenas 3 meses e modelo não silencioso (nível de ruído em dB não informado no anúncio)',
      'Diversas divergências entre ficha, descrição e site oficial: tanque (9 L, 15 L ou 11,2 L), cilindrada (196 cc ou 212 cc), comprimento absurdo (6 cm) e voltagem de bateria 220V sem bateria',
      'Alertas pontuais no Reclame Aqui (2022–04/2026) citando vazamento no amaciamento, carburador encharcado e demora no suporte técnico',
    ],
    bestFor:
      'Proprietários de sítios, chácaras, residências e pequenos comércios que precisam de energia de backup para geladeira, freezer, iluminação, TVs, ventiladores e ferramentas leves em quedas de energia.',
    avoidIf:
      'Você busca gerador silencioso para camping ou condomínio, precisa de partida elétrica com bateria ou precisa movimentá-lo sozinho com frequência em terreno irregular sem adaptar carrinho.',
    safetyAlerts: [
      {
        title: 'Ventilação obrigatória e risco de intoxicação por monóxido de carbono',
        text: 'Nunca opere o gerador em ambientes fechados, garagens, varandas sem circulação ou locais molhados. Mantenha **mínimo de 1 m livre em todos os lados** para dissipação de calor e escapamento seguro.',
      },
      {
        title: 'Amaciamento nas 2 primeiras horas e nível de óleo antes da partida',
        text: 'Abasteça **0,6 L de óleo 10W30** (confira sempre na vareta e no manual físico) e, nas **2 primeiras horas de uso**, rode o motor **sem carga em baixa rotação** para evitar vazamentos e falhas precoces relatadas no Reclame Aqui.',
      },
      {
        title: 'Erros de ficha e divergência de tanque antes do primeiro abastecimento',
        text: 'Desconsidere os erros do anúncio (comprimento **6 cm** e **bateria 220V**) e confirme a capacidade real do tanque na etiqueta/manual recebido na caixa antes de abastecer, já que fontes citam **9 L, 11,2 L ou 15 L**.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo (ref.)', value: 'Toyama / TG3100CXR-Bivolt (201-025)' },
      { label: 'Potência nominal / máxima', value: '2,8 kW / 3,1 kW (manual oficial: 2,8 kVA nominal / 3,1 kVA máxima)' },
      { label: 'Fases / Tensão / Frequência', value: 'Monofásico / Bivolt 115V/230V (chave seletora) / 60 Hz' },
      { label: 'Tomadas / Tecnologia', value: '2 tomadas (1× 115V e 1× 230V) / AVR + voltímetro' },
      { label: 'Saída CC (carregador)', value: '12VDC 8A (manual oficial: 12 V ~ 8,3 A)' },
      { label: 'Motor / Partida', value: '4 tempos, refrigerado a ar / Manual retrátil (sem bateria)' },
      { label: 'Cilindrada', value: '196 cc (descrição ML e Loja Toyama) / 212 cc no site toyama.com.br' },
      { label: 'Tanque de combustível', value: '9 L (ficha ML) / 15 L (descrição ML e Loja Toyama) / 11,2 L (toyama.com.br)' },
      { label: 'Consumo / Autonomia declarada', value: '1,5 L/h / até 7,5 h' },
      { label: 'Óleo do motor', value: '0,6 L (recomendado SAE 10W30)' },
      { label: 'Peso', value: '52 kg (ficha ML) / 50 kg (descrição ML)' },
      { label: 'Dimensões listadas', value: 'Erro ML: 6 × 45 × 46 cm (embalagem oficial no manual: 605 × 435 × 450 mm)' },
      { label: 'Voltagem da bateria', value: 'Erro ML: 220V (manual confirma: não possui bateria)' },
      { label: 'Silencioso / Ruído (dB)', value: 'Não / não informado no anúncio' },
      { label: 'Acessórios inclusos', value: 'Kit de ferramentas + carregador 12VDC 8A (sem rodinhas)' },
      { label: 'Garantia exibida', value: '3 meses de garantia de fábrica (Loja Dutra Maquinas)' },
    ],
    customFaqs: [
      {
        question: 'O gerador Toyama TG3100CXR toca geladeira e freezer ao mesmo tempo?',
        answer:
          'Sim. Ele entrega 2,8 kW nominais (3,1 kW de pico) com tecnologia AVR, e relatos reais de compradores confirmam uso simultâneo com freezer horizontal, geladeira e iluminação LED.',
      },
      {
        question: 'O Toyama TG3100CXR tem partida elétrica ou rodinhas?',
        answer:
          'Não. A partida é manual retrátil (sem bateria de partida, apesar do erro 220V na ficha do ML) e não acompanha rodinhas, pesando entre 50 e 52 kg.',
      },
      {
        question: 'Quantos litros cabem no tanque do Toyama TG3100CXR?',
        answer:
          'Há divergência entre fontes: a ficha do ML mostra 9 L, a descrição do anúncio e a Loja Toyama informam 15 L, e outra página da Toyama cita 11,2 L. Confira o tanque e o manual recebido antes de abastecer.',
      },
      {
        question: 'Qual óleo usar no Toyama TG3100CXR?',
        answer:
          'Motor 4 tempos com capacidade de 0,6 L de óleo (recomendado SAE 10W30, conforme descrição do anúncio — confirme sempre na etiqueta e no manual físico).',
      },
      {
        question: 'Onde baixar o manual oficial do Toyama TG3100CXR?',
        answer:
          'O manual oficial em PDF da Toyama (TY_TG_LT_M_MA_R021.pdf) está linkado diretamente na seção de conferência documental desta página.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '075',
    slug: 'estacao-energia-bluetti-ac180p-1440wh',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'BLUETTI',
    name: 'Estação de Energia Portátil BLUETTI AC180P 1800W 1440Wh',
    h1Title: 'Estação de Energia BLUETTI AC180P é Boa? Análise Completa para Sítio e Backup',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Estação BLUETTI AC180P é Boa? Vale a Pena?',
    metaDescription:
      'Análise da estação solar portátil BLUETTI AC180P (1.440 Wh, 1.800 W, LiFePO4): vendas, loja, avaliações reais, manual oficial e alertas no Mercado Livre.',
    price: 'R$ 6.149,00',
    priceNum: 6149.0,
    priceDate: '28/12/2026',
    affiliateUrl: 'https://meli.la/2siqVfE',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_903473-MLA99451974000_112025-F.webp',
    summaryAnswer:
      'A BLUETTI AC180P é uma estação de energia portátil silenciosa de 1.440 Wh (LiFePO4), saída CA de 1.800 W contínuos (2.700 W no modo Power Lifting) e tomada padrão brasileiro 120V/127V, ideal para backup residencial, home office, viagens, camping e alimentação silenciosa em sítios com recarga na tomada, carro ou painel solar (até 500 W). É a 3ª mais vendida entre geradores no Mercado Livre (+1.000 vendidos, 4,9/5 em 124 avaliações), vendida por loja MercadoLíder Platinum (+10 mil vendas), mas vale confirmar a diferença de garantia (24 meses no anúncio contra 5 anos na documentação oficial) e a disponibilidade de cabos de reposição antes da compra.',
    manualUrl:
      'https://s4.bluettipower.com/bluetti_lgf/support/2025/08/7bae6835-4976-4035-b5c8-949bda9b1db2.pdf',
    extraManualLinks: [
      {
        url: 'https://energia.soldigital.com.br/manuais/ac180p-manual-br.pdf',
        label: 'Manual AC180P em Português (PDF) ↗',
      },
      {
        url: 'https://support.bluettipower.com/pt-br/products/ac180p',
        label: 'Suporte oficial BLUETTI Brasil — AC180P ↗',
      },
      {
        url: 'https://br.bluettipower.com/products/ac180p',
        label: 'Página oficial BLUETTI Brasil — AC180P ↗',
      },
    ],
    manualNote:
      '**Manual oficial em português encontrado (PDF):** disponível diretamente na central de suporte da BLUETTI Brasil (`AC180P User Manual BR EN-PT.pdf`) e em espelho brasileiro em PDF. **Confronto direto com o anúncio do Mercado Livre em 28/12/2026:** (1) **Confusão técnica na ficha do ML (1,44 kW nominal)** — o número 1.440 refere-se à capacidade energética (**1.440 Wh**) e à entrada máxima de recarga CA (**1.440 W**); a saída contínua CA real da AC180P é **1.800 W** em onda senoidal pura, chegando a **2.700 W** apenas no modo **Power Lifting** para cargas resistivas de aquecimento; (2) **Garantia divergente (24 meses no ML contra 5 anos na documentação oficial BLUETTI)** — como a loja **AGE COMERCIO** não é Loja Oficial BLUETTI, confirme por escrito antes da compra a validade da garantia estendida de 5 anos no Brasil com a nota fiscal emitida; (3) **Omissões na ficha** — o anúncio não informa tecnologia **LiFePO4** (+3.500 ciclos até 80%), potência solar máxima (**500 W**, 12–60V, 10A MPPT), função **UPS (20 ms)**, lista completa das **9 saídas** nem acessórios inclusos; (4) **Voltagem 120V no título e 127V na descrição** — ambas operam aparelhos na faixa brasileira de 110–127V.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,9/5 em 124 avaliações** (**59 comentários de compradores** e **+1.000 vendidos** — selo MAIS VENDIDO, 3º em Geradores de Energia Elétricos na consulta de 28/12/2026). Pontos positivos recorrentes: compradores elogiam robustez, tomada padrão brasileiro, portabilidade, recarga rápida, uso com painéis solares e confiabilidade (inclusive com equipamentos sensíveis como impressora 3D). Alertas práticos e Reclame Aqui: a única crítica visível entre os 5 comentários exibidos é o **preço** (4/5, 40 votos úteis). Não foi possível abrir o modal completo dos 59 comentários nesta sessão para verificar eventuais avaliações de 1 a 3 estrelas. No **Reclame Aqui** (BLUETTI Power), há relato recente de **17/12/2026** sobre dificuldade para adquirir cabo de reposição para a linha AC180 com menos de 1 ano de uso, além de registro anterior (**30/10/2025**) sobre cobrança adicional após compra online — guarde bem os cabos originais. Oferta em 28/12/2026: **R$ 6.149,00** (13% OFF sobre R$ 7.100,00, **12x R$ 591,02** com acréscimo, sem desconto específico no Pix exibido, +10 disponíveis, frete grátis nacional conforme CEP, devolução grátis em 30 dias, Compra Garantida e 24 meses de garantia de fábrica exibidos). Vendedor: **AGE COMERCIO** (MercadoLíder Platinum, +10 mil vendas, +570 seguidores, +5 mil produtos; Bom atendimento, Entrega no prazo — **não é Loja Oficial BLUETTI**).',
    trustIndicators: {
      checkedDate: '28/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+1.000 vendidos (selo: MAIS VENDIDO — 3º em Geradores de Energia Elétricos)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'AGE COMERCIO — MercadoLíder Platinum com +10 mil vendas (+570 seguidores; Bom atendimento; Entrega no prazo — não é Loja Oficial BLUETTI)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,9 / 5 em 124 avaliações (59 comentários de compradores)',
        },
      ],
      editorNote:
        'Em estações portáteis acima de R$ 6.000, os indicadores de confiança do anúncio são excelentes: mais de 1.000 unidades vendidas, nota quase máxima (4,9/5 em 124 avaliações) e loja MercadoLíder Platinum com +10 mil vendas. Os pontos de atenção para o comprador não estão na reputação do vendedor, mas sim na confirmação da garantia oficial (anúncio cita 24 meses, enquanto a documentação BLUETTI indica 5 anos), no custo inicial elevado e no cuidado com os cabos originais — há relato recente no Reclame Aqui (17/12/2026) sobre dificuldade para reposição de cabo.',
    },
    pros: [
      'Alta confiança de compra: +1.000 vendidos, 3º mais vendido da categoria, 4,9/5 em 124 avaliações e loja AGE COMERCIO (MercadoLíder Platinum, +10 mil vendas)',
      'Silenciosa, portátil (16 kg) e sem combustível: bateria LiFePO4 (+3.500 ciclos até 80%), onda senoidal pura, função UPS (20 ms) e 9 saídas incluindo tomada padrão brasileiro',
      'Recarga rápida e versátil: 0–80% em ~45 min–1 h via tomada (1.440 W máx.), painel solar (até 500 W), carro 12/24V ou gerador',
      'Controle e monitoramento via aplicativo BLUETTI e tela LCD clara',
    ],
    cons: [
      'Preço elevado (R$ 6.149,00 em 28/12/2026): principal ressalva entre os comentários visíveis no Mercado Livre',
      'Divergência na garantia e omissões na ficha: anúncio informa 24 meses (contra 5 anos na documentação oficial BLUETTI) e omite LiFePO4, entrada solar (500 W), lista das 9 saídas e acessórios inclusos',
      'Restrição do modo Power Lifting (2.700 W): segundo o manual oficial, atua apenas em cargas resistivas de aquecimento (não em motores ou compressores pesados)',
      'Alerta de reposição de cabo no Reclame Aqui (17/12/2026): relato de dificuldade para adquirir cabo substituto da linha AC180 com menos de 1 ano de uso',
    ],
    bestFor:
      'Quem precisa de energia silenciosa, segura e imediata dentro de casa, escritório, trailer/camping ou sítio para alimentar geladeira, notebook, roteador, iluminação, ventiladores e TV sem fumaça nem gasolina.',
    avoidIf:
      'Quem precisa tocar cargas pesadas por longas horas (bombas de poço de alta potência ou motores grandes) com baixo custo de aquisição — para esse cenário, energia de rede ou gerador a combustão costumam entregar mais autonomia por real investido.',
    safetyAlerts: [
      {
        title: 'Modo Power Lifting (2.700 W) não vale para motores ou compressores',
        text: 'Segundo o manual oficial BLUETTI, o modo Power Lifting destina-se exclusivamente a **cargas resistivas de aquecimento**. Aparelhos com motor (bombas, compressores grandes) devem respeitar o limite contínuo de **1.800 W**.',
      },
      {
        title: 'Limite de tensão solar (máximo 60V) e cuidado com os cabos originais',
        text: 'Não conecte painéis solares com tensão de circuito aberto acima de **60V** (faixa aceita: **12–60V, 10A, até 500 W**). Guarde bem os cabos originais: há relato recente no Reclame Aqui (17/12/2026) sobre dificuldade para compra de cabo substituto da linha AC180.',
      },
      {
        title: 'Divergência de garantia antes da compra (24 meses no ML contra 5 anos oficial)',
        text: 'Como a loja **AGE COMERCIO** não é Loja Oficial BLUETTI, confirme por escrito antes de fechar o pedido como funciona a cobertura da garantia de **5 anos** no Brasil mediante nota fiscal.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'BLUETTI / AC180P - Tomada BR 120V' },
      {
        label: 'Capacidade / Química da bateria',
        value: '1.440 Wh (apenas no título do ML) / LiFePO4 (+3.500 ciclos até 80% — manual)',
      },
      {
        label: 'Saída contínua CA / Pico',
        value: '1.800 W contínuos / 2.700 W Power Lifting (ficha ML erra ao listar 1,44 kW nominal)',
      },
      {
        label: 'Tensão de saída / Onda',
        value: '120V (título/modelo) e 127V (ficha/descrição) / Onda senoidal pura (manual)',
      },
      {
        label: 'Função UPS (nobreak)',
        value: '20 ms de comutação (manual/datasheet) — omitida no anúncio ML',
      },
      {
        label: 'Saídas totais (9 portas)',
        value: '2× CA, 4× USB-A, 1× USB-C 100W, 1× 12V/10A e 1× wireless 15W (manual)',
      },
      {
        label: 'Recarga CA (modo Turbo)',
        value: 'Até 1.440 W (0–80% em ~45 min–1 h; carga total 1,3–1,8 h)',
      },
      {
        label: 'Entrada solar',
        value: 'Até 500 W (12–60V, 10A, controlador MPPT) — manual (omitida no ML)',
      },
      { label: 'Dimensões / Peso', value: '34 × 24,7 × 31,7 cm / 16 kg' },
      { label: 'Ruído', value: 'Silenciosa (valor exato em dB não informado no anúncio)' },
      {
        label: 'Garantia exibida',
        value: '24 meses no ML / 5 anos na documentação oficial BLUETTI',
      },
    ],
    customFaqs: [
      {
        question: 'A estação BLUETTI AC180P tem bateria LiFePO4 e tomada brasileira?',
        answer:
          'Sim. Segundo o manual e datasheet oficiais, ela utiliza bateria LiFePO4 de 1.440 Wh (mais de 3.500 ciclos até 80%) e este anúncio é a versão com tomada padrão brasileiro (120V/127V).',
      },
      {
        question: 'Qual é a potência real de saída da BLUETTI AC180P?',
        answer:
          'A saída contínua CA é de 1.800 W em onda senoidal pura, chegando a 2.700 W no modo Power Lifting (exclusivo para cargas resistivas de aquecimento).',
      },
      {
        question: 'Posso recarregar a BLUETTI AC180P com painel solar?',
        answer:
          'Sim. O controlador MPPT interno aceita até 500 W de entrada solar (12–60V, 10A), além de recarga rápida na tomada (1.440 W máx., 0–80% em ~45 min–1 h) e no carro (12/24V).',
      },
      {
        question: 'A BLUETTI AC180P funciona como nobreak (UPS)?',
        answer:
          'Sim. Possui função UPS com tempo de comutação de 20 ms para manter roteadores, computadores e outros equipamentos essenciais ligados em queda de energia.',
      },
      {
        question: 'Onde baixar o manual oficial em português da BLUETTI AC180P?',
        answer:
          'Diretamente pelo PDF oficial da BLUETTI Brasil ou na página de suporte oficial da BLUETTI Brasil, ambos linkados na seção Manual vs Anúncio desta análise.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '076',
    slug: 'gerador-tekna-gt3500fb-bivolt',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'Tekna',
    name: 'Gerador a Gasolina Tekna GT3500FB 6,5HP 3,1kVA Bivolt',
    h1Title: 'Gerador Tekna GT3500FB 3,1kVA é Bom? Análise Completa para Sítio e Backup',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Gerador Tekna GT3500FB é Bom? Manual PDF e Análise',
    metaDescription:
      'Análise do gerador Tekna GT3500FB bivolt: potência real, acesso ao manual em PDF, avaliações no Mercado Livre e alertas antes da compra.',
    price: 'R$ 1.849,48',
    priceNum: 1849.48,
    priceDate: '28/12/2026',
    affiliateUrl: 'https://meli.la/2ggQiso',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_761417-MLA99505808542_112025-F.webp',
    summaryAnswer:
      'O Tekna GT3500FB é um gerador a gasolina 4 tempos (6,5 HP, 196 cc), 2.800 W nominais (3.100 W máximos), bivolt 115V/230V com AVR e tanque de 15 L (12 h de autonomia com 50% de carga), voltado para quedas de energia em sítios, chácaras e residências (geladeiras, freezers, lâmpadas, TV e internet). É o 4º mais vendido da categoria no Mercado Livre (+1.000 vendidos, 4,8/5 em 574 avaliações), mas exige cuidados rígidos no primeiro uso: vem sem óleo, não aceita gasolina aditivada e a ficha técnica do anúncio traz divergência entre Bifásico e Monofásico.',
    manualUrl:
      'https://product-hub-prd.madeiramadeira.com.br/862136/documents/e7a3866e-4602-4ecd-8d84-442c0982b68e1438808gt3500fbma.pdf',
    extraManualLinks: [
      {
        url: 'https://teknapower.com.br/product/gerador-a-gasolina-gt3500fb/',
        label: 'Página oficial Tekna — GT3500FB ↗',
      },
    ],
    manualNote:
      '**Manual oficial em português encontrado (`gt3500fbma.pdf`):** acessível em PDF e complementado pela página oficial da Tekna Brasil. **Confronto direto com o anúncio do Mercado Livre em 28/12/2026:** (1) **Divergência Bifásico contra Monofásico** — a tabela técnica do ML exibe **Bifásico**, mas a descrição do próprio anúncio e as fichas de revendas oficiais confirmam **Monofásico** (115V/230V com chave seletora); (2) **Cuidados obrigatórios omitidos no anúncio** — o equipamento **vem de fábrica sem óleo** (colocar **0,6 L de óleo 10W30**, nunca óleo 2T), **proíbe gasolina aditivada** (usar gasolina comum sem encher acima do limite da garganta) e apresenta **perda de rendimento acima de 1.000 m de altitude** (umidade abaixo de 95% e proteção contra chuva); (3) **Omissões na ficha do ML** — não informa dimensões exatas nem lista de acessórios inclusos na embalagem; (4) **Segurança elétrica** — a ligação à rede da residência deve ser feita exclusivamente por eletricista qualificado.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,8/5 em 574 avaliações** (**265 comentários de compradores** e **+1.000 vendidos** — selo MAIS VENDIDO, 4º em Geradores de Energia Elétricos na consulta de 28/12/2026). Pontos positivos recorrentes: compradores destacam bom custo-benefício em áreas rurais, funcionamento com **2 freezers + geladeira duplex** (em outro relato, lâmpadas + TV + internet no sítio) e nível de ruído aceitável para a categoria. Alertas práticos e Reclame Aqui: não foi possível abrir o filtro completo de avaliações de 1 a 3 estrelas nesta sessão. No **Reclame Aqui** (06/11/2025 a 22/12/2026), existem relatos recentes sobre defeito na primeira partida, vazamento de gasolina e negativa de garantia pela assistência (Nordtech) alegando mau uso. Oferta em 28/12/2026: **R$ 1.849,48** (sem desconto percentual exibido, **12x R$ 177,77**, sem desconto específico no Pix exibido, +25 disponíveis, frete grátis nacional conforme CEP, devolução grátis em 30 dias, Compra Garantida e 6 meses de garantia de fábrica exibidos). Vendedor: **ECOMMERCE BERTOCCHI** (+10 mil vendas, +1.300 seguidores, +500 produtos; Bom atendimento, Entrega no prazo — **não é Loja Oficial Tekna**).',
    trustIndicators: {
      checkedDate: '28/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+1.000 vendidos (selo: MAIS VENDIDO — 4º em Geradores de Energia Elétricos)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'ECOMMERCE BERTOCCHI — +10 mil vendas (+1.300 seguidores, +500 produtos; Bom atendimento; Entrega no prazo — não é Loja Oficial Tekna)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,8 / 5 em 574 avaliações (265 comentários de compradores)',
        },
      ],
      editorNote:
        'Os indicadores de confiança do anúncio são sólidos: mais de 1.000 unidades vendidas (top 4 da categoria no ML), 4,8/5 em 574 avaliações reais e loja com mais de 10 mil vendas, bom atendimento e entrega no prazo. Antes de ligar pela primeira vez, siga o manual à risca (colocar 0,6 L de óleo 10W30, usar gasolina comum e contratar eletricista para ligação residencial), pois há relatos recentes no Reclame Aqui envolvendo defeito inicial e negativa de garantia por suposto mau uso.',
    },
    pros: [
      'Ótima validação no anúncio: +1.000 vendidos, 4º mais vendido da categoria e 4,8/5 em 574 avaliações',
      'Boa autonomia (12 h a 50% de carga): tanque de 15 L, motor 4 tempos 196 cc (6,5 HP), 43 kg (peso líquido) e 67 dB a 7 m declarados na descrição',
      'Bivolt 115V/230V com AVR e 3 tomadas (2× 115V + 1× 230V): inclui seletor de tensão, voltímetro, alerta de nível de óleo e carregador de bateria 12V / 8,3A',
      'Quadro reforçado e manual oficial em português acessível online',
    ],
    cons: [
      'Vem sem óleo e exige gasolina comum (o manual proíbe expressamente gasolina aditivada e óleo 2T)',
      'Divergência na ficha do ML: exibe Bifásico na tabela técnica, enquanto a descrição e o fabricante confirmam Monofásico; omite dimensões e acessórios inclusos',
      'Partida manual retrátil e apenas 6 meses de garantia de fábrica exibidos no anúncio',
      'Alertas recentes no Reclame Aqui (11/2025–12/2026): relatos sobre defeito na primeira partida, vazamento de gasolina e negativa de garantia (Nordtech) alegando mau uso',
    ],
    bestFor:
      'Sítios, chácaras e residências que buscam um gerador portátil de 2,8 kW contínuos com tanque de 15 L, boa autonomia e 3 tomadas para manter geladeira, freezers, lâmpadas, TV e internet em quedas de energia.',
    avoidIf:
      'Quem precisa de partida elétrica, operação totalmente silenciosa ou pretende usar em altitudes acima de 1.000 m sem esperar queda de rendimento (alerta explícito do manual).',
    safetyAlerts: [
      {
        title: 'Vem sem óleo e proíbe gasolina aditivada na primeira partida',
        text: 'Antes de acionar a corda retrátil, abasteça **0,6 L de óleo SAE 10W30** (nunca use óleo 2T) e utilize **gasolina comum** sem encher acima do limite da garganta. Ignorar essa regra pode danificar o motor e resultar em negativa de garantia.',
      },
      {
        title: 'Risco grave de choque e retorno na rede elétrica residencial',
        text: 'A ligação do gerador ao quadro da residência deve ser feita exclusivamente por **eletricista qualificado** com chave de transferência. **Nunca ligue o gerador diretamente em uma tomada comum da casa** pelo risco de choque e retorno de energia na rede pública.',
      },
      {
        title: 'Ventilação obrigatória e restrição de altitude e umidade',
        text: 'Opere apenas em áreas abertas e ventiladas (risco de monóxido de carbono), protegido contra chuva e com umidade abaixo de **95%**. Acima de **1.000 m de altitude**, o manual oficial alerta para perda de rendimento.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Tekna / GT3500FB' },
      {
        label: 'Fases',
        value: 'DIVERGÊNCIA: ficha ML diz Bifásico (descrição e revendas: Monofásico)',
      },
      { label: 'Potência nominal / máxima', value: '2.800 W (2,8 kW) / 3.100 W (3,1 kW)' },
      {
        label: 'Motor / Cilindrada / Partida',
        value: '4 tempos OHV (6,5 HP) / 196 cc / Manual retrátil',
      },
      {
        label: 'Tensão / Tomadas / Frequência',
        value: 'Bivolt 115V/230V (chave seletora) / 3 (2× 115V, 1× 230V) / 60 Hz',
      },
      { label: 'AVR / Voltímetro / Carregador', value: 'Sim / Sim / Sim (12V; 8,3A)' },
      { label: 'Tanque / Autonomia (50% carga)', value: '15 L / 12 h' },
      {
        label: 'Óleo do motor / Alerta de nível',
        value: '0,6 L de 10W30 (vem sem óleo) / Sim',
      },
      {
        label: 'Nível de ruído (7 m)',
        value: '67 dB (descrição; ficha marca É silencioso: Não)',
      },
      { label: 'Peso líquido / bruto', value: '43 kg / 47 kg' },
      {
        label: 'Dimensões / Acessórios inclusos',
        value: 'Não informados no anúncio',
      },
      { label: 'Garantia exibida', value: '6 meses de garantia de fábrica' },
    ],
    customFaqs: [
      {
        question: 'O gerador Tekna GT3500FB vem com óleo no motor?',
        answer:
          'Não. O manual oficial alerta expressamente que o equipamento sai de fábrica sem óleo. Abasteça com 0,6 L de óleo 10W30 antes de ligar (nunca use óleo 2T).',
      },
      {
        question: 'Posso usar gasolina aditivada no Tekna GT3500FB?',
        answer:
          'Não. O manual oficial recomenda não utilizar gasolina aditivada neste modelo.',
      },
      {
        question: 'O Tekna GT3500FB é monofásico ou bifásico?',
        answer:
          'Embora a ficha técnica do Mercado Livre exiba Bifásico, a descrição do anúncio e as revendas oficiais confirmam que ele é Monofásico (115V/230V com chave seletora).',
      },
      {
        question: 'Qual é a autonomia do tanque de 15 litros?',
        answer:
          'Segundo a descrição do anúncio, até 12 horas operando a 50% da carga.',
      },
      {
        question: 'Onde baixar o manual oficial do Tekna GT3500FB?',
        answer:
          'Diretamente pelo PDF oficial (gt3500fbma.pdf) e pela página oficial da Tekna Brasil, ambos linkados na seção Manual vs Anúncio desta análise.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '077',
    slug: 'gerador-toyama-tg1200cxh-127v',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'Toyama',
    name: 'Gerador Portátil Toyama TG1200CXH-110 1,1kW 127V',
    h1Title: 'Gerador Toyama TG1200CXH-110 1,1kW é Bom? Análise para Sítio e Camping',
    sku: '200-001',
    availability: 'https://schema.org/LimitedAvailability',
    seoTitle: 'Gerador Toyama TG1200CXH-110 é Bom? Vale a Pena?',
    metaDescription:
      'Análise do gerador portátil Toyama TG1200CXH-110 (1,1 kW, 127V): ficha técnica, confronto com manual, alertas reais e confiança no Mercado Livre.',
    price: 'R$ 1.583,90',
    priceNum: 1583.9,
    priceDate: '28/12/2026',
    affiliateUrl: 'https://meli.la/2TU22vT',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_998501-MLA44180164428_112020-F.webp',
    summaryAnswer:
      'O Toyama TG1200CXH-110 é um gerador portátil a gasolina 4 tempos (96 cc), 1,0 kW nominal (1,1 kW máximo), monofásico em 127V (não é bivolt) e peso de 24 kg, voltado para uso ocasional em camping, pescarias e pequenas emergências (lâmpadas, ventiladores, TV, roteador e geladeira leve). É o 11º mais vendido da categoria no Mercado Livre (+1.000 vendidos, 4,5/5 em 155 avaliações), vendido pela Loja Oficial GUIMEPA (+10 mil vendas), mas exige atenção ao estoque baixo (5 unidades), à divergência oficial entre AVR e capacitor e à garantia exibida (12 meses contra relato de 3 meses no certificado).',
    manualUrl: 'https://toyama.com.br/manuais/TY_TG_SW_MA_M_R00.pdf',
    extraManualLinks: [
      {
        url: 'https://toyama.com.br/fichas-tecnicas/gerador%20gasolina/TY_200-001_TG1200CXH-110_DS_M_R01.pdf',
        label: 'Ficha técnica oficial Toyama (PDF) ↗',
      },
      {
        url: 'https://toyama.com.br/produto/gerador-a-gasolina-tg1200cxh-110/',
        label: 'Página oficial Toyama — TG1200CXH-110 ↗',
      },
    ],
    manualNote:
      '**Manual e ficha técnica oficiais em PDF encontrados**, além da página oficial do produto no site da Toyama Brasil (`200-001`, Linha H — uso ocasional). **Confronto direto com o anúncio do Mercado Livre em 28/12/2026:** (1) **Divergência AVR contra capacitor** — o anúncio do ML e a ficha técnica PDF (01/2019) indicam **Com AVR**, enquanto a página oficial atual da Toyama descreve **rotor brushless com controle de tensão por capacitor** (confirme na etiqueta/manual da unidade entregue se for ligar eletrônicos sensíveis); (2) **Não é bivolt** — o manual destaca expressamente que o TG1200CXH não é bivolt; esta versão é **exclusivamente 127V** (existe versão separada 220V, código 200-002); (3) **Rótulos confusos no anúncio** — lista "Autonomia da bateria: 5 h" (na verdade é autonomia do tanque de 6 L) e consumo de 1 L/h contra 5 h em tanque de 6 L (equivaleria a ~1,2 L/h); (4) **Saída 12VDC e garantia** — verifique a polaridade com multímetro antes de conectar baterias (há relato isolado no Reclame Aqui em 11/01/2024 de polaridade invertida) e confirme o prazo de garantia (12 meses exibidos no ML contra relato de certificado físico de 3 meses).',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,5/5 em 155 avaliações** (**70 comentários de compradores** e **+1.000 vendidos** — selo MAIS VENDIDO, 11º em Geradores de Energia Elétricos na consulta de 28/12/2026). Pontos positivos recorrentes: compradores elogiam custo-benefício, leveza/compactação (24 kg), facilidade na partida e funcionamento em quedas de luz com geladeira, lâmpadas e televisão. Alertas práticos e Reclame Aqui: o próprio resumo do Mercado Livre aponta críticas sobre suporte técnico inadequado e problemas no carburador, além de relato de ruído moderado/alto (não é modelo silencioso). Não foi possível abrir o filtro completo de avaliações de 1 a 3 estrelas nesta sessão. No **Reclame Aqui** (Toyama do Brasil — selo RA 1000, nota **8,9/10**), há registros (2021–03/2025) citando garantia de fábrica de 3 meses no certificado físico (diferente dos 12 meses anunciados), polaridade invertida na saída 12V e oscilação de tensão. Oferta em 28/12/2026: **R$ 1.583,90** (**10x R$ 158,39 sem juros**, sem desconto específico no Pix exibido, **5 disponíveis** — selo ÚLTIMAS 5 UNIDADES; prazo/valor de frete e confirmação de frete/devolução grátis dependem do CEP, Compra Garantida e 12 meses de garantia de fábrica exibidos). Vendedor: **GUIMEPA** (Loja Oficial no ML, +10 mil vendas, +15,3 mil seguidores, +10 mil produtos — **é Loja Oficial da Guimepa, não Loja Oficial Toyama**; termômetro MercadoLíder não exibido no bloco principal).',
    trustIndicators: {
      checkedDate: '28/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+1.000 vendidos (selo: MAIS VENDIDO — 11º em Geradores de Energia Elétricos)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'GUIMEPA — Loja Oficial no ML com +10 mil vendas (+15,3 mil seguidores; +10 mil produtos — não é Loja Oficial Toyama; termômetro MercadoLíder não exibido no bloco principal)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,5 / 5 em 155 avaliações (70 comentários de compradores)',
        },
      ],
      editorNote:
        'Os indicadores de confiança do anúncio são bons: o modelo já ultrapassa 1.000 vendas (top 11 da categoria no ML), soma 155 avaliações reais com nota 4,5/5 e é vendido por uma Loja Oficial com +10 mil vendas. Os cuidados antes da compra ficam por conta da potência compacta (1,0 kW nominal — não serve para cargas pesadas), do alerta de últimas 5 unidades, dos relatos sobre carburador e suporte e da confirmação da garantia real (12 meses no ML contra certificado físico de 3 meses relatado no Reclame Aqui).',
    },
    pros: [
      'Leve e compacto (24 kg): fácil de carregar em camping, pescarias ou pequenas propriedades, com tanque de 6 L e autonomia declarada de até 5 horas',
      'Motor 4 tempos (96 cc, TE35GH): dispensa mistura de óleo na gasolina, inclui filtro de ar duplo elemento, voltímetro e carregador de bateria auxiliar 12VDC / 8A',
      'Boa validação de venda: +1.000 vendidos, 11º mais vendido da categoria e 4,5/5 em 155 avaliações via Loja Oficial GUIMEPA',
      'Fabricante com selo RA 1000 (8,9 / 10) no Reclame Aqui',
    ],
    cons: [
      'Potência limitada (1,0 kW nominal / 1,1 kW máxima) e 127V fixo (NÃO é bivolt): possui apenas 1 tomada 127V e não atende equipamentos de aquecimento acima de 1.000 W (ex.: airfryer de 1.500 W+ ou bombas grandes)',
      'Divergência oficial sobre AVR: anúncio e ficha técnica PDF (01/2019) listam AVR, enquanto a página oficial atual da Toyama descreve rotor brushless com controle de tensão por capacitor',
      'Rótulos confusos e garantia divergente: anúncio lista "Autonomia da bateria: 5 h" (autonomia do tanque), consumo 1 L/h contra 5 h em 6 L e 12 meses de garantia contra relato de certificado de 3 meses',
      'Estoque baixo (5 unidades) e alertas práticos: resumo do ML cita críticas sobre suporte técnico e carburador; no Reclame Aqui (11/01/2024), há relato de polaridade invertida na saída 12V e oscilação de tensão',
    ],
    bestFor:
      'Quem busca um gerador portátil leve (24 kg), de uso ocasional (Linha H), para iluminação, TV, ventilador, roteador, carregadores e pequenas cargas em 127V até 1.000 W contínuos em sítios, chácaras ou acampamentos.',
    avoidIf:
      'Quem precisa de equipamento bivolt ou 220V, silencioso, para uso contínuo/intenso ou para ligar ferramentas e eletrodomésticos acima de 1.000 W.',
    safetyAlerts: [
      {
        title: 'Versão exclusivamente 127V — NÃO é bivolt',
        text: 'O manual oficial alerta em destaque que o TG1200CXH **não é bivolt**. Esta versão (**200-001**) fornece apenas **127V monofásico** (1 tomada). Ligar aparelhos 220V ou tentar usar como bivolt pode causar danos.',
      },
      {
        title: 'Limite real de 1.000 W contínuos e cuidado com cargas resistivas',
        text: 'Apesar de comentário isolado citando "airfryer", a maioria dos aparelhos térmicos exige **1.400 W a 1.800 W**, acima do limite nominal de **1,0 kW** deste gerador. Mantenha o consumo abaixo de 1.000 W contínuos.',
      },
      {
        title: 'Confira a polaridade da saída 12VDC e o óleo 4 tempos antes do uso',
        text: 'Antes de conectar baterias na saída **12VDC / 8A**, confira a polaridade com multímetro (há relato isolado no Reclame Aqui de polaridade invertida). Abasteça **0,4 L de óleo SAE 10W30** no cárter (motor 4 tempos — nunca misture óleo na gasolina).',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Toyama / TG1200CXH-110 (200-001)' },
      { label: 'Linha / Intensidade de uso', value: 'Linha H — uso ocasional (site oficial)' },
      { label: 'Potência nominal / máxima', value: '1,0 kW (1.000 W) / 1,1 kW (1,1 kVA)' },
      { label: 'Fases / Tensão / Frequência', value: 'Monofásico / 127V fixo (não é bivolt) / 60 Hz' },
      { label: 'Tomadas / Carregador auxiliar', value: '1× 127V / Saída 12VDC / 8A (manual: 8,3A)' },
      {
        label: 'Regulação de tensão',
        value: 'DIVERGÊNCIA: ML e ficha PDF dizem AVR; página oficial diz brushless com capacitor',
      },
      {
        label: 'Motor / Cilindrada / Partida',
        value: 'TE35GH 4 tempos refrigerado a ar / 96 cc (3.600 RPM) / Manual retrátil',
      },
      {
        label: 'Tanque / Autonomia declarada',
        value: '6 L / até 5 horas (ML rotula erroneamente como "Autonomia da bateria")',
      },
      {
        label: 'Consumo declarado',
        value: '1 L/h no ML (6 L para 5 h equivaleria a ~1,2 L/h)',
      },
      { label: 'Óleo do motor', value: '0,4 L de óleo recomendado 10W30 (ficha técnica oficial)' },
      { label: 'Filtro de ar / Adicional', value: 'Duplo elemento / Voltímetro analógico' },
      { label: 'Silencioso / Ruído (dB)', value: 'Não / nível em dB não informado no anúncio' },
      { label: 'Peso líquido / bruto', value: '24 kg / 26 kg' },
      {
        label: 'Dimensões (produto / caixa)',
        value: '46 × 37 × 39 cm (ML) / Caixa 470 × 365 × 380 mm (ficha oficial)',
      },
      { label: 'Acessórios inclusos', value: 'Kit de ferramentas' },
      {
        label: 'Garantia exibida',
        value: '12 meses no ML (relato no Reclame Aqui cita 3 meses no certificado físico)',
      },
    ],
    customFaqs: [
      {
        question: 'O gerador Toyama TG1200CXH-110 é bivolt?',
        answer:
          'Não. Tanto o manual oficial quanto a descrição confirmam que ele não é bivolt: esta versão é exclusivamente 127V monofásica (existe versão separada 220V, código 200-002).',
      },
      {
        question: 'Quantos litros de óleo vão no Toyama TG1200CXH-110?',
        answer:
          'Segundo a ficha técnica oficial da Toyama, 0,4 L de óleo 10W30 (motor 4 tempos — não misture óleo na gasolina).',
      },
      {
        question: 'O Toyama TG1200CXH-110 tem AVR?',
        answer:
          'Há divergência documental: a ficha técnica PDF (01/2019) e o anúncio ML informam Com AVR, enquanto a página oficial atual da Toyama cita rotor brushless e controle por capacitor.',
      },
      {
        question: 'Qual é a autonomia do tanque de 6 litros?',
        answer:
          'Até 5 horas de funcionamento, segundo a página oficial da Toyama e a descrição do anúncio.',
      },
      {
        question: 'Onde baixar o manual oficial do Toyama TG1200CXH-110?',
        answer:
          'Diretamente pelo manual oficial Toyama (PDF) e pela ficha técnica oficial PDF, ambos linkados na seção Manual vs Anúncio desta análise.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '078',
    slug: 'gerador-toyama-tg8000cxer-bivolt',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'Toyama',
    name: 'Gerador a Gasolina Toyama TG8000CXER 7,2 kVA Bivolt 25L',
    h1Title: 'Gerador Toyama TG8000CXER 7,2 kVA é Bom? Análise Completa para Sítio e Fazenda',
    sku: '201-027',
    availability: 'https://schema.org/LimitedAvailability',
    seoTitle: 'Gerador Toyama TG8000CXER é Bom? Vale a Pena?',
    metaDescription:
      'Análise do gerador Toyama TG8000CXER 7,2 kVA bivolt 25L: vendas, loja Platinum, 347 avaliações, manual oficial e alerta sobre bateria não inclusa.',
    price: 'R$ 4.499,90',
    priceNum: 4499.9,
    priceDate: '28/12/2026',
    affiliateUrl: 'https://meli.la/1QgG9Xb',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_680157-MLA99535755422_122025-F.webp',
    summaryAnswer:
      'O Toyama TG8000CXER é um gerador a gasolina de uso frequente (Linha X) com motor 4 tempos (420 cc, 15 HP), potência máxima de 7,2 kVA (6,5–6,6 kW/kVA nominal), bivolt 115V/230V com AVR, tanque de 25 L, rodas e partida elétrica + manual, indicado para sítios, chácaras, fazendas e residências (geladeiras, freezers, ordenhadeira, ar-condicionado e ferramentas elétricas). É o 8º mais vendido da categoria no Mercado Livre (+1.000 vendidos, 4,6/5 em 347 avaliações), vendido pela Loja Oficial Tork Tools (MercadoLíder Platinum, +250 mil vendas), mas atenção: não acompanha bateria 12V 18Ah, há apenas 4 unidades em estoque e exige cuidados no armazenamento de combustível.',
    manualUrl: 'https://toyama.com.br/manuais/TY_TG_LT_M_MA_R021.pdf',
    extraManualLinks: [
      {
        url: 'https://toyama.com.br/produto/gerador-a-gasolina-tg8000cxer-bivolt/',
        label: 'Página oficial Toyama — TG8000CXER (201-027) ↗',
      },
      {
        url: 'https://loja.toyama.com.br/gerador-a-gasolina-toyama-tg8000cxer-72-kw-115230v-com-avr/p',
        label: 'Loja Toyama — TG8000CXER (201-027) ↗',
      },
    ],
    manualNote:
      '**Manual oficial em PDF encontrado** (`TY_TG_LT_M_MA_R021.pdf`), além da página oficial da Toyama Brasil e da Loja Toyama (`201-027`, Linha X — uso frequente). **Confronto direto com o anúncio do Mercado Livre em 28/12/2026:** (1) **Bateria ausente confirmada** — tanto a página oficial quanto a descrição do anúncio confirmam que a bateria **12V 18Ah** não acompanha o produto; (2) **Divergências de ficha** — além do número de tomadas (3 no ML contra 4 no site Toyama), potência nominal (6,5 kW contra 6,6 kVA), autonomia (7,5 h contra até 7 h) e dimensões (53 × 82 × 55 cm na ficha ML contra 69,7 × 55,4 × 56,6 cm na descrição), a ficha do Mercado Livre exibe "Autonomia da bateria: 7,5 h", rótulo equivocado para a autonomia do tanque de gasolina; (3) **Regras críticas de operação (manual)** — opere em ambiente ventilado com espaço livre ao redor, faça instalação residencial com eletricista qualificado e monitore a tensão antes de conectar eletrônicos sensíveis (devido ao relato pontual de oscilação acima de 300V registrado em 04/2026).',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,6/5 em 347 avaliações** (**98 comentários de compradores** e **+1.000 vendidos** — selo MAIS VENDIDO, 8º em Geradores de Energia Elétricos na consulta de 28/12/2026). Pontos positivos recorrentes: compradores elogiam força e capacidade — relato rural confirmou 3 horas seguidas alimentando casa e curral (lâmpadas, ordenha e geladeira) — além de partida elétrica prática e boa construção com rodas. Alertas práticos e Reclame Aqui: o comentário mais votado (24 úteis) alerta que não vem com bateria, outro (15 úteis) destaca o tanque reto dificultando drenar o restinho de gasolina em paradas longas e o resumo do ML cita o ruído (77 dB). Não foi possível abrir o filtro completo de avaliações de 1 a 3 estrelas nesta sessão. No **Reclame Aqui** (Toyama do Brasil — selo RA 1000, nota **8,9/10**), os dois casos encontrados (**20/05/2024** — falha no motor após 10 dias; **23/04/2026** — oscilação de tensão acima de 300V) foram resolvidos com nota 10 pela Toyama mediante envio de equipamento novo. Oferta em 28/12/2026: **R$ 4.499,90** (**18% OFF sobre R$ 5.499,90**; 12x de R$ 432,52 com acréscimo; opções em Pix e boleto; **4 disponíveis** — estoque baixo; envio para todo o país com frete grátis e prazo de devolução dependentes do CEP, Compra Garantida e 3 meses de garantia de fábrica exibidos). Vendedor: **Tork Tools** (Loja Oficial no ML, **MercadoLíder Platinum**, +250 mil vendas, +79,9 mil seguidores, +1.000 produtos; Bom atendimento, Entrega no prazo — **não é Loja Oficial Toyama**).',
    trustIndicators: {
      checkedDate: '28/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+1.000 vendidos (selo: MAIS VENDIDO — 8º em Geradores de Energia Elétricos)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Tork Tools — Loja Oficial, MercadoLíder Platinum com +250 mil vendas (+79,9 mil seguidores; Bom atendimento; Entrega no prazo — não é Loja Oficial Toyama)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,6 / 5 em 347 avaliações (98 comentários de compradores)',
        },
      ],
      editorNote:
        'Os indicadores de confiança deste anúncio são muito fortes: mais de 1.000 unidades vendidas (top 8 da categoria no ML), 347 avaliações com média 4,6/5 e venda pela Tork Tools, uma Loja Oficial MercadoLíder Platinum com mais de 250 mil vendas. Os pontos de atenção não estão na loja, mas sim na compra separada da bateria 12V 18Ah para usar a partida elétrica, no estoque baixo (4 unidades), na garantia curta exibida (3 meses) e no nível de ruído (77 dB a 7 m).',
    },
    pros: [
      'Altíssima confiança de compra: +1.000 vendidos, 8º mais vendido da categoria, 4,6/5 em 347 avaliações e Tork Tools (MercadoLíder Platinum, +250 mil vendas)',
      'Alta capacidade para área rural: motor 420 cc (15 HP) da Linha X (uso frequente), 25 L de tanque (7 a 7,5 h de autonomia), AVR, chave seletora 115V/230V e rodas + alças de transporte',
      'Partida dupla (elétrica e manual retrátil): com voltímetro, indicador de nível de combustível, alerta de nível de óleo, protetor de sobrecarga e carregador 12V / 8,3A',
      'Pós-venda da fabricante validado no Reclame Aqui: mesmo em dois casos graves (2024 e 04/2026), a Toyama (RA 1000, 8,9/10) substituiu o equipamento e recebeu nota 10 dos clientes',
    ],
    cons: [
      'Não acompanha bateria (12V 18Ah): custo extra obrigatório se quiser usar a partida elétrica desde o primeiro dia',
      'Pesado (87 kg), barulhento (77 dB a 7 m) e garantia curta exibida (3 meses)',
      'Divergências entre ficha ML e site oficial: número de tomadas (3 no ML contra 4 no site Toyama), potência nominal (6,5 kW contra 6,6 kVA), autonomia (7,5 h contra 7 h) e dimensões (53 × 82 × 55 cm contra 69,7 × 55,4 × 56,6 cm)',
      'Detalhe prático de drenagem e estoque baixo: comprador relatou que o fundo reto do tanque dificulta escoar o restante da gasolina em paradas longas; apenas 4 unidades disponíveis em 28/12/2026',
    ],
    bestFor:
      'Sítios, chácaras, fazendas e pequenos negócios que precisam tocar cargas maiores em queda de energia (ex.: geladeiras, freezers, lâmpadas, ordenhadeira, ar-condicionado ou ferramentas elétricas) e buscam um gerador com rodas e boa autonomia.',
    avoidIf:
      'Quem procura equipamento silencioso para áreas urbanas densas/camping leve, precisa de bateria já inclusa na caixa ou não precisa de 6,5+ kW de potência contínua.',
    safetyAlerts: [
      {
        title: 'Bateria 12V 18Ah não inclusa na embalagem',
        text: 'Tanto o anúncio no Mercado Livre quanto a página oficial da Toyama confirmam que a **bateria 12V 18Ah não acompanha o equipamento**. Considere esse custo adicional no orçamento se quiser usar a partida elétrica desde o primeiro dia (ou utilize a partida manual retrátil).',
      },
      {
        title: 'Ventilação, instalação elétrica e checagem de tensão',
        text: 'Opere sempre em **ambiente ventilado** e com espaço livre ao redor do equipamento (nunca em locais fechados). Faça ligação residencial com **eletricista qualificado** e confira a tensão no voltímetro/multímetro antes de conectar eletrônicos sensíveis (há relato isolado de oscilação acima de 300V em 04/2026, resolvido com troca pela Toyama).',
      },
      {
        title: 'Armazenamento e drenagem do tanque de combustível',
        text: 'Em períodos longos sem uso, evite deixar gasolina velha parada no tanque e no carburador — compradores alertam que o **fundo reto do tanque** dificulta escoar os últimos resíduos. Abasteça **1,1 L de óleo no cárter** (motor 4 tempos) e confira o alerta de nível de óleo antes da partida.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Toyama / TG8000CXER (201-027)' },
      { label: 'Linha / Intensidade de uso', value: 'Linha X — indicada para uso frequente (site oficial)' },
      {
        label: 'Potência nominal / máxima',
        value: '6,5 kW nominal / 6,8 kW máx. / 7,2 kW arranque (site oficial: 6,6 kVA nominal / 7,2 kVA máx.)',
      },
      {
        label: 'Fases / Tensão / Frequência',
        value: 'Monofásico / Bivolt 115V/230V (chave seletora) / 60 Hz',
      },
      {
        label: 'Tomadas',
        value: 'DIVERGÊNCIA: ML diz 3 (2× 110V + 1× 220V); site Toyama diz 4 (2× 115V + 2× 230V)',
      },
      {
        label: 'Regulador de tensão / Painel',
        value: 'AVR / Voltímetro, indicador de combustível, protetor de sobrecarga e alerta de óleo',
      },
      {
        label: 'Motor / Cilindrada / Rotação',
        value: 'TF150FGE 4 tempos OHV (15,0 HP) / 420 cc / 3.600 RPM',
      },
      {
        label: 'Partida / Bateria',
        value: 'Elétrica + Manual retrátil / 12V 18Ah (NÃO acompanha bateria)',
      },
      { label: 'Carregador auxiliar CC', value: '12V / 8,3A (site oficial: 12VDC / 8A)' },
      {
        label: 'Tanque / Consumo / Autonomia',
        value: '25 L / 3,33 L/h (ML) / 7,5 h (ML) contra até 7 h (site oficial)',
      },
      { label: 'Óleo do motor', value: '1,1 L (site oficial Toyama)' },
      {
        label: 'Nível de ruído (7 m)',
        value: '77 dB (descrição; ficha marca "É silencioso: Não")',
      },
      {
        label: 'Peso / Dimensões',
        value: '87 kg / 53 × 82 × 55 cm (ficha ML) contra 69,7 × 55,4 × 56,6 cm (descrição ML)',
      },
      { label: 'Acessórios inclusos', value: 'Kit de ferramentas e rodas (sem bateria)' },
      { label: 'Garantia exibida', value: '3 meses de garantia de fábrica' },
    ],
    customFaqs: [
      {
        question: 'O gerador Toyama TG8000CXER vem com bateria para partida elétrica?',
        answer:
          'Não. Tanto o anúncio quanto o site oficial da Toyama confirmam que a bateria (12V 18Ah) não acompanha o gerador — ela precisa ser comprada à parte (mas é possível dar partida manual retrátil).',
      },
      {
        question: 'Quantos litros de óleo vão no Toyama TG8000CXER?',
        answer:
          'Segundo o site oficial da Toyama, a capacidade de óleo do motor 4 tempos (420 cc) é de 1,1 litro.',
      },
      {
        question: 'O Toyama TG8000CXER tem rodas de transporte?',
        answer:
          'Sim. O modelo inclui rodas e alças no quadro tubular para facilitar a movimentação dos seus 87 kg.',
      },
      {
        question: 'Qual é a autonomia do tanque de 25 litros?',
        answer:
          'Entre 7 horas (site oficial da Toyama) e 7,5 horas (anúncio no Mercado Livre) na potência nominal.',
      },
      {
        question: 'Onde baixar o manual oficial do Toyama TG8000CXER?',
        answer:
          'Disponível em PDF oficial da Toyama (TY_TG_LT_M_MA_R021.pdf), além da página oficial e da Loja Toyama linkadas na seção Manual vs Anúncio desta análise.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '080',
    slug: 'gerador-inverter-vulcan-vgi4000-127v',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'Vulcan',
    name: 'Gerador Inverter Silencioso Gasolina 4T 223cc 4kVA 4000W 127V Vulcan VGI4000',
    h1Title: 'Gerador Inverter Vulcan VGI4000 é Bom? Análise Completa para Sítio e Backup',
    availability: 'https://schema.org/LimitedAvailability',
    seoTitle: 'Gerador Inverter Vulcan VGI4000 é Bom? Vale a Pena?',
    metaDescription:
      'Análise do gerador inverter Vulcan VGI4000 (4kVA, 127V): vendas, Loja Oficial, 82,6 dB reais e divergência entre VGI4000-1 e VGI4000-2 no anúncio.',
    price: 'R$ 5.095,00',
    priceNum: 5095,
    priceDate: '30/12/2026',
    affiliateUrl: 'https://meli.la/1BRw9aA',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_815616-MLA99904723001_112025-F.webp',
    summaryAnswer:
      'O Vulcan VGI4000 é um gerador inverter a gasolina 4 tempos (223 cc, 7,5 HP), tanque de 9,5 L, partida manual retrátil e energia estável para eletrônicos sensíveis, com 3.200 W contínuos (4.000 W de pico) em fontes especializadas e foco em backup residencial, sítios, chácaras e pequenas obras. É vendido diretamente pela Loja Oficial Vulcan Trent (MercadoLíder Platinum, +100 mil vendas), mas o anúncio ainda tem baixa amostragem (+5 vendidos, 2 avaliações), estoque quase esgotado (2 unidades), ruído real de 79–82,6 dB (longe de ultrassilencioso) e divergência de código (VGI4000-2 na descrição de um anúncio 127V).',
    manualUrl: null,
    extraManualLinks: [
      {
        url: 'https://www.vulcanequipamentos.com.br/',
        label: 'Site oficial Vulcan Equipamentos ↗',
      },
      {
        url: 'https://vulcantrent.com.br/',
        label: 'Portal oficial Vulcan Trent (suporte e assistência) ↗',
      },
    ],
    manualNote:
      '**Manual oficial em PDF não localizado publicamente** para download aberto nesta coleta — o anúncio informa que o equipamento acompanha **manual impresso na caixa**. **Confronto direto com o anúncio do Mercado Livre em 30/12/2026 e fontes externas:** (1) **Divergência crítica de código e voltagem** — o título e a ficha técnica informam **127V**, mas a descrição foi colada com o código **VGI4000-2** (referência 82641 usada em revendas para a versão **220V**) e indica **110V** na linha de tensão; confirme a voltagem exata no campo de perguntas antes de comprar; (2) **Potência nominal real** — o anúncio repete **4 kW** para tudo, mas fontes especializadas confirmam **3.200 W contínuos (nominais)** e **4.000 W de pico (máximos)**; (3) **Tanque e ruído** — o resumo automático do topo do Mercado Livre exibe **15 L** por engano, enquanto ficha, descrição e referências externas confirmam **9,5 L (~10 h)**; já a ficha marca "É silencioso: Sim", mas a própria descrição informa **82,6 dB** (e fontes externas citam **79 dB** do fabricante); (4) **Peso e dimensões** — a ficha lista **43,5 kg** (49 × 63 × 50,5 cm) contra **39,55 kg** (46 × 49 × 25 cm) na descrição.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,0/5 em 2 avaliações** (**1 comentário escrito visível** e **+5 vendidos**, sem selo de Mais Vendido, com apenas **2 unidades disponíveis** na consulta de 30/12/2026). Ponto positivo visível: o único comentário escrito (5/5, há 2 semanas) resume: "Gostei na falta de luz é muito eficiente." Alertas práticos e Reclame Aqui: amostra estatística ainda pequena para consolidar histórico de longo prazo (não há reclamações específicas do VGI4000 indexadas no Reclame Aqui até 30/12/2026). A compensação de segurança vem da **Loja Oficial Vulcan Trent**, da Compra Garantida e da devolução grátis em 30 dias. Oferta registrada em 30/12/2026: **R$ 5.095,00** (12x de R$ 489,71 com acréscimo; **2 disponíveis** — estoque muito baixo; frete grátis para todo o país, devolução grátis em 30 dias e 6 meses de garantia de fábrica). Vendedor: **Vulcan Trent** (**Loja Oficial da fabricante no ML**, **MercadoLíder Platinum**, +100 mil vendas, +1.700 seguidores, +500 produtos; Bom atendimento, Entrega no prazo).',
    trustIndicators: {
      checkedDate: '30/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+5 vendidos (sem selo de Mais Vendido; 2 disponíveis)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Vulcan Trent — Loja Oficial da fabricante, MercadoLíder Platinum com +100 mil vendas (+1.700 seguidores; Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,0 / 5 em 2 avaliações (1 comentário escrito visível)',
        },
      ],
      editorNote:
        'A credibilidade da loja é máxima: trata-se da Loja Oficial da própria fabricante (Vulcan Trent), MercadoLíder Platinum com +100 mil vendas, frete grátis e devolução em 30 dias. Por outro lado, este anúncio específico ainda tem histórico muito curto (+5 vendidos, apenas 2 avaliações) e traz erros de preenchimento na descrição (como citar o código VGI4000-2, típico da versão 220V, em um anúncio 127V). Antes de fechar a compra, confirme a voltagem exata (127V) no campo de perguntas — e considere que há apenas 2 unidades disponíveis.',
    },
    pros: [
      'Loja Oficial da fabricante (Vulcan Trent): MercadoLíder Platinum, +100 mil vendas, frete grátis, devolução grátis em 30 dias e 6 meses de garantia de fábrica',
      'Tecnologia Inverter (onda limpa): mais segurança para alimentar TVs, computadores, geladeiras, freezers e eletrônicos sensíveis em quedas de luz',
      'Boa autonomia declarada (~10 h): motor 4 tempos 223 cc (7,5 HP) com tanque de 9,5 L',
      '2 tomadas de 20A e chave de vela listadas nos acessórios inclusos',
    ],
    cons: [
      'Amostra muito baixa no anúncio: apenas +5 vendidos, 2 avaliações (4,0/5) e 2 unidades em estoque em 30/12/2026',
      'Rótulo "Silencioso" contradito pela própria ficha: a descrição informa 82,6 dB (e fontes externas citam 79 dB do fabricante) — alto para quem espera um inverter ultrassilencioso (53–58 dB)',
      'Divergências sérias no anúncio: cola Modelo VGI4000-2 (usado em revendas para a versão 220V) em anúncio 127V; repete 4 kW nominal (fontes externas confirmam 3.200 W contínuos / 4.000 W pico); resumo do topo cita 15 L em vez de 9,5 L',
      'Partida manual retrátil e manual oficial em PDF não localizado publicamente para download aberto',
    ],
    bestFor:
      'Sítios, chácaras e residências que buscam um gerador inverter de maior potência (~3,2 kW contínuos / 4 kW de pico) vendido direto pela Loja Oficial Vulcan, para manter geladeira, freezer e eletrônicos sensíveis em quedas de energia.',
    avoidIf:
      'Quem procura silêncio extremo (uso próximo a barracas ou condomínios à noite), precisa de partida elétrica ou prefere modelos já validados por centenas de avaliações no mesmo anúncio.',
    safetyAlerts: [
      {
        title: 'Confirme a voltagem antes da compra (VGI4000-2 × 127V)',
        text: 'O título e a ficha técnica indicam **127V**, mas a descrição traz o código **VGI4000-2** (referência 82641 associada à versão **220V** em revendas) e cita **110V** na linha de tensão. Envie uma pergunta à **Loja Oficial Vulcan Trent** confirmando a voltagem exata antes de concluir o pedido.',
      },
      {
        title: 'Óleo 4 tempos, combustível e operação em área ventilada',
        text: 'Segundo a descrição do anúncio, o motor 4 tempos (223 cc) usa **350 ml de óleo 10W30** em cárter separado — **nunca misture óleo na gasolina**. Confira o nível antes da primeira partida e opere sempre em local aberto e bem ventilado.',
      },
      {
        title: 'Potência contínua e ruído real na prática',
        text: 'Dimensione suas cargas considerando **3.200 W contínuos** (4.000 W apenas de pico) e preveja posicionamento afastado da casa ou de barracas: apesar do rótulo "Silencioso", o nível de ruído informado fica entre **79 dB e 82,6 dB**.',
      },
    ],
    specs: [
      {
        label: 'Marca / Modelo',
        value: 'Vulcan / VGI4000 (descrição cita VGI4000-2, código usado na versão 220V)',
      },
      {
        label: 'Tecnologia / Fases',
        value: 'Inverter (energia limpa para eletrônicos) / Monofásico',
      },
      {
        label: 'Potência nominal / máxima',
        value:
          'DIVERGÊNCIA: ML repete 4 kW para tudo (fontes externas: 3.200 W contínuos / 4.000 W pico)',
      },
      {
        label: 'Tensão / Frequência / Tomadas',
        value: '127V (título/ficha) contra 110V (descrição) / 60 Hz / 2 tomadas 20A',
      },
      {
        label: 'Motor / Cilindrada / Partida',
        value: '4 tempos (7,5 HP, 3.600 RPM) / 223 cc / Manual mola retrátil',
      },
      { label: 'Óleo do motor', value: '350 ml (10W30) (descrição ML)' },
      {
        label: 'Tanque / Autonomia',
        value:
          'DIVERGÊNCIA: resumo topo ML cita 15 L; ficha, descrição e fontes externas confirmam 9,5 L / ~10 h',
      },
      {
        label: 'Nível de ruído',
        value:
          'DIVERGÊNCIA: ficha diz É silencioso: Sim; descrição informa 82,6 dB (fabricante citado externamente: 79 dB)',
      },
      {
        label: 'Peso / Dimensões',
        value:
          '43,5 kg (49 × 63 × 50,5 cm na ficha) contra 39,55 kg (46 × 49 × 25 cm na descrição)',
      },
      {
        label: 'Acessórios inclusos',
        value: 'Manual impresso, 1 chave de vela e 2 tomadas 20A',
      },
      { label: 'Garantia exibida', value: '6 meses de garantia de fábrica' },
    ],
    customFaqs: [
      {
        question: 'O gerador Vulcan VGI4000 é realmente silencioso?',
        answer:
          'Apesar de o título e a ficha marcarem como silencioso, a própria descrição informa 82,6 dB (e fontes externas citam 79 dB do fabricante). É mais compacto e econômico que modelos abertos antigos, mas não é ultrassilencioso (53–58 dB).',
      },
      {
        question: 'Qual é a capacidade real do tanque do Vulcan VGI4000?',
        answer:
          '9,5 litros, confirmado na ficha técnica, na descrição e em fontes especializadas — o número 15 L que aparece no resumo automático do topo do Mercado Livre é um erro.',
      },
      {
        question: 'Qual óleo usar no Vulcan VGI4000?',
        answer:
          'Segundo a descrição oficial do anúncio, 350 ml de óleo 10W30 (motor 4 tempos — nunca misture óleo na gasolina).',
      },
      {
        question: 'O anúncio é da versão 127V ou 220V?',
        answer:
          'O título e a ficha técnica informam 127V, mas a descrição cola o código VGI4000-2 (usado na versão 220V). Confirme a voltagem exata com a Loja Oficial Vulcan Trent antes de concluir o pedido.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '036',
    slug: 'gerador-toyama-tg950th-110-850w',
    categorySlug: 'geradores-e-estacoes-de-energia',
    brand: 'Toyama',
    name: 'Gerador a Gasolina Toyama TG950TH-110 850W',
    seoTitle: 'Gerador Toyama TG950TH 850W é Bom? Análise',
    metaDescription: 'Análise do gerador Toyama TG950TH-110 850W 2T com manual PDF: não tem AVR, mistura 2T, 127V fixo e preço de R$ 705,98.',
    price: 'R$ 705,98',
    priceNum: 705.98,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1KWRwEe',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_821796-MLA99506067530_112025-F.webp',
    summaryAnswer: 'Gerador compacto de 16 kg ideal apenas para cargas leves e ocasionais (lâmpadas, ventilador, camping, recarga 12 V) em rede 127 V. Não é indicado para geladeira ou eletrônicos sensíveis.',
    manualUrl: 'https://toyama.com.br/manuais/TY_TG_SW2_MA_M_R00.pdf',
    manualNote: '**Manual oficial em PDF encontrado.** Confirma **850 W máx. / 700 W nominais**, tanque 4,2 L e 16 kg. **Omissões críticas do anúncio:** é motor **2 tempos** (exige mistura gasolina + óleo 2T **25:1 mineral** ou **50:1 semissintético**), tensão **fixa 127 V** (não bivolt) e alternador **sem AVR eletrônico** (usa capacitor).',
    thermometer: 'Compradores elogiam portabilidade (16 kg com alça) para iluminação básica e emergências leves. As limitações são claras: ruído de 62 dB(A) a 7 m, falta de AVR (exige cuidado com eletrônicos sensíveis) e autonomia curta (~3–4 h). Drene o carburador em longas pausas.',
    pros: ['Leve (16 kg), compacto e com manual oficial PDF', 'Baixo custo para iluminação básica e carga 12 V'],
    cons: ['Motor 2T exige mistura de óleo e tensão fixa 127 V', 'Sem AVR eletrônico — não indicado para equipamentos sensíveis'],
    bestFor: 'Camping, pescaria, lâmpadas, ventiladores e emergências leves (<700 W).',
    avoidIf: 'Você quer ligar geladeira, freezer, bomba d\'água ou TV/computador sem proteção.',
  },
  {
    code: '038',
    slug: 'eletrificador-cerca-sentinela-38km-bva',
    categorySlug: 'cerca-eletrica-rural',
    brand: 'Sentinela',
    name: 'Eletrificador Cerca Rural Sentinela 38 km BVA',
    seoTitle: 'Eletrificador Sentinela 38km é Bom? Análise',
    metaDescription: 'Análise do eletrificador rural Sentinela 38km BVA com manual oficial PDF: alcance linear real de 4,5 km, 0,20 J e análise técnica.',
    price: 'R$ 128,90',
    priceNum: 128.9,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/28xQkh2',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_630462-MLA112305739398_062026-F.webp',
    summaryAnswer: 'Eletrificador bivolt automático de baixo consumo indicado para pequenos piquetes e sítios próximos da tomada 127/220 V com cerca limpa. Atenção ao alcance linear real de 4,5 km.',
    manualUrl: 'https://www.sentinelaeletronicos.com.br/public/uploads/manualtecnico/arquivo_manual_tecnico_2.pdf?v=1791431262',
    manualNote: '**Manual oficial em PDF encontrado.** **Divergência/omissão crítica:** apesar do nome comercial "38km", o fabricante declara **alcance linear real de 4.500 m (4,5 km)**, **3,5 J acumulados** e **0,20 J de saída**, com garantia de 1 ano e tensão oficial de 6.000 V (127 V) / 8.000 V (220 V) vs 9.800 V citados no anúncio.',
    thermometer: 'Bem avaliado no ML pelo baixíssimo consumo (0,45–1,0 W) e praticidade do bivolt automático. Como libera apenas 0,20 J, qualquer falha de aterramento (use no mínimo 3 hastes de 2 m) ou mato encostando no fio derruba o choque. Nunca ligue em arame farpado.',
    pros: ['Manual oficial PDF, bivolt automático e 1 ano de garantia', 'Consumo mínimo de energia'],
    cons: ['Alcance linear real de 4,5 km (muito abaixo dos "38km" do nome)', 'Energia liberada baixa (0,20 J) exige cerca bem limpa'],
    bestFor: 'Pequenas propriedades e piquetes próximos à rede elétrica com cerca bem isolada.',
    avoidIf: 'Sua cerca tem mais de 4,5 km lineares ou vegetação alta encostando no fio.',
  },
  {
    code: '039',
    slug: 'eletrificador-cerca-zebu-ppcr-30km',
    categorySlug: 'cerca-eletrica-rural',
    brand: 'Zebu',
    name: 'Eletrificador Cerca Rural Zebu PPCR 30 km',
    seoTitle: 'Eletrificador Zebu PPCR 30km é Bom? Análise',
    metaDescription: 'Análise do eletrificador Zebu PPCR 30km com manual oficial PDF: raio real de 2,1 km, 0,31 J liberados e preço de R$ 128,50.',
    price: 'R$ 128,50',
    priceNum: 128.5,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1UxppQF',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_723898-MLB119288823105_102026-F-eletrificador-cerca-eletrica-gado-aparelho-choque-30km-ppcr.webp',
    summaryAnswer: 'Aparelho certificado pela NBR NM IEC 60335 com regulagem de cadência e desviador interno de raios leves, ideal para pequenos piquetes de até 4,5 km de fio com acesso à tomada.',
    manualUrl: 'https://zebu.com.br/wp-content/uploads/2026/03/2025_11-DC39-Manual-PPCR-Auto.pdf',
    manualNote: '**Manual oficial em PDF encontrado.** Apesar do título "30km", o manual Zebu informa **raio de ação de 2.100 m** (300 a 4.500 m de fio), **0,44 J acumulados / 0,31 J liberados**, 9 kV sem carga, pulso regulável (1,1–2,1 s) e garantia de 1 ano.',
    thermometer: 'A regulagem de cadência e a certificação NBR agrada compradores de pequenos sítios. No Reclame Aqui há 24 registros da marca (sem reputação calculada) com queixas de parada precoce e exigência de envio para assistência. Use para-raios externo em áreas de tempestade.',
    pros: ['Manual oficial PDF, norma NBR NM IEC 60335 e regulagem de pulso', 'Desviador interno de raios de baixa intensidade'],
    cons: ['Raio real de 2,1 km (abaixo dos "30km" comerciais)', 'Reputação no Reclame Aqui sem nota calculada'],
    bestFor: 'Pequenos piquetes e propriedades com rede 127/220 V e até 4,5 km de fio.',
    avoidIf: 'Você precisa eletrificar grandes fazendas sem tomada ou cercas muito extensas.',
  },
  {
    code: '040',
    slug: 'eletrificador-solar-cerca-rural-50km-rs50',
    categorySlug: 'cerca-eletrica-rural',
    brand: 'Rei da Cerca / Simtech',
    name: 'Eletrificador Solar Cerca Rural 50 km com Bateria',
    seoTitle: 'Eletrificador Solar 50km com Bateria é Bom?',
    metaDescription: 'Análise do eletrificador solar rural 50km (RS50) com painel 10W e bateria 7Ah: alcance linear real de 2,3 km e preço de R$ 647,18.',
    price: 'R$ 647,18',
    priceNum: 647.18,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2UH88e8',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_746309-MLB118472910696_102026-F-eletrificador-solar-cerca-eletrica-rural-50km-com-bateria.webp',
    summaryAnswer: 'Kit solar pronto (painel 10 W + suporte + bateria 12 V 7 Ah) indicado para pastos e piquetes afastados sem rede elétrica, com boa insolação e até 2,3 km lineares.',
    manualUrl: null,
    manualNote: 'Não há PDF de manual público ([nao verificado]). Ficha comercial (Rei da Cerca RS50 / Simtech) informa **alcance linear real de 2.300 m** (contra "50km" no título), 2,4 J armazenados, 9.000 V, bateria 12 V 7 Ah e **6 meses de garantia** (frete de envio por conta do comprador).',
    thermometer: 'Bem avaliado no ML pela praticidade de vir completo sem precisar puxar energia elétrica. Como a bateria é de 7 Ah (porte modesto), longas semanas nubladas ou sombreadas podem derrubar a autonomia. Exige no mínimo 3 hastes de cobre no aterramento.',
    pros: ['Kit completo com painel 10 W, suporte em alumínio e bateria 12 V 7 Ah', 'Funciona de forma independente longe da tomada'],
    cons: ['Alcance linear real de 2,3 km e sem manual PDF público', 'Garantia curta (6 meses) com frete de envio pelo comprador'],
    bestFor: 'Piquetes e pastagens isoladas com boa incidência solar diária.',
    avoidIf: 'A região fica sombreada/nublada por muitos dias seguidos ou a cerca passa de 2,3 km.',
  },
  {
    code: '041',
    slug: 'eletrificador-cerca-fortek-ef400-2-2km',
    categorySlug: 'cerca-eletrica-rural',
    brand: 'Fortek',
    name: 'Eletrificador Rural Fortek EF400 2,2 km',
    seoTitle: 'Eletrificador Fortek EF400 2,2km é Bom? Análise',
    metaDescription: 'Análise do eletrificador de cerca rural Fortek EF400 2,2 km bivolt: energia real (0,41 J), garantia de 90 dias e preço de R$ 124,16.',
    price: 'R$ 124,16',
    priceNum: 124.16,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1Cv5yEw',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_641625-MLA100056418863_122025-F.webp',
    summaryAnswer: 'Indicado para pequenas áreas próximas da tomada, com cercas limpas e animais dóceis (bovinos leiteiros, cavalos), com raio de ação real de 2,2 km.',
    manualUrl: null,
    manualNote: 'Manual PDF oficial público não encontrado ([nao verificado]). Catálogos de distribuidores confirmam modelo EF400, bivolt automático, **0,52 J acumulados / 0,41 J liberados**, consumo 0,6 W, raio de ação de 2.200 m e garantia de **90 dias**.',
    thermometer: 'Poucas avaliações independentes fora do marketplace. É um aparelho básico de entrada: instale abrigado do sol/chuva, mantenha o aterramento exclusivo (nunca ligue ao neutro da rede) e mantenha a vegetação roçada sob o fio.',
    pros: ['Baixo custo e bivolt automático', 'Consumo muito baixo (0,6 W)'],
    cons: ['Garantia curta (90 dias) e sem manual PDF público', 'Baixa energia liberada (0,41 J) — exige cerca limpa'],
    bestFor: 'Cercas pequenas, bem isoladas e para animais dóceis.',
    avoidIf: 'Você busca garantia longa (>90 dias) ou manejo de animais difíceis em áreas extensas.',
  },
  {
    code: '043',
    slug: 'eletrificador-cerca-fortek-40km',
    categorySlug: 'cerca-eletrica-rural',
    brand: 'Fortek',
    name: 'Eletrificador Cerca Elétrica Fortek 40 km 127/220V',
    seoTitle: 'Eletrificador Fortek 40km é Bom? Análise e Preço',
    metaDescription: 'Análise do eletrificador Fortek 40km 127/220V: mesmo chassi eF400 com raio real de 2,2 km, 0,41 J e preço de R$ 105,00.',
    price: 'R$ 105,00',
    priceNum: 105.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2WUTag7',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_891799-MLA110886560687_042026-F.webp',
    summaryAnswer: 'Eletrificador de entrada bivolt indicado para cercas temporárias ou pequenas áreas limpas com animais dóceis. Apesar do "40km" comercial, o raio de ação real é 2,2 km.',
    manualUrl: null,
    manualNote: 'Sem manual PDF oficial público ([nao verificado]). **Achado técnico:** o anúncio identifica este equipamento como **eF400 FORTEK / Ambientude (cód. GMIL 1640/1)** — **0,52 J acumulados / 0,41 J liberados**, bivolt automático e raio de ação real de **2.200 m (2,2 km)**. Distribuidora alerta para uso em cercas temporárias em pequenas áreas.',
    thermometer: 'Preço bastante acessível para pequenos cercados residenciais ou piquetes temporários com energia próxima. Não se deixe enganar pelo "40 km" do título em condições reais de campo com solo seco ou mato.',
    pros: ['Menor preço da categoria com bivolt automático', 'Prático para cercas temporárias em pequenas áreas'],
    cons: ['Título "40km" esconde raio real de 2,2 km e apenas 0,41 J', 'Sem manual PDF público'],
    bestFor: 'Pequenos piquetes temporários e animais dóceis perto da tomada.',
    avoidIf: 'Você precisa eletrificar longas distâncias ou cercas permanentes com vegetação.',
  },
  {
    code: '045',
    slug: 'cortador-grama-trapp-lf-600rm-6-5hp',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Trapp',
    name: 'Cortador de Grama Trapp LF 600RM 6,5 HP',
    seoTitle: 'Cortador Trapp LF 600RM 6,5 HP é Bom? Análise',
    metaDescription: 'Análise do cortador a gasolina Trapp LF 600RM (6,5 HP, 4T, corte 48 cm, rodas 12"): perfil rural indicado e preço de R$ 1.999,00.',
    price: 'R$ 1.999,00',
    priceNum: 1999.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1bcwb1u',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_796648-MLA99507077216_112025-F.webp',
    summaryAnswer: 'Cortador robusto 4 tempos (6,5 HP, faixa de 48 cm, rodas traseiras grandes de 12") indicado para gramados médios a grandes em sítios e chácaras, mesmo com leve irregularidade no terreno.',
    manualUrl: null,
    manualNote: 'PDF específico não retornado nas buscas abertas ([nao verificado] — verifique no portal trapp.com.br). Título do anúncio confirma motor 4T 6,5 HP, corte 48 cm, saída lateral, 9 alturas de corte, cabo dobrável e rodas traseiras de 12". Confirme óleo 4T antes da primeira partida (normalmente enviado sem óleo).',
    thermometer: 'A linha LF 600 da Trapp é amplamente consolidada no Brasil pela facilidade de peças (lâminas, rodas, cabos) e assistência técnica nacional. Rodas traseiras de 12" facilitam empurrar em terrenos com pequenos desníveis.',
    pros: ['Marca tradicional com peças e assistência em todo o Brasil', 'Rodas traseiras de 12" e 9 alturas de corte'],
    cons: ['Sem tração motorizada — exige empurrar em aclives', 'Sem recolhedor (saída lateral)'],
    bestFor: 'Gramados médios e grandes em sítios e chácaras relativamente planos.',
    avoidIf: 'Você tem terreno íngreme grande e quer tração nas rodas ou recolhedor acoplado.',
  },
  {
    code: '046',
    slug: 'cortador-grama-toyama-tlm560trmse-75xp',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Toyama',
    name: 'Cortador Toyama TLM560TRMSE-75XP 7,5 HP',
    seoTitle: 'Cortador Toyama TLM560TRMSE-75XP é Bom? Análise',
    metaDescription: 'Análise do cortador Toyama 7,5 HP TLM560TRMSE-75XP com tração e partida elétrica: suporte de manual e preço de R$ 3.315,00.',
    price: 'R$ 3.315,00',
    priceNum: 3315.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2aBzyPQ',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_643902-MLA96866613037_102025-F.webp',
    summaryAnswer: 'Equipamento 4T de alta potência (7,5 HP) com tração própria e partida elétrica, feito para quem tem grandes gramados em chácaras e quer reduzir drasticamente o esforço físico.',
    manualUrl: 'https://www.manualslib.com/products/Toyama-Tlm560trms-75xp-13622342.html',
    manualNote: '**Manual da família TLM560TRMS-75XP localizado (ManualsLib).** Anúncio confirma motor 7,5 HP, tração e partida elétrica (versão E). Confirme no recebimento se o carregador da bateria acompanha e abasteça o óleo 4T antes de ligar.',
    thermometer: 'A combinação de tração + partida elétrica elimina o cansaço de empurrar e puxar corda em áreas maiores. Como possui bateria de partida e sistema de tração, exige manutenção preventiva anual um pouco maior do que modelos de empurrar.',
    pros: ['7,5 HP com tração nas rodas e partida elétrica', 'Ótimo ganho de produtividade em gramados grandes'],
    cons: ['Preço bem acima de cortadores de empurrar simples', 'Exige cuidado básico com bateria de partida e cabo de tração'],
    bestFor: 'Chácaras e sítios com gramado extenso e interesse em conforto operacional.',
    avoidIf: 'Seu jardim é pequeno e não justifica o custo nem o espaço de guarda.',
  },
  {
    code: '047',
    slug: 'cortador-grama-tekna-t430g40r-4hp',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Tekna',
    name: 'Cortador de Grama Tekna T430G40R 4 HP com Recolhedor',
    seoTitle: 'Cortador de Grama Tekna T430G40R é Bom? Análise',
    metaDescription: 'Análise do cortador a gasolina Tekna T430G40R 4 HP: área indicada, ficha conferida, elogios, reclamações e referência atualizada no ML.',
    price: 'R$ 1.328,40',
    priceNum: 1328.4,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2Ft4yrf',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_693449-MLA106144095298_022026-F.webp',
    summaryAnswer: 'Opção compacta a gasolina (4 HP 4T) já com recolhedor traseiro, ideal para jardins residenciais e pequenas chácaras que preferem acabamento limpo sem precisar rastelar aparas.',
    manualUrl: 'https://teknapower.com.br/categoria-produto/jardim/cortador-de-grama/',
    manualNote: '**Categoria oficial Tekna localizada.** O modelo T430G40R traz motor 4 HP 4T e cesto recolhedor. Confirme no manual físico o nível de óleo 4T e a capacidade exata do recolhedor antes do primeiro corte.',
    thermometer: 'O grande atrativo é o preço de entrada para um cortador a gasolina 4T com recolhedor, dispensando extensão elétrica. Para áreas muito amplas ou grama muito alta/úmida, o recolhedor enche rápido e exige esvaziamento frequente.',
    pros: ['Menor preço entre os cortadores a gasolina da lista', 'Acompanha recolhedor para acabamento limpo'],
    cons: ['Motor 4 HP e faixa menor não são feitos para áreas enormes', 'Sem tração motorizada'],
    bestFor: 'Jardins residenciais e pequenas chácaras que querem liberdade sem cabo elétrico.',
    avoidIf: 'Você tem gramados acima de 1.500 m² ou grama muito alta.',
  },
  {
    code: '048',
    slug: 'cortador-grama-trapp-lf600g-6-5cv-196cc',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Trapp',
    name: 'Cortador de Grama Trapp LF600G 6,5 CV 196cc',
    seoTitle: 'Cortador Trapp LF600G 6,5 CV é Bom? Análise',
    metaDescription: 'Análise do cortador a gasolina Trapp LF600G (6,5 CV, 196cc, 4T): robustez, manutenção e preço de R$ 1.841,00.',
    price: 'R$ 1.841,00',
    priceNum: 1841.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/214CzCC',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_916845-MLA99939892711_112025-F.webp',
    summaryAnswer: 'Equipamento clássico 4T de 196cc (6,5 CV) muito durável e fácil de manter em chácaras e sítios de porte médio, com forte oferta de peças de reposição no Brasil.',
    manualUrl: null,
    manualNote: 'Manual PDF específico não retornado nas buscas ([nao verificado] — consulte trapp.com.br). Título do anúncio confirma motor 4 tempos 196cc de 6,5 CV. Checar óleo 4T e aperto da lâmina antes do uso.',
    thermometer: 'A linha LF600G da Trapp tem excelente histórico de revenda e facilidade de manutenção em qualquer oficina de jardinagem. Não tem tração nem recolhedor — foco total em simplicidade mecânica e força.',
    pros: ['Motor 196cc forte e mecânica simples de manter', 'Fácil reposição de peças Trapp em todo o país'],
    cons: ['Sem tração motorizada', 'Sem cesto recolhedor'],
    bestFor: 'Chácaras e gramados médios onde se valoriza durabilidade e manutenção simples.',
    avoidIf: 'Você precisa de recolhedor ou partida elétrica.',
  },
  {
    code: '049',
    slug: 'cortador-grama-vonder-mgv226t-22pol-6-5hp',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Vonder',
    name: 'Cortador de Grama Vonder 22" 6,5 HP Tracionado (MGV 226T)',
    seoTitle: 'Cortador Vonder 22" 6,5 HP é Bom? Análise e Manual',
    metaDescription: 'Análise do cortador tracionado Vonder MGV 226T (22", 6,5 HP, 196cc) com manual oficial PDF, inclinação máx. 20° e preço de R$ 2.146,05.',
    price: 'R$ 2.146,05',
    priceNum: 2146.05,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1v5g25H',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_988328-MLA120076140880_112026-F.webp',
    summaryAnswer: 'Cortador largo (22") com tração nas duas rodas traseiras, ideal para gramados grandes em sítios e chácaras onde empurrar cansaria rápido.',
    manualUrl: 'https://www.vonder.com.br/estatico/vonder/documentos/6818020065/Manual%20de%20Instru%C3%A7%C3%B5es.pdf',
    manualNote: '**Manual oficial em PDF encontrado.** Confirma **MGV 226T**, 196 cm³, 22", **tração nas 2 rodas traseiras**, rodas rolamentadas (8" / 12"), 6 alturas (25 a 75 mm), **inclinação máx. 20°**, 98 dB(A) e alerta: **não acompanha óleo nem combustível**.',
    thermometer: 'A tração traseira aliada às rodas rolamentadas e à largura de 22" acelera bastante o corte em terrenos amplos. Respeite o limite máximo de 20° de inclinação no manual para evitar falha de lubrificação do motor 4T.',
    pros: ['Manual oficial PDF, tração traseira e rodas rolamentadas', '6 posições de corte (25–75 mm) e faixa ampla de 22"'],
    cons: ['Não acompanha óleo nem combustível na caixa', 'Limite máximo de inclinação de 20°'],
    bestFor: 'Grandes gramados planos ou suavemente inclinados em sítios e chácaras.',
    avoidIf: 'O terreno tem barrancos acima de 20° ou é muito pequeno e cheio de obstáculos estreitos.',
  },
  {
    code: '050',
    slug: 'trator-cortador-grama-tekna-107cm-17hp',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Tekna',
    name: 'Trator Cortador de Grama Tekna 107 cm 17 HP',
    seoTitle: 'Trator Cortador Tekna 107cm 17 HP é Bom? Análise',
    metaDescription: 'Análise do trator cortador dirigível Tekna TCG42-17M (deck 42"/107cm, 17 HP): área indicada até 8.000 m² e preço de R$ 8.999,99.',
    price: 'R$ 8.999,99',
    priceNum: 8999.99,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/31LtVCF',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_729918-MLA99853066101_112025-F.webp',
    summaryAnswer: 'Feito para áreas amplas de até 8.000 m² (chácaras grandes, campos e fazendas), unindo deck de 42" (107 cm), motor de 17 HP e operação dirigível sentada com conforto.',
    manualUrl: 'https://teknapower.com.br/product/cortador-de-grama-dirigivel-tcg42-17m/',
    manualNote: '**Página oficial Tekna encontrada (TCG42-17M, cód. 2711001).** Confirma recomendação para terrenos de **até 8.000 m²**, deck de **42" (107 cm)** com 2 rodas antiescalpo, autonomia de até 1,5 h contínua, banco com trilho e escapamento inferior longe das mãos.',
    thermometer: 'Resolve em poucas horas o que levaria um dia inteiro com cortador de empurrar. Antes de comprar, meça largura de portões (>110 cm), garagem coberta e confirme assistência Tekna próxima para revisão periódica de correias e lâminas.',
    pros: ['Cobertura rápida para até 8.000 m² com deck de 107 cm', '2 rodas antiescalpo e escapamento protegido'],
    cons: ['Exige espaço coberto, portões largos e manutenção de correias/lâminas', 'Investimento elevado para áreas pequenas'],
    bestFor: 'Grandes chácaras, fazendas, sítios amplos e campos esportivos.',
    avoidIf: 'Seu gramado é menor que ~2.000 m² ou tem muitos obstáculos apertados.',
  },
  {
    code: '051',
    slug: 'pulverizador-kawashima-pem-p20-20l',
    categorySlug: 'pulverizadores-rurais',
    brand: 'Kawashima',
    name: 'Pulverizador Costal Kawashima PEM-P20 20L Elétrico e Manual',
    h1Title: 'Pulverizador Costal Kawashima PEM-P20 20L é Bom? Análise Completa',
    seoTitle: 'Pulverizador Kawashima PEM-P20 20L é Bom? Análise',
    metaDescription: 'Análise do pulverizador costal 2 em 1 Kawashima PEM-P20 20L com 5 bicos: ficha técnica, confronto de dados e preço de R$ 283,00.',
    price: 'R$ 283,00',
    priceNum: 283.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2R3hjMz',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_773052-MLA99500030184_112025-F.webp',
    summaryAnswer: 'Indicado para hortas, estufas, pomares e sítios pequenos a médios que buscam pulverização elétrica contínua de 20 L com acionamento manual de reserva caso a bateria acabe. Acompanha 5 bicos, monitor de tensão em tempo real e regulador de rotação da bomba.',
    manualUrl: 'https://ccmdobrasil.com.br/produto/8210040',
    extraManualUrl: 'https://kawashima.com.br/downloads/manuais',
    extraManualLabel: 'Portal de downloads de folhetos/manuais Kawashima ↗',
    manualNote: 'Página oficial do fabricante/importador localizada (CCM do Brasil, Cód. 8210040) e folheto disponível em `kawashima.com.br/downloads/manuais` (PDF completo de instruções: não verificado em link direto). Confronto de dados encontrados entre anúncios e revendas oficiais: pressão de trabalho de **1,5 a 4 bar** na maioria das fichas (um anúncio paralelo lista 5 bar); haste telescópica varia entre **30–90 cm e 50–100 cm** conforme lote/descrição; autonomia da bateria 12V citada entre 4–8 h até 10 h dependendo do bico e rotação; garantia informada como **3 meses** em anúncios do Mercado Livre e **6 meses** em revendas oficiais Kawashima.',
    thermometer: 'Nas avaliações públicas do catálogo do Mercado Livre, compradores elogiam a praticidade do sistema 2 em 1 (elétrico + manual), o monitor de tensão da bateria, o regulador de rotação e um detalhe construtivo bastante citado: as canaletas ao redor do tanque ajudam a evitar que líquido derramado escorra pelas costas do operador. Como pontos de atenção práticos: tanque de 20 L cheio ultrapassa 26 kg nas costas (peso líquido de 6,33 kg), a bateria deve ser recarregada periodicamente mesmo sem uso para não perder vida útil e é essencial confirmar o prazo exato de garantia na nota fiscal. Não há reclamações nominais expressivas indexadas especificamente para o código PEM-P20 fora das páginas de venda.',
    pros: [
      'Sistema 2 em 1 (elétrico a bateria 12V + acionamento manual de reserva)',
      'Monitor de tensão da bateria e regulador de rotação da bomba',
      'Acompanha 5 bicos (cônico de latão, espelho, cônico duplo, leque e chuveirinho)',
      'Lança telescópica em inox, triplo sistema de filtragem e canaleta protetora',
    ],
    cons: [
      'Divergência entre fontes sobre garantia (3 meses no ML vs 6 meses em revendas)',
      'Variação nas fichas quanto ao alcance da haste (30–90 cm vs 50–100 cm) e pressão (4 vs 5 bar)',
      'Tanque de 20 L cheio fica pesado para longas jornadas a pé',
    ],
    bestFor: 'Proprietários de sítios, chácaras, hortas, estufas e pomares que querem reduzir o esforço no braço sem ficar parados se a bateria descarregar.',
    avoidIf: 'Você não pode carregar mais de 26 kg nas costas ou precisa de PDF completo de manual técnico certificado antes da compra.',
    specs: [
      { label: 'Marca / Modelo / Cód.', value: 'Kawashima / PEM-P20 (CCM do Brasil: 8210040)' },
      { label: 'Sistema de operação', value: '2 em 1 — Elétrico (bateria 12V recarregável) e Manual' },
      { label: 'Capacidade do tanque', value: '20 litros' },
      { label: 'Tipo de bomba', value: 'Diafragma, com regulador de rotação' },
      { label: 'Pressão de trabalho', value: '1,5 a 4 bar (anúncio paralelo cita até 5 bar — confirmar na etiqueta)' },
      { label: 'Vazão máxima', value: '2,9 L/min' },
      { label: 'Carregador / Fonte', value: 'Bivolt (127/220V)' },
      { label: 'Bicos inclusos (5)', value: 'Cônico de latão, espelho, cônico duplo, leque e chuveirinho' },
      { label: 'Lança / Haste', value: 'Telescópica em aço inox (30–90 cm ou 50–100 cm conforme fonte)' },
      { label: 'Dimensões', value: '400 × 200 × 530 mm' },
      { label: 'Peso líquido / bruto', value: '6,33 kg (6,83 kg embalado; alguns anúncios arredondam para 7 kg)' },
      { label: 'Itens inclusos', value: 'Fonte bivolt, copo medidor, 5 bicos e 2 manípulos (gatilho e válvula)' },
      { label: 'Garantia declarada', value: '3 meses (anúncio ML) / 6 meses (revendas Kawashima) — confirmar na NF' },
    ],
    customFaqs: [
      {
        question: 'O Kawashima PEM-P20 funciona se a bateria acabar?',
        answer: 'Sim. Por ser um equipamento 2 em 1, permite alternar para o acionamento manual por alavanca caso a carga da bateria 12V termine durante o trabalho.',
      },
      {
        question: 'Quais são os 5 bicos inclusos no PEM-P20?',
        answer: 'Cônico de latão (penetração em folhagem densa), leque (herbicidas com jato dirigido), cônico duplo (área maior), espelho (gotas maiores) e chuveirinho (cobertura total/adubo foliar).',
      },
      {
        question: 'O carregador do Kawashima PEM-P20 é bivolt?',
        answer: 'Sim, o kit acompanha fonte transformadora bivolt (127/220V).',
      },
      {
        question: 'Quanto pesa o Kawashima PEM-P20?',
        answer: 'Vazio, o peso líquido declarado é de 6,33 kg (com o tanque de 20 L cheio de água/calda, ultrapassa 26 kg nas costas).',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '053',
    slug: 'arame-farpado-morlan-nelore-500m',
    categorySlug: 'cercamento-rural',
    brand: 'Morlan',
    name: 'Arame Farpado Morlan Nelore 500m Classe 250 kgf',
    h1Title: 'Arame Farpado Morlan Nelore 500m é Bom? Análise Completa',
    seoTitle: 'Arame Farpado Morlan Nelore 500m é Bom? Análise',
    metaDescription: 'Análise do arame farpado Morlan Nelore 500m (250 kgf, ABNT NBR 6317): ficha oficial, divergências de anúncio e preço de R$ 282,79.',
    price: 'R$ 282,79',
    priceNum: 282.79,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2MBmvZ9',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_970933-MLB115444535774_082026-F-arame-farpado-nelore-fio-16-152mm-250kgf-500m.webp',
    summaryAnswer: 'Indicado para cercas rurais convencionais e contenção de animais de grande porte em propriedades de interior, inclusive em terrenos acidentados e com curvas. O rolo de 500 m em torção alternada reduz emendas em divisas longas, mas nunca deve ser eletrificado.',
    manualUrl: 'https://morlan.com.br/wp-content/uploads/2025/09/Catalogo-linha-agropecuaria-morlan.pdf',
    extraManualUrl: 'https://morlan.com.br/produtos/arame-farpado-nelore/',
    extraManualLabel: 'Página oficial Morlan — Arame Farpado Nelore ↗',
    manualNote: 'Página oficial da fabricante localizada (`morlan.com.br/produtos/arame-farpado-nelore/`) e Catálogo Linha Agropecuária em PDF disponível (manual de instalação específico: não verificado em PDF isolado). Confronto direto entre ficha oficial da Morlan e anúncios do Mercado Livre: (1) **Bitola do fio** — o título do anúncio/planilha cita "Fio 16 1,52mm", mas a especificação oficial da Morlan informa **1,60 mm**; (2) **Galvanização** — alguns anúncios do Mercado Livre alegam "tripla camada de galvanização", enquanto a ficha oficial da Morlan declara **Camada de Zinco: Leve** para o Nelore padrão (a camada pesada é exclusiva da linha ZN3); (3) **Preço** — **R$ 282,79 em 20/12/2026** está abaixo da faixa comum encontrada em revendas e outros anúncios de catálogo (R$ 319,00 a R$ 450,49), exigindo conferir se o rolo entregue tem 500 m e embalagem original Morlan.',
    thermometer: 'Nas avaliações públicas de catálogos do Mercado Livre para o Morlan Nelore 500 m, compradores destacam a resistência, a maleabilidade na hora de esticar em terrenos com desnível e a qualidade da embalagem com alças anatômicas. No Reclame Aqui, a Morlan não possui reputação definida (apenas 4 reclamações ativas no histórico recente, ligadas a atraso de entrega ou telas, sem foco no arame farpado Nelore). Pontos de atenção práticos antes de comprar: vendedores no Mercado Livre alertam para adquirir apenas 1 rolo por pedido devido ao peso (cerca de 20 kg); em regiões litorâneas, alagadiças ou sujeitas a chuvas ácidas, a camada leve de zinco reduz a vida útil; e jamais conecte arame farpado a eletrificadores de cerca elétrica.',
    pros: [
      'Torção alternada conforme ABNT NBR 6317: cerca mais estirada e menor peso por metro',
      'Farpas firmes a cada 125 mm (5") que travam nos pontos de inversão da torção',
      'Rolo contínuo de 500 m reduz emendas em divisas longas e piquetes',
      'Alças anatômicas e invólucro de proteção facilitam transporte e armazenagem',
    ],
    cons: [
      'Camada de zinco leve: menor proteção em litoral, várzeas ou regiões de chuva ácida',
      'Divergência em anúncios sobre diâmetro (1,52 mm vs 1,60 mm oficial) e galvanização ("tripla camada" vs leve)',
      'Peso elevado (~20 kg por rolo) limita compras a 1 unidade por frete em muitos anúncios',
    ],
    bestFor: 'Produtores e sítios em regiões secas ou de clima interno que precisam cercar divisas longas ou terrenos acidentados para bovinos e animais de grande porte.',
    avoidIf: 'A propriedade fica perto do litoral, em área alagadiça, precisa de cerca eletrificada (use arame liso galvanizado ou fio eletroplástico) ou faz apenas pequenos reparos.',
    specs: [
      { label: 'Marca / Modelo', value: 'Morlan / Arame Farpado Nelore' },
      { label: 'Comprimento mínimo do rolo', value: '500 m (linha também fabricada em 250 m e 100 m)' },
      { label: 'Carga mínima de ruptura', value: 'Classe 250 (250 kgf)' },
      { label: 'Diâmetro do arame (oficial)', value: '1,60 mm (planilha/anúncio cita 1,52 mm — divergência de 0,08 mm)' },
      { label: 'Espaçamento entre farpas', value: '125 mm (5" / 12,5 cm)' },
      { label: 'Tipo de torção', value: 'Alternada (dois fios em sentidos horário e anti-horário)' },
      { label: 'Camada de zinco (oficial)', value: 'Leve (anúncios paralelos citam "tripla camada" — não procede no modelo padrão)' },
      { label: 'Norma técnica', value: 'ABNT NBR 6317' },
      { label: 'Peso aproximado do rolo', value: '20 kg (declarado em anúncio de revenda no Mercado Livre; não listado na tabela web da Morlan)' },
      { label: 'Embalagem', value: 'Alças anatômicas com invólucro especial de proteção' },
      { label: 'Garantia / validade', value: 'Não verificado em fonte pública oficial' },
    ],
    safetyAlerts: [
      {
        title: 'Segurança — nunca eletrifique arame farpado',
        text: 'As farpas aumentam o risco de ferimentos graves e enroscamento de animais e pessoas. Para cercas elétricas, utilize fio eletroplástico ou arame liso galvanizado próprio.',
      },
      {
        title: 'EPI obrigatório na instalação',
        text: 'A própria Morlan recomenda instalação por profissionais qualificados com uso de luvas de raspa e óculos de proteção.',
      },
      {
        title: 'Confronto de especificações (Morlan Oficial vs Anúncio)',
        text: 'O título cadastrado indica `1,52mm`, mas a ficha oficial da Morlan registra **1,60 mm**; anúncios chegam a citar `"tripla camada de galvanização"`, enquanto a fabricante classifica o Nelore padrão como **Camada de Zinco: Leve** (camada pesada pertence à linha ZN3).',
      },
    ],
    customFaqs: [
      {
        question: 'Qual é o diâmetro real do Arame Farpado Morlan Nelore?',
        answer: 'Segundo a especificação oficial da Morlan, o diâmetro é de 1,60 mm com carga mínima de ruptura Classe 250 (250 kgf) e norma ABNT NBR 6317, embora alguns anúncios listem 1,52 mm no título.',
      },
      {
        question: 'O Morlan Nelore 500m serve para regiões litorâneas ou muito úmidas?',
        answer: 'Não é o mais indicado. A fabricante classifica o Nelore padrão com camada leve de zinco e recomenda arames de camada pesada (como a linha ZN3) para áreas litorâneas, alagadiças ou com chuva ácida.',
      },
      {
        question: 'Posso eletrificar o arame farpado Morlan Nelore?',
        answer: 'Nunca. Arame farpado não deve receber carga de eletrificador; para cerca elétrica, utilize arame liso galvanizado específico ou fio eletroplástico.',
      },
      {
        question: 'Vale comprar mais de um rolo de 500m no mesmo pedido?',
        answer: 'Vários vendedores no Mercado Livre pedem para comprar apenas 1 unidade por compra por causa do peso aproximado de 20 kg por rolo, o que ajuda a evitar bloqueio ou avaria no frete.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '054',
    slug: 'tela-campeira-insul-50m-1-20m',
    categorySlug: 'cercamento-rural',
    brand: 'Insul',
    name: 'Tela Campeira Insul 50m × 1,20m para Ovinos e Caprinos',
    h1Title: 'Tela Campeira Insul 50m × 1,20m é Boa? Análise Completa',
    seoTitle: 'Tela Campeira Insul 50m x 1,20m é Boa? Análise',
    metaDescription: 'Análise da tela campeira Insul 50m x 1,20m (aço 650 kgf, fio 2,50 mm) para ovinos e caprinos: ficha oficial, avaliações e R$ 649,99.',
    price: 'R$ 649,99',
    priceNum: 649.99,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/1txEJvz',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_982197-MLA113037883410_072026-F.webp',
    summaryAnswer: 'Indicada para sitiantes e criadores de ovinos, caprinos, bovinos e suínos que precisam fechar pastos ou proteger lavouras com cerca pronta de 1,20 m de altura sem fios-guias extras. Fabricada pela Insul com arame Gerdau galvanizado a fogo e nó em X forjado, acompanha declives de até 50°.',
    manualUrl: 'https://www.casadascercas.com.br/tela-campeira-insul',
    extraManualUrl: 'https://www.telasinsul.com.br/catalogo',
    extraManualLabel: 'Catálogo oficial Insul — Arames e Telas ↗',
    manualNote: 'Catálogo oficial localizado em `telasinsul.com.br/catalogo` e página técnica de fábrica em `casadascercas.com.br/tela-campeira-insul` (mesmo CNPJ 08.325.039/0001-90 da Insul Arames e Telas). Manual em PDF isolado: não verificado. Confronto entre ficha da fábrica e anúncio no Mercado Livre: (1) **Bitola do fio** — a versão atual lista **2,50 mm** em todos os fios (aço 650 kgf), mas lotes e variações antigas citam **2,30 mm** nas extremidades e **2,10 mm** na malha, então vale confirmar o lote no rótulo ao receber; (2) **Espaçamento entre mourões sem trama** — a loja de fábrica recomenda de **5 a 7 m**, enquanto o anúncio do ML indica de **6 a 8 m** (ambas concordam em 8–10 m usando 1 trama no vão); (3) **Significado de "12x" no título do anúncio** — não detalhado na ficha técnica textual (não verificado); (4) **Preço** — **R$ 649,99 em 20/12/2026** está alinhado ao catálogo do ML (referência encontrada: R$ 669,99).',
    thermometer: 'No catálogo oficial da Insul no Mercado Livre, compradores elogiam a resistência do aço galvanizado, o acabamento do nó em X, a praticidade de instalação em terrenos com desnível e o custo-benefício em relação a cercas tradicionais com vários fios. O único ponto negativo recorrente nos comentários e no Reclame Aqui é logística/entrega: a loja de fábrica Casa das Cercas (CNPJ 08.325.039/0001-90) possui reputação Ótima no Reclame Aqui (8,2/10 e 90,9% de solução nos últimos 6 meses), porém 74,31% das reclamações (88 de 120) são por atraso na entrega — sinal importante para planejar a compra com folga e acompanhar o rastreio pela Compra Garantida do Mercado Livre. Também considere o peso do rolo (28,84 kg) e a necessidade de catracas (não inclusas) para tensionar corretamente.',
    pros: [
      'Aço reforçado de 650 kgf com arame Gerdau galvanizado a fogo (fio 2,50 mm)',
      'Malha progressiva (10×30 cm na base e 20×30 cm no topo) retém filhotes e barra invasores',
      'Nó em X forjado (Stiff Stay) acompanha terrenos inclinados sem fios-guias extras',
      'Permite maior espaçamento entre mourões (8 a 10 m com 1 trama no vão)',
    ],
    cons: [
      'Atrasos de entrega concentram 74,31% das queixas da loja de fábrica no Reclame Aqui',
      'Peso de 28,84 kg exige cuidado no transporte e duas pessoas para desenrolar com facilidade',
      'Catracas e grampos não acompanham o rolo e precisam ser comprados à parte',
    ],
    bestFor: 'Propriedades rurais que criam ovinos, caprinos, bovinos ou suínos — ou querem barrar capivaras e javalis em lavouras — inclusive em áreas com relevo irregular.',
    avoidIf: 'Você precisa da cerca com urgência máxima (risco de atraso logístico em carga pesada) ou busca apenas tela fina para aves e pequenos viveiros.',
    specs: [
      { label: 'Fabricante / Loja oficial', value: 'Insul Arames e Telas (CNPJ 08.325.039/0001-90 — mesma titular da Casa das Cercas)' },
      { label: 'Tipo de tela', value: 'Cerca pronta de aço com nó em X forjado (Stiff Stay / estilo Nova Zelândia)' },
      { label: 'Dimensões do rolo', value: '50 m de comprimento × 1,20 m de altura (diâmetro ~28 cm)' },
      { label: 'Material / Resistência', value: 'Arame Gerdau galvanizado a fogo, aço reforçado 650 kgf' },
      { label: 'Espessura dos fios (versão atual)', value: '2,50 mm em todos os fios (lotes antigos citam 2,30/2,10 mm — confirmar na etiqueta)' },
      { label: 'Malha progressiva', value: '10 × 30 cm na base e 20 × 30 cm no topo' },
      { label: 'Peso aproximado do rolo', value: '28,84 kg (tabela oficial Casa das Cercas / Insul)' },
      { label: 'Espaçamento entre mourões', value: '5–7 m (fábrica) ou 6–8 m (anúncio ML) sem tramas; 8–10 m com 1 trama no vão' },
      { label: 'Tensionamento recomendado', value: 'Catraca micro (até 100 m) ou T7 (até 200 m) — não necessita fios-guias' },
      { label: 'Declives aceitos', value: 'Até 50°' },
      { label: 'Contagem de fios (12x no título)', value: 'Não verificado na ficha textual do anúncio' },
      { label: 'Garantia declarada', value: '3 meses de garantia de fábrica (anúncio oficial no Mercado Livre)' },
    ],
    customFaqs: [
      {
        question: 'A Tela Campeira Insul precisa de fios-guias ou tramas para instalar?',
        answer: 'Não necessita de fios-guias extras. Em vãos de 5 a 7 m (até 8 m conforme anúncio), dispensa tramas; com 1 trama no meio do vão, permite espaçar os mourões de 8 a 10 m.',
      },
      {
        question: 'Qual o peso do rolo de 50m × 1,20m da Tela Campeira Insul?',
        answer: 'Conforme a tabela oficial da fabricante/loja de fábrica, o rolo de 50 m com 1,20 m de altura pesa aproximadamente 28,84 kg.',
      },
      {
        question: 'Ela serve para conter javalis, javaporcos e capivaras além de ovinos e caprinos?',
        answer: 'Sim. A malha progressiva mais fechada na base (10 × 30 cm) e os fios de aço de 650 kgf são indicados pela fabricante também para contenção de bovinos, suínos e proteção de lavouras contra invasores.',
      },
      {
        question: 'A empresa Insul / Casa das Cercas é confiável?',
        answer: 'A Casa das Cercas (mesmo CNPJ da Insul, 08.325.039/0001-90) mantém reputação Ótima no Reclame Aqui (8,2/10 nos últimos 6 meses e 90,9% de solução). O principal alerta é logístico: 74,31% das reclamações relatam atraso na entrega, então vale comprar com margem de prazo.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '056',
    slug: 'triturador-galhos-trapp-tr-200-1-5cv',
    categorySlug: 'trituradores-e-compostagem',
    brand: 'Trapp',
    name: 'Triturador de Galhos Trapp TR-200 1,5CV Elétrico',
    h1Title: 'Triturador de Galhos Trapp TR-200 1,5CV é Bom? Análise Completa',
    seoTitle: 'Triturador Trapp TR-200 1,5CV é Bom? Análise',
    metaDescription: 'Análise do triturador elétrico Trapp TR-200 1,5CV (galhos até 2,54 cm): ficha oficial, erros do anúncio e preço de R$ 2.139,00.',
    price: 'R$ 2.139,00',
    priceNum: 2139.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/31FRkbh',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_842831-MLA124442372933_122026-F.webp',
    summaryAnswer: 'Indicado para chácaras, hortas, condomínios e sítios com tomada 20 A que geram podas frequentes de galhos finos (até Ø 2,54 cm / 1"), folhas e restos vegetais para compostagem. Não serve para galhos grossos nem materiais fibrosos como folha de coqueiro ou bambu.',
    manualUrl: 'https://www.trapp.com.br/produto/tr-200/',
    manualNote: 'Página oficial da fabricante localizada (`trapp.com.br/produto/tr-200/`); manual em PDF isolado específico do TR-200: não verificado. Confronto direto entre ficha oficial Trapp e o anúncio no Mercado Livre (MLB24661300): (1) **Peso e dimensões** — o anúncio do ML informa **45 kg** e **177,8 × 152,4 × 101,6 cm** (provável erro de conversão automática no catálogo), enquanto a ficha oficial da Trapp registra entre **31,36 e 33,74 kg** (revendas listam ~141 × 47 × 63 cm); (2) **Garantia** — o anúncio do ML exibe apenas **3 meses** de garantia de fábrica, mas a Trapp declara **12 meses** (3 meses legais + 9 meses especiais mediante NF); (3) **Potência e versão** — 1,5 cv refere-se à rede brasileira de 60 Hz (3.600 rpm); existe também versão trifásica 220/380V, portanto confira a voltagem e a chave seletora antes de comprar; (4) **Preço** — **R$ 2.139,00 em 20/12/2026** está abaixo da faixa encontrada em outras revendas (R$ 2.224,60 a R$ 2.642,00).',
    thermometer: 'Nos catálogos do Mercado Livre, compradores elogiam a eficiência do TR-200 para transformar folhas e aparas de jardim em adubo orgânico e a construção robusta com pintura anticorrosiva. No uso real, os principais cuidados apontados por usuários e revendas são: jamais colocar materiais fibrosos (folha de coqueiro, palmeira, bambu) ou duros (pedras, metais, plásticos), pois embucham e danificam as lâminas; usar tomada de 3 pinos 20 A e conferir a chave seletora 127/220V antes de ligar; e utilizar protetor auricular (ruído declarado de 93 dB em ficha de varejista). No Reclame Aqui há relato específico de trepidação associada à lâmina inferior do TR-200 e crítica pontual ao atendimento pós-venda da marca, reforçando a importância de inspecionar o aperto das lâminas na manutenção periódica.',
    pros: [
      'Motor elétrico 1,5 cv (60 Hz / 3.600 rpm) com chave interruptora de isolação total',
      'Funil removível com trava de segurança e bocal lateral para galhos até Ø 2,54 cm (1")',
      'Tratamento anticorrosivo com pintura a pó polimerizada em estufa a 220 °C',
      'Garantia oficial Trapp de 12 meses (3 legal + 9 especial) e rede nacional de assistência',
    ],
    cons: [
      'Não tritura materiais fibrosos (folha de coqueiro, palmeira, bambu) nem galhos acima de 1"',
      'Exige tomada de 20 A e cuidados de segurança contra ruído (93 dB declarados em revenda)',
      'Anúncio do ML contém erro grave de peso/dimensões (45 kg vs 31,36–33,74 kg reais) e exibe só 3 meses de garantia',
    ],
    bestFor: 'Sítios, chácaras, hortas e condomínios com acesso a rede elétrica 20 A que querem transformar podas leves e restos de horta em composto orgânico.',
    avoidIf: 'Sua propriedade tem grande volume de galhos acima de 2,54 cm, folhas fibrosas (palmeiras, coqueiros, bambu) ou não possui energia elétrica perto da área de poda.',
    specs: [
      { label: 'Marca / Modelo', value: 'Trapp / TR-200' },
      { label: 'Motor / Potência', value: 'Elétrico — 1,5 cv em 60 Hz (1,25 cv é apenas versão 50 Hz para exportação)' },
      { label: 'Rotação', value: '3.600 rpm (60 Hz)' },
      { label: 'Tensão / Rede', value: 'Monofásico 127 ou 220 V (existe versão trifásica 220/380 V — confirmar na compra)' },
      { label: 'Tomada indicada (revendas)', value: '3 pinos, 20 A (com chave seletora 127/220 V em versões monofásicas bivolt)' },
      { label: 'Diâmetro máximo de galhos', value: 'Ø 2,54 cm (1 polegada)' },
      { label: 'Sistema de segurança', value: 'Funil removível com trava + chave interruptora de isolação total (bipolar/tripolar)' },
      { label: 'Acabamento', value: 'Tratamento anticorrosivo e pintura a pó de poliéster em estufa a 220 °C' },
      { label: 'Peso líquido oficial (Trapp)', value: '31,36 kg a 33,74 kg (anúncio ML informa erroneamente 45 kg)' },
      { label: 'Dimensões (revenda)', value: '141 × 47 × 63 cm (anúncio ML lista erroneamente 177,8 × 152,4 × 101,6 cm)' },
      { label: 'Nível de ruído (revenda)', value: '93 dB (use protetor auricular)' },
      { label: 'Garantia oficial Trapp', value: '12 meses (3 meses legais + 9 meses especiais)' },
    ],
    customFaqs: [
      {
        question: 'Qual a espessura máxima de galho que o Trapp TR-200 tritura?',
        answer: 'Segundo a ficha oficial da Trapp, o bocal lateral aceita galhos de até Ø 2,54 cm (1 polegada).',
      },
      {
        question: 'O Trapp TR-200 tritura folhas de coqueiro, palmeira ou bambu?',
        answer: 'Não. Materiais muito fibrosos ou duros (como palmeiras, coqueiros, bambu, pedras, plásticos e metais) não devem ser inseridos, pois embucham ou danificam o sistema de lâminas.',
      },
      {
        question: 'Quanto pesa o TR-200 de verdade?',
        answer: 'Embora alguns anúncios no Mercado Livre exibam 45 kg por erro de cadastro, a ficha oficial da Trapp registra peso líquido entre 31,36 kg e 33,74 kg conforme a versão do motor.',
      },
      {
        question: 'Qual é a garantia oficial do Trapp TR-200?',
        answer: 'A Trapp oferece 12 meses de garantia (3 meses de garantia legal + 9 meses de garantia especial da fábrica), mesmo quando o anúncio do marketplace exibe apenas 3 meses por padrão.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '058',
    slug: 'rocadeira-vulcan-vr520hb-52cc',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Vulcan Trent',
    name: 'Roçadeira Lateral a Gasolina Vulcan Trent VR520HB 52cc 2,5 HP (Kit c/ Óleo 2T, Faca e Luvas)',
    h1Title: 'Roçadeira Vulcan Trent VR520HB 52cc é Boa? Análise Completa',
    seoTitle: 'Roçadeira Vulcan VR520HB 52cc é Boa? Análise',
    metaDescription: 'Análise da roçadeira Vulcan VR520HB 52cc 2,5 HP (haste bipartida): ficha técnica, mistura 25:1, kit do anúncio e R$ 788,00.',
    price: 'R$ 788,00',
    priceNum: 788.0,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/2QfHcCW',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_617168-MLB117376630786_102026-F.webp',
    summaryAnswer: 'Indicada para sítios, chácaras e terrenos com mato alto ou capim fechado que precisam de motor 52 cc forte e facilidade de transporte no porta-malas graças à haste bipartida. Esta oferta já sai como kit com óleo 2T, faca duas pontas e luvas, mas exige mistura exata 25:1 (40 ml/L) e revisão periódica.',
    manualUrl: 'https://www.vulcanequipamentos.com.br/',
    manualNote: 'Site oficial da fabricante localizado (`vulcanequipamentos.com.br`); link direto em PDF isolado do manual da VR520HB: não verificado em fonte aberta oficial (guias técnicos citam revisão a cada 50 h e graxa da caixa de transmissão a cada 25 h). Confronto entre ficha técnica divulgada e o anúncio 058 no Mercado Livre: (1) **Kit de acessórios** — o título desta oferta inclui óleo 2T, faca de duas pontas e luvas, enquanto a caixa padrão da Vulcan (catálogo MLB36018152) traz faca de 3 pontas (30 cm × 2 mm), carretel automático, cinto duplo, dosador e jogo de chaves — confirme no anúncio se os itens extras substituem ou complementam a faca de 3 pontas; (2) **Peso** — anúncios listam **7,7 kg**, enquanto fichas baseadas no manual registram **7,40 kg** montada; (3) **Tubo bipartido** — a letra "B" identifica o tubo dividido (26 mm, 74,5 + 74,5 cm) com eixo rígido de 8 mm e 9 estrias; (4) **Preço** — **R$ 788,00 em 20/12/2026** está abaixo da referência de catálogo vista em outro anúncio (R$ 990,90); (5) **Alerta de nota fiscal** — há relatos no Reclame Aqui de compradores que receberam a VR520HB com NF identificando VR520H, portanto confira etiqueta e nota ao receber.',
    thermometer: 'Nas avaliações públicas do catálogo do Mercado Livre e análises especializadas, compradores elogiam a força do motor de 52 cc (2,5 HP / 10.000 rpm) no capim fechado, a partida manual Easy Start e a praticidade do tubo bipartido para transportar no porta-malas. Como pontos de atenção recorrentes: vibração sensível em sessões longas, cinto duplo simples que pede ajuste cuidadoso no corpo e carretel de nylon que pode exigir paciência na reposição. No Reclame Aqui (Vulcan Equipamentos), surgem três alertas práticos relevantes: (1) divergência de modelo na nota fiscal entre VR520H e VR520HB — confira ambos ao abrir a caixa; (2) casos isolados de motor que travou/fundiu nos primeiros dias quando há suspeita de erro na mistura 2T (25:1); e (3) críticas pontuais ao prazo e atendimento de assistência técnica.',
    pros: [
      'Tubo bipartido (26 mm, 74,5 + 74,5 cm) facilita o transporte em carro comum e armazenagem',
      'Motor 2 tempos de 52 cc / 2,5 HP (até 10.000 rpm) com partida Easy Start e ignição eletrônica',
      'Oferta em kit (óleo 2T, faca duas pontas e luvas) com preço competitivo em 20/12/2026 (R$ 788,00)',
      'Boa oferta de peças e rede de assistência Vulcan no Brasil em comparação a marcas genéricas',
    ],
    cons: [
      'Exige mistura exata 25:1 (40 ml de óleo 2T/L) — erro na proporção pode fundir o motor rápido',
      'Vibração perceptível em jornadas longas e cinto de sustentação básico',
      'Relatos no Reclame Aqui de nota fiscal listando VR520H ao entregar VR520HB e atritos no pós-venda',
    ],
    bestFor: 'Donos de sítios, chácaras e prestadores de serviço que encaram mato denso sem tomada por perto e precisam desmontar a haste para transportar no carro.',
    avoidIf: 'Você não quer preparar mistura de gasolina com óleo 2T ou busca equipamento ultraleve e de baixa vibração para uso profissional diário de muitas horas.',
    specs: [
      { label: 'Marca / Modelo', value: 'Vulcan Trent / VR520HB (B = tubo bipartido)' },
      { label: 'Motor / Ciclo', value: '2 tempos, monocilíndrico a gasolina' },
      { label: 'Cilindrada / Potência', value: '52 cc (52 cm³) / 2,5 HP' },
      { label: 'Rotação máxima', value: 'Até 10.000 rpm' },
      { label: 'Sistema de partida', value: 'Manual retrátil Easy Start, ignição eletrônica' },
      { label: 'Combustível / Mistura', value: 'Gasolina + óleo 2 tempos na proporção 25:1 (40 ml/L)' },
      { label: 'Capacidade do tanque', value: '1.000 ml (1 L) — consumo citado: 0,9 L/h' },
      { label: 'Tubo do eixo cardã', value: 'Bipartido, Ø 26 mm (74,5 cm + 74,5 cm)' },
      { label: 'Eixo cardã', value: 'Rígido bipartido, Ø 8 mm, 9 estrias' },
      { label: 'Guidão', value: 'Bipartido em alumínio com punhos em polipropileno reforçado' },
      { label: 'Itens do anúncio 058', value: 'Kit com óleo 2T, faca duas pontas e luvas (confirmar itens padrão da caixa: carretel, dosador, cinto e chaves)' },
      { label: 'Peso declarado', value: '7,40 kg (ficha de manual citada em guia técnico) / 7,70 kg (anúncio ML)' },
      { label: 'Manutenção (guia/manual)', value: 'Graxa na caixa de transmissão a cada 25 h; revisão geral a cada 50 h' },
      { label: 'Garantia declarada', value: '6 meses' },
    ],
    customFaqs: [
      {
        question: 'Qual a diferença entre a Vulcan VR520HB e a VR520H?',
        answer: 'Ambas usam o motor 2 tempos de 52 cc e 2,5 HP; o diferencial da VR520HB é o tubo/haste bipartido (2 partes de 74,5 cm), que permite desmontar para caber no porta-malas. Na entrega, confira se a etiqueta da máquina e a nota fiscal trazem o mesmo código.',
      },
      {
        question: 'Qual a mistura correta de óleo e gasolina na VR520HB?',
        answer: 'Proporção 25:1, ou seja, 40 ml de óleo 2 tempos para cada 1 litro de gasolina. Nunca use óleo 4 tempos nem gasolina pura.',
      },
      {
        question: 'O que vem neste anúncio da VR520HB?',
        answer: 'O anúncio listado no código 058 traz kit com óleo 2T, faca duas pontas e luvas; vale confirmar na descrição do vendedor se o carretel automático, a faca de 3 pontas padrão, o cinto duplo, o dosador e o jogo de chaves também acompanham.',
      },
      {
        question: 'Qual é o peso e a manutenção recomendada da VR520HB?',
        answer: 'O peso fica entre 7,40 kg e 7,70 kg dependendo da fonte. As orientações de manual citadas em guias técnicos indicam aplicar graxa na caixa de transmissão a cada 25 horas de uso e fazer revisão a cada 50 horas.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '081',
    slug: 'rocadeira-vulcan-vr620h-62cc',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Vulcan Trent',
    sku: '81828',
    name: 'Roçadeira Vulcan VR620H Gasolina 62cc 3HP Profissional',
    h1Title: 'Roçadeira Vulcan VR620H 62cc 3HP é Boa? Análise Completa para Sítio e Fazenda',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Roçadeira Vulcan VR620H é Boa? Vale a Pena?',
    metaDescription:
      'Análise da roçadeira Vulcan VR620H 62cc 3HP: vendas, Loja Oficial, 221 avaliações, autonomia real na ficha oficial e erro do tanque de óleo no ML.',
    price: 'R$ 977,90',
    priceNum: 977.9,
    priceDate: '30/12/2026',
    affiliateUrl: 'https://meli.la/1zruwWt',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_758882-MLA99934386705_112025-F.webp',
    summaryAnswer:
      'A Vulcan VR620H é uma roçadeira lateral a gasolina 2 tempos (62 cc, 3 HP / 2,23 kW), partida Easy Start, eixo rígido de 8 mm e tubo de 28 mm, voltada para mato alto, capim grosso e roçagens exigentes em sítios, chácaras e fazendas. Vendida diretamente pela Loja Oficial Vulcan Trent (+1.000 vendidos, 4,7/5 em 221 avaliações, MercadoLíder Platinum), ela entrega força e ótimo pós-venda (RA 8,9/10), mas atenção ao alto consumo (~2 L/h, autonomia de ~30 min no tanque de 1,2 L), à ausência de sistema antivibração e ao erro do anúncio sobre "tanque de óleo de 900 mL".',
    manualUrl:
      'https://vulcantrent.com.br/produto/rocadeira-lateral-gasolina-2t-62cc-30hp-profissional-vr620h-vulcan-trent/',
    extraManualLinks: [
      {
        url: 'https://www.vulcanequipamentos.com.br/',
        label: 'Site oficial Vulcan Equipamentos ↗',
      },
    ],
    manualNote:
      '**Página técnica oficial da fabricante localizada** na Vulcan Trent (código **81828**; arquivo PDF isolado não publicado diretamente nessa página). **Confronto direto com o anúncio do Mercado Livre em 30/12/2026 e ficha técnica oficial:** (1) **Erro grave no ML — "tanque de óleo: 900 mL"** — o motor é **2 tempos (proporção 25:1)** e não possui tanque separado de óleo; não tente abastecer óleo puro em reservatório à parte, misture gasolina e óleo 2T direto no tanque de **1.200 ml**; (2) **Consumo e autonomia omitidos no ML** — a ficha técnica divulga consumo aproximado de **2 L/h**, entregando cerca de **30 minutos** de autonomia por tanque de 1,2 L; (3) **Comprimento total** — a ficha do ML lista **1,53 m** como comprimento total, mas essa é apenas a medida do eixo cardã; montada, a roçadeira mede **27 × 65 × 188 cm**; (4) **Cuidado na montagem inicial** — diante de relato de peças soltas e trepidação nos primeiros minutos (24/03/2026), confira o torque dos parafusos Allen (6×20 mm e 6×15 mm), escapamento e suporte do tanque antes do primeiro uso.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,7/5 em 221 avaliações** (**78 comentários de compradores** e **+1.000 vendidos**, sem selo de Mais Vendido, com **+50 disponíveis** na consulta de 30/12/2026). Pontos positivos recorrentes: compradores destacam montagem simples e rápida, operação fácil, boa potência em uso pesado (incluindo relato de quem já usou outras marcas tradicionais) e bom custo-benefício. Alertas práticos e Reclame Aqui: o filtro completo de avaliações de 1 a 3 estrelas não pôde ser aberto nesta sessão. No **Reclame Aqui** (Vulcan Equipamentos — reputação **Ótima, nota 8,9/10, 93,8% resolvidas**), existem dois relatos específicos da VR620H em 2026: **08/09/2026** (defeito recorrente no carburador após o primeiro uso — resolvido em 30/09/2026, nota 10) e **24/03/2026** (superaquecimento e peças se soltando nos primeiros 20 min — resolvido em 17/04/2026, nota 10). Oferta registrada em 30/12/2026: **R$ 977,90** (12x de R$ 94,93 com acréscimo; **+50 disponíveis**; frete grátis para todo o país, devolução grátis em 30 dias, Compra Garantida e 6 meses de garantia de fábrica). Vendedor: **Vulcan Trent** (**Loja Oficial da fabricante no ML**, **MercadoLíder Platinum**, +10 mil vendas, +1.700 seguidores, +1.000 produtos; Bom atendimento, Entrega no prazo).',
    trustIndicators: {
      checkedDate: '30/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+1.000 vendidos (sem selo de Mais Vendido; +50 disponíveis)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Vulcan Trent — Loja Oficial da fabricante, MercadoLíder Platinum com +10 mil vendas (+1.700 seguidores; Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,7 / 5 em 221 avaliações (78 comentários de compradores)',
        },
      ],
      editorNote:
        'Os indicadores de confiança do anúncio são excelentes: mais de 1.000 unidades vendidas, nota 4,7/5 em 221 avaliações reais, estoque confortável (+50 disponíveis) e venda direta pela Loja Oficial Vulcan Trent (MercadoLíder Platinum, frete grátis e devolução em 30 dias). Mesmo nos casos pontuais no Reclame Aqui em 2026, a marca respondeu rápido e resolveu com nota 10 (8,9/10 no geral). O cuidado prático fica por conta da autonomia curta (~30 min por tanque) e do aperto correto dos parafusos na montagem.',
    },
    pros: [
      'Ótima confiança de compra e pós-venda: +1.000 vendidos, 4,7/5 em 221 avaliações, Loja Oficial Vulcan Trent e fabricante com reputação Ótima (8,9/10, 93,8% resolvidas) no Reclame Aqui',
      'Conjunto forte e completo (6,95 kg): motor 62 cc (3 HP / 2,23 kW), partida Easy Start, tubo 28 mm, eixo rígido 8 mm (9 estrias), cinto duplo almofadado, lâmina 3 pontas (30 cm), carretel automático, dosador e jogo de chaves',
      'Frete grátis, devolução grátis em 30 dias e 6 meses de garantia de fábrica',
    ],
    cons: [
      'Consumo alto e autonomia curta (ficha oficial): consome ~2 L/h — o tanque de 1,2 L rende cerca de 30 minutos de trabalho contínuo por abastecimento',
      'Sem sistema antivibração e sem regulagem de guiador declarados na ficha do ML',
      'Erros na ficha técnica do ML: lista Capacidade do tanque de óleo: 900 mL (em motor 2 tempos não existe tanque separado de óleo) e Comprimento total: 1,53 m (é apenas o eixo; montada mede 1,88 m)',
      'Relatos pontuais no Reclame Aqui em 2026: carburador (09/2026) e peças soltas/superaquecimento (03/2026) — ambos resolvidos com nota 10',
    ],
    bestFor:
      'Quem precisa de uma roçadeira 62 cc forte, com partida leve (Easy Start), cinto duplo confortável e suporte direto da fabricante para manutenção periódica de sítios, chácaras e áreas verdes com mato denso.',
    avoidIf:
      'Quem busca longa autonomia sem reabastecer (~30 min por tanque) ou exige sistema antivibração para turnos profissionais prolongados.',
    safetyAlerts: [
      {
        title: 'Ignore o campo "tanque de óleo: 900 mL" do Mercado Livre',
        text: 'A VR620H tem motor **2 tempos (proporção 25:1)** — não existe reservatório separado de óleo no cárter. Misture gasolina e óleo 2T diretamente no tanque de **1.200 ml** conforme a dosagem correta.',
      },
      {
        title: 'Conferência de parafusos na montagem inicial',
        text: 'Diante do relato de peças soltas e trepidação nos primeiros 20 minutos de uso (24/03/2026), verifique o aperto de todos os **parafusos Allen (6×20 mm e 6×15 mm)**, do escapamento e do suporte do tanque antes de acelerar.',
      },
      {
        title: 'Autonomia curta, pausa de resfriamento e EPIs obrigatórios',
        text: 'Com consumo médio de **2 L/h**, leve combustível já misturado para reabastecer a cada **~30 minutos** (espere o motor esfriar antes de abrir a tampa) e utilize óculos, protetor auricular, caneleira e luvas.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Vulcan Trent / VR620H (81828)' },
      {
        label: 'Motor / Cilindrada / Potência',
        value: 'Gasolina 2 tempos / 62 cc / 3 HP (2,23 kW)',
      },
      {
        label: 'Mistura de combustível',
        value: '25:1 (gasolina + óleo 2T direto no tanque)',
      },
      {
        label: 'Rotação (lenta / fábrica / máx.)',
        value: '3.000 RPM / 10.500 RPM / 12.500 RPM',
      },
      { label: 'Tanque de combustível', value: '1,2 L (1.200 ml)' },
      {
        label: 'Consumo / Autonomia oficial',
        value: '~2 L/h / ~30 minutos (omitidos no anúncio ML)',
      },
      {
        label: 'Tanque de óleo',
        value: 'ERRO ML: ficha lista 900 mL (motor 2T não possui tanque separado de óleo)',
      },
      { label: 'Partida', value: 'Manual retrátil Easy Start' },
      {
        label: 'Eixo / Tubo / Corte',
        value:
          'Eixo rígido 8 mm (9 estrias, 1,53 m) / Tubo alumínio 28 mm (1,50 m) / Lâmina 30 cm, fio 44 cm',
      },
      {
        label: 'Antivibração / Regulação guiador',
        value: 'Não / Não (ficha ML; guidão bi-partido parafusado)',
      },
      {
        label: 'Peso / Dimensão montada',
        value: '6,95 kg / 27 × 65 × 188 cm (ficha ML erra ao listar 1,53 m como total)',
      },
      {
        label: 'Acessórios inclusos',
        value:
          'Carretel automático, lâmina 3 pontas (30 cm × 2 mm), cinto duplo almofadado, dosador e jogo de chaves',
      },
      { label: 'Garantia exibida', value: '6 meses de garantia de fábrica' },
    ],
    customFaqs: [
      {
        question: 'Qual é a mistura de combustível da roçadeira Vulcan VR620H?',
        answer:
          'Motor 2 tempos com proporção 25:1 (gasolina + óleo 2 tempos misturados direto no tanque de 1,2 L). Desconsidere o campo tanque de óleo: 900 mL da ficha do Mercado Livre.',
      },
      {
        question: 'Qual é a autonomia da Vulcan VR620H por tanque?',
        answer:
          'Segundo a ficha técnica oficial da Vulcan Trent, o consumo é de cerca de 2 L/h, resultando em aproximadamente 30 minutos de autonomia no tanque de 1,2 L.',
      },
      {
        question: 'A Vulcan VR620H tem sistema antivibração?',
        answer:
          'Não. A ficha do Mercado Livre informa Não para sistema antivibração, mas o conjunto acompanha cinto duplo com ombreiras almofadadas para melhorar o conforto.',
      },
      {
        question: 'Qual é a garantia e quem vende neste anúncio?',
        answer:
          '6 meses de garantia de fábrica, vendido diretamente pela Loja Oficial Vulcan Trent (MercadoLíder Platinum, com frete grátis e devolução grátis em 30 dias).',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '083',
    slug: 'rocadeira-vonder-rgp-415e-partida-eletrica',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Vonder',
    sku: '68.04.000.415',
    name: 'Roçadeira a Gasolina Vonder RGP 415E 41,5cc 2,1 HP',
    h1Title:
      'Roçadeira a Gasolina Vonder RGP 415E (41,5 cc, Partida Elétrica): Análise Técnica Completa',
    availability: 'https://schema.org/LimitedAvailability',
    seoTitle: 'Roçadeira Vonder RGP 415E é Boa? Vale a Pena?',
    metaDescription:
      'Análise da roçadeira Vonder RGP 415E 41,5cc com partida elétrica: bateria 12V, página oficial Vonder, vendas na Loja Oficial, prós e contras.',
    price: 'R$ 1.782,90',
    priceNum: 1782.9,
    priceDate: '30/12/2026',
    affiliateUrl: 'https://meli.la/2pQ8Skc',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_723747-MLA95958570940_102025-O.webp',
    summaryAnswer:
      'A Vonder RGP 415E é indicada para sítios, chácaras e condomínios de pequeno a médio porte que buscam uma roçadeira 2 tempos de 41,5 cc (2,1 HP) com o conforto da partida elétrica por bateria 12V removível (além da partida retrátil de reserva). Seu ponto de atenção é o peso de 8,9 kg a seco (9,5 kg com combustível), a ausência de sistema antivibração informado na ficha e o estoque crítico (apenas 1 unidade exibida em 30/12/2026).',
    manualUrl:
      'https://www.vonder.com.br/produto/roadeira_a_gasolina_com_partida_eltrica_21_cv_415_cma_cc_rgp_415e_vonder/12502',
    manualNote:
      '**Página oficial da fabricante localizada** na Vonder (código **68.04.000.415**; o link do arquivo PDF dentro da própria página da Vonder apresentou erro de codificação/acesso durante a checagem — confira sempre o manual impresso enviado na embalagem). **Confronto direto com o anúncio do Mercado Livre em 30/12/2026:** (1) **Divergência de garantia (erro no anúncio)** — o anúncio do Mercado Livre exibe **3 meses de garantia de fábrica**, mas a página oficial da Vonder confirma **90 dias de garantia legal + 3 meses de garantia contratual** (**6 meses no total** para uso não locadora; apenas para locadoras vale a garantia única de 90 dias); (2) **Omissão de peso abastecido** — o anúncio lista apenas **8,9 kg (a seco)**, omitindo o peso com combustível informado pela Vonder (**9,5 kg**); (3) **Confirmações importantes** — cilindrada (41,5 cm³), potência (2,1 HP / 1,55 kW), mistura 25:1 (40 ml/L), tanque (1,10 L), consumo (1,10 L/h), rotação (11.000 RPM), eixo cardan (8 mm × 9 estrias), ruído (114 dB) e bateria 12 V / 2 Ah conferem entre anúncio e site oficial.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,7/5 em 81 avaliações** (**+100 vendidos** na consulta de 30/12/2026; posição em mais vendidos não confirmada na captura). **Reputação da marca no Reclame Aqui (dados públicos):** a Vonder possui selo máximo **RA1000**, com nota média **9,4/10 nos últimos 6 meses** (**9,3/10** no histórico geral), **100% das reclamações respondidas** (15 h tempo médio), **95,5% resolvidas** e **89,2% voltariam a fazer negócio**. Pontos positivos recorrentes: compradores elogiam a praticidade da partida elétrica no dia a dia ("Recomendo. Partida elétrica ajuda muito. Máquina resistente"), a facilidade de recarregar a bateria e o desempenho geral para manutenção de áreas verdes. Alertas práticos e reclamações reais: (1) **Vibração elevada** — relato de comprador informando que a roçadeira "vibra muito quando acelera", compatível com a ficha sem sistema antivibração; (2) **Falha na partida elétrica após garantia** — relato pontual de pane no sistema elétrico logo após o término da garantia (a partida retrátil de reserva mantém o motor operável manualmente); (3) **Conferência de caixa na entrega** — há relato de embalagem danificada, ausência pontual de chaves/cobertura do protetor e dificuldade em soltar parafusos do guidão; (4) **Cinto duplo** — reclamação específica de abril de 2026 no Reclame Aqui sobre desgaste/defeito no cinto de suporte da RGP 415E. Oferta registrada em 30/12/2026: **R$ 1.782,90** (de R$ 1.911,90 — **6% OFF**, ou até **12x de R$ 171,37**; **1 unidade disponível — estoque crítico**). Vendedor: **Vonder — Loja Oficial verificada** (+250 mil vendas; selos "Bom atendimento" e "Entrega no prazo").',
    trustIndicators: {
      checkedDate: '30/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+100 vendidos no anúncio do Mercado Livre (1 unidade disponível em 30/12/2026)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Vonder — Loja Oficial verificada com +250 mil vendas (Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,7 / 5 em 81 avaliações no anúncio oficial',
        },
      ],
      editorNote:
        'A compra é feita diretamente na Loja Oficial da Vonder (+250 mil vendas), o que reduz risco de falsificação ou falta de nota fiscal e combina com a reputação máxima RA1000 da marca no Reclame Aqui (9,4/10 nos últimos 6 meses, 95,5% de resolução). Embora o volume de +100 vendidos seja mais moderado do que o de roçadeiras de entrada sem partida elétrica, a média de 4,7/5 em 81 avaliações reflete boa aceitação — desde que o comprador confira a montagem, o estoque unitário restante e os itens da caixa no ato do recebimento.',
    },
    pros: [
      'Partida elétrica + manual retrátil (Easy-Start): acompanha bateria de íons de lítio 12 V / 2 Ah e fonte bivolt automática, eliminando o esforço repetido no cordão',
      'Saída USB (5 V / 1 A) na bateria: permite carregar celular ou lanterna em áreas sem tomada',
      'Conjunto pronto para uso: inclui lâmina 3 pontas (255 mm), carretel de nylon, cinto duplo com liberação rápida, frasco dosador e kit de ferramentas',
      'Pós-venda sólido: Loja Oficial Vonder (+250 mil vendas) e reputação RA1000 no Reclame Aqui (100% respondidas)',
    ],
    cons: [
      'Peso elevado com tanque cheio: 8,9 kg a seco e 9,5 kg com combustível (valor informado apenas no site oficial)',
      'Vibração perceptível: ficha do Mercado Livre informa ausência de sistema antivibração (ah = 5,5 m/s²), e há relato real de vibração forte ao acelerar',
      'Componente extra sujeito a falha pós-garantia: partida elétrica e bateria adicionam peças eletrônicas que podem demandar assistência técnica após o término da garantia',
      'Estoque crítico: apenas 1 unidade exibida em 30/12/2026',
    ],
    bestFor:
      'Donos de sítios, chácaras e condomínios que roçam grama, capim e ervas daninhas com frequência, valorizam facilidade de partida e buscam assistência técnica nacional pelo código 68.04.000.415.',
    avoidIf:
      'Quem precisa de uma roçadeira ultraleve para uso diário de várias horas sem sentir cansaço nos ombros e vibração nos braços, ou locadoras/operadores de roçada pesada contínua que exigem motor acima de 50 cc e sistema antivibração profissional.',
    safetyAlerts: [
      {
        title: 'Conferência de embalagem e itens ao receber',
        text: 'Há relato de embalagem danificada e ausência pontual de chaves/cobertura do protetor na entrega. **Registre vídeo ao abrir a caixa** e confira todos os acessórios (bateria 12V, fonte bivolt, lâmina, carretel, cinto, dosador e chaves) dentro dos 30 dias de devolução grátis.',
      },
      {
        title: 'Uso seguro de lâmina, nylon e EPIs completos',
        text: 'Utilize **óculos de proteção, protetor auricular (ruído de 114 dB), perneira/caneleira, luvas e calçado fechado**. Em terrenos com pedras, a Vonder recomenda usar **apenas o carretel de nylon** — nunca opere com a lâmina de 3 pontas.',
      },
      {
        title: 'Mistura 2 tempos e cuidado com o peso abastecido',
        text: 'Use gasolina comum com óleo 2T na proporção **25:1 (40 ml por 1 litro)** com o frasco dosador incluso. Ajuste bem o cinto duplo antes de ligar para compensar os **9,5 kg** com o tanque cheio.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Vonder / RGP 415E / 68.04.000.415' },
      { label: 'Linha', value: 'Profissional' },
      { label: 'Tipo de motor', value: '2 tempos, a gasolina' },
      { label: 'Cilindrada', value: '41,5 cm³ (41,5 cc)' },
      { label: 'Potência', value: '2,1 HP (1,55 kW)' },
      { label: 'Sistema de partida', value: 'Elétrica + manual retrátil (Easy-Start)' },
      {
        label: 'Bateria / Saída auxiliar',
        value: 'Íons de lítio 12 V - 2 Ah / saída USB 5 V - 1 A',
      },
      { label: 'Rotação máxima', value: '11.000 RPM' },
      { label: 'Tanque / Consumo aprox.', value: '1,10 L / 1,10 L/h' },
      {
        label: 'Mistura combustível : óleo 2T',
        value: '25:1 (40 ml de óleo 2T por 1 L de gasolina comum)',
      },
      { label: 'Sistema de ignição / Carburador', value: 'CDI / Diafragma' },
      {
        label: 'Sistema de corte',
        value: 'Fio de nylon ou lâmina 3 pontas (máx. 255 mm)',
      },
      {
        label: 'Tubo / Eixo cardan / Rosca',
        value: 'Tubo 28 mm / cardan 8 mm × 9 estrias / M10 × 1,25 mm (rosca esquerda)',
      },
      { label: 'Flange para lâmina', value: '25,4 mm' },
      { label: 'Comprimento total', value: '1,81 m' },
      { label: 'Peso (a seco / com combustível)', value: '8,9 kg / 9,5 kg' },
      {
        label: 'Ruído (a 7 m) / Vibração',
        value: '114 dB / ah = 5,5 m/s² (k = 1,5 m/s²)',
      },
      {
        label: 'Itens inclusos',
        value:
          'Lâmina 3 pontas, carretel com fio de nylon, cinto duplo, frasco dosador, fonte bivolt automática, kit ferramentas, bateria 12V 2Ah',
      },
      {
        label: 'Garantia oficial Vonder',
        value: '6 meses (90 dias legal + 3 meses contratual; locadoras: 90 dias)',
      },
    ],
    customFaqs: [
      {
        question: 'A roçadeira Vonder RGP 415E funciona sem a bateria?',
        answer:
          'Sim. Além da partida elétrica com bateria 12 V - 2 Ah, o modelo possui sistema manual retrátil (Easy-Start), permitindo ligar o motor normalmente caso a bateria descarregue ou esteja fora da máquina.',
      },
      {
        question: 'Qual é a proporção correta de óleo 2 tempos na Vonder RGP 415E?',
        answer:
          'A Vonder recomenda gasolina comum misturada com óleo 2 tempos na proporção 25:1, ou seja, 40 ml de óleo para cada 1 litro de gasolina. Utilize o frasco dosador que acompanha o kit.',
      },
      {
        question: 'Qual é a garantia real da Vonder RGP 415E?',
        answer:
          'Embora o anúncio no Mercado Livre mencione 3 meses, o fabricante oferece 90 dias de garantia legal somados a 3 meses de garantia contratual (6 meses no total para uso comum; para locadoras, 90 dias).',
      },
      {
        question: 'A Vonder RGP 415E aguenta lâmina e fio de nylon?',
        answer:
          'Sim. Ela sai de fábrica com lâmina 3 pontas (diâmetro máximo permitido de 255 mm) e carretel com fio de nylon. Em terrenos com pedras, a fabricante recomenda usar apenas o carretel de nylon.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '059',
    slug: 'rocadeira-toyama-tbc43h-43cc',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Toyama',
    name: 'Roçadeira Lateral a Gasolina Toyama TBC43H 42,7cc 1,7 HP',
    h1Title: 'Roçadeira Toyama TBC43H 42,7cc é Boa? Análise Completa',
    seoTitle: 'Roçadeira Toyama TBC43H 42,7cc é Boa? Análise',
    metaDescription: 'Análise da roçadeira a gasolina Toyama TBC43H (42,7cc, 1,7 HP): ficha técnica oficial, mistura 2T, avaliações e preço de R$ 640,30.',
    price: 'R$ 640,30',
    priceNum: 640.3,
    priceDate: '20/12/2026',
    affiliateUrl: 'https://meli.la/12PSQiG',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_758188-MLA95710213448_102025-F.webp',
    summaryAnswer: 'Indicada para pequenos sítios, chácaras e terrenos de médio porte em uso ocasional a moderado que pedem motor 2 tempos de 42,7 cc (1,7 HP) mais leve e com bom custo-benefício. Não é voltada para uso profissional diário de 6–8 horas contínuas.',
    manualUrl: 'https://toyama.com.br/fichas-tecnicas/ro%C3%A7adeiras/TY_300-016_TBC43H_DS_M_R01.pdf',
    extraManualUrl: 'https://toyama.com.br/produto/rocadeira-tbc43h/',
    extraManualLabel: 'Página oficial Toyama — TBC43H ↗',
    extraManualLinks: [
      {
        url: 'https://toyama.com.br/fichas-tecnicas/ro%C3%A7adeiras/TY_300-006L_TBC43H_DS_M_R01.pdf',
        label: 'Ficha técnica oficial PDF (TY_300-006L) ↗',
      },
    ],
    manualNote: 'Página oficial da fabricante localizada (`toyama.com.br/produto/rocadeira-tbc43h/`) e fichas técnicas oficiais em PDF (TY_300-016 e TY_300-006L). Confronto entre documentos Toyama e anúncios do Mercado Livre (MLB17462602): (1) **Diâmetro do tubo** — o FAQ oficial da Toyama cita **28 mm** (eixo 8 mm × 9 estrias) para TBC43H, enquanto revendas listam **26 mm** em peça única, variando conforme lote/SKU; (2) **Capacidade do tanque** — anúncios do ML e revendas listam **1,1 L**, enquanto análises/fichas alternativas citam **1,2 L**; (3) **Peso** — **7,5 kg** sem acessórios/combustível contra **9 kg** citados em alguns anúncios (peso embalado/com kit); (4) **Mistura 2T** — **25:1** com óleo mineral (ou 40:1/50:1 apenas quando especificado pelo óleo sintético/semissintético utilizado); (5) **Garantia** — revendas divergem entre **90 dias** (legal) e **6 meses** (especial), portanto confirme na nota fiscal.',
    thermometer: 'No catálogo do Mercado Livre (MLB17462602, com mais de mil avaliações públicas), compradores destacam a montagem simples, o bom corte para lotes e chácaras, a ergonomia do guidão tipo bicicleta com sistema antivibração e a economia de combustível para uma 42,7 cc. Os principais alertas práticos deixados por quem comprou são: (1) a caixa não acompanha amostra de óleo 2 tempos, então compre o óleo específico antes de receber a máquina; (2) esgotar o combustível do tanque e deixar o motor funcionar até apagar ao final de cada uso evita entupir o carburador e ressecar as mangueiras; (3) o filtro de ar é simples e pede limpeza mais frequente em terreno empoeirado; e (4) o acabamento e a vibração ficam abaixo de linhas profissionais mais caras, confirmando o foco em uso ocasional/moderado.',
    pros: [
      'Boa relação peso/potência (42,7 cc, 1,7 HP) para sítios e chácaras pequenas a médias',
      'Guidão tipo bicicleta com alças angulares e sistema de amortecimento antivibração',
      'Acompanha lâmina de 3 pontas, carretel de nylon, colete ergonômico, dosador e ferramentas',
      'Preço competitivo na planilha em 20/12/2026 (R$ 640,30) frente a revendas de R$ 759–R$ 890',
    ],
    cons: [
      'Não projetada para jornada profissional pesada e contínua todos os dias',
      'Não acompanha óleo 2 tempos na caixa — exige compra prévia para o primeiro uso',
      'Filtro de ar simples e divergência entre fontes sobre garantia (90 dias vs 6 meses) e tanque (1,1 vs 1,2 L)',
    ],
    bestFor: 'Donos de terrenos, chácaras e pequenos sítios que roçam poucas horas por mês e querem força acima de 40 cc sem investir em equipamento profissional.',
    avoidIf: 'Você precisa de máquina para roçagem diária intensiva de 6–8 horas, não quer preparar mistura 2T ou depende de assistência autorizada muito próxima em cidade pequena.',
    specs: [
      { label: 'Marca / Modelo', value: 'Toyama / TBC43H (SKUs oficiais: 300-006L / 300-016)' },
      { label: 'Motor / Ciclo', value: '2 tempos, monocilíndrico, refrigerado a ar' },
      { label: 'Cilindrada / Potência', value: '42,7 cc / 1,7 HP (1,25 kW)' },
      { label: 'Rotação máxima', value: '12.000 rpm (ficha PDF oficial TY_300-016) / 7.500 rpm (potência máx. em guia)' },
      { label: 'Partida', value: 'Manual retrátil' },
      { label: 'Combustível / Mistura', value: 'Gasolina + óleo 2T (25:1 mineral; conferir rótulo p/ sintético/semissintético)' },
      { label: 'Capacidade do tanque', value: '1,1 L (anúncio ML/revenda) ou 1,2 L (fichas alternativas)' },
      { label: 'Tubo / Eixo', value: 'Peça única — 28 mm (8 mm × 9 estrias no FAQ Toyama) ou 26 mm (conforme SKU/revenda)' },
      { label: 'Guidão', value: 'Tipo bicicleta com alças angulares e sistema antivibração' },
      { label: 'Acessórios inclusos', value: 'Lâmina 3 pontas (255 × 1,8 mm), carretel de nylon, colete ergonômico, misturador e kit de chaves' },
      { label: 'Peso declarado', value: '7,5 kg (sem acessórios) / até 9 kg (anúncio ML c/ kit)' },
      { label: 'Garantia declarada', value: '90 dias (revendas de entrada) a 6 meses (guias técnicos) — confirmar na NF' },
    ],
    customFaqs: [
      {
        question: 'Qual a mistura de óleo e gasolina da Toyama TBC43H?',
        answer: 'Use gasolina comum com óleo 2 tempos na proporção 25:1 (para óleo mineral). Se optar por óleo semissintético ou sintético específico para motores 2T, siga rigorosamente a proporção indicada no manual/rótulo. Nunca use gasolina pura.',
      },
      {
        question: 'A Toyama TBC43H vem com óleo 2T para teste?',
        answer: 'Não. Compradores alertam que a caixa não traz amostra de óleo 2 tempos, então vale adquirir o óleo antes de receber o equipamento.',
      },
      {
        question: 'Como evitar que o carburador da TBC43H entupa?',
        answer: 'Ao terminar o serviço, esgote o combustível restante do tanque e funcione a máquina até o motor apagar sozinho, evitando gasolina parada nas mangueiras e no carburador.',
      },
      {
        question: 'A TBC43H serve para uso profissional todos os dias?',
        answer: 'Não é o foco do modelo. A própria linha posiciona a TBC43H para uso ocasional a moderado em chácaras, lotes e pequenos sítios.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '060',
    slug: 'rocadeira-toyama-tbc52h-52cc',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Toyama',
    name: 'Roçadeira Lateral a Gasolina Toyama TBC52H 51,6cc 2,0 HP',
    h1Title: 'Roçadeira Toyama TBC52H 51,6cc é Boa? Análise Completa',
    seoTitle: 'Roçadeira Toyama TBC52H 51,6cc é Boa? Análise',
    metaDescription: 'Análise da roçadeira a gasolina Toyama TBC52H (51,6cc, 2,0 HP): ficha técnica oficial, mistura 2T, avaliações e preço de R$ 689,00.',
    price: 'R$ 689,00',
    priceNum: 689.0,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/2U3vy9E',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_937564-MLA96114667635_102025-F.webp',
    summaryAnswer: 'Indicada para sítios, chácaras e terrenos com mato alto em uso ocasional a moderado que exigem motor 2 tempos de 51,6 cc (2,0 HP), tubo robusto de 28 mm e eixo extra longo. Não é recomendada para gramados residenciais pequenos (corte menos homogêneo que carrinho) nem para jornada profissional diária intensa.',
    manualUrl: 'https://toyama.com.br/fichas-tecnicas/ro%C3%A7adeiras/TY_300-008_TBC52H_DS_M_R01.pdf',
    extraManualUrl: 'https://toyama.com.br/produto/rocadeira-tbc52h/',
    extraManualLabel: 'Página oficial Toyama — TBC52H ↗',
    manualNote: 'Página oficial da fabricante localizada (`toyama.com.br/produto/rocadeira-tbc52h/`) e ficha técnica oficial em PDF (TY_300-008). Confronto entre documentos Toyama e anúncios do Mercado Livre (MLB17453905): (1) **Intensidade de uso** — a própria Toyama classifica a linha "H" como **uso ocasional** (jardins e áreas de porte pequeno/médio), embora revendedores frequentemente usem "profissional" no título; (2) **Capacidade do tanque** — anúncios do ML e revendas listam **1,1 L**, enquanto a Dutra Máquinas informa **1,2 L**; (3) **Peso** — varia entre **9,0 kg e 9,3 kg** montada nas revendas; (4) **Tubo e eixo** — confirmado no FAQ oficial Toyama como **Ø 28 mm** com eixo de **8 mm × 9 estrias**; (5) **Garantia** — **90 dias** (3 meses legais) em anúncios e revendas como Loja Líder e Dutra Máquinas; (6) **Preço** — **R$ 689,00** em 27/12/2026 está abaixo da faixa encontrada em outras revendas (R$ 715,50 a R$ 850,35).',
    thermometer: 'Nas avaliações públicas do catálogo do Mercado Livre (MLB17453905) e em análises especializadas, compradores elogiam a força do motor de 51,6 cc (2,0 HP / 9.500 rpm), a facilidade de montagem e a boa resistência após um ano de uso eventual em terrenos maiores. Os pontos críticos mais citados são: (1) consumo elevado de combustível em relação a um cortador de carrinho em gramado residencial; (2) relato pontual de vela queimada nas primeiras 5 horas de uso — vale ter uma vela reserva se for trabalhar longe da cidade; (3) fragilidade percebida em alguns acessórios plásticos; e (4) linguagem pouco clara do manual em português. Também confirme na descrição a mistura correta do óleo 2T (25:1 para óleo mineral).',
    pros: [
      'Motor 2 tempos de 51,6 cc e 2,0 HP com bom torque para mato alto e capim denso',
      'Tubo Ø 28 mm, eixo em aço de 8 mm (9 estrias) e eixo extra longo de maior varredura',
      'Guidão bipartido tipo bicicleta com alças angulares e sistema de amortecimento antivibração',
      'Preço verificado ao vivo em 27/12/2026 (R$ 689,00) abaixo de revendas concorrentes (R$ 715–R$ 850)',
    ],
    cons: [
      'Linha H é classificada pela própria Toyama para uso ocasional — não substitui roçadeira profissional diária',
      'Consumo de combustível mais alto e corte menos uniforme em gramados residenciais',
      'Acessórios básicos e garantia curta informada na maioria das revendas (90 dias)',
    ],
    bestFor: 'Donos de sítios e chácaras que fazem roçagens periódicas em mato alto ou terrenos irregulares e querem mais cilindrada (51,6 cc) por preço acessível.',
    avoidIf: 'Você precisa apenas aparar gramado residencial uniforme, quer uso profissional diário contínuo ou não quer lidar com mistura de gasolina e óleo 2T.',
    specs: [
      { label: 'Marca / Modelo / SKU', value: 'Toyama / TBC52H (SKU oficial: 300-008, Linha H — Uso Ocasional)' },
      { label: 'Motor / Ciclo', value: '2 tempos, monocilíndrico, refrigerado a ar' },
      { label: 'Cilindrada / Potência', value: '51,6 cc / 2,0 HP (1,47 kW)' },
      { label: 'Rotação máxima', value: '9.500 rpm' },
      { label: 'Carburador / Partida', value: 'Diafragma / Manual retrátil' },
      { label: 'Combustível / Mistura', value: 'Gasolina + óleo 2T (25:1 mineral; 50:1 apenas se óleo semissintético indicar)' },
      { label: 'Capacidade do tanque', value: '1,1 L (anúncio ML / Loja Líder) ou 1,2 L (Dutra Máquinas)' },
      { label: 'Tubo / Eixo principal', value: 'Peça única, alumínio, Ø 28 mm (1.517 mm) — confirmado no FAQ Toyama' },
      { label: 'Eixo de transmissão', value: 'Aço, Ø 8 mm, 9 estrias' },
      { label: 'Guidão', value: 'Tipo bicicleta bipartido com alças angulares e antivibração' },
      { label: 'Acessórios inclusos', value: 'Lâmina 3 pontas (255 × 1,4 mm), carretel de nylon, colete, dosador e kit de chaves' },
      { label: 'Peso montada', value: '9,0 a 9,3 kg (revendas)' },
      { label: 'Garantia declarada', value: '90 dias (3 meses legais) — confirmar na NF' },
    ],
    customFaqs: [
      {
        question: 'A Toyama TBC52H é profissional ou para uso ocasional?',
        answer: 'A própria Toyama classifica a linha H como indicada para uso ocasional (manutenção de jardins, chácaras e pequenas áreas). Ela entrega motor forte de 51,6 cc, mas não foi feita para trabalho profissional diário contínuo.',
      },
      {
        question: 'Qual a mistura de óleo e gasolina da Toyama TBC52H?',
        answer: 'A proporção recomendada para óleo 2 tempos mineral é 25:1 (40 ml por litro de gasolina). Se usar óleo semissintético, siga a recomendação do rótulo e do manual (muitas revendas indicam 50:1 apenas com semissintético).',
      },
      {
        question: 'Qual o diâmetro do tubo e das estrias da TBC52H?',
        answer: 'Confirmado no FAQ oficial da Toyama: tubo de 28 mm e eixo de transmissão de 8 mm com 9 estrias.',
      },
      {
        question: 'A TBC52H serve para cortar gramado residencial fino?',
        answer: 'Ela corta, mas compradores alertam que é mais difícil manter o acabamento homogêneo do que com um cortador de carrinho, além de consumir mais combustível.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '061',
    slug: 'rocadeira-branco-br-52g',
    categorySlug: 'rocadeiras-a-gasolina',
    brand: 'Branco',
    sku: '90315190',
    gtin13: '7899624830253',
    name: 'Roçadeira a Gasolina Branco BR-52G 52cc',
    h1Title: 'Roçadeira Branco BR-52G 52cc é Boa? Análise para Sítio e Chácara',
    seoTitle: 'Roçadeira Branco BR 52G é Boa? Análise e Ficha Real',
    metaDescription: 'A roçadeira Branco BR 52G 52cc vale a pena no sítio? Confira potência, consumo, reputação da marca e alertas reais de compradores no ML.',
    price: 'R$ 669,00',
    priceNum: 669.0,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/2k1g9Dj',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_812595-MLA118690280122_102026-F.webp',
    summaryAnswer: 'A roçadeira a gasolina Branco BR-52G (51,7 cc e 2,0 cv) é indicada para sítios e chácaras de médio porte que precisam encarar capim alto, pasto fechado e vegetação mais densa com frequência. Seu tubo inteiro de 28 mm e eixo cardã de 9 estrias entregam robustez acima de máquinas leves de jardim, mas o peso líquido real de 9,3 kg exige uso correto do cinto duplo de sustentação.',
    manualUrl: 'https://www.branco.com.br/hubfs/Branco/Files/Product%20Catalogs/FichaTecnica_Rocadeira_BR52G_90315190_BrancoMotores%20(1)%20(1).pdf',
    extraManualUrl: 'https://cdn2.madeiramadeira.com.br/atributo/branco/373224-manual-br26-33-43-52-12975750m-jul-17.pdf',
    extraManualLabel: 'Manual de Instruções Branco Linha BR (PDF) ↗',
    extraManualLinks: [
      {
        url: 'https://www.branco.com.br/pt-br/produtos/br-25g',
        label: 'Página Oficial Branco (linha BR) ↗',
      },
    ],
    manualNote: 'Ficha técnica oficial em PDF localizada (código Branco `90315190`, EAN13 `7899624830253`) e manual da linha BR (versão jul/2017 — confirme no manual impresso da caixa se houve revisão recente). Confronto entre a ficha oficial da Branco Motores e o anúncio do Mercado Livre em 27/12/2026: (1) **Garantia** — ficha oficial declara **6 meses**, enquanto o anúncio informa **1 ano** (prevalece o certificado oficial salvo extensão formal na NF); (2) **Tanque** — **1,1 L** oficial contra **950 mL** no anúncio (150 mL a menos); (3) **Peso líquido** — **9,3 kg** oficial (3,4 kg tubo + 5,9 kg motor) contra **8 kg** no anúncio (subestima em 1,3 kg); (4) **Comprimento** — **1,8 m (1.800 mm)** oficial contra **1,7 m** no anúncio; (5) **Rotação máxima** — **9.300 rpm** oficial (6.500 rpm em potência máx.) contra **8.500 rpm** no anúncio; (6) **Carburador Walbro** — não verificado na ficha pública (declara apenas "membrana com bulbo"); (7) **Proporção de óleo 2T** — confirmada em **25:1** (40 mL/L); (8) **Acessórios** — ficha oficial lista cinto, kit de chaves, nylon, lâmina 3 pontas e manual (o anúncio cita a lâmina apenas na descrição — confira cinto e lâmina no recebimento).',
    thermometer: 'Análise qualitativa baseada nos comentários públicos do anúncio no Mercado Livre (4,7/5 em 224 avaliações e 113 comentários em 27/12/2026) e em registros externos no Reclame Aqui. Pontos positivos recorrentes: força do motor, percepção de originalidade e robustez das peças, e bom conjunto de acessórios pelo valor cobrado. Alertas práticos: (1) há relato no próprio anúncio de envio do modelo BR-52A em vez da BR-52G — ao receber, confira imediatamente na etiqueta da caixa e no motor o código **90315190 / BR-52G**; (2) embora a Branco Motores exiba reputação **Ótima (9,1/10)** e selo verificado no Reclame Aqui em 27/12/2026, existe reclamação de 22/10/2026 sobre defeito no segundo dia de uso e assistência autorizada a mais de 30 km (região sul de SP), com suporte/envio de peça via WhatsApp; (3) antes de abastecer, revise aperto do guidão, alinhamento do tubo de 28 mm, presença da lâmina 3 pontas e mistura correta **25:1**. Prazo exato de entrega depende do CEP; cobertura de assistência por município e marca Walbro do carburador: não verificados.',
    pros: [
      'Motor 2 tempos de 51,7 cc e 2,0 cv (1,47 kW) com tubo inteiro de 28 mm e eixo estriado de 8 mm (9 estrias)',
      'Mistura de combustível padrão 25:1 (40 mL de óleo 2T por litro de gasolina) e regulagem do carburador por chave de fenda',
      'Acompanha lâmina de corte de 3 pontas, carretel de nylon, cinto de segurança, kit de chaves e manuais (ficha oficial)',
      'Branco Motores com reputação Ótima (9,1/10) no Reclame Aqui na consulta de 27/12/2026',
    ],
    cons: [
      'Peso líquido oficial somado de 9,3 kg (motor 5,9 kg + tubo 3,4 kg), cansativo sem boa regulagem do cinto',
      'Garantia oficial de 6 meses — metade do prazo de 1 ano exibido no anúncio do Mercado Livre',
      'Rede de assistência autorizada pode ficar distante em alguns municípios (relato em SP a mais de 30 km)',
      'Anúncio no Mercado Livre apresenta divergências técnicas (peso, tanque, comprimento e rpm) frente à ficha oficial',
    ],
    bestFor: 'Donos de chácaras, sítios e pequenos pastos com capim alto, braquiária ou mato denso que precisam alternar entre fio de nylon (440 mm) e lâmina de 3 pontas.',
    avoidIf: 'Você busca uma máquina leve apenas para aparar bordas de grama residencial ou precisa de assistência técnica no próprio bairro sem confirmar cobertura da Branco na sua cidade.',
    safetyAlerts: [
      {
        title: 'Confira o modelo exato na entrega (código 90315190)',
        text: 'Há relato no próprio anúncio de envio da **BR-52A** no lugar da **BR-52G**. Antes de abastecer ou montar, confira na etiqueta da caixa e no motor a identificação **BR-52G / 90315190**.',
      },
      {
        title: 'Pré-verificação antes do primeiro funcionamento',
        text: 'Confirme aperto dos parafusos do guidão, alinhamento do tubo de 28 mm, presença da lâmina de 3 pontas e do cinto de segurança, e prepare a mistura correta **25:1** (40 mL de óleo 2T por litro de gasolina).',
      },
    ],
    specs: [
      { label: 'Motor', value: '2 tempos, monocilíndrico' },
      { label: 'Cilindrada', value: '51,7 cc' },
      { label: 'Potência', value: '2,0 cv (1,47 kW) a 6.500 rpm' },
      { label: 'Rotação máxima / marcha lenta', value: '9.300 rpm / 3.200 rpm' },
      { label: 'Combustível (Gasolina : Óleo 2T)', value: '25:1 (40 mL de óleo por litro de gasolina)' },
      { label: 'Capacidade do tanque', value: '1,1 L' },
      { label: 'Carburador', value: 'Membrana com bulbo, regulagem por chave de fenda' },
      { label: 'Filtro de ar', value: 'Filtro simples — espuma' },
      { label: 'Partida', value: 'Manual' },
      { label: 'Largura de corte (nylon)', value: '440 mm' },
      { label: 'Guidão / Tubo', value: 'Guidão bipartido / Tubo inteiro Ø 28,0 mm' },
      { label: 'Eixo cardã', value: 'Ø 8,0 mm, ponta estriada (9 estrias)' },
      { label: 'Dimensões montada (C × L × A)', value: '1.800 × 270 × 260 mm' },
      { label: 'Peso líquido (tubo + motor)', value: '3,4 kg + 5,9 kg = 9,3 kg' },
      { label: 'Peso bruto (embalagem)', value: '3,9 kg + 6,4 kg = 10,3 kg' },
      { label: 'Acessórios oficiais', value: 'Cinto de segurança, kit de chaves, cortador de nylon, lâmina 3 pontas e manuais' },
      { label: 'Garantia oficial', value: '6 meses' },
      { label: 'Código / EAN13', value: '90315190 / 7899624830253' },
    ],
    customFaqs: [
      {
        question: 'Qual a mistura de óleo 2 tempos para a Branco BR-52G?',
        answer: 'Segundo a ficha técnica oficial da Branco Motores (90315190), a proporção é 25:1, o que equivale a 40 mL de óleo 2 tempos por litro de gasolina.',
      },
      {
        question: 'A Branco BR-52G aguenta capim alto e pasto fechado?',
        answer: 'Sim. Com motor 2 tempos de 51,7 cc (2,0 cv), tubo inteiro de 28 mm e eixo estriado de 8 mm (9 estrias), ela é projetada para gramados densos, pastos e capoeiras usando fio de nylon ou lâmina de 3 pontas.',
      },
      {
        question: 'Qual o peso real e o tamanho do tanque da Branco BR-52G?',
        answer: 'Na ficha oficial da fabricante, o peso líquido somado é 9,3 kg (motor 5,9 kg + tubo 3,4 kg) e o tanque comporta 1,1 L. Alguns anúncios no varejo listam 8 kg e 950 mL, por isso vale considerar os números oficiais.',
      },
      {
        question: 'Qual a garantia da Branco BR-52G?',
        answer: 'A ficha técnica oficial da Branco indica 6 meses de garantia, embora o anúncio no Mercado Livre mencione 1 ano. Guarde a nota fiscal e confira o certificado impresso na caixa para saber o prazo exato coberto.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '062',
    slug: 'rocadeira-a-bateria-the-black-tools-tcg21c-2b',
    categorySlug: 'rocadeiras-a-bateria',
    brand: 'The Black Tools',
    sku: 'KIT24252_22984',
    name: 'Roçadeira a Bateria 21V The Black Tools TCG21C-2B com 2 Baterias',
    h1Title: 'Roçadeira a Bateria The Black Tools TCG21C-2B é Boa? Vale a Pena?',
    seoTitle: 'Roçadeira The Black Tools TCG21C-2B é Boa? Vale a Pena?',
    metaDescription: 'Análise da roçadeira a bateria The Black Tools TCG21C-2B (21V, 2 baterias): ficha técnica, ausência de manual público e relatos reais para jardim.',
    price: 'R$ 299,90',
    priceNum: 299.9,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/1wvMBt6',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_612924-MLB116707886981_082026-F-rocadeira-a-bateria-21v-bivolt-750w-c-acessorios-2-baterias.webp',
    summaryAnswer: 'A roçadeira a bateria The Black Tools TCG21C-2B (21V) é indicada para jardins residenciais, quintais pequenos e acabamento de grama baixa, onde praticidade, baixo ruído e ausência de fios ou gasolina importam mais que força bruta. O kit com 2 baterias (uma de 3.000 mAh e outra de 2.000 mAh) ajuda a evitar paradas no meio do serviço, mas o equipamento não substitui roçadeiras a combustão em pasto fechado ou mato alto e denso.',
    manualUrl: null,
    extraManualUrl: 'https://theblacktools.com/produtos/rocadeira-aparador-grama-a-bateria-recarregavel-21v-750w-profissional-com-acessorios-tcg21c-the-black-tools/',
    extraManualLabel: 'Página Oficial The Black Tools — TCG21C ↗',
    manualNote: 'Página oficial da fabricante localizada para a base **TCG21C** (SKU loja oficial `24252`), porém **não há manual oficial em PDF público** disponível até 27/12/2026 (não verificado). Confronto entre o site oficial e o anúncio do Mercado Livre (**KIT24252_22984**): (1) **Manual em PDF** — não disponível publicamente nem vinculado no anúncio (confira o manual impresso na caixa); (2) **Quantidade de baterias** — a base oficial traz 01 bateria (3.000 mAh), e a ficha resumida do ML também lista 01 bateria, mas título e descrição do anúncio prometem **02 baterias** (3.000 mAh + 2.000 mAh); (3) **Lâminas de metal** — site oficial lista 02 lâminas metálicas contra apenas **01 lâmina** na descrição do kit no ML; (4) **Carretel de fio de nylon** — ficha técnica do ML marca fio como sistema de corte, mas nem a descrição nem o site oficial incluem carretel; (5) **Dimensões** — divergência interna no ML entre **60 × 14 × 21 cm** (ficha) e **91 × 9 × 16 cm** (descrição); (6) **Potência (750 W)** e **autonomia** — declaradas apenas como texto comercial, sem comprovação em laudo ou manual técnico (não verificado).',
    thermometer: 'Análise qualitativa baseada nos comentários públicos do anúncio no Mercado Livre (4,5/5 em 319 avaliações e 142 comentários em 27/12/2026) e em registros públicos de 2026 no Reclame Aqui. Pontos positivos recorrentes: praticidade para áreas pequenas, facilidade de revezar as duas baterias (uso e recarga) e custo-benefício do kit com acessórios — há relato individual de uso acima de 1 hora em área leve. Alertas práticos: (1) **mato alto e engasgos** — compradores apontam que a máquina perde fôlego em vegetação mais comprida e rende bem apenas em grama baixa ou média; (2) **ergonomia** — ausência de cinta de ombro e necessidade de manter o botão acionado continuamente cansam em usos prolongados; (3) **durabilidade e pós-venda** — registros específicos de 2026 no Reclame Aqui citam bateria que parou de segurar carga após cerca de 2 meses (31/03/2026), defeito pós-compra (01/06/2026) e dificuldade com assistência técnica da Ismafer Ferramentas (18/02/2026); (4) **conferência na caixa** — verifique na entrega se vieram as **2 baterias** (3.000 mAh e 2.000 mAh) e todas as lâminas anunciadas. Manual em PDF e potência real contínua: não verificados; prazo de entrega depende do CEP.',
    pros: [
      'Leve (3 kg informados no anúncio), silenciosa e sem necessidade de mistura de gasolina com óleo 2T',
      'Kit com 2 baterias 21V (3.000 mAh + 2.000 mAh) e carregador bivolt, permitindo revezar recarga e uso',
      'Acompanha disco circular de 40 dentes, 5 lâminas plásticas e lâmina metálica para diferentes acabamentos',
      'Haste/cabo regulável com trava de segurança e ajuste de posição',
    ],
    cons: [
      'Sem manual oficial em PDF público (não verificado) e potência anunciada de 750 W sem ficha técnica independente',
      'Desempenho limitado em mato alto/denso (relatos de engasgos) e relatos de perda de carga na bateria no Reclame Aqui',
      'Não acompanha cinta de ombro segundo compradores, e exige manter o botão pressionado continuamente',
      'Inconsistências internas no anúncio do Mercado Livre entre ficha técnica resumida e descrição do kit',
    ],
    bestFor: 'Quem precisa aparar grama baixa, bordas de calçada, pé de muro e pequenas áreas verdes sem depender de extensão elétrica nem lidar com motor 2 tempos.',
    avoidIf: 'Você precisa limpar chácaras inteiras, terrenos baldios, capim braquiária alto ou exige manual técnico completo, potência aferida e assistência técnica local.',
    safetyAlerts: [
      {
        title: 'Confira as 2 baterias e os acessórios na entrega',
        text: 'A ficha resumida do anúncio no Mercado Livre lista apenas **01 bateria**, enquanto o título e a descrição anunciam **02 baterias (3.000 mAh + 2.000 mAh)**. Assim que o pacote chegar, confira as duas baterias e todas as lâminas prometidas.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'The Black Tools / TCG21C (kit TCG21C-2B)' },
      { label: 'Alimentação', value: 'Bateria de lítio 21V (tensão máxima anunciada)' },
      { label: 'Carregador', value: 'Bivolt (110V/220V)' },
      { label: 'Baterias no kit (descrição ML)', value: '02 baterias 21V (01 de 3.000 mAh + 01 de 2.000 mAh)' },
      { label: 'Potência anunciada', value: '750 W (sem manual oficial confirmando)' },
      { label: 'Velocidade máxima', value: '6.000 rpm' },
      { label: 'Diâmetro de corte (anúncio ML)', value: '25 cm' },
      { label: 'Peso (anúncio ML)', value: '3 kg' },
      { label: 'Recursos', value: 'Cabo regulável, trava de segurança, ajuste de posição, proteção de grama' },
      { label: 'Acessórios do kit (descrição ML)', value: 'Disco 40 dentes, 5 lâminas plásticas, 1 lâmina metálica, 2 baterias, carregador bivolt' },
      { label: 'Garantia (anúncio ML)', value: '180 dias de fábrica' },
      { label: 'Manual oficial em PDF', value: 'Não verificado (não disponível publicamente até 27/12/2026)' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira The Black Tools TCG21C-2B vem com quantas baterias?',
        answer: 'Pelo título e descrição do anúncio KIT24252_22984, o kit acompanha 2 baterias 21V (uma de 3.000 mAh e outra de 2.000 mAh) e 1 carregador bivolt. Como o campo resumido da ficha técnica do Mercado Livre cita apenas 1 bateria, vale conferir o pacote assim que chegar.',
      },
      {
        question: 'Os 750 W anunciados na The Black Tools TCG21C-2B dão conta de mato alto?',
        answer: 'Não espere desempenho de roçadeira a gasolina. Não existe manual oficial em PDF confirmando os 750 W, e compradores relatam que ela engasga em mato mais comprido. Ela funciona melhor em grama baixa, bordas e manutenção leve de jardim.',
      },
      {
        question: 'A The Black Tools TCG21C-2B acompanha carretel de nylon e cinta de ombro?',
        answer: 'Na descrição do anúncio e na página oficial da marca não constam carretel de nylon nem cinta de ombro — o kit listado traz disco de 40 dentes, 5 lâminas plásticas e lâmina metálica.',
      },
      {
        question: 'Qual a garantia da roçadeira The Black Tools TCG21C-2B?',
        answer: 'O anúncio no Mercado Livre informa 180 dias de garantia de fábrica (além da devolução grátis de 30 dias da plataforma). Guarde a nota fiscal para acionamento em caso de defeito de bateria ou motor.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '064',
    slug: 'rocadeira-a-bateria-lucksys-21v-2-baterias-rodas',
    categorySlug: 'rocadeiras-a-bateria',
    brand: 'LUCKSYS',
    name: 'Roçadeira a Bateria LUCKSYS 21V com 2 Baterias e Rodas',
    h1Title: 'Roçadeira a Bateria LUCKSYS 2800W com 2 Baterias e Rodas é Boa?',
    seoTitle: 'Roçadeira a Bateria LUCKSYS 2800W é Boa? Vale a Pena?',
    metaDescription: 'Análise da roçadeira a bateria LUCKSYS 21V com 2 baterias e rodas (anunciada 2800W): lacunas técnicas, relatos reais e para qual jardim serve.',
    price: 'R$ 248,00',
    priceNum: 248.0,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/2ic4t74',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_680703-MLA123084683387_122026-F.webp',
    summaryAnswer: 'Apesar de anunciada como "roçadeira elétrica de 2.800 W", a LUCKSYS 21V com 2 baterias e rodas é um aparador residencial sem fio leve (2,6 kg), indicado para quem quer manter grama baixa e quintais pequenos apoiando o equipamento no chão sem esforço nos braços. Os 2.800 W e 20.000 rpm informados no anúncio não têm comprovação em manual oficial público, portanto não espere desempenho de roçadeira pesada nem de máquina a gasolina.',
    manualUrl: null,
    manualNote: 'Não foram localizados site oficial brasileiro da marca (`LUCKSYS` / `LUCKSSY`), perfil consolidado no Reclame Aqui nem manual oficial em PDF público até 27/12/2026 (não verificado). O anúncio afirma enviar manual impresso em português na caixa. Lacunas e alertas no confronto com o anúncio do Mercado Livre: (1) **Potência (2.800 W)** — 2.800 W contínuos em uma bateria de 21V exigiriam **mais de 133 A**, fora da realidade de um aparador portátil de 2,6 kg; trate o número como rótulo comercial (não verificado); (2) **Capacidade da bateria (mAh)** — omitida na ficha e na descrição (não verificado), impossibilitando aferir a autonomia real além dos relatos; (3) **Tipo de máquina** — o título usa "Roçadeira Elétrica", mas trata-se de **aparador sem fio a bateria 21V** (corte de 15,24 cm), não elétrica de tomada; (4) **Grafia da marca** — o próprio anúncio alterna entre **LUCKSYS** (ficha técnica) e **LUCKSSY** (descrição); (5) **Garantia de fábrica** — não exibida no anúncio (não verificado; consta apenas devolução grátis de 30 dias e Compra Garantida do Mercado Livre). Confirme o prazo legal/contratual com o vendedor TORVEXX antes da compra.',
    thermometer: 'Análise qualitativa baseada em 26 avaliações públicas (11 comentários e nota 4,2/5 na consulta de 27/12/2026). Pontos positivos recorrentes: entrega rápida e boa embalagem, leveza (2,6 kg) e facilidade de manuseio apoiada nas rodas — incluindo relato de comprador com fibromialgia e artrite que conseguiu roçar sem dor. Um relato aponta cerca de **30 minutos por bateria** em uso doméstico leve. Alertas práticos: (1) **força abaixo do prometido em vídeo** — há comentário direto afirmando que a máquina é "muito fraca" frente aos vídeos promocionais; (2) **amostra pequena** — com apenas 26 avaliações totais, ainda não há histórico longo de durabilidade das baterias, do carregador 0,5 A (recarga tende a ser lenta) nem de peças de reposição; (3) **conferência na entrega** — teste as 2 baterias, o carregador e a montagem das rodas dentro da janela de 30 dias de devolução grátis. Site oficial, manual PDF, mAh e garantia de fábrica: não verificados; prazo de entrega depende do CEP.',
    pros: [
      'Rodas de apoio e baixo peso (2,6 kg), facilitando o uso para quem prefere não carregar peso nos braços',
      'Kit completo para uso doméstico: 2 baterias 21V, carregador bivolt, óculos, luvas, disco 6", lâmina 3 dentes, 7 metálicas, 10 plásticas e 2 fios de aço',
      'Ruído informado baixo (65 dB no anúncio) e sem necessidade de extensão elétrica nem gasolina',
      'Frete grátis e devolução grátis em 30 dias pela plataforma',
    ],
    cons: [
      'Potência anunciada (2.800 W / 20.000 rpm) sem comprovação técnica — 2.800 W contínuos em 21V exigiriam mais de 133 A',
      'Ausência de site oficial, manual PDF público, capacidade das baterias (mAh) e prazo de garantia de fábrica (não verificados)',
      'Base pequena de avaliações (26 avaliações / 11 comentários) e relato de decepção com a força real em comparação aos vídeos',
      'Grafia inconsistente da marca no próprio anúncio (LUCKSYS na ficha e LUCKSSY na descrição)',
    ],
    bestFor: 'Quem prioriza apoio nas rodas e leveza para aparar grama baixa e cantos de quintal pequeno sem forçar ombros e punhos, com kit pronto de EPIs básicos.',
    avoidIf: 'Você precisa de força real para mato alto, pasto fechado, galhos grossos ou terrenos grandes, ou exige marca consolidada com manual oficial verificável, garantia declarada e assistência técnica no Brasil.',
    safetyAlerts: [
      {
        title: 'Alerta técnico sobre os 2.800 W anunciados',
        text: 'Em operação contínua real, **2.800 W em 21V** exigiriam mais de **133 A**, valor incompatível com uma bateria portátil de jardim. Trate o número como rótulo comercial e não como potência contínua medida.',
      },
      {
        title: 'Teste dentro dos 30 dias de devolução grátis',
        text: 'Assim que o pacote chegar, teste imediatamente as **2 baterias**, o carregador bivolt `0,5 A` e o encaixe das rodas de apoio antes de encerrar a janela de devolução grátis do Mercado Livre.',
      },
    ],
    specs: [
      { label: 'Marca (grafia)', value: 'LUCKSYS (ficha) / LUCKSSY (descrição)' },
      { label: 'Alimentação', value: 'Sem fio — 2 baterias 21V (capacidade em mAh: não verificado)' },
      { label: 'Carregador', value: 'Bivolt (110–220 V), 0,5 A, plugue padrão brasileiro' },
      { label: 'Potência / Rotação declaradas', value: '2.800 W / 20.000 rpm (sem laudo ou manual oficial: não verificado)' },
      { label: 'Autonomia declarada', value: '35 min (ficha) / até 60 min alternando as 2 baterias (descrição)' },
      { label: 'Diâmetro de corte', value: '15,24 cm (6 polegadas)' },
      { label: 'Peso / Dimensões', value: '2,6 kg / 80 × 18 × 8 cm' },
      { label: 'Nível de ruído declarado', value: '65 dB' },
      { label: 'Itens inclusos (descrição ML)', value: 'Aparador, 2 baterias, carregador bivolt, rodas de apoio, 10 lâminas plásticas, 7 metálicas, 1 disco 6", 1 lâmina 3 dentes, 2 fios de aço, ferramentas, luvas, óculos e manual em português' },
      { label: 'Garantia de fábrica / vendedor', value: 'Não verificado (apenas Devolução grátis de 30 dias e Compra Garantida ML)' },
      { label: 'Manual oficial em PDF', value: 'Não verificado (site e PDF públicos não localizados)' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira LUCKSYS tem mesmo 2.800 W reais?',
        answer: 'Não há manual oficial em PDF nem laudo técnico confirmando esse valor. Em termos elétricos, 2.800 W contínuos em uma bateria de 21V exigiriam mais de 133 A, o que não é compatível com um aparador residencial leve de 2,6 kg. Trate os 2.800 W como especificação comercial do anúncio.',
      },
      {
        question: 'A LUCKSYS é elétrica com fio ou a bateria?',
        answer: 'Apesar do título citar "roçadeira elétrica", ela é sem fio e funciona com 2 baterias de 21V (acompanha carregador bivolt 0,5 A).',
      },
      {
        question: 'Quanto tempo duram as baterias da LUCKSYS?',
        answer: 'A capacidade em mAh não é informada no anúncio. A descrição promete até 60 minutos alternando as 2 baterias, e um comprador relatou cerca de 30 minutos por bateria em uso doméstico leve.',
      },
      {
        question: 'A LUCKSYS serve para cortar mato grosso e galhos?',
        answer: 'Não é recomendada para isso. Com diâmetro de corte de 15,24 cm e relato de comprador alertando que a máquina é fraca para tarefas mais exigentes, ela rende melhor em grama baixa e manutenção leve de quintal.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '065',
    slug: 'aparador-de-grama-tramontina-apb1500t',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Tramontina',
    sku: '79634652',
    availability: 'https://schema.org/LimitedAvailability',
    name: 'Aparador de Grama Elétrico Bipartido Tramontina APB1500T 1500W',
    h1Title: 'Aparador de Grama Elétrico Tramontina APB1500T 1500W é Bom?',
    seoTitle: 'Aparador Tramontina APB1500T 1500W é Bom? Vale a Pena?',
    metaDescription: 'Análise do aparador elétrico Tramontina APB1500T 1500W: manual oficial, limite de 100 m², alertas sobre fio de nylon e relatos de 11.394 avaliações.',
    price: 'R$ 280,67',
    priceNum: 280.67,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/1faTcE1',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_951221-MLA95698096292_102025-F.webp',
    summaryAnswer: 'O aparador de grama elétrico bipartido Tramontina APB1500T (1.500 W) é indicado para uso doméstico ocasional em áreas de até 100 m², ideal para fazer bordas, contornos e acabamentos onde o cortador de rodas não alcança. O braço bipartido facilita guardar em pouco espaço e os 11.000 rpm garantem corte rápido em grama, mas por ser monovolt com fio elétrico e não ter desligamento térmico automático, exige atenção à voltagem, à extensão elétrica e a pausas durante o uso.',
    manualUrl: 'https://assets.tramontina.com.br/upload/tramon/imagens/MUL/79634102MIM001.pdf',
    extraManualUrl: 'https://www.tramontina.com.br/aparador-de-grama-eletrico-bipartido-tramontina-apb1500t-com-diametro-de-corte-de-280-mm-1500-w-127-v/79634652.html',
    extraManualLabel: 'Página Oficial Tramontina — APB1500T (79634652) ↗',
    manualNote: 'Manual oficial em PDF localizado (`79634102MIM001.pdf`, cobrindo AP1000T, AP1500T, APB1000T e APB1500T) e página oficial da fabricante (ref. `79634652` — 127 V). Confronto entre documentos Tramontina e o anúncio do Mercado Livre em 27/12/2026: (1) **Área recomendada** — o manual determina uso doméstico ocasional em **até 100 m²**, dado omitido no anúncio; (2) **Voltagem** — **monovolt (127 V ou 220 V, não é bivolt)**, com seletor no anúncio exigindo conferência antes da compra; (3) **Diâmetro de corte** — **28 cm (280 mm)** oficial (omitido na ficha do ML); (4) **Fio de nylon** — uso de **2,0 mm ou fio de pesca é proibido** pelo manual; exige exclusivamente **1,8 mm × 8 m** sob pena de perda da garantia; (5) **Saia de proteção** — obrigatória para refrigeração do motor e limite do fio (a ficha do ML marca erroneamente `Com guarda de segurança: Não`); (6) **Montagem do braço bipartido** — cuidado para o cabo elétrico interno não ficar sob os parafusos da luva de união (risco de curto); (7) **Conteúdo da embalagem** — lista formal de itens inclusos não exibida no anúncio (não verificado).',
    thermometer: 'Análise qualitativa baseada em **11.394 avaliações** (5.585 comentários, nota 4,8/5 no Mercado Livre em 27/12/2026) e registros externos no Reclame Aqui. Pontos positivos recorrentes: força e rapidez no corte, leveza (2,69 kg), montagem simples e praticidade para guardar por causa do braço bipartido. Alertas práticos: (1) **quebra e travamento do fio 1,8 mm** — em mato mais alto ou perto de pedras o nylon quebra com mais frequência e pode fundir no carretel, mas trocar para 2,0 mm anula a garantia oficial; (2) **superaquecimento / queima do motor** — sem termostato automático, usar sem pausas, acima de 100 m² ou com extensão fina aumenta o risco de queima (há relatos pontuais no Reclame Aqui de queima no primeiro uso em 16/01/2026 e negativa de garantia em 17/10/2025); (3) **braço bipartido** — atenção ao apertar os parafusos da luva para não ferir o cabo interno; (4) **estoque baixo** — apenas 1 unidade disponível na consulta de 27/12/2026. Prazo de entrega depende do CEP; lista formal de itens inclusos: não verificado.',
    pros: [
      'Marca tradicional com manual oficial completo e 12 meses de garantia de fábrica (Loja Oficial Tramontina no ML)',
      'Forte validação social: 4,8/5 em 11.394 avaliações (5.585 comentários) no Mercado Livre em 27/12/2026',
      'Leve (2,69 kg), motor de 1.500 W a 11.000 rpm, diâmetro de corte de 28 cm e braço bipartido que facilita guardar',
      'Fixa-cabo contra desconexão acidental da extensão e abastecimento automático do fio ao tocar no solo',
    ],
    cons: [
      'Recomendado apenas para até 100 m² (uso doméstico ocasional), segundo o manual oficial Tramontina',
      'Monovolt (127 V ou 220 V) — não é bivolt; exige extensão elétrica adequada à seção do fio',
      'Fio de nylon fino (1,8 mm) — usar fio mais grosso (2,0 mm ou fio de pesca) anula a garantia oficial',
      'Sem termostato de proteção automática e exige cuidado ao parafusar a luva do braço bipartido',
    ],
    bestFor: 'Donos de jardins residenciais ou área em volta da casa do sítio com até 100 m² de grama e ponto de energia próximo que buscam acabamento leve e desmontável.',
    avoidIf: 'Você precisa roçar pastos, áreas acima de 100 m², mato alto e denso, terrenos sem tomada próxima ou pretende usar lâmina metálica.',
    safetyAlerts: [
      {
        title: 'Confira a voltagem — modelo MONOVOLT',
        text: 'O APB1500T **não é bivolt** (127 V ou 220 V). Confirme a tensão da sua tomada no seletor do anúncio antes de finalizar o pedido.',
      },
      {
        title: 'Fio 2,0 mm ou retirar a saia anulam a garantia',
        text: 'O manual oficial Tramontina exige exclusivamente **fio de nylon 1,8 mm (8 m)** e o uso obrigatório da **saia de proteção** (que refrigera o motor). Alterar o fio ou remover a saia cancela os 12 meses de garantia.',
      },
      {
        title: 'Atenção na montagem do braço bipartido',
        text: 'Ao apertar os parafusos da luva de união do braço bipartido, certifique-se de que o **cabo elétrico interno** não ficou pressionado ou mordido (risco de curto-circuito).',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Tramontina / APB1500T (braço bipartido, ref. 79634652)' },
      { label: 'Potência / Rotação máxima', value: '1.500 W / 11.000 rpm' },
      { label: 'Voltagem / Frequência', value: 'Monovolt (127 V ou 220 V), 50/60 Hz' },
      { label: 'Diâmetro de corte', value: '28 cm (280 mm)' },
      { label: 'Fio de nylon recomendado', value: '1,8 mm de diâmetro × 8 m (abastecimento manual ou automático)' },
      { label: 'Área máxima recomendada', value: 'Até 100 m² (uso doméstico ocasional — manual oficial)' },
      { label: 'Peso / Dimensões (ficha ML)', value: '2,69 kg / 122 × 24,8 × 13,4 cm' },
      { label: 'Recursos de segurança e uso', value: 'Saia de proteção com lâmina limitadora, sistema fixa-cabo, gatilho longo anatômico' },
      { label: 'Garantia de fábrica', value: '12 meses (exige uso de saia de proteção e fio 1,8 mm)' },
    ],
    customFaqs: [
      {
        question: 'O Tramontina APB1500T é bivolt?',
        answer: 'Não. Segundo o manual oficial da Tramontina, o APB1500T é monovolt (127 V ou 220 V). Confirme a tensão da sua tomada antes de finalizar a compra no seletor do anúncio.',
      },
      {
        question: 'Qual o tamanho de área recomendado para o APB1500T?',
        answer: 'O manual oficial recomenda uso doméstico ocasional em áreas de até 100 m², focado em bordas, contornos e cantos de grama.',
      },
      {
        question: 'Posso colocar fio de nylon 2,0 mm no Tramontina APB1500T?',
        answer: 'A Tramontina não recomenda: o manual determina exclusivamente fio de nylon de 1,8 mm (8 m) e alerta que usar fio fora do diâmetro especificado (ou retirar a saia de proteção) leva à perda da garantia de 12 meses.',
      },
      {
        question: 'Qual a diferença prática do APB1500T para uma roçadeira elétrica comum?',
        answer: 'Ele é um aparador de grama com fio de nylon (corte de 28 cm), leve (2,69 kg) e com braço bipartido desmontável. Não usa lâminas metálicas nem foi feito para roçar capim alto ou mato fechado.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '066',
    slug: 'cortador-de-grama-eletrico-tramontina-ce35p',
    categorySlug: 'cortadores-e-tratores-de-grama',
    brand: 'Tramontina',
    sku: '79661151',
    name: 'Cortador de Grama Elétrico Tramontina CE35P 1300W 220V',
    h1Title: 'Cortador de Grama Elétrico Tramontina CE35P 1300W é Bom?',
    seoTitle: 'Cortador Tramontina CE35P 1300W é Bom? Vale a Pena?',
    metaDescription: 'Análise do cortador de grama elétrico Tramontina CE35P 1300W (220V): manual oficial, alerta de plugue 20A, cesto de 18 L e relatos reais.',
    price: 'R$ 649,39',
    priceNum: 649.39,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/29L8KNZ',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_763027-MLA99930202519_112025-F.webp',
    summaryAnswer: 'O cortador de grama elétrico Tramontina CE35P (1.300 W, 220 V) é indicado para gramados planos residenciais, jardins e pátios de sítios de até 1.300 m², oferecendo corte limpo de 35 cm, coletor rígido de 18 L e chassi plástico leve e livre de ferrugem. Por usar plugue de 20 A, exigir extensão elétrica adequada e ter cesto que enche rápido em grama alta, vale conferir a tomada e a altura do gramado antes de comprar.',
    manualUrl: 'https://assets.tramontina.com.br/upload/tramon/imagens/MUL/79683250MIM001.pdf',
    extraManualUrl: 'https://assets.tramontina.com.br/upload/tramon/imagens/MUL/79647110MNM001.pdf',
    extraManualLabel: 'Manual de Montagem dos Coletores (PDF) ↗',
    extraManualLinks: [
      {
        url: 'https://www.tramontina.com.br/cortador-de-grama-eletrico-tramontina-ce35p-com-diametro-de-corte-de-350-mm-coletor-rigido-e-chassi-de-plastico-1300-w-127-v/79661150.html',
        label: 'Página Oficial Tramontina — CE35P (79661150) ↗',
      },
    ],
    manualNote: 'Manuais oficiais em PDF localizados (`79683250MIM001.pdf` da linha CE35P/CE35M2 e `79647110MNM001.pdf` de montagem dos coletores), além da página oficial Tramontina. Confronto entre documentação oficial e o anúncio do Mercado Livre em 27/12/2026: (1) **Plugue de 20 A** — não destacado no resumo comercial nem na descrição do anúncio, mas confirmado pelos compradores (exige tomada e extensão compatíveis com 20 A); (2) **Extensão elétrica** — cabo fora da seção especificada pelo manual danifica o motor e **não é coberto pela garantia**; (3) **Montagem do coletor rígido** — após encaixar as metades superior e inferior, **não tente separar** (risco de quebra); (4) **Limpeza** — **nunca despeje água** sobre o cortador (use escova ou pano úmido); (5) **Trava de segurança** — interruptor de duplo acionamento (há relato no Reclame Aqui em 13/07/2026 de falha na trava amarela — teste assim que receber); (6) **Itens inclusos** — cortador + coletor rígido de 18 L (sem bateria/carregador, sem extensão inclusa).',
    thermometer: 'Análise qualitativa baseada em **3.552 avaliações** (nota 4,8/5 e +10 mil vendidos na Loja Oficial Tramontina no Mercado Livre em 27/12/2026) e registros externos no Reclame Aqui. Pontos positivos recorrentes: facilidade de montagem, baixo ruído, leveza para empurrar (14,3 kg), boa qualidade do chassi plástico resistente à corrosão e rapidez no corte de quintais residenciais. Alertas práticos: (1) **plugue de 20 A** — diversos compradores alertam para o pino mais grosso, que exige tomada ou extensão dimensionada para 20 A (evite adaptadores ruins que aquecem); (2) **coletor de 18 L enche depressa** — em grama alta é preciso esvaziar várias vezes; (3) **extensão não inclusa** — planeje o custo e a bitola correta do cabo; (4) **trava de segurança** — relato no Reclame Aqui (13/07/2026) cita unidade que ligou sem apertar a trava amarela; teste o duplo acionamento ao desembalar, dentro dos 30 dias de devolução grátis. Prazo exato de entrega depende do CEP.',
    pros: [
      'Ótima validação de compra: 4,8/5 em 3.552 avaliações e +10 mil vendidos na Loja Oficial Tramontina no ML (27/12/2026)',
      'Leve (14,3 kg) e fácil de manobrar, com chassi plástico livre de ferrugem e peças metálicas com pintura eletrostática a pó',
      '3 alturas de corte (23 mm, 38 mm e 53 mm), largura de 35 cm (350 mm) e coletor rígido de 18 L incluso',
      '12 meses de garantia de fábrica, interruptor de duplo acionamento, fixa-cabo integrado e lâmina acima do nível do chassi',
    ],
    cons: [
      'Plugue elétrico de 20 A (tomadas comuns de 10 A exigem adequação de tomada/extensão compatível)',
      'Coletor rígido de 18 L enche rápido em gramados altos, pedindo paradas frequentes para esvaziar',
      'Exige extensão elétrica não inclusa (cabo fora da bitola recomendada pode danificar o motor e cancelar a garantia)',
      'Relato no Reclame Aqui (13/07/2026) sobre unidade ligando sem pressionar a trava de segurança amarela',
    ],
    bestFor: 'Donos de jardins, quintais e gramados planos/cuidados em torno da sede do sítio (até 1.300 m² com tomada 220 V / 20 A acessível) que preferem silêncio e recolhimento automático.',
    avoidIf: 'Você precisa roçar terreno irregular, pasto, pedras, tocos ou capim alto e denso, não tem tomada 220 V / 20 A ou não quer lidar com extensão elétrica.',
    safetyAlerts: [
      {
        title: 'Plugue de 20 A e extensão elétrica adequada',
        text: 'Este modelo utiliza **plugue de 20 A** e é **monovolt (220 V no link)**. Evite adaptadores simples que superaquecem e utilize extensão com bitola adequada para 1.300 W (uso incorreto não é coberto pela garantia).',
      },
      {
        title: 'Não jogue água e não desmonte o coletor encaixado',
        text: 'O manual proíbe despejar água sobre o cortador (limpe com escova ou pano úmido fora da tomada) e alerta para **não tentar separar** o coletor rígido após travar as duas metades.',
      },
      {
        title: 'Teste a trava de segurança assim que receber',
        text: 'Há relato no Reclame Aqui (13/07/2026) de acionamento sem pressionar a trava amarela. Confira o **duplo acionamento** logo ao desembalar, dentro da janela de 30 dias de devolução grátis.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Ref.', value: 'Tramontina / CE35P / 79661151 (220 V)' },
      { label: 'Potência / Tensão', value: '1.300 W / 220 V (60 Hz) — monovolt' },
      { label: 'Largura (diâmetro) de corte', value: '35 cm (350 mm)' },
      { label: 'Alturas de corte (3 posições)', value: '23 mm, 38 mm e 53 mm (ajuste no eixo das rodas)' },
      { label: 'Área máxima indicada', value: '1.300 m²' },
      { label: 'Coletor rígido', value: 'Incluso — 18 L' },
      { label: 'Material do chassi', value: 'Plástico de alta resistência; braço metálico com isolamento' },
      { label: 'Peso líquido', value: '14,295 kg (site oficial) / 14,3 kg (ficha ML)' },
      { label: 'Dimensões (C × L × A)', value: '1.196 × 401 × 1.085 mm' },
      { label: 'Segurança', value: 'Interruptor de duplo acionamento, fixa-cabo, lâmina acima do nível do chassi' },
      { label: 'Garantia oficial', value: '12 meses' },
    ],
    customFaqs: [
      {
        question: 'O cortador de grama Tramontina CE35P serve para qual tamanho de área?',
        answer: 'Segundo a Tramontina, a área recomendada é de até 1.300 m², desde que o gramado seja relativamente plano e livre de pedras, gravetos e tocos.',
      },
      {
        question: 'O Tramontina CE35P é 127V ou 220V?',
        answer: 'Ele é monovolt. Este link aponta para o anúncio na versão 220 V (79661151) — confira no seletor do Mercado Livre antes de fechar a compra.',
      },
      {
        question: 'O Tramontina CE35P usa tomada comum de 10A?',
        answer: 'Não: compradores alertam que o plugue elétrico é de 20 A. Verifique se sua tomada e sua extensão elétrica suportam 20 A com segurança.',
      },
      {
        question: 'Pode lavar o Tramontina CE35P com mangueira após o uso?',
        answer: 'Não. O manual oficial proíbe despejar água sobre o cortador — a limpeza deve ser feita com escova ou pano levemente umedecido e com o cabo fora da tomada.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '067',
    slug: 'rocadeira-honda-umk435-4-tempos',
    name: 'Roçadeira Honda UMK435 35,8cc 4 Tempos + Óleo e Graxa',
    h1Title: 'Roçadeira Honda UMK435 4 Tempos é Boa? Análise para Sítio e Uso Intenso',
    brand: 'Honda',
    sku: 'UMK435T-U2BT',
    availability: 'https://schema.org/LimitedAvailability',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Honda UMK435 4 Tempos é Boa? Vale a Pena?',
    metaDescription: 'Análise da roçadeira Honda UMK435 (35,8 cc, 4 tempos GX35): manual oficial, garantia de 3 anos, uso em 360° e para qual sítio vale o investimento.',
    summaryAnswer: 'A roçadeira a gasolina Honda UMK435 (35,8 cc, motor 4 tempos GX35) é indicada para sítios, chácaras, pomares, condomínios e prestadores de serviço que buscam baixo ruído, menor consumo, operação em qualquer ângulo (360°) e zero mistura de óleo na gasolina. Seu investimento inicial é alto (R$ 3.964,69 em 27/12/2026), mas entrega 3 anos de garantia oficial Honda e vem neste anúncio com óleo 10W-30 e graxa de brinde — itens essenciais já no primeiro abastecimento.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_909855-MLB110793618063_042026-F-rocadeira-honda-umk435-358cc-4t-oleo-e-graxa.webp',
    price: 'R$ 3.964,69',
    priceNum: 3964.69,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/1oQYm7c',
    manualUrl: 'https://www.honda.com.br/motores-e-maquinas/sites/hpf/files/2022-05/MP%20UMK435T%20%282022%29%20%283PVK9601-00X3P-VK9-601%29web.pdf',
    extraManualUrl: 'https://www.honda.com.br/motores-e-maquinas/ficha-tecnica/UMK435',
    extraManualLabel: 'Ficha Técnica Oficial Honda UMK435 ↗',
    extraManualLinks: [
      {
        url: 'https://www.honda.com.br/motores-e-maquinas/umk435',
        label: 'Página Oficial Honda UMK435 ↗',
      },
    ],
    manualNote: 'Documentação oficial Honda localizada: Manual do Proprietário PDF (`MP UMK435T 2022`), Ficha Técnica Oficial e página do produto em `honda.com.br`. Confronto entre os dados oficiais e o anúncio do Mercado Livre em 27/12/2026: (1) **Garantia** — o site oficial da Honda informa **3 anos** (com mão de obra grátis nas duas primeiras revisões periódicas na rede autorizada), enquanto a descrição do anúncio cita 12 meses e o rodapé automático exibe "Sem garantia" (confirme o registro na NF da concessionária); (2) **Potência** — a referência oficial Honda Brasil é **1,4 CV (1,0 kW) a 7.000 rpm**, frente a pequenas diferenças de conversão no anúncio (`1,42 hp` na ficha / ~1,6 CV na descrição); (3) **Peso** — `7,49 kg` na ficha oficial vs `~7,2 kg` seco na descrição; (4) **Carretel de nylon** — não consta na lista de itens inclusos do anúncio (apenas lâmina de 2 pontas); (5) **Óleo no cárter** — não misture óleo na gasolina; abasteça **100 mL de SAE 10W-30** no cárter antes da primeira partida (anúncio acompanha óleo e graxa Pro Honda de brinde); (6) **Distância de segurança** — manter pessoas e animais a pelo menos **15 m**.',
    thermometer: 'Análise qualitativa e transparente da oferta (27/12/2026): **sem avaliações públicas neste anúncio até 27/12/2026** (1 vendido, 0 avaliações/comentários e apenas **2 unidades em estoque**). **Credibilidade do vendedor:** Moto Clube é **Loja Oficial no Mercado Livre** (MercadoLíder Gold, +1.000 vendas) e atua como concessionária autorizada Honda (Moto Clube Honda — Feira de Santana/BA), emitindo nota fiscal em nome do comprador. Pontos de atenção antes de fechar: (1) **R$ 3.964,69** inclui frete grátis nacional (prazo conforme CEP), 1 óleo Honda 10W-30 e 1 graxa Pro Honda — parcelamento em 12x de R$ 381,07 com acréscimo; (2) **confirme a garantia de 3 anos na NF** emitida pela concessionária; (3) **primeira partida** — coloque 100 mL de óleo 10W-30 no cárter antes de ligar (nunca no tanque de gasolina de 630 mL); (4) **lâmina vs nylon** — o anúncio lista apenas a lâmina de 2 pontas, sem carretel de fio de nylon. Devolução grátis em 30 dias e Compra Garantida.',
    pros: [
      'Motor Honda GX35 4 tempos: funciona com gasolina pura (óleo 10W-30 separado no cárter de 100 mL), reduzindo fumaça, ruído e erro de mistura',
      'Opera em 360° (qualquer posição): lubrificação adequada mesmo em barrancos e taludes inclinados',
      '3 anos de garantia oficial Honda com mão de obra grátis nas duas primeiras revisões periódicas na rede autorizada (segundo o site oficial)',
      'Anúncio de concessionária autorizada (Loja Oficial) já acompanha Óleo Honda 10W-30, Graxa Pro Honda, cinto ergonômico, lâmina de 2 pontas, kit de ferramentas e óculos',
    ],
    cons: [
      'Ticket elevado (R$ 3.964,69 em 27/12/2026), bem acima de roçadeiras 2 tempos de entrada — não compensa para uso muito esporádico em quintal pequeno',
      'Anúncio recente sem avaliações públicas no Mercado Livre (1 vendido e apenas 2 unidades disponíveis na consulta de 27/12/2026)',
      'Carretel de fio de nylon não consta na lista de itens inclusos da descrição (apenas lâmina de 2 pontas)',
      'Exige troca periódica de óleo no cárter (100 mL) e revisões na rede autorizada para manter os 3 anos de garantia oficial',
    ],
    bestFor: 'Proprietários de sítios, chácaras e áreas verdes frequentes, além de profissionais de jardinagem/condomínios que trabalham em barrancos e valorizam economia, baixo ruído, partida suave e zero mistura 2T.',
    avoidIf: 'Você precisa apenas roçar um quintal pequeno poucas vezes ao ano (retorno lento sobre o investimento) ou busca potência bruta acima de 2,0 cv para capoeira pesada e lenhosa.',
    safetyAlerts: [
      {
        title: 'Abasteça o cárter (100 mL) antes da primeira partida',
        text: 'Por ser um motor **4 tempos (GX35)**, coloque **100 mL de óleo SAE 10W-30** no cárter antes de ligar pela primeira vez e abasteça o tanque de **630 mL apenas com gasolina comum pura** — nunca misture óleo na gasolina.',
      },
      {
        title: 'Confirme o registro da garantia de 3 anos na NF',
        text: 'O anúncio exibe 12 meses na descrição (e "Sem garantia" no rodapé automático do ML), mas a política oficial da Honda Brasil para a UMK435 é de **3 anos de garantia** mediante revisões periódicas na rede autorizada. Confira o certificado junto à nota fiscal da concessionária.',
      },
      {
        title: 'Distância mínima de 15 m e ausência de carretel de nylon',
        text: 'O manual oficial exige manter pessoas e animais a pelo menos **15 metros** durante a operação. Além disso, o anúncio lista apenas a **lâmina de 2 pontas** — se precisar de fio de nylon, confirme antes ou adquira o cabeçote à parte.',
      },
    ],
    specs: [
      { label: 'Motor', value: 'Honda GX35 — 4 tempos, OHC, monocilíndrico' },
      { label: 'Cilindrada', value: '35,8 cm³' },
      { label: 'Potência oficial', value: '1,4 CV a 7.000 rpm (1,0 kW)' },
      { label: 'Posição de operação', value: 'Qualquer posição (360°)' },
      { label: 'Combustível', value: 'Gasolina comum pura (sem óleo misturado)' },
      { label: 'Tanque de combustível', value: '630 mL' },
      { label: 'Cárter de óleo', value: '100 mL (óleo recomendado: SAE 10W-30 SJ JASO MA)' },
      { label: 'Partida', value: 'Manual (retrátil)' },
      { label: 'Transmissão / Guidão', value: 'Eixo rígido / Guidão tipo U (bicicleta)' },
      { label: 'Dimensões (C × L × A)', value: '1.928 × 637 × 444 mm' },
      { label: 'Peso oficial', value: '7,49 kg (site oficial) / ~7,2 kg seco (descrição ML)' },
      { label: 'Acessórios neste anúncio ML', value: 'Lâmina 2 pontas, cinto ergonômico, kit ferramentas, óculos, óleo Honda 10W-30 e graxa Pro Honda' },
      { label: 'Garantia oficial Honda', value: '3 anos (2 primeiras revisões com mão de obra grátis)' },
    ],
    customFaqs: [
      {
        question: 'Preciso misturar óleo 2 tempos na gasolina da Honda UMK435?',
        answer: 'Não. A UMK435 usa motor 4 tempos Honda GX35: vai gasolina comum pura no tanque (630 mL) e óleo SAE 10W-30 em reservatório separado no cárter (100 mL).',
      },
      {
        question: 'A Honda UMK435 pode trabalhar inclinada em barrancos?',
        answer: 'Sim. Segundo a ficha técnica oficial da Honda, o motor GX35 foi projetado para operar em qualquer posição (360°) sem falha de lubrificação.',
      },
      {
        question: 'Qual a garantia real da Honda UMK435?',
        answer: 'No site oficial da Honda Motores e Máquinas, a garantia é de 3 anos (com mão de obra grátis nas duas primeiras revisões periódicas feitas em rede autorizada). Confira o registro da nota fiscal emitida pela concessionária ao receber o produto.',
      },
      {
        question: 'O anúncio inclui óleo, graxa e carretel de nylon?',
        answer: 'O anúncio da Moto Clube Honda inclui 1 frasco de Óleo Honda 10W-30, 1 Graxa Pro Honda, lâmina de 2 pontas, cinto ergonômico, kit de ferramentas e óculos de proteção. O carretel de nylon não consta na lista de itens inclusos.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '068',
    slug: 'rocadeira-toyama-tbc40x-4s-4-tempos',
    name: 'Roçadeira Toyama TBC40X-4S Gasolina 4T 38,9cc 1,6hp',
    h1Title: 'Roçadeira Toyama TBC40X-4S 4 Tempos é Boa? Análise para Sítio e Chácara',
    brand: 'Toyama',
    sku: '311-001',
    availability: 'https://schema.org/InStock',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Toyama TBC40X-4S 4T é Boa? Vale a Pena?',
    metaDescription: 'Análise da roçadeira 4 tempos Toyama TBC40X-4S (38,9 cc, 1,6 hp): manual oficial, consumo real, relatos de 750 avaliações e alertas de peças.',
    summaryAnswer: 'A roçadeira a gasolina Toyama TBC40X-4S (38,9 cc, motor 4 tempos de 1,6 hp) é indicada para chácaras, sítios e condomínios com restrição de ruído que buscam economia de combustível e fim da mistura de óleo na gasolina. Ela corta grama, ervas daninhas e vegetação de média densidade com boa eficiência (4,7/5 em 750 avaliações no ML), mas entrega menos força bruta que modelos maiores 2 tempos e exige atenção à disponibilidade de peças de reposição na sua região.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_725534-MLA99529454176_122025-F.webp',
    price: 'R$ 1.088,99',
    priceNum: 1088.99,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/2mrycba',
    manualUrl: 'https://toyama.com.br/manuais/TY_TBC40X-4S_MA_M_R02.pdf',
    extraManualUrl: 'https://toyama.com.br/fichas-tecnicas/ro%C3%A7adeiras/TY_311-001_TBC40X-4S_DS_M_REV00.pdf',
    extraManualLabel: 'Ficha Técnica Oficial Toyama TBC40X-4S (PDF) ↗',
    extraManualLinks: [
      {
        url: 'https://toyama.com.br/produto/rocadeira-toyama-x-tbc40x-4s/',
        label: 'Página Oficial Toyama TBC40X-4S (311-001) ↗',
      },
    ],
    manualNote: 'Documentação oficial Toyama (código `311-001`) localizada: Manual do Proprietário PDF (`R02`), Ficha Técnica PDF (`REV00`) e página oficial do produto. Confronto entre os dados oficiais e o anúncio do Mercado Livre em 27/12/2026: (1) **Tanque de combustível** — `800 mL` na ficha oficial e na ficha técnica do ML, mas a descrição corrida do anúncio menciona `750 mL` (prevalece `800 mL` da ficha oficial); (2) **Cilindrada e potência** — `38,9 cc` / `1,6 hp` confirmados; (3) **Cárter de óleo** — `80 mL` de óleo `10W-30` confirmado (nunca misture óleo na gasolina); (4) **Garantia** — não exibida em campo dedicado do anúncio (comprador cita 3 meses pela assistência técnica; confirme o certificado físico e a NF no recebimento); (5) **Vela de ignição** — especificada no manual, marca não informada no anúncio (comprador recomenda conferir e trocar por **NGK** equivalente); (6) **Acessórios inclusos** — funil, cinto de apoio, kit de ferramentas, carretel de nylon e disco de corte 3 pontas (`255 × 1,4 mm`).',
    thermometer: 'Análise qualitativa baseada em **750 avaliações** (**366 comentários**, nota **4,7/5** na consulta de 27/12/2026), vendedor **Agro Ferramentas CO** (MercadoLíder Platinum, +10 mil vendas; +50 unidades disponíveis, não exibido como Loja Oficial) e registros externos no Reclame Aqui. Pontos positivos recorrentes: **forte economia de combustível** (um usuário relatou cerca de **500 mL/h** em grama alta com nylon), durabilidade, leveza relativa (**8,2 kg**) e bom custo-benefício — inclusive comprador adquirindo a segunda unidade igual. Alertas práticos: (1) **vela de ignição** — avaliador sugere substituir a vela original por **NGK** compatível; (2) **força vs motores 2T maiores** — proposta 4T de 38,9 cc entrega menos torque bruto que máquinas 2T acima de 43 cc; (3) **peças de reposição (Reclame Aqui 2025)** — relatos de 20/02/2025 (tanque rachado sem peça) e 20/03/2025 (insatisfação pós-compra no ML), então verifique assistência Toyama na sua região; (4) **primeiro uso** — abasteça **80 mL de óleo 10W-30** no cárter antes de ligar. Avaliações filtradas de 1 a 3 estrelas não puderam ser abertas nesta consulta; preço registrado com 45% OFF sobre R$ 1.999,99 (12x R$ 105,71), frete grátis nacional (prazo conforme CEP), devolução grátis em 30 dias e Compra Garantida.',
    pros: [
      'Motor 4 tempos (38,9 cc / 1,6 hp): usa gasolina comum pura no tanque (800 mL) e óleo 10W-30 separado no cárter (80 mL), com menor fumaça e menos ruído',
      'Economia real relatada: compradores destacam baixo consumo de combustível (relato de cerca de 500 mL/h em uso severo com nylon)',
      'Alta validação no ML: 4,7/5 em 750 avaliações (366 comentários) e vendedor MercadoLíder Platinum com +50 unidades em estoque',
      'Kit completo na caixa: carretel de nylon, disco de corte de 3 pontas (255 × 1,4 mm), cinto de apoio, funil e kit de ferramentas',
    ],
    cons: [
      'Força bruta menor que máquinas 2 tempos acima de 43 cc (ponto ponderado pelos próprios compradores)',
      'Há relato de comprador recomendando substituir a vela original por uma vela NGK equivalente indicada no manual',
      'No Reclame Aqui há relatos de 2025 sobre dificuldade para encontrar peças específicas de reposição (ex.: tanque de combustível)',
      'Prazo oficial de garantia não exibido em campo dedicado do anúncio no Mercado Livre (conferir certificado e NF ao receber)',
    ],
    bestFor: 'Donos de chácaras e sítios de porte pequeno a médio que preferem abastecimento prático (sem misturar óleo 2T), menos fumaça, menor barulho e economia de combustível em grama, ervas daninhas e vegetação rasteira.',
    avoidIf: 'Você precisa derrubar capoeira muito fechada, lenhosa ou grandes áreas de pasto pesado com foco em torque máximo, ou não tem assistência Toyama nem loja de peças acessível na cidade.',
    safetyAlerts: [
      {
        title: 'Abasteça 80 mL de óleo 10W-30 no cárter antes da primeira partida',
        text: 'Por ser um motor **4 tempos**, coloque **80 mL de óleo 10W-30** no cárter antes de ligar pela primeira vez e abasteça o tanque (**800 mL**) apenas com **gasolina comum pura** — nunca misture óleo na gasolina.',
      },
      {
        title: 'Distância mínima de 15 m e atenção à vela de ignição',
        text: 'O manual oficial exige manter pessoas e animais a pelo menos **15 metros** durante a operação. Compradores também recomendam conferir a vela original e, se necessário, substituí-la por uma **NGK** equivalente especificada no manual.',
      },
      {
        title: 'Verifique assistência, peças e prazo de garantia',
        text: 'Há registros públicos no Reclame Aqui (2025) relatando dificuldade para localizar peças como o tanque de combustível. Confirme também o **certificado de garantia** e a nota fiscal ao receber, já que o prazo não aparece em campo dedicado do anúncio.',
      },
    ],
    specs: [
      { label: 'Motor', value: '4 tempos, monocilíndrico, refrigerado a ar' },
      { label: 'Cilindrada', value: '38,9 cc' },
      { label: 'Potência máxima', value: '1,6 hp' },
      { label: 'Rotação máxima', value: '10.000 rpm' },
      { label: 'Tanque de combustível', value: '800 mL (gasolina comum pura)' },
      { label: 'Cárter de óleo', value: '80 mL (óleo 10W-30)' },
      { label: 'Partida / Carburador', value: 'Manual retrátil / Diafragma' },
      { label: 'Guidão / Eixo', value: 'Guidão bicicleta (aberto) / Eixo reto rígido 8 mm' },
      { label: 'Peso líquido', value: '8,2 kg' },
      { label: 'Lâmina inclusa (anúncio ML)', value: 'Disco 3 pontas (255 × 1,4 mm)' },
      { label: 'Acessórios inclusos (ML)', value: 'Funil, cinto de apoio, kit de ferramentas, carretel de nylon e disco 3 pontas' },
      { label: 'Distância de segurança (manual)', value: 'Manter pessoas e animais a pelo menos 15 m' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira Toyama TBC40X-4S precisa misturar óleo na gasolina?',
        answer: 'Não. Como é motor 4 tempos, usa gasolina comum pura no tanque (800 mL) e 80 mL de óleo 10W-30 no cárter separado.',
      },
      {
        question: 'A Toyama TBC40X-4S é econômica mesmo?',
        answer: 'Sim — esse é o ponto mais elogiado nas 750 avaliações do anúncio no ML, com relato de uso severo consumindo cerca de 500 mL/h com nylon.',
      },
      {
        question: 'O que vem na caixa da Toyama TBC40X-4S?',
        answer: 'Segundo o anúncio: roçadeira TBC40X-4S, carretel de fio de nylon, disco de corte de 3 pontas (255 × 1,4 mm), cinto de apoio, funil e kit de ferramentas.',
      },
      {
        question: 'A Toyama TBC40X-4S dá conta de mato mais grosso?',
        answer: 'Com 38,9 cc (1,6 hp) e disco de 3 pontas, corta grama, ervas daninhas e vegetação de média densidade. Para capoeira muito pesada e uso bruto contínuo, o próprio público lembra que roçadeiras de maior cilindrada entregam mais torque.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '069',
    slug: 'rocadeira-honda-umk450-4-tempos',
    name: 'Roçadeira Honda UMK450 47,9cc 4 Tempos Profissional',
    h1Title: 'Roçadeira Honda UMK450 4 Tempos Profissional é Boa? Análise Completa',
    brand: 'Honda',
    sku: 'UMK450TUEBT',
    availability: 'https://schema.org/InStock',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Honda UMK450 4 Tempos é Boa? Vale a Pena?',
    metaDescription: 'Análise da roçadeira profissional Honda UMK450 (47,9 cc, 2,0 hp, 4 tempos): manual oficial, operação 360°, erros do anúncio e cuidados de garantia.',
    summaryAnswer: 'A roçadeira profissional Honda UMK450 (47,9 cc, motor 4 tempos de 2,0 hp) é indicada para sítios médios e grandes, pastos, pomares e prestadores de serviço que precisam de mais torque sem abrir mão de gasolina pura (sem mistura 2T), menor fumaça e operação em qualquer posição (360°). A oferta no Mercado Livre (R$ 2.750,00 em 27/12/2026, em até 10x sem juros) inclui lâmina de 3 facas, carretel de nylon automático e arnês, mas exige checagem do prazo de garantia estendida junto à concessionária.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_770489-MLB121918272985_112026-F-rocadeira-honda-umk450-origina-4-tempos-profissional.webp',
    price: 'R$ 2.750,00',
    priceNum: 2750,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/2mJEbwo',
    manualUrl: 'https://www.honda.com.br/motores-e-maquinas/sites/hpf/files/2022-04/MP%20UMK450T%20%282022%29%20%284MVR5B01-00X4M-VR5-B010%29web.pdf',
    extraManualUrl: 'https://www.honda.com.br/motores-e-maquinas/sites/hpf/files/2019-05/4MVR5B000_PT-BR-Bilingue_WEB_0.pdf',
    extraManualLabel: 'Manual Bilíngue Oficial Honda UMK450T 2019 (PDF) ↗',
    manualNote: 'Manuais oficiais em PDF localizados: Manual do Proprietário Honda UMK450T (2022) e Manual Bilíngue (2019). Confronto entre os dados oficiais e o anúncio do Mercado Livre em 27/12/2026: (1) **Erro de unidade na ficha do ML** — o cadastro estruturado exibe `630 L` e `130 L` (litros), mas as capacidades reais são **`630 mL` de gasolina** e **`130 mL` de óleo** no cárter; (2) **Óleo no cárter** — o anúncio não informa óleo de brinde; providencie óleo 4T adequado antes da primeira partida; (3) **Garantia** — o anúncio exibe `90 dias` de fábrica, portanto confirme com o vendedor **MAGRIL MOTOCICLETAS** a aplicação do Termo de Garantia oficial Honda (pág. 85 do PDF); (4) **Armazenamento** — a descrição sugere não guardar com gasolina nem óleo (esvaziar gasolina em pausas longas faz sentido, mas **nunca dê partida sem os 130 mL de óleo no cárter**); (5) **Troca da lâmina** — a porca possui **rosca à esquerda** (`24,0 N·m` / `2,5 kgf·m`); (6) **Regulagem em baixa altitude** — o manual orienta reajuste do carburador em autorizada quando necessário.',
    thermometer: 'Análise qualitativa da oferta (27/12/2026): **amostra pequena de avaliações públicas neste anúncio** — **1 avaliação (5,0/5, 4 vendidos)** com elogio curto, insuficiente para análise estatística de reclamações recorrentes. **Credibilidade do vendedor:** **MAGRIL MOTOCICLETAS** exibe selo **MercadoLíder Gold** (+10 mil vendas, bom atendimento e entrega no prazo) e se identifica como concessionária Honda há mais de 55 anos (não exibe selo de Loja Oficial ML). Condições registradas em 27/12/2026: **R$ 2.750,00** (27% OFF sobre R$ 3.800,00), **10x R$ 275,00 sem juros**, frete grátis nacional (prazo conforme CEP), **+25 unidades disponíveis**, devolução grátis em 30 dias e Compra Garantida. Checklist antes de fechar: (1) confirme no campo de perguntas se a nota fiscal ativa a **garantia estendida oficial Honda** além dos 90 dias exibidos; (2) providencie **óleo 4T** à parte antes da primeira partida; (3) confira o kit completo na entrega (lâmina de 3 facas, carretel automático, arnês e ferramentas).',
    pros: [
      'Motor Honda 4 tempos 47,9 cm³ / 2,0 hp a 7.000 rpm: mais torque para vegetação densa usando gasolina comum pura (sem óleo misturado)',
      'Opera em qualquer posição (360°): lubrificação adequada em barrancos e encostas',
      'Kit completo de série: inclui lâmina de 3 facas, carretel de nylon automático, arnês e kit de ferramentas/chaves',
      'Condição comercial forte em 27/12/2026: R$ 2.750,00 (27% OFF), 10x sem juros, frete grátis e +25 unidades em concessionária Honda (MAGRIL MOTOCICLETAS, MercadoLíder Gold)',
    ],
    cons: [
      'Amostra pequena de avaliações no Mercado Livre: apenas 1 avaliação (5,0/5, 4 vendidos) até 27/12/2026',
      'Garantia exibida no anúncio de apenas 90 dias: confirme com a concessionária a aplicação do termo oficial Honda no certificado',
      'Peso seco de 8,4 kg: mais pesada que modelos 4T menores — exige bom ajuste do arnês em jornadas longas',
      'Ficha estruturada do ML contém erro grave de unidade (630 L e 130 L em vez de mL)',
    ],
    bestFor: 'Produtores rurais, sitiantes e profissionais de roçada que encaram vegetação densa em áreas médias ou grandes e preferem motor 4 tempos (2,0 hp) sem mistura 2T, já com lâmina de 3 facas e carretel automático.',
    avoidIf: 'Você precisa apenas de acabamento leve em quintal pequeno (custo e peso acima do necessário) ou não quer acompanhar trocas periódicas de óleo no cárter (130 mL) nem tem assistência Honda próxima.',
    safetyAlerts: [
      {
        title: 'Capacidades reais em mL (erro de cadastro "L" no ML)',
        text: 'A ficha estruturada do anúncio exibe **630 L e 130 L** por erro de digitação. Os valores reais do manual são **630 mL de gasolina comum pura** no tanque e **130 mL de óleo 4T** no cárter (não incluso de brinde — providencie antes da primeira partida).',
      },
      {
        title: 'Rosca à esquerda na porca da lâmina (24,0 N·m)',
        text: 'Na troca da lâmina de 3 facas, o manual oficial Honda indica **rosca à esquerda** com torque de **24,0 N·m (2,5 kgf·m)** — gire no sentido inverso ao de um parafuso comum.',
      },
      {
        title: 'Confirme a garantia além dos 90 dias exibidos',
        text: 'O anúncio informa **90 dias** de garantia de fábrica. Antes de fechar, pergunte à concessionária **MAGRIL MOTOCICLETAS** como é registrado o **Termo de Garantia oficial Honda** (pág. 85 do manual) na nota fiscal.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Honda / UMK450T / UMK450TUEBT' },
      { label: 'Motor', value: '4 tempos, OHC, monocilíndrico' },
      { label: 'Cilindrada', value: '47,9 cm³' },
      { label: 'Potência líquida / rotação', value: '2,0 hp a 7.000 rpm' },
      { label: 'Posição de operação', value: 'Qualquer posição (360°)' },
      { label: 'Combustível', value: 'Gasolina comum pura (sem óleo misturado)' },
      { label: 'Tanque de combustível', value: '630 mL (atenção ao erro "630 L" na ficha do ML)' },
      { label: 'Cárter de óleo', value: '130 mL (atenção ao erro "130 L" na ficha do ML)' },
      { label: 'Transmissão / Controle', value: 'Eixo rígido / Guidão tipo U' },
      { label: 'Partida', value: 'Manual' },
      { label: 'Peso seco', value: '8,4 kg' },
      { label: 'Acessórios inclusos (ML)', value: 'Lâmina 3 facas, cortador/carretel de nylon automático, arnês, kit de ferramentas e chaves' },
      { label: 'Torque porca da lâmina (manual)', value: '24,0 N·m (2,5 kgf·m) — rosca à esquerda' },
    ],
    customFaqs: [
      {
        question: 'A Honda UMK450 precisa misturar óleo 2 tempos na gasolina?',
        answer: 'Não. Trata-se de motor 4 tempos (47,9 cm³): usa gasolina comum pura no tanque (630 mL) e 130 mL de óleo em reservatório separado no cárter.',
      },
      {
        question: 'A Honda UMK450 pode trabalhar em qualquer posição?',
        answer: 'Sim. A ficha técnica informa operação em qualquer posição (360°), adequada para barrancos e encostas.',
      },
      {
        question: 'O que vem na caixa da Honda UMK450 neste anúncio?',
        answer: 'Segundo o anúncio: roçadeira UMK450T, lâmina de 3 facas, cortador com fio de nylon automático, arnês e kit de ferramentas/chaves. Não consta óleo de brinde.',
      },
      {
        question: 'O tanque da Honda UMK450 é de 630 litros mesmo?',
        answer: 'Não — isso é um erro de unidade no cadastro do Mercado Livre. As capacidades reais são 630 mL de gasolina e 130 mL de óleo no cárter.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '070',
    slug: 'rocadeira-truerza-52cc-4-tempos',
    name: 'Roçadeira a Gasolina 4 Tempos 52cc Truerza',
    h1Title: 'Roçadeira Truerza 52cc 4 Tempos é Boa? Análise Sincera para Sítio e Jardim',
    brand: 'Truerza',
    availability: 'https://schema.org/InStock',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Truerza 52cc 4T é Boa? Marca e Análise',
    metaDescription: 'A marca Truerza é boa? Análise da roçadeira 52cc 4 tempos: ficha do anúncio, pontos positivos, alertas reais e cuidados antes de comprar.',
    summaryAnswer: 'A roçadeira a gasolina Truerza 52cc 4 tempos é uma opção de entrada (R$ 677,87 em 27/12/2026, em 10x sem juros) voltada para manutenção leve de jardins, chácaras e quintais para quem quer evitar mistura de óleo 2T na gasolina e busca menor ruído. Apesar do preço atraente e do kit cheio de acessórios (+1.000 vendidos), não há manual oficial público, o anúncio traz um erro grave na capacidade de óleo (1 L) e compradores relatam que a força real não acompanha o disco de vídea de 40 dentes incluso.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_698778-MLB123941642717_122026-F.webp',
    price: 'R$ 677,87',
    priceNum: 677.87,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/21hNHkh',
    manualUrl: null,
    manualNote: 'Não foi localizado site oficial brasileiro, manual público em PDF nem perfil consolidado no Reclame Aqui para a marca **Truerza** até 27/12/2026. Confronto técnico entre os dados do anúncio do Mercado Livre e boas práticas de roçadeiras 4 tempos: (1) **Capacidade de óleo no cárter (ALERTA GRAVE)** — a tabela estruturada do ML exibe `1 L`, mas colocar 1 litro de óleo em um cárter portátil inunda e danifica o motor; confira obrigatoriamente o manual impresso e o nível da vareta medidora antes de ligar; (2) **Potência declarada (`2,5 hp`)** — sem manual oficial público para confirmação, e comprador relata que o motor não segura bem o disco de vídea de 40 dentes; (3) **Manual físico** — criticado nas avaliações pela baixa clareza; (4) **Garantia de fábrica** — omitida no bloco principal do anúncio (confirme o prazo com o vendedor **TORVELA PRO**); (5) **Carretel e parafusos** — relatos de carretel frágil e parafuso com defeito de fábrica (inspecione nos 30 dias de devolução grátis).',
    thermometer: 'Análise qualitativa baseada em **295 avaliações** (**145 comentários**, nota **4,5/5** e **+1.000 vendidos** na consulta de 27/12/2026), vendedor **TORVELA PRO** (MercadoLíder Platinum, +50 mil vendas; +50 disponíveis, não exibido como Loja Oficial). Pontos positivos recorrentes: **baixo nível de ruído**, facilidade para dar partida, entrega rápida e bom custo-benefício para tarefas leves em jardins e chácaras (R$ 677,87 com 47% OFF sobre R$ 1.279,00, 10x R$ 67,79 sem juros e frete grátis nacional conforme CEP). Alertas práticos: (1) **nunca coloque 1 L de óleo no cárter** — erro grave de preenchimento na ficha do ML; respeite sempre a vareta medidora e o manual físico; (2) **força limitada para disco de vídea 40 dentes** — relato direto aponta que o motor atende os demais discos, mas sofre com o disco de 40 dentes; (3) **acabamento e manual** — críticas ao manual impresso, carretel problemático (resolvido com troca) e parafuso com defeito de fábrica. Inspecione todas as peças nos **30 dias de devolução grátis** (Compra Garantida).',
    pros: [
      'Preço de entrada para motor 4 tempos (R$ 677,87 em 10x sem juros): usa gasolina sem mistura de óleo 2T, com menor ruído segundo os compradores',
      'Boa validação comercial no anúncio: 4,5/5 em 295 avaliações (145 comentários) e +1.000 vendidos em vendedor MercadoLíder Platinum (TORVELA PRO)',
      'Kit completo de acessórios: lâmina 3 dentes, disco 40 dentes, lâmina reta, cabeçote/carretel, alça de ombro, chaves, funil, vela extra e filtro reserva',
      'Eixo reto rígido, guidão aberto com regulagem, sistema antivibração e guarda de segurança',
    ],
    cons: [
      'Erro crítico na ficha do ML: anuncia Capacidade do tanque de óleo de 1 L — colocar 1 litro inunda e danifica o motor (confira a vareta de nível e o manual impresso)',
      'Ausência de site oficial brasileiro, manual PDF público, garantia explícita no bloco principal e rede de assistência conhecida',
      'Potência real abaixo da expectativa: comprador relata que o motor não tem força para o disco de vídea de 40 dentes incluso',
      'Menções nas avaliações a manual confuso, carretel problemático (resolvido com troca) e parafuso com defeito de fábrica',
    ],
    bestFor: 'Quem procura uma roçadeira 4 tempos de baixo custo para manutenção leve em chácaras, quintais e jardins, aceitando fazer ajustes iniciais (carretel, parafusos) e buscar peças de reposição por conta própria.',
    avoidIf: 'Você precisa de máquina robusta para uso profissional diário, capoeira fechada ou corte pesado com disco de 40 dentes, ou depende de assistência técnica autorizada próxima, manual completo e garantia estendida declarada.',
    safetyAlerts: [
      {
        title: 'NÃO coloque 1 litro de óleo no cárter!',
        text: 'A ficha estruturada do Mercado Livre traz o erro grave **"Capacidade do tanque de óleo: 1 L"**. Roçadeiras portáteis 4T usam apenas uma pequena fração disso — colocar 1 L inunda e danifica o motor. Confira obrigatoriamente o **manual impresso da caixa e o nível da vareta medidora** antes da primeira partida.',
      },
      {
        title: 'Força limitada com o disco de vídea de 40 dentes',
        text: 'Comprador no próprio anúncio relata que o motor lida bem com os demais discos em serviços leves, mas **não tem potência suficiente para o disco de vídea de 40 dentes** incluso no kit.',
      },
      {
        title: 'Sem site/manual PDF oficial — inspecione na chegada',
        text: 'Não há site oficial, manual PDF público nem garantia declarada no bloco principal da **Truerza**. Avaliações também citam carretel frágil e parafuso defeituoso: teste e confira todas as peças dentro da janela de **30 dias de devolução grátis**.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Truerza / Roçadeira Gasolina' },
      { label: 'Motor / Cilindrada', value: '4 tempos / 52 cc' },
      { label: 'Potência declarada', value: '2,5 hp (sem manual oficial público para confirmação)' },
      { label: 'Rotação máx. / marcha lenta', value: '10.000 rpm / 3.000 rpm' },
      { label: 'Tanque de combustível', value: '1 L (gasolina pura)' },
      { label: 'Capacidade do cárter de óleo', value: 'Não confirmada — ficha ML exibe "1 L" (erro grave de cadastro; confira na vareta)' },
      { label: 'Óleo recomendado (descrição ML)', value: '20W-50 (preferencial) ou 15W-40' },
      { label: 'Partida / Ignição / Carburador', value: 'Manual retrátil / Eletrônica / Diafragma' },
      { label: 'Eixo / Guidão / Comprimento', value: 'Reto rígido / Aberto com regulagem / 1,65 m' },
      { label: 'Diâmetro de corte', value: '25,5 cm (disco) / 25 cm (fio)' },
      { label: 'Peso (ficha ML)', value: '9 kg' },
      { label: 'Garantia / Manual PDF', value: 'Não informados em fonte oficial (30 dias de devolução grátis ML)' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira Truerza 52cc 4 tempos leva mesmo 1 litro de óleo?',
        answer: 'Não. O valor "1 L" exibido na ficha técnica do Mercado Livre é um erro de cadastro. Confira o volume exato no manual impresso da caixa e use sempre o nível indicado na vareta do cárter antes de ligar o motor.',
      },
      {
        question: 'A Truerza 52cc 4 tempos aguenta disco de vídea de 40 dentes?',
        answer: 'Segundo relato de comprador no próprio anúncio, não com folga — o motor funciona bem com os demais discos para trabalhos leves, mas sofre com o disco de vídea de 40 dentes.',
      },
      {
        question: 'Qual óleo usar na roçadeira Truerza 52cc 4 tempos?',
        answer: 'Na descrição do anúncio, o vendedor indica óleo 4 tempos 20W-50 (preferencial para clima quente) ou 15W-40. Confirme sempre no manual impresso que acompanha o produto.',
      },
      {
        question: 'A Truerza tem assistência técnica e peças fáceis no Brasil?',
        answer: 'Não foi localizado site oficial da marca nem rede autorizada pública até 27/12/2026. Por ser uma importação de entrada, considere esse fator antes de comprar para uso contínuo.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '071',
    slug: 'rocadeira-stihl-fs-55',
    name: 'Roçadeira Stihl FS 55',
    h1Title: 'Roçadeira Stihl FS 55 é Boa? Vale a Pena para Sítio e Chácara?',
    brand: 'Stihl',
    availability: 'https://schema.org/LimitedAvailability',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Stihl FS 55 é Boa? Vale a Pena?',
    metaDescription: 'Análise técnica da roçadeira Stihl FS 55 (27,2 cc, 2 tempos, 4,9 kg) para sítios e chácaras: manual oficial, ficha, alertas do anúncio e avaliações reais.',
    summaryAnswer: 'A Stihl FS 55 é uma roçadeira leve a gasolina de 27,2 cc, 2 tempos e 4,9 kg, indicada para grama alta, quintais grandes, chácaras e manutenção periódica de terrenos que não exijam limpeza pesada de capoeira. Embora tenha excelente aprovação no anúncio (4,7/5 em 1.328 avaliações) e manual oficial público, vale atenção redobrada antes da compra: o anúncio tinha apenas 1 unidade em estoque, o vendedor não é Loja Oficial Stihl e a ficha do Mercado Livre contém erros técnicos relevantes.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_698841-MLA99406988204_112025-F.webp',
    price: 'R$ 1.859,07',
    priceNum: 1859.07,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/2UoSRs5',
    manualUrl: 'https://stihlferramentas.vteximg.com.br/arquivos/rocadeira-fs-55-manual-de-instrucao.pdf',
    extraManualUrl: 'https://www.stihl.com.br/pt/informacoes/manuais-instrucoes-seguranca/fs-55-41400122377',
    extraManualLabel: 'Página Oficial do Manual Stihl FS 55 ↗',
    extraManualLinks: [
      {
        url: 'https://bd-sp.canaldapeca.com.br/STIHL/Manual%20de%20Instru%C3%A7%C3%B5es/FS%2055%20R.pdf',
        label: 'Manual Complementar FS 55 R (PDF) ↗',
      },
    ],
    manualNote: 'Manual oficial em português encontrado diretamente no site da Stihl (página atualizada em 24/08/2026 e PDF direto de 1,66 MB), além do manual complementar da linha FS 55 R (raio de segurança de 15 m e uso obrigatório de EPIs). Confronto com o anúncio do Mercado Livre em 27/12/2026: (1) **Erro grave de óleo** — a ficha do ML exibe `Capacidade do tanque de óleo: 5 L`, mas a Stihl FS 55 tem **motor 2 tempos** (mistura de gasolina com óleo 2T no tanque de `330 mL`, sem cárter separado de 5 L); (2) **Inconsistências de cadastro** — a ficha marca `Com guarda de segurança: Não`, `Diâmetro de corte da tanza: 12 cm` e comprimento `1,15 m` (confira o protetor/guarda de corte e as medidas reais ao receber); (3) **Vendedor terceiro (`MMCECOMMERCE`)** — não é Loja Oficial Stihl; confirme a emissão da nota fiscal, eventual exigência de entrega técnica e o prazo real de garantia de fábrica antes de fechar o pedido.',
    thermometer: 'Avaliação no catálogo do Mercado Livre: **4,7/5 em 1.328 avaliações** (**626 comentários**, incluindo avaliações de outros países e +1.000 vendidos no catálogo na consulta de 27/12/2026). Pontos positivos recorrentes: **potência suficiente para grama alta** (incluindo relato de limpeza de área de 300 m²), **originalidade**, **durabilidade** e **bom consumo**. Alertas práticos e limitações: não foi possível abrir o filtro de avaliações de 1 a 3 estrelas nesta sessão. No **Reclame Aqui**, constam relatos pontuais de 2025 e 12/2026 sobre demora em assistência técnica autorizada (caso com mais de 40 dias em 16/03/2025) e defeito recorrente mesmo após entrega técnica (05/12/2025 e 11/12/2026). Cuidado imediato: em 27/12/2026 o anúncio (`MMCECOMMERCE`, +1.000 vendas, bom atendimento e entrega no prazo) tinha **apenas 1 unidade em estoque** (R$ 1.859,07, 7% OFF sobre R$ 1.999,00, 12x R$ 178,69, frete grátis nacional, devolução grátis em 30 dias e Compra Garantida) — confirme se segue ativo, com nota fiscal e itens de segurança do manual.',
    pros: [
      'Conjunto leve e ágil (4,9 kg, 27,2 cc, 1,02 hp): facilita o manuseio prolongado em chácaras, bordas e áreas com grama alta',
      'Alta aprovação dos compradores: 4,7/5 em 1.328 avaliações (626 comentários) no catálogo do ML, com elogios à originalidade, durabilidade e consumo',
      'Documentação oficial acessível: manual em português publicado diretamente no site da Stihl e em PDF direto',
      'Eixo reto com cardã e guidão aberto regulável, além de acessórios básicos listados na ficha (arnês e cabeçote de corte)',
    ],
    cons: [
      'Vendedor não oficial (MMCECOMMERCE): exige confirmar nota fiscal, política de entrega técnica e validade da garantia Stihl antes de fechar',
      'Erros na ficha do Mercado Livre: exibe tanque de óleo de 5 L em motor 2 tempos, guarda de segurança "Não" e comprimento de 1,15 m',
      'Estoque crítico na consulta de 27/12/2026: apenas última unidade disponível no anúncio',
      'Relatos recentes no Reclame Aqui (2025 a 12/2026) citando demora em assistência autorizada (mais de 40 dias em um caso) e defeito recorrente',
    ],
    bestFor: 'Quem busca uma roçadeira leve (4,9 kg) de marca tradicional para grama alta, jardins amplos, chácaras e terrenos residenciais com manutenção leve a moderada.',
    avoidIf: 'Você precisa desbastar capoeira densa, mato lenhoso ou uso profissional pesado contínuo, ou não abre mão de comprar em Loja Oficial ou revenda física com entrega técnica presencial imediata.',
    safetyAlerts: [
      {
        title: 'Motor 2 tempos (mistura no tanque de 330 mL) — erro "5 L" no ML',
        text: 'A ficha do Mercado Livre exibe **"Capacidade do tanque de óleo: 5 L"** por erro de cadastro. A Stihl FS 55 é **2 tempos**: utiliza mistura de gasolina e óleo 2T diretamente no tanque de **330 mL** (não existe reservatório separado de 5 L).',
      },
      {
        title: 'Confirme guarda de segurança, EPIs e raio de 15 m',
        text: 'O anúncio marca `Com guarda de segurança: Não` e `1,15 m` de comprimento. Confira na entrega a presença do **protetor/guarda de corte**, use os EPIs obrigatórios e mantenha **distância mínima de 15 metros** de pessoas e animais (manual FS 55 R).',
      },
      {
        title: 'Vendedor terceiro e última unidade em estoque',
        text: 'O vendedor **MMCECOMMERCE** não é Loja Oficial Stihl e havia apenas **1 unidade disponível** em 27/12/2026. Confirme nota fiscal, eventual exigência de entrega técnica e garantia de fábrica dentro dos 30 dias de devolução grátis.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Stihl / FS 55' },
      { label: 'Motor / Cilindrada', value: '2 tempos / 27,2 cc' },
      { label: 'Potência declarada', value: '1,02 hp' },
      { label: 'Peso declarado', value: '4,9 kg' },
      { label: 'Tanque de combustível', value: '330 mL (mistura gasolina + óleo 2T)' },
      { label: 'Capacidade do tanque de óleo', value: 'Erro na ficha ML ("5 L") — motor 2T não possui cárter separado de 5 L' },
      { label: 'Partida / Transmissão', value: 'Manual / Eixo reto com cardã' },
      { label: 'Guidão', value: 'Aberto com regulagem' },
      { label: 'Sistema antivibração', value: 'Não (segundo ficha do ML)' },
      { label: 'Guarda de segurança', value: 'Não na ficha do ML — conferir obrigatoriamente na caixa' },
      { label: 'Diâmetro de corte (disco / fio)', value: '42 cm (disco) / 12 cm (tanza — possível erro de digitação na ficha)' },
      { label: 'Dimensões listadas', value: 'Comprimento 1,15 m / Largura 30 cm' },
      { label: 'Sistemas de corte / Acessórios', value: 'Fio de nylon / Arnês e cabeçote de corte (comprador cita manual e óculos)' },
      { label: 'Garantia de fábrica', value: 'Não exibida no anúncio — confirmar com o vendedor e na NF' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira Stihl FS 55 usa óleo 2 tempos ou 4 tempos?',
        answer: 'É um motor 2 tempos (27,2 cc) que funciona com mistura de gasolina e óleo 2T no tanque de 330 mL. O campo "tanque de óleo: 5 L" exibido na ficha do Mercado Livre é um erro de cadastro.',
      },
      {
        question: 'Qual é o peso da Stihl FS 55?',
        answer: 'Segundo os dados do anúncio, ela pesa 4,9 kg, sendo uma opção voltada para manuseio leve em quintais, jardins e chácaras.',
      },
      {
        question: 'A Stihl FS 55 dá conta de capoeira pesada?',
        answer: 'Não é a proposta principal de um modelo de 27,2 cc e 1,02 hp. Ela atende melhor grama alta, acabamento e manutenção periódica em áreas leves a moderadas.',
      },
      {
        question: 'Onde baixar o manual oficial da Stihl FS 55?',
        answer: 'O manual está disponível gratuitamente na página oficial da Stihl e em PDF direto nos links de documentação oficial desta página.',
      },
      {
        question: 'Este anúncio é vendido pela Loja Oficial da Stihl?',
        answer: 'Não. Em 27/12/2026, o anúncio era vendido por MMCECOMMERCE (mais de 1.000 vendas, boa reputação e entrega no prazo), com apenas 1 unidade em estoque. Confirme a nota fiscal e o prazo de garantia antes de comprar.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '072',
    slug: 'rocadeira-stihl-fs-85',
    name: 'Roçadeira Stihl FS 85 Lâmina a Gasolina',
    h1Title: 'Roçadeira Stihl FS 85 é Boa? Vale a Pena para Sítio e Chácara?',
    brand: 'Stihl',
    sku: '41372000320',
    availability: 'https://schema.org/InStock',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Stihl FS 85 é Boa? Ficha, Manual e Uso',
    metaDescription: 'Confira se a roçadeira Stihl FS 85 vale a pena para chácara e sítio: motor 2T, peso, manual oficial e avaliações reais de compradores no ML.',
    summaryAnswer: 'A Stihl FS 85 é uma roçadeira a gasolina de 25,4 cc, 2 tempos, 1,3 cv (0,95 kW) e 5,2 kg, com eixo rígido, voltada para manutenção de jardins residenciais, sítios, capim alto, macegas e ervas daninhas pouco densas. O anúncio no Mercado Livre combina 4,8/5 em 85 avaliações, vendedor MercadoLíder Gold e 2 anos de garantia de fábrica declarados, mas traz divergências na ficha técnica (como tanque de óleo: 1 mL e comprimento 2 m) que exigem conferência antes da compra.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_937340-MLA115540714092_082026-F.webp',
    price: 'R$ 1.833,50',
    priceNum: 1833.5,
    priceDate: '27/12/2026',
    affiliateUrl: 'https://meli.la/32PHck9',
    manualUrl: 'https://stihlferramentas.vteximg.com.br/arquivos/rocadeira-fs-80-manual-de-instrucao.pdf',
    extraManualUrl: 'https://www.stihl.com.br/pt/informacoes/manuais-instrucoes-seguranca/fs-85-41370112359',
    extraManualLabel: 'Instrução de funcionamento — Stihl FS 85 ↗',
    extraManualLinks: [
      {
        url: 'https://www.stihl.com.br/pt/ap/rocadeira-fs-85-65',
        label: 'Página Oficial do Produto Stihl FS 85 ↗',
      },
    ],
    manualNote: 'Manual oficial encontrado em português diretamente no site da Stihl (instrução de funcionamento atualizada em 03/11/2024, PDF 2,04 MB), PDF direto da linha FS 80 / FS 85 e página oficial do produto na Stihl Brasil (código de referência 41372000320), além de especificações complementares de revendas autorizadas (Casa do Pica-Pau e Terwal Máquinas). Confronto com o anúncio no Mercado Livre em 27/12/2026: (1) **Erro de cadastro (`tanque de óleo: 1 mL`)** — a Stihl FS 85 tem **motor 2 tempos**; o óleo 2T é misturado à gasolina no próprio tanque de `440 mL`, não existe reservatório separado de `1 mL`; (2) **Divergência no comprimento e diâmetro de corte** — o anúncio marca `2 m` de comprimento e `23 cm` / `28 cm` de diâmetro, enquanto as fichas oficiais e de revendas Stihl indicam `1,76 m` (`176 cm`) sem ferramenta de corte e círculo de corte de até `420 mm` (com lâmina padrão DM 250-3 de `250 mm`); (3) **Divergência no conjunto de acessórios** — a ficha do ML lista disco de 4 pontos e carretel de náilon, mas a descrição do próprio anúncio cita lâmina de corte, lubrificante 100 mL Stihl 8017 H, óculos de proteção, proteção, cinto e manual. Confirme com o vendedor `SITYPET` quais ferramentas de corte acompanham o lote antes da compra.',
    thermometer: 'Avaliação no catálogo do Mercado Livre: **4,8/5 em 85 avaliações** (**35 comentários**, incluindo compradores do Brasil, Uruguai e Argentina, e **+100 vendidos** na consulta de 27/12/2026). Pontos positivos recorrentes: os comentários visíveis (todos 5 estrelas) elogiam **longevidade** (um comprador relata segunda compra após quase 20 anos de uso contínuo do mesmo modelo), **potência do motor** e **confiabilidade**. Alertas práticos e Reclame Aqui: a aba de avaliações de 1 a 3 estrelas não pôde ser aberta na sessão de coleta. Em pesquisa externa no **Reclame Aqui**, existem registros antigos e pontuais (2021 a 2024) sobre necessidade de manutenção preventiva correta e problemas isolados de funcionamento. O principal cuidado prático neste anúncio é validar a entrega técnica e a garantia de 2 anos declarada, pois o vendedor **SITYPET** (MercadoLíder Gold, +5 mil vendas, bom atendimento e entrega no prazo) é Loja Oficial SITYPET no Mercado Livre, mas **não é Loja Oficial Stihl**. Oferta registrada em 27/12/2026: R$ 1.833,50 (5% OFF sobre R$ 1.930,00; 10x R$ 183,35 sem juros; +25 disponíveis; frete grátis, devolução grátis em 30 dias e Compra Garantida).',
    pros: [
      'Conjunto equilibrado (25,4 cc, 1,3 cv, 5,2 kg e eixo rígido): bom compromisso entre peso moderado e transmissão direta de força para grama alta, macegas e prestação de serviços leves',
      'Boa reputação no anúncio: 4,8/5 em 85 avaliações (35 comentários), vendido por SITYPET (MercadoLíder Gold, +5 mil vendas) com +25 unidades disponíveis e 10x sem juros',
      'Garantia declarada de 2 anos de fábrica no anúncio e manual oficial em português disponível no site da Stihl',
      'Segurança e ergonomia confirmadas: sistema antivibração, guarda de segurança, guidão aberto com regulagem e empunhadura multifuncional para uso com uma só mão (destros e canhotos)',
    ],
    cons: [
      'Não é Loja Oficial Stihl: antes de acionar a garantia de 2 anos, vale confirmar com o vendedor como funciona a nota fiscal e eventual exigência de entrega técnica / registro junto à rede autorizada Stihl',
      'Inconsistências na ficha do Mercado Livre: exibe tanque de óleo: 1 mL em motor 2 tempos, comprimento total: 2 m (contra 1,76 m na ficha técnica oficial/revendas) e mistura descrições de disco de 4 pontos na ficha vs lâmina de 3 facas na descrição',
      'Não indicada para capoeira pesada: trata-se de um equipamento de 25,4 cc focado em vegetação leve a moderada, não em limpeza florestal ou mato lenhoso espesso',
    ],
    bestFor: 'Proprietários de sítios, chácaras e jardins grandes ou prestadores de serviço que buscam uma roçadeira leve com eixo rígido, boa durabilidade e versatilidade para trabalhar com lâmina e fio de náilon em capim alto e macegas pouco densas.',
    avoidIf: 'Você precisa desbastar vegetação muito densa, brotos lenhosos ou áreas rurais extensas em jornada pesada diária, ou prefere retirar presencialmente em concessionária autorizada Stihl com entrega técnica no balcão.',
    safetyAlerts: [
      {
        title: 'Motor 2 tempos (mistura no tanque de 440 mL) — erro "1 mL" no ML',
        text: 'A ficha do Mercado Livre exibe **"Capacidade do tanque de óleo: 1 mL"** por erro de cadastro. A Stihl FS 85 utiliza **motor 2 tempos**: o óleo 2T é misturado diretamente à gasolina no tanque de **440 mL**, não existe reservatório separado de 1 mL.',
      },
      {
        title: 'Confirme comprimento, diâmetro de corte e kit de acessórios',
        text: 'O anúncio indica **2 m** de comprimento e mistura **disco de 4 pontos e carretel de náilon** na ficha com **lâmina de corte, lubrificante 100 mL Stihl 8017 H, óculos, proteção e cinto** na descrição (enquanto revendas oficiais apontam **176 cm** sem ferramenta de corte e lâmina **Ø 250 mm**). Confirme o kit exato com o vendedor **SITYPET** antes da compra.',
      },
      {
        title: 'Não é Loja Oficial Stihl — valide NF e garantia de 2 anos',
        text: 'O anúncio oferece **2 anos de garantia de fábrica declarados**, frete grátis e devolução em 30 dias, mas é vendido por **SITYPET** (não é Loja Oficial Stihl). Confirme a emissão da nota fiscal e eventuais exigências de entrega técnica / registro junto à rede autorizada Stihl.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Stihl / FS 85 (ref. oficial 41372000320)' },
      { label: 'Motor / Cilindrada', value: '2 tempos / 25,4 cc (25,4 cm³)' },
      { label: 'Potência declarada', value: '1,29 hp (descrição: 0,95 kW / 1,3 cv)' },
      { label: 'Peso declarado', value: '5,2 kg (sem ferramenta de corte e proteção nas especificações oficiais)' },
      { label: 'Tanque de combustível', value: '440 mL (0,44 L)' },
      { label: 'Capacidade do tanque de óleo', value: 'Erro na ficha ML ("1 mL") — motor 2T usa mistura de gasolina + óleo 2T no tanque de 440 mL' },
      { label: 'Partida / Eixo', value: 'Manual / Eixo reto rígido' },
      { label: 'Guidão / Antivibração / Guarda', value: 'Aberto com regulagem / Sim / Sim' },
      { label: 'Diâmetro de corte (disco / fio)', value: '23 cm (disco) e 28 cm (fio) na ficha ML (Stihl oficial: 420 mm de círculo; lâmina 3 pontas Ø 250 mm)' },
      { label: 'Comprimento total', value: '2 m na ficha ML (revendas autorizadas informam 176 cm sem ferramenta de corte)' },
      { label: 'Nível de potência sonora', value: '109 dB(A) (pressão sonora 94 dB(A) — revendas/manual)' },
      { label: 'Acessórios listados no anúncio', value: 'Ficha: arnês, carretel de náilon, disco de 4 pontos. Descrição: proteção, lubrificante 100 mL Stihl 8017 H, cinto, lâmina de corte, óculos e manual' },
      { label: 'Garantia de fábrica', value: '2 anos (exibida no anúncio ML)' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira Stihl FS 85 usa gasolina pura ou mistura 2 tempos?',
        answer: 'Ela usa motor 2 tempos (25,4 cc), exigindo mistura de gasolina com óleo 2T diretamente no tanque de 440 mL. O campo "tanque de óleo: 1 mL" na ficha do Mercado Livre é um erro de cadastro.',
      },
      {
        question: 'Qual é o peso e a potência da Stihl FS 85?',
        answer: 'Segundo a ficha do anúncio e revendas Stihl, ela entrega 0,95 kW (1,3 cv) e pesa 5,2 kg (sem ferramenta de corte e proteção).',
      },
      {
        question: 'A Stihl FS 85 vem com lâmina ou carretel de náilon?',
        answer: 'Há divergência entre a ficha do anúncio (disco de 4 pontos e carretel de náilon) e a descrição/versão oficial Stihl (lâmina de 3 facas Ø 250 mm, proteção, lubrificante 100 mL, óculos e cinto). Confirme o kit exato com o vendedor antes de finalizar o pedido.',
      },
      {
        question: 'Onde baixar o manual oficial da Stihl FS 85?',
        answer: 'O manual em português está disponível na página oficial da Stihl e em PDF direto da linha FS 80 / FS 85 nos links de documentação oficial desta página.',
      },
      {
        question: 'O anúncio no Mercado Livre oferece garantia de fábrica?',
        answer: 'Sim, em 27/12/2026 o anúncio da SITYPET exibia 2 anos de garantia de fábrica, frete grátis e devolução em 30 dias. Por não ser Loja Oficial Stihl, confirme a emissão de nota fiscal e os requisitos de garantia da marca.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '073',
    slug: 'rocadeira-stihl-fs-120',
    name: 'Roçadeira Stihl FS 120 com Lâmina',
    h1Title: 'Roçadeira Stihl FS 120 é Boa? Vale a Pena para Mato Alto e Capoeira?',
    brand: 'Stihl',
    sku: '4134-200-0396',
    availability: 'https://schema.org/InStock',
    categorySlug: 'rocadeiras-a-gasolina',
    seoTitle: 'Roçadeira Stihl FS 120 é Boa? Vale a Pena?',
    metaDescription: 'Análise da roçadeira Stihl FS 120 (30,8 cc, 1,8 cv, 6,4 kg) para mato alto e capoeira: manual oficial, divergências na ficha do ML e avaliações reais.',
    summaryAnswer: 'A Stihl FS 120 é uma roçadeira a gasolina de 30,8 cc, 2 tempos (2-MIX), 1,8 cv (1,30 kW) e 6,4 kg, projetada para mato emaranhado, capoeiras altas, pecuária, fruticultura e manutenção pesada de sítios. Ela reúne excelente aprovação no catálogo do Mercado Livre (4,8/5 em 221 avaliações e +1.000 vendidos), mas vale conferir antes da compra as divergências da ficha do ML (como tanque 540 mL vs 640 mL oficial), o relato de lâmina ausente na caixa e a validade da garantia de 12 meses com vendedor terceiro.',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_875503-MLA119649149454_112026-F.webp',
    price: 'R$ 2.010,00',
    priceNum: 2010,
    priceDate: '28/12/2026',
    affiliateUrl: 'https://meli.la/1jpqho7',
    manualUrl: 'https://www.stihl.com.br/pt/informacoes/manuais-instrucoes-seguranca/fs-120-41340112376',
    extraManualUrl: 'https://www.stihl.com.br/pt/ap/rocadeira-fs-120-42',
    extraManualLabel: 'Página Oficial do Produto Stihl FS 120 ↗',
    extraManualLinks: [
      {
        url: 'https://comercialscardua.com.br/produtos/maquinas-diversas/aparador-cortador-de-grama/rocadeira-fs-120',
        label: 'Ficha em Revenda Autorizada (Comercial Scardua) ↗',
      },
    ],
    manualNote: 'Manual oficial encontrado diretamente no site da Stihl Brasil (Instrução de funcionamento Stihl FS 120), página oficial do produto (ref. `41342000396`, motor STIHL 2-MIX, compensador, 6,4 kg e círculo de corte de 420 mm) e ficha complementar de revenda autorizada (Comercial Scardua — tanque de `0,64 L` e rotação lenta de `2.800 rpm`). Confronto com o anúncio do Mercado Livre em 28/12/2026: (1) **Divergência no tanque de combustível** — o ML exibe `540 mL`, enquanto revendas autorizadas da Stihl FS 120 no Brasil listam `0,64 L` (`640 mL`); (2) **Pequena divergência no peso** — a Stihl Brasil informa `6,4 kg` sem ferramenta de corte e proteção, contra `6,3 kg` na ficha do ML; (3) **Omissões e marcações `Não` na ficha do ML** — o anúncio omite o diâmetro de corte (`420 mm` oficial) e as dimensões, além de marcar `Não` para sistema antivibração e regulação de guidão (confira diretamente no manual antes da montagem); (4) **Conferência de caixa obrigatória** — filme ou fotografe a abertura da embalagem ao receber, pois há relato de comprador sobre ausência da lâmina de 3 pontas prometida na descrição.',
    thermometer: 'Avaliação no catálogo do Mercado Livre: **4,8/5 em 221 avaliações** (**107 comentários**, incluindo opiniões de outros países, e **+1.000 vendidos** na consulta de 28/12/2026). Pontos positivos recorrentes: compradores elogiam **facilidade de montagem**, **potência em mato variado**, **resistência**, **economia** e **durabilidade** quando a manutenção preventiva é seguida corretamente. Alertas práticos e Reclame Aqui: a aba completa de avaliações de 1 a 3 estrelas não pôde ser aberta na sessão de coleta. Entre os comentários visíveis, há o alerta de **facão/lâmina de 3 pontas não recebido na caixa**. No **Reclame Aqui**, existem registros entre `21/11/2025` e `06/09/2026` relatando defeito após menos de 1 hora de uso (compra via Mercado Livre), perda de força e divergências no atendimento/troca em assistência autorizada (um dos casos marcado como resolvido). Oferta registrada em 28/12/2026: R$ 2.010,00 (12x R$ 193,19; +50 disponíveis; frete grátis nacional, devolução grátis em 30 dias, Compra Garantida e 12 meses de garantia de fábrica declarados). Vendedor: **CRONIK PARTS** (MercadoLíder Gold, +500 vendas, +1.800 seguidores, bom atendimento e entrega no prazo — **não é Loja Oficial Stihl**).',
    pros: [
      'Força para vegetação exigente (30,8 cc, 1,8 cv / 1,30 kW): motor STIHL 2-MIX com compensador (mantém mistura ar-combustível estável mesmo com filtro parcialmente obstruído) e filtro de ar de longa duração',
      'Eixo reto rígido e empunhadura multifuncional: boa transmissão de torque para lâmina de 3 pontas (DM 250-3) em capoeiras altas e mato denso',
      'Alta aprovação e disponibilidade: 4,8/5 em 221 avaliações (107 comentários), +1.000 vendidos, +50 disponíveis, vendedor CRONIK PARTS (MercadoLíder Gold) e 12 meses de garantia de fábrica declarados',
      'Manual oficial acessível: documentação publicada no site da Stihl Brasil',
    ],
    cons: [
      'Vendedor não oficial (CRONIK PARTS): não é Loja Oficial Stihl; confirme nota fiscal e eventual exigência de entrega técnica para não perder a garantia de 12 meses',
      'Alerta de item faltante nos comentários: um comprador avaliando o catálogo relatou que o facão/lâmina de 3 pontas não veio na caixa, apesar de anunciado',
      'Divergências e omissões na ficha do ML: informa tanque de 540 mL (contra 0,64 L / 640 mL em revendas Stihl), peso 6,3 kg (contra 6,4 kg no site oficial), marca Não para sistema antivibração e regulação de guidão, e omite diâmetro de corte e dimensões',
      'Relatos recentes de pós-venda no Reclame Aqui (2025–09/2026): ocorrências sobre defeito após menos de 1 hora de uso em compra via Mercado Livre e dificuldade de atendimento/troca em autorizada',
    ],
    bestFor: 'Donos de sítios, chácaras maiores, áreas agrícolas e prestadores de serviço que precisam encarar mato alto, vegetação emaranhada e capoeiras com um equipamento intermediário de marca consolidada.',
    avoidIf: 'Você precisa apenas aparar grama residencial baixa em quintal pequeno (onde o peso de 6,4 kg e o motor de 30,8 cc sobram), ou prefere retirar em revenda autorizada física com entrega técnica imediata no balcão.',
    safetyAlerts: [
      {
        title: 'Conferência obrigatória da lâmina de 3 pontas ao abrir a caixa',
        text: 'O anúncio promete **lâmina de 3 pontas original Stihl**, mas há relato de comprador no catálogo informando que o **facão não veio na caixa**. Confirme o conteúdo com o vendedor **CRONIK PARTS** antes de comprar e **registre em vídeo ou foto a abertura da embalagem** dentro dos 30 dias de devolução grátis.',
      },
      {
        title: 'Divergências e omissões na ficha do Mercado Livre',
        text: 'O ML exibe tanque de **540 mL** (contra **640 mL / 0,64 L** em revendas autorizadas), peso **6,3 kg** (contra **6,4 kg** no site Stihl) e marca **Não** para sistema antivibração e regulação de guidão, além de omitir o diâmetro de corte (**420 mm** oficial). Confira os dados diretamente no manual Stihl antes da montagem.',
      },
      {
        title: 'Vendedor terceiro (CRONIK PARTS) e garantia de 12 meses',
        text: 'O vendedor **CRONIK PARTS** é MercadoLíder Gold (+500 vendas), mas **não é Loja Oficial Stihl**. Confirme a emissão da nota fiscal e eventuais requisitos de entrega técnica junto à rede autorizada antes de acionar a garantia declarada de **12 meses**.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Stihl / 4134-200-0396 (FS 120)' },
      { label: 'Motor / Cilindrada', value: '2 tempos (2-MIX no site Stihl) / 30,8 cc' },
      { label: 'Potência declarada', value: '1,83 hp na ficha ML (1,8 hp na descrição; Stihl oficial: 1,30 kW / 1,80 PS)' },
      { label: 'Peso declarado', value: '6,3 kg no ML (Stihl oficial: 6,4 kg sem ferramenta de corte e proteção)' },
      { label: 'Tanque de combustível', value: '540 mL no ML (revendas autorizadas informam 640 mL / 0,64 L)' },
      { label: 'Tanque de óleo', value: 'Não informado (motor 2T — mistura de gasolina e óleo 2T no tanque)' },
      { label: 'Partida / Transmissão', value: 'Manual / Eixo reto rígido' },
      { label: 'Guidão / Regulação', value: 'Aberto / Não na ficha ML (confirmar regulagem no manual)' },
      { label: 'Sistema antivibração', value: 'Não na ficha ML (confirmar no manual oficial)' },
      { label: 'Guarda de segurança', value: 'Sim' },
      { label: 'Diâmetro do círculo de corte', value: 'Não informado no ML (Stihl oficial: 420 mm)' },
      { label: 'Acessório anunciado', value: 'Lâmina de 3 pontas original Stihl (há relato de unidade entregue sem o facão)' },
      { label: 'Garantia de fábrica', value: '12 meses (exibida no anúncio ML)' },
    ],
    customFaqs: [
      {
        question: 'A roçadeira Stihl FS 120 é indicada para capoeira alta e mato emaranhado?',
        answer: 'Sim. Segundo a própria Stihl Brasil, a FS 120 (30,8 cc, 1,30 kW / 1,8 cv) foi projetada para mato emaranhado, capoeiras altas, agricultura, pecuária e manutenção de áreas maiores.',
      },
      {
        question: 'A Stihl FS 120 usa motor 2 tempos ou 4 tempos?',
        answer: 'Usa motor 2 tempos (STIHL 2-MIX), com mistura de gasolina e óleo 2T no tanque de combustível (listado como 540 mL no ML e 640 mL em fichas técnicas de revendas autorizadas).',
      },
      {
        question: 'A lâmina de 3 pontas sempre vem inclusa no anúncio?',
        answer: 'O anúncio promete lâmina de 3 pontas original Stihl, mas há comentário de comprador no catálogo relatando não tê-la recebido na caixa. Vale confirmar com o vendedor CRONIK PARTS antes de finalizar e conferir o conteúdo no recebimento.',
      },
      {
        question: 'Onde baixar o manual oficial da Stihl FS 120?',
        answer: 'O manual em português está disponível diretamente na página oficial de manuais da Stihl Brasil nos links de documentação oficial desta página.',
      },
      {
        question: 'Este anúncio é vendido pela Loja Oficial da Stihl?',
        answer: 'Não. Em 28/12/2026, o vendedor era CRONIK PARTS (MercadoLíder Gold, +500 vendas, +50 disponíveis e 12 meses de garantia de fábrica declarados). Confirme a emissão da nota fiscal e eventuais requisitos de garantia junto à Stihl.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '082',
    slug: 'soprador-vulcan-sv260s-26cc',
    categorySlug: 'sopradores-de-folhas',
    brand: 'Vulcan',
    name: 'Soprador Folhas Gasolina Vulcan SV260S 26cc 0,9HP 280km/h',
    h1Title: 'Soprador de Folhas Vulcan SV260S é Bom? Análise Completa para Sítio e Pátio',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Soprador Vulcan SV260S é Bom? Vale a Pena?',
    metaDescription:
      'Análise do soprador de folhas Vulcan SV260S (26cc, 0,9HP, 280 km/h): vendas, Loja Oficial, 278 avaliações reais e erro de vazão no Mercado Livre.',
    price: 'R$ 479,00',
    priceNum: 479,
    priceDate: '30/12/2026',
    affiliateUrl: 'https://meli.la/18UULXA',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_858169-MLA115352535762_082026-F.webp',
    summaryAnswer:
      'O Vulcan SV260S é um soprador portátil a gasolina 2 tempos (26 cc, 0,9 HP / 661,5 W), peso leve de 4,1 kg, velocidade de ar de 280 km/h e autonomia aproximada de 1 hora (650 ml), indicado para varrer folhas secas, restos de grama, pátios, calçadas e áreas verdes em sítios e chácaras. Vendido diretamente pela Loja Oficial Vulcan Trent (+1.000 vendidos, 4,7/5 em 278 avaliações, MercadoLíder Platinum), ele entrega ótimo custo-benefício, mas atenção: não possui função aspirador/triturador, tem bico redondo e traz um erro grave de conversão na vazão de ar do topo do anúncio (7.833 m³/min em vez de 7,83 m³/min).',
    manualUrl: null,
    extraManualLinks: [
      {
        url: 'https://www.vulcanequipamentos.com.br/',
        label: 'Site oficial Vulcan Equipamentos ↗',
      },
      {
        url: 'https://vulcantrent.com.br/',
        label: 'Portal oficial Vulcan Trent (suporte e assistência) ↗',
      },
    ],
    manualNote:
      '**Manual oficial em PDF não localizado publicamente** para download aberto nesta coleta — confira o documento impresso enviado na caixa antes do primeiro abastecimento. **Confronto direto com o anúncio do Mercado Livre em 30/12/2026:** (1) **Erro matemático no destaque do ML (7.833 m³/min)** — a descrição informa **470 m³/h**, que equivale a **7,833 m³/min**; o resumo automático do topo do ML apagou a vírgula e exibiu mil vezes mais vazão que o real; (2) **Dimensões** — a ficha lista **39 cm** como comprimento total, enquanto o equipamento montado mede **34 × 23 × 92 cm**; (3) **Acessórios** — a ficha marca "Inclui acessórios: Não", contradizendo a descrição que relaciona dutos de ar, dosador de combustível e chaves (confira ao abrir a caixa); (4) **Mistura de combustível** — catálogo do modelo indica proporção **25:1 (óleo comum)** ou **50:1 (óleo especial sintético)**; confirme no manual impresso.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,7/5 em 278 avaliações** (**+1.000 vendidos**, sem selo de Mais Vendido, com **+50 disponíveis** na consulta de 30/12/2026). Pontos positivos recorrentes: compradores destacam força do sopro ("abandonei o rastelo"), leveza, bom custo-benefício e autonomia próxima de 1 hora por tanque. Alertas práticos e Reclame Aqui: comentários reais sugerem adaptar um **bico chato** (o bico redondo tende a espalhar folhas para trás) e substituir a **vela original** por uma de marca reconhecida se o motor custar a pegar quando bem quente. Não há reclamações específicas do SV260S indexadas no Reclame Aqui até 30/12/2026 (Vulcan Equipamentos mantém reputação **Ótima, 8,9/10, 93,8% resolvidas**). Oferta registrada em 30/12/2026: **R$ 479,00** (**42% OFF sobre R$ 828,00**; 12x de R$ 46,32 com acréscimo; **+50 disponíveis**; frete grátis para todo o país, devolução grátis em 30 dias, Compra Garantida e 90 dias de garantia de fábrica). Vendedor: **Vulcan Trent** (**Loja Oficial da fabricante no ML**, **MercadoLíder Platinum**, +10 mil vendas, +1.700 seguidores, +1.000 produtos; Bom atendimento, Entrega no prazo).',
    trustIndicators: {
      checkedDate: '30/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+1.000 vendidos (sem selo de Mais Vendido; +50 disponíveis)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Vulcan Trent — Loja Oficial da fabricante, MercadoLíder Platinum com +10 mil vendas (+1.700 seguidores; Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,7 / 5 em 278 avaliações',
        },
      ],
      editorNote:
        'Os indicadores de confiança do anúncio são muito sólidos: +1.000 unidades vendidas, nota 4,7/5 em 278 avaliações reais, estoque amplo (+50 disponíveis) e venda direta pela Loja Oficial Vulcan Trent (MercadoLíder Platinum, frete grátis e devolução em 30 dias). Os pontos de cautela são práticos e simples: garantia curta (90 dias), ausência de função aspirador/triturador e duas dicas valiosas de compradores reais — o bico redondo tende a espalhar folhas para os lados e a vela original pode dificultar a partida a quente.',
    },
    pros: [
      'Ótima confiança de compra: +1.000 vendidos, 4,7/5 em 278 avaliações, Loja Oficial Vulcan Trent, frete grátis e devolução em 30 dias',
      'Leve (4,1 kg) e boa autonomia (~1 h): motor 2 tempos 26 cc (0,9 HP), tanque de 650 ml, consumo 650 ml/h e velocidade de 280 km/h (77,78 m/s)',
      'Ótimo custo-benefício (R$ 479,00 em 30/12/2026): 42% OFF sobre R$ 828,00, com bom retorno em avaliações para uso doméstico e diário',
    ],
    cons: [
      'Somente soprador: não possui função aspirador, triturador, redução de ruído nem antivibração',
      'Bico redondo e vela original: compradores recomendam adaptar bico chato para melhor direcionamento e trocar a vela se notar dificuldade para religar a quente',
      'Erros na ficha técnica do ML: exibe 7.833 m³/min (erro de vírgula — o real é 470 m³/h = 7,83 m³/min), lista Comprimento total: 39 cm contra 92 cm montado e contradiz Inclui acessórios: Não contra dosador de combustível, dutos e chaves',
      'Garantia curta (90 dias) e manual oficial em PDF não localizado publicamente para download aberto',
    ],
    bestFor:
      'Donos de sítios, chácaras, pátios e estacionamentos que querem um soprador leve, portátil e a gasolina (sem fio ou extensão) para amontoar folhas secas e restos de grama.',
    avoidIf:
      'Quem precisa aspirar ou triturar folhas, busca operação silenciosa ou exige garantia estendida de fábrica.',
    safetyAlerts: [
      {
        title: 'Fluxo de ar real de 7,83 m³/min (ignore 7.833 m³/min)',
        text: 'O resumo automático do topo do Mercado Livre apagou a vírgula e exibe **7.833 m³/min**. O dado real descrito no próprio anúncio é **470 m³/h**, que equivale a **7,833 m³/min**.',
      },
      {
        title: 'Mistura 2 tempos e dica da vela na partida a quente',
        text: 'Por ser motor **2 tempos**, nunca abasteça gasolina pura: o catálogo indica **25:1 (óleo comum)** ou **50:1 (óleo especial sintético)** — confirme a proporção exata no manual impresso da caixa. Se notar dificuldade para religar a quente, verifique a vela de ignição.',
      },
      {
        title: 'Somente soprador, ruído e uso de EPIs',
        text: 'O SV260S **não possui redução de ruído nem sistema antivibração** e não aspira/tritura. Use **protetor auricular e óculos de proteção** contra poeira, galhos e detritos arremessados a até 280 km/h.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Vulcan / SV260S Vulcan Trent' },
      {
        label: 'Motor / Cilindrada / Potência',
        value: 'Gasolina 2 tempos / 26 cc / 0,9 HP (661,5 W)',
      },
      { label: 'Rotação máxima / Partida', value: '7.500 RPM / Manual retrátil' },
      { label: 'Velocidade do ar', value: '280 km/h (77,78 m/s)' },
      {
        label: 'Volume / Fluxo de ar',
        value: 'ERRO ML: topo diz 7.833 m³/min (descrição: 470 m³/h = 7,83 m³/min)',
      },
      {
        label: 'Tanque / Consumo / Autonomia',
        value: '650 ml / 650 ml/h / ~1 hora',
      },
      {
        label: 'Mistura de combustível',
        value: '25:1 (óleo comum) ou 50:1 (óleo especial) — catálogo ML',
      },
      {
        label: 'Funções extras',
        value: 'Aspirador: Não | Triturador: Não | Antivibração: Não | Redução ruído: Não',
      },
      {
        label: 'Peso / Dimensões',
        value: '4,1 kg / 34 × 23 × 92 cm (ficha erra ao listar 39 cm como total)',
      },
      {
        label: 'Acessórios inclusos',
        value: 'Dutos de ar, dosador de combustível e chaves (ficha contradiz Inclui acessórios: Não)',
      },
      { label: 'Garantia exibida', value: '90 dias (3 meses de fábrica)' },
    ],
    customFaqs: [
      {
        question: 'O soprador Vulcan SV260S também aspira e tritura folhas?',
        answer:
          'Não. Segundo a ficha técnica do Mercado Livre, ele opera apenas como soprador (Não para aspirador e triturador).',
      },
      {
        question: 'Qual é a autonomia real do Vulcan SV260S?',
        answer:
          'Cerca de 1 hora com o tanque de 650 ml (consumo informado de 650 ml/h), confirmado também por relato de comprador.',
      },
      {
        question: 'Qual é o fluxo de ar real do Vulcan SV260S?',
        answer:
          '470 m³/h (equivalente a 7,83 m³/min). O número 7.833 m³/min exibido no destaque automático do Mercado Livre é um erro de vírgula.',
      },
      {
        question: 'Qual é a mistura de combustível recomendada?',
        answer:
          'Motor 2 tempos: 25:1 com óleo comum ou 50:1 com óleo especial sintético (conforme catálogo do produto — confirme no manual impresso da caixa).',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '084',
    slug: 'soprador-vonder-isv1846b-bateria-36v',
    categorySlug: 'sopradores-de-folhas',
    brand: 'Vonder',
    sku: '60.04.184.600',
    name: 'Soprador de Folhas a Bateria Vonder ISV 1846B 36V com 2 Baterias 4Ah e Carregador',
    h1Title:
      'Soprador de Folhas a Bateria Vonder ISV 1846B (36V, Kit com 2 Baterias): Análise Técnica Completa',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Soprador Vonder ISV 1846B é Bom? Vale a Pena?',
    metaDescription:
      'Soprador de folhas a bateria Vonder ISV 1846B 36V brushless com 2 baterias 4Ah e carregador: leve (2,1 kg), 208 km/h e análise do manual oficial.',
    price: 'R$ 1.820,60',
    priceNum: 1820.6,
    priceDate: '30/12/2026',
    affiliateUrl: 'https://meli.la/28P5m46',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_739865-MLU78571067118_082024-O.webp',
    summaryAnswer:
      'O Vonder ISV 1846B é indicado para quem quer limpar calçadas, jardins, decks, oficinas e áreas de chácaras com alta vazão de ar (828 m³/h) sem lidar com gasolina, óleo 2 tempos ou fumaça. Ele pesa apenas 2,1 kg (corpo), tem motor brushless com 4 níveis mais modo Turbo (208 km/h) e já vem neste kit pronto para usar com 2 baterias intercambiáveis 18 V / 4,0 Ah e carregador duplo bivolt.',
    manualUrl:
      'https://www.vonder.com.br/produto/soprador_de_folhas_bateria_intercambivel_de_18_v__18_v_36_v_sem_baterias_e_sem_carregador_isv_1846b_vonder/12886',
    manualNote:
      '**Página oficial da fabricante localizada** na Vonder (código base **60.04.184.600** — o link do arquivo PDF dentro da própria página da Vonder apresentou erro de codificação/acesso durante a checagem; confira sempre o manual impresso enviado na embalagem). **Confronto direto com o anúncio do Mercado Livre em 30/12/2026:** (1) **Atenção ao código base** — a página oficial da Vonder descreve a versão *bare tool* (sem baterias e sem carregador), enquanto o anúncio analisado no Mercado Livre vende o **kit completo** com **2 baterias 18 V / 4,0 Ah** e **carregador duplo bivolt ICBV 1841**; (2) **Confirmações importantes** — velocidade no modo Turbo (208 km/h), vazão máxima (828 m³/h), rotação (23.000 RPM), ruído (102 dB(A)), peso do corpo (2,1 kg), motor brushless e garantia de 1 ano (90 dias legal + 9 meses contratual; locadoras: 90 dias) conferem entre anúncio e fabricante; (3) **Omissão no anúncio** — o anúncio resume apenas o valor máximo (208 km/h e 828 m³/h), omitindo a tabela dos 4 níveis intermediários, a regra operacional de usar sempre **2 baterias de mesma capacidade (Ah)** e o peso total já com as duas baterias instaladas (não informado publicamente).',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,9/5 em 58 avaliações** (**30 comentários escritos**; o aviso do ML indica inclusão de opiniões de outros países; **+100 vendidos**, posição em mais vendidos não confirmada). **Reputação da marca no Reclame Aqui (dados públicos):** a Vonder possui selo máximo **RA1000**, nota média **9,4/10 nos últimos 6 meses**, **100% das reclamações respondidas** (15 h tempo médio), **95,5% resolvidas** e **89,2% voltariam a fazer negócio**. Pontos positivos recorrentes: compradores destacam a força do modo Turbo para remover folhas presas, a leveza no manuseio, a qualidade das baterias intercambiáveis e a autonomia prática de **25 a 30 minutos na potência máxima**. Alertas práticos e limitações: não foram encontradas reclamações nos 5 comentários visíveis inicialmente no anúncio nem queixas recorrentes específicas do modelo ISV 1846B indexadas no Reclame Aqui (comentários adicionais atrás de "Mostrar todas as opiniões" não auditados nesta coleta). Oferta registrada em 30/12/2026: **R$ 1.820,60** (em até **12x de R$ 174,99**; **+5 disponíveis**). Vendedor: **Vonder — Loja Oficial verificada**, MercadoLíder Platinum (+50 mil vendas; selos "Bom atendimento" e "Entrega no prazo").',
    trustIndicators: {
      checkedDate: '30/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+100 vendidos no anúncio do Mercado Livre (+5 disponíveis em 30/12/2026)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Vonder — Loja Oficial verificada, MercadoLíder Platinum com +50 mil vendas (Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,9 / 5 em 58 avaliações (30 comentários escritos; inclui opiniões de outros países)',
        },
      ],
      editorNote:
        'O conjunto de confiança é muito forte: Loja Oficial Vonder com selo MercadoLíder Platinum, nota 4,9/5 em 58 avaliações e reputação máxima RA1000 da marca no Reclame Aqui (9,4/10 nos últimos 6 meses, 95,5% de resolução). Embora o investimento inicial (R$ 1.820,60) seja superior ao de modelos somente-ferramenta, o kit com 2 baterias 18 V 4,0 Ah + carregador duplo bivolt ICBV 1841 evita surpresas de compra separada e aproveita a linha intercambiável Vonder (IBV).',
    },
    pros: [
      'Pronto para uso com 2 baterias 18 V / 4,0 Ah: sistema 18 V + 18 V = 36 V com carregador duplo bivolt automático (ICBV 1841) incluso',
      'Baterias intercambiáveis: compatíveis com outras ferramentas Vonder da linha I / IBV (18 V)',
      'Leve e potente: apenas 2,1 kg (sem baterias), motor brushless (sem escovas), 4 velocidades + modo Turbo (208 km/h e 828 m³/h)',
      'Operação limpa e prática: sem mistura de combustível, sem partida no cordão e com LEDs indicadores de velocidade e carga individual de cada bateria',
      'Garantia real de 1 ano: 90 dias legal + 9 meses contratual Vonder (para locadoras: 90 dias)',
    ],
    cons: [
      'Exige sempre 2 baterias iguais: não funciona com apenas 1 bateria conectada; ambas precisam ter a mesma capacidade (Ah)',
      'Sem função aspirador ou triturador: atua exclusivamente soprando resíduos leves ou secando superfícies lisas',
      'Autonomia limitada na potência máxima: relato real aponta 25 a 30 min em carga cheia na rotação máxima — grandes áreas exigem par extra de baterias',
      'Preço mais elevado no kit completo: exige investimento acima de R$ 1.800 em razão das duas baterias de 4,0 Ah e carregador duplo',
    ],
    bestFor:
      'Donos de sítios residenciais, chácaras, condomínios e oficinas que limpam folhas, grama cortada, serragem e superfícies molhadas e preferem praticidade sem gasolina, especialmente quem já possui ou pretende montar a linha intercambiável Vonder 18V.',
    avoidIf:
      'Quem precisa soprar folhas úmidas/pesadas em áreas muito extensas por várias horas seguidas sem tomada ou par extra de baterias, ou procura função de aspiração/trituração integrada.',
    safetyAlerts: [
      {
        title: 'Use sempre duas baterias de mesma capacidade (Ah)',
        text: 'O fabricante determina operar o ISV 1846B exclusivamente com **duas baterias conectadas (18 V + 18 V = 36 V)** de **mesma amperagem (Ah)** — nunca misture uma bateria 2,0 Ah com uma 4,0 Ah no mesmo uso.',
      },
      {
        title: 'Ruído de 102 dB(A) mesmo sendo a bateria',
        text: 'Apesar de dispensar motor a combustão, o nível de ruído atinge **102 dB(A)**. Mantenha o uso de **protetor auricular e óculos de proteção** em áreas com poeira e detritos soltos arremessados a até 208 km/h.',
      },
      {
        title: 'Conferência do kit completo na entrega',
        text: 'Como a referência base **60.04.184.600** também existe avulsa (*bare tool*), confira ao abrir a caixa se o pacote traz o **soprador ISV 1846B, 2 baterias 18 V 4,0 Ah, carregador duplo bivolt ICBV 1841 e alça tiracolo**.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Vonder / ISV 1846B / 60.04.184.600 (ferramenta)' },
      { label: 'Alimentação / Motor', value: '18 V + 18 V (36 V), bateria íons de lítio / Brushless' },
      {
        label: 'Baterias e carregador do kit',
        value: '2× 18 V 4,0 Ah (IBV) + carregador duplo bivolt ICBV 1841',
      },
      {
        label: 'Velocidade do ar por nível',
        value: 'Nível 1: 90 / Nível 2: 108 / Nível 3: 133 / Nível 4: 151 / TURBO: 208 km/h',
      },
      {
        label: 'Vazão de ar por nível',
        value: 'Nível 1: 396 / Nível 2: 444 / Nível 3: 528 / Nível 4: 600 / TURBO: 828 m³/h',
      },
      { label: 'Rotação máxima', value: '23.000 RPM' },
      { label: 'Nível de ruído', value: '102 dB(A)' },
      {
        label: 'Peso aproximado (corpo)',
        value: '2,1 kg (peso com as 2 baterias acopladas não informado pelo fabricante)',
      },
      { label: 'Função aspirador / triturador', value: 'Não / Não' },
      {
        label: 'Itens inclusos no kit',
        value:
          'Soprador ISV 1846B, 2 baterias 18V 4,0 Ah, 1 carregador duplo bivolt ICBV 1841, alça tiracolo',
      },
      {
        label: 'Garantia oficial Vonder',
        value: '12 meses (90 dias legal + 9 meses contratual; locadoras: 90 dias)',
      },
    ],
    customFaqs: [
      {
        question: 'O soprador Vonder ISV 1846B já vem com baterias e carregador neste anúncio?',
        answer:
          'Sim. Diferente da versão vendida avulsa (60.04.184.600), o kit deste anúncio inclui 2 baterias de íons de lítio 18 V / 4,0 Ah e 1 carregador duplo bivolt automático ICBV 1841.',
      },
      {
        question: 'O Vonder ISV 1846B funciona com apenas uma bateria?',
        answer:
          'Não. Segundo o fabricante, ele opera exclusivamente com duas baterias conectadas (18 V + 18 V = 36 V), e ambas devem ter a mesma capacidade (Ah).',
      },
      {
        question: 'Quanto tempo dura a bateria do soprador Vonder ISV 1846B?',
        answer:
          'Não há tempo fixo oficial no manual para cada nível; em relatos de compradores, a autonomia média na potência máxima fica entre 25 e 30 minutos com o par de 4,0 Ah.',
      },
      {
        question: 'Qual é a diferença de velocidade entre os níveis e o modo Turbo?',
        answer:
          'Segundo a Vonder: Nível 1 (90 km/h, 396 m³/h), Nível 2 (108 km/h, 444 m³/h), Nível 3 (133 km/h, 528 m³/h), Nível 4 (151 km/h, 600 m³/h) e Turbo (208 km/h, 828 m³/h).',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '085',
    slug: 'pulverizador-vonder-pc-020-20-litros',
    categorySlug: 'pulverizadores-rurais',
    brand: 'Vonder',
    sku: '62.40.020.000',
    name: 'Pulverizador Manual Costal 20 Litros Vonder PC 020',
    h1Title: 'Pulverizador Manual Costal 20L Vonder PC 020: Análise Técnica Completa',
    availability: 'https://schema.org/InStock',
    seoTitle: 'Pulverizador Vonder PC 020 é Bom? Vale a Pena?',
    metaDescription:
      'Pulverizador manual costal Vonder PC 020 20L com 3 bicos e alavanca reversível: ideal para hortas e sítios. Veja manual oficial, preço e alertas.',
    price: 'R$ 189,99',
    priceNum: 189.99,
    priceDate: '30/12/2026',
    affiliateUrl: 'https://meli.la/1AZ1rJ6',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_802841-MLA111484217266_052026-O.webp',
    summaryAnswer:
      'O Vonder PC 020 é um pulverizador costal manual de 20 litros indicado para hortas, jardins, pomares e sítios de pequeno a médio porte que buscam aplicação de adubo foliar, água, defensivos ou álcool 70% líquido sem depender de bateria ou motor. Seu diferencial prático é a alavanca reversível (destros e canhotos), trava no gatilho e boa disponibilidade de peças de reposição da marca, com atenção ao peso real abastecido e à divergência de peso/pressão encontrada no anúncio.',
    manualUrl:
      'https://www.vonder.com.br/produto/pulverizador_costal_agrcola_20_litros_pc_020_vonder/10989',
    extraManualLinks: [
      {
        url: 'https://www.vonder.com.br/produto/jogo_para_pulverizador_agrcola_20_litros_pc_020_vonder/9510',
        label: 'Jogo oficial de acessórios e reposição Vonder (62.47.200.014) ↗',
      },
    ],
    manualNote:
      '**Página oficial da fabricante localizada** na Vonder (código **62.40.020.000** — o link do arquivo PDF dentro da própria página da Vonder apresentou erro de codificação/acesso durante a checagem; confira sempre o manual impresso enviado na embalagem). **Confronto direto com o anúncio do Mercado Livre em 30/12/2026:** (1) **Divergência de peso** — o anúncio do Mercado Livre informa **2,5 kg**, enquanto a página oficial da Vonder lista **4,25 kg** (diferença de 1,75 kg vazio, importante considerar no conforto com 20 L de líquido); (2) **Divergência interna de pressão no anúncio** — o bloco de destaques do ML indica **3 bar**, mas a tabela de ficha técnica do mesmo anúncio marca **4 bar**; (3) **Omissão útil corrigida pela Vonder** — o anúncio diz apenas *"Acessórios incluídos: Sim"*, sem listar os itens; o site oficial esclarece que o jogo vai **acondicionado dentro do reservatório** (essencial para o comprador não achar que faltam peças ao abrir a caixa) e que o kit oficial da PC 020 (**62.47.200.014**) traz **3 bicos** (cone duplo Y, leque curvo e ducha reto), anéis o-ring, êmbolo, cones de encaixe e trava do cabo.',
    thermometer:
      'Avaliação no catálogo do Mercado Livre: **4,7/5 em 12.244 avaliações** (**4.764 comentários escritos**; o aviso do ML indica inclusão de opiniões de outros países; **+50 mil vendidos — 8º em Pulverizadores Manuais, selo MAIS VENDIDO**). **Reputação da marca no Reclame Aqui (dados públicos):** a Vonder possui selo máximo **RA1000**, com nota média **9,4/10 nos últimos 6 meses**, **100% das reclamações respondidas** (15 h tempo médio), **95,5% resolvidas** e **89,2% voltariam a fazer negócio**. Pontos positivos recorrentes: compradores elogiam a pressão rápida, a leveza percebida, a variedade de bicos e o custo-benefício — com vários relatos de clientes comprando uma segunda unidade (uma para adubo foliar e outra para defensivo, evitando contaminação cruzada). Alertas práticos e reclamações reais: (1) **Alça e desgaste com uso repetido** — há reclamação no Reclame Aqui (05/06/2026) relatando quebra de alça após cerca de 5 usos em unidade adquirida no varejo, e um relato pontual no ML mencionando quebra após 1 ano de uso frequente (não diário); (2) **Local dos bicos** — sempre confira dentro do tanque ao receber a caixa; (3) **Lavagem pós-uso** — enxaguar com água limpa preserva os anéis o-ring e o êmbolo. Oferta registrada em 30/12/2026: **R$ 189,99** (de R$ 333,48 — **43% OFF**, em até **6x de R$ 31,67 sem juros**; **+50 disponíveis**). Vendedor: **Vonder — Loja Oficial verificada**, MercadoLíder Platinum (+250 mil vendas; selos "Bom atendimento" e "Entrega no prazo").',
    trustIndicators: {
      checkedDate: '30/12/2026',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+50 mil vendidos — 8º em Pulverizadores Manuais (selo MAIS VENDIDO; +50 disponíveis)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'Vonder — Loja Oficial verificada, MercadoLíder Platinum com +250 mil vendas (Bom atendimento; Entrega no prazo)',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,7 / 5 em 12.244 avaliações (4.764 comentários escritos; inclui opiniões de outros países)',
        },
      ],
      editorNote:
        'É um dos anúncios com maior histórico de vendas e validação real da categoria: mais de 50 mil unidades vendidas, nota 4,7/5 em 12.244 avaliações e venda direta pela Loja Oficial Vonder (MercadoLíder Platinum, +250 mil vendas), somados à reputação máxima RA1000 da marca no Reclame Aqui. Mesmo com garantia curta de 90 dias, a facilidade de comprar o kit de vedação e bicos originais (62.47.200.014) ajuda a manter o equipamento em operação por várias safras.',
    },
    pros: [
      'Validado em altíssima escala: +50 mil vendidos, 8º mais vendido da categoria e 4,7/5 em 12.244 avaliações',
      'Ergonomia ambidestra: alavanca reversível para destros e canhotos, formato anatômico e trava no gatilho para reduzir fadiga',
      'Versatilidade de uso: aceita pulverizações agrícolas gerais e álcool 70% líquido (não em gel)',
      'Peças de reposição fáceis: jogo oficial de bicos e vedações (62.47.200.014) facilmente encontrado no mercado',
    ],
    cons: [
      'Divergência técnica no anúncio: peso informado no ML (2,5 kg) difere bastante do site oficial (4,25 kg), e a pressão varia entre 3 bar e 4 bar dentro da própria página',
      'Garantia de fábrica curta: apenas 90 dias',
      'Não indicado para produtos agressivos: proibido usar com solventes, ácidos, inflamáveis ou tintas',
      'Esforço manual com 20 L nas costas: cheio, ultrapassa 24 kg no ombro/lombar e exige bombeamento contínuo',
    ],
    bestFor:
      'Pequenos produtores, sitiantes, jardineiros e horticultores que aplicam calda, adubo foliar ou defensivos em áreas onde um equipamento manual de baixo custo e fácil manutenção resolve bem.',
    avoidIf:
      'Quem precisa pulverizar grandes lavouras diariamente sem esforço físico de bombeamento manual (ou tem restrição de peso nas costas), ou pretende aplicar tintas, solventes, ácidos ou álcool em gel.',
    safetyAlerts: [
      {
        title: 'Onde ficam os bicos e acessórios ao receber',
        text: 'A Vonder guarda o saquinho com os **3 bicos, anéis o-ring, êmbolo, cones e trava do cabo dentro do próprio reservatório de 20 litros**. Verifique o interior do tanque antes de abrir reclamação por item faltante.',
      },
      {
        title: 'Líquidos permitidos e proibições de segurança',
        text: 'Aceita água, defensivos, fertilizantes, adubo foliar e **álcool 70% líquido (nunca em gel)**. É **proibido** usar **solventes, ácidos, materiais inflamáveis ou tintas** (risco de dano às vedações e acidente).',
      },
      {
        title: 'Lavagem após o uso e limite de peso nas costas',
        text: 'Enxágue tanque, mangueira e bicos com água limpa após aplicar calda ou defensivo para evitar ressecamento prematuro dos o-rings e do êmbolo. Lembre que cheio (20 L + 4,25 kg oficial), o conjunto **ultrapassa 24 kg** nas costas.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo / Código', value: 'Vonder / PC 020 / 62.40.020.000' },
      {
        label: 'Tipo / Acionamento',
        value: 'Costal agrícola manual / alavanca reversível (compressão prévia)',
      },
      { label: 'Material do reservatório', value: 'Polietileno (PE)' },
      { label: 'Capacidade do tanque', value: '20 litros' },
      {
        label: 'Peso (Vonder oficial vs ML)',
        value: '4,25 kg (site oficial Vonder) / 2,5 kg (anúncio ML)',
      },
      {
        label: 'Pressão máxima (anúncio ML)',
        value: '3 bar (resumo) vs 4 bar (ficha) — confirmar no manual impresso',
      },
      { label: 'Comprimento da mangueira / lança', value: '1,2 m / 56 cm' },
      { label: 'Dimensões (A × L × C)', value: '51 × 19 × 38 cm' },
      {
        label: 'Compatibilidade de líquidos',
        value: 'Água, defensivos, fertilizantes, adubo foliar e álcool 70% líquido (não em gel)',
      },
      {
        label: 'Proibições de uso',
        value: 'Solventes, ácidos, materiais inflamáveis ou tintas',
      },
      {
        label: 'Jogo de acessórios (62.47.200.014)',
        value:
          '3 bicos (1 cone duplo Y, 1 leque curvo, 1 ducha reto), anéis o-ring, êmbolo, cones de encaixe da lança e trava do cabo (dentro do tanque)',
      },
      { label: 'Garantia de fábrica', value: '90 dias' },
    ],
    customFaqs: [
      {
        question: 'Onde ficam os acessórios e bicos do Vonder PC 020 quando a caixa chega?',
        answer:
          'Segundo a Vonder, o jogo de acessórios para montagem e manutenção vai acondicionado dentro do próprio reservatório de 20 litros.',
      },
      {
        question: 'A alavanca do pulverizador Vonder PC 020 serve para canhotos?',
        answer:
          'Sim. O modelo permite reversão da alavanca para operar tanto com a mão esquerda quanto com a direita.',
      },
      {
        question: 'Posso colocar álcool 70% ou solventes no Vonder PC 020?',
        answer:
          'Pode usar álcool 70% líquido (nunca em gel). A Vonder proíbe o uso de solventes, ácidos, materiais inflamáveis ou tintas.',
      },
      {
        question: 'Qual é a garantia e onde encontrar peças de reposição?',
        answer:
          'A garantia de fábrica é de 90 dias. O jogo de manutenção e bicos (62.47.200.014) é vendido separadamente em assistências autorizadas e lojas de ferramentas.',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '086',
    slug: 'fossa-septica-biodigestor-sultanques-750l',
    categorySlug: 'fossas-e-biodigestores',
    brand: 'SulTanques',
    name: 'Fossa Séptica Biodigestor 750 Litros SulTanques',
    h1Title: 'Fossa Séptica Biodigestor SulTanques 750L é Boa? Análise Completa',
    seoTitle: 'Biodigestor SulTanques 750L é Bom? Vale a Pena?',
    metaDescription:
      'Análise da fossa séptica biodigestora SulTanques 750L para sítios e chácaras: instalação, manual oficial, avaliações e cuidados no frete.',
    price: 'R$ 989,10',
    priceNum: 989.1,
    priceDate: '02/01/2027',
    publishedAt: '02/01/2027',
    updatedAt: '02/01/2027',
    sku: '01200023',
    availability: 'https://schema.org/InStock',
    omitReturnPolicy: true,
    affiliateUrl: 'https://meli.la/2WEFEw6',
    videoYoutubeUrl: 'https://youtu.be/cryrQuhqZSo',
    videoTitle: 'Biodigestor SulTanques 750L Vale a Pena? Análise Completa',
    videoDescription:
      'Análise documental da fossa séptica biodigestora SulTanques 750L no Mercado Livre: indicadores de confiança do anúncio, regras de instalação do catálogo técnico em PDF, frete a combinar e alertas do Reclame Aqui.',
    videoUploadDate: '2027-01-02T10:00:00-03:00',
    videoHeading: 'Análise em vídeo: Biodigestor SulTanques 750L',
    videoCaption:
      'Assista em menos de 4 minutos aos indicadores de confiança do anúncio, cuidados obrigatórios do catálogo oficial e alertas antes de comprar.',
    videoAriaLabel: 'Reproduzir vídeo: Biodigestor SulTanques 750L Vale a Pena?',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_606386-MLB122149495832_122026-O.webp',
    summaryAnswer:
      'A fossa séptica biodigestora SulTanques 750L é uma estação compacta em polietileno enterrável indicada para sítios, chácaras e residências rurais sem rede pública de esgoto, atendendo de 4 a 7 pessoas conforme o consumo diário de água. O equipamento dispensa caminhão limpa-fossa e tem 4,9/5 nas 8 avaliações do anúncio, mas exige atenção obrigatória ao frete a combinar (não grátis), ao vendedor terceiro e às regras de aterramento com solo-cimento do catálogo técnico.',
    manualUrl: 'https://sultanques.com.br/uploads/catalogo_tecnico_biodigestor_sultanques.pdf',
    manualNote:
      '**Catálogo técnico oficial localizado** (PDF da fabricante). **O que o anúncio omite e o catálogo técnico exige na instalação:** (1) **Encher com água limpa durante o aterramento** — o biodigestor deve ser preenchido com água enquanto o solo lateral é compactado, evitando que a terra deforme ou amasse as paredes do reservatório; (2) **Solo-cimento 1:10 e folga de 30 cm** — a escavação deve deixar 30 cm ao redor e usar mistura de 1 parte de cimento para 10 de solo peneirado ou areia; (3) **Leito/caixa de secagem e distância máxima de 2 m** — o tubo entre o biodigestor e a caixa de secagem do lodo não deve ultrapassar 2 metros, sem curvas nem reduções; (4) **Tempo de maturação e cuidados químicos** — leva até 6 meses para atingir eficiência ótima; evite excesso de cloro, ácidos e solventes que prejudicam as bactérias responsáveis pelo tratamento, e nunca remova as peças e meios filtrantes internos; (5) **Gás gerado** — o catálogo esclarece que o volume de gás gerado em sistema doméstico desse porte não é suficiente para aproveitamento energético.',
    thermometer:
      'No **Mercado Livre (02/01/2027)**: **4,9/5 em 8 avaliações** e **2 comentários visíveis** (4/5: *"Bom bm resistente."* — 8 úteis; 5/5: *"Nota 10."* — 2 úteis). Sem reclamações visíveis na listagem. **Em fontes externas (Reclame Aqui):** no Detector de Site Confiável do Reclame Aqui (06/11/2026), o domínio **sultanques.com.br** recebeu **2/5 escudos** (sem reputação auditada; o CNPJ exibido **35.781.917/0001-55** — Sul Tanques Indústria e Comércio de Plásticos LTDA, Toledo/PR — constava como **Inativa**, e o site não apresentava certificado SSL ativo naquela checagem). Também há relatos pontuais de atraso/envio de NF em entregas de biodigestor da marca (14/12/2026 e 10/10/2024). **Recomendação prática:** antes de comprar, envie o CEP no campo de perguntas do anúncio, confirme valor/prazo do frete, emissão de nota fiscal e termos reais da garantia de 5 anos. Oferta registrada em 02/01/2027: **R$ 989,10** (em até **10x de R$ 98,91 sem juros**; sem cupom; **frete a combinar por CEP**).',
    trustIndicators: {
      checkedDate: '02/01/2027',
      rows: [
        {
          label: 'Total de vendas do produto',
          value: '+25 vendidos (novo; +50 disponíveis)',
        },
        {
          label: 'Reputação e vendas da loja',
          value:
            'ZGS COMMERCE (Nova Santa Rosa, PR) — não é Loja Oficial e sem selo MercadoLíder exibido; +500 vendas, +50 produtos, Bom atendimento, Entrega no prazo',
        },
        {
          label: 'Avaliações reais do produto',
          value: '4,9 / 5 em 8 avaliações (2 comentários de texto)',
        },
      ],
      editorNote:
        'O produto tem excelente aceitação inicial (4,9/5, embora ainda com amostra pequena de 8 avaliações) e preço competitivo frente ao padrão de mercado para biodigestores de 750 L/dia. Os pontos que pedem cautela antes de fechar são logísticos e documentais: o anúncio é vendido por terceiro sem selo MercadoLíder, o frete não é grátis (a combinar por CEP), não exibe devolução grátis e o site institucional da fabricante teve ressalva cadastral no Detector do Reclame Aqui (06/11/2026). Confirme cotação do frete, nota fiscal e cobertura da garantia de 5 anos antes de finalizar.',
    },
    pros: [
      'Dispensa caminhão limpa-fossa: extração periódica do lodo estabilizado por diferença de nível hidráulico (registro para caixa/leito de secagem)',
      'Compacta e em polietileno impermeável: 1,67 m de altura por 89 cm de diâmetro, fácil de transportar e resistente à corrosão',
      'Não precisa de aditivos ou bactérias iniciais: os próprios microrganismos do esgoto desenvolvem o tratamento (eficiência ótima em até 6 meses)',
      'Garantia de fábrica anunciada de 5 anos e boa aprovação inicial (4,9/5 em 8 avaliações)',
    ],
    cons: [
      'Frete a combinar (não grátis): o custo de transporte de um volume grande (1,67 m × 89 cm) pode alterar bastante o custo final dependendo do CEP',
      'Vendedor terceiro sem selo MercadoLíder (ZGS COMMERCE, +500 vendas, não é Loja Oficial) e sem selo de devolução grátis exibido',
      'Amostra pequena de avaliações (8 avaliações / 2 comentários no ML) e ressalvas externas no Reclame Aqui sobre o CNPJ vinculado ao domínio sultanques.com.br (2/5 escudos no Detector em 06/11/2026)',
      'Exige obra complementar: precisa de caixa/leito de secagem para o lodo, registro, solo-cimento 1:10 e escavação com margem de 30 cm',
    ],
    bestFor:
      'Sítios, chácaras e residências rurais sem rede de esgoto com 4 a 7 moradores (ou pequenos estabelecimentos comerciais de até ~15 pessoas) que queiram substituir fossa negra e evitar caminhão limpa-fossa.',
    avoidIf:
      'Propriedades com solo constantemente encharcado ou lençol freático muito raso sem projeto técnico, casas com alto volume diário de moradores acima da capacidade ou quem precisa de frete imediato grátis e compra apenas em Loja Oficial.',
    safetyAlerts: [
      {
        title: 'Nunca enterre o biodigestor vazio',
        text: 'Encha o tanque com **água limpa durante a compactação lateral** com mistura de **solo-cimento 1:10** e deixe folga de **30 cm** ao redor da escavação para evitar deformação das paredes.',
      },
      {
        title: 'Frete a combinar, devolução e nota fiscal',
        text: 'O anúncio não oferece frete grátis nem exibe selo de devolução grátis. Envie seu CEP nas perguntas antes de comprar para confirmar custo/prazo de transporte, **emissão de nota fiscal** e termos reais da garantia de 5 anos.',
      },
      {
        title: 'Tubulação do lodo e cuidados químicos',
        text: 'A tubulação até a caixa/leito de secagem não deve passar de **2 metros**, sem curvas nem reduções. Evite excesso de **cloro, ácidos e solventes** no esgoto e nunca retire os meios filtrantes internos.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'SulTanques / Fossa Séptica Biodigestor 750L (REF: 01200023)' },
      {
        label: 'Volume / Tratamento',
        value: '750 Litros (750 L/dia em ficha técnica de revenda, norma ABNT NBR 17076/2024)',
      },
      { label: 'Material', value: 'Polietileno (plástico impermeável, uso externo/enterrado)' },
      { label: 'Dimensões (A × D)', value: '1,67 m de altura × 89 cm de diâmetro' },
      { label: 'Cor / Base', value: 'Preto / inclui base (tampa de inspeção com rosca)' },
      {
        label: 'Capacidade residencial',
        value: 'Até 4 pessoas (alto padrão ~160 L/dia), 5 (médio ~130 L/dia) ou 7 (baixo ~100 L/dia)',
      },
      {
        label: 'Capacidade comercial',
        value: 'Até 15 pessoas (escritório/escola/comércio) ou 30 (restaurante, estimativa)',
      },
      {
        label: 'Sistema de tratamento',
        value: 'Reator anaeróbio de fluxo ascendente (sem necessidade de aditivos/bactérias)',
      },
      {
        label: 'Itens inclusos no anúncio',
        value: '1 biodigestor 750L (não inclui tubulação externa, registro nem caixa de secagem)',
      },
      {
        label: 'Garantia anunciada',
        value: '5 anos de fábrica (confirmar condições e emissão de NF com o vendedor)',
      },
      {
        label: 'Envio / Devolução',
        value: 'Entrega a combinar com o vendedor (Nova Santa Rosa, PR); devolução grátis não exibida',
      },
    ],
    customFaqs: [
      {
        question: 'Quantas pessoas o biodigestor SulTanques 750L atende?',
        answer:
          'Em residências, atende de 4 pessoas (consumo alto, ~160 L/dia) a 7 pessoas (consumo econômico, ~100 L/dia). Em escritórios ou escolas, a estimativa é de até 15 pessoas.',
      },
      {
        question: 'Precisa de caminhão limpa-fossa?',
        answer:
          'Não. O lodo estabilizado é retirado periodicamente (em média a cada 6 meses) abrindo o registro da própria tubulação de extração para uma caixa ou leito de secagem.',
      },
      {
        question: 'Precisa jogar bactérias ou aditivos para começar?',
        answer:
          'Não. Segundo o catálogo técnico da SulTanques, os próprios microrganismos do esgoto doméstico desenvolvem o processo, atingindo eficiência ótima em até 6 meses.',
      },
      {
        question: 'O frete deste anúncio é grátis?',
        answer:
          'Não. A entrega é a combinar com o vendedor (ZGS COMMERCE, de Nova Santa Rosa/PR) — envie o CEP antes de comprar para confirmar o valor total.',
      },
      {
        question: 'Pode enterrar vazio?',
        answer:
          'Não. O catálogo técnico orienta encher o biodigestor com água limpa durante a compactação lateral com mistura de solo-cimento 1:10 para evitar deformações no tanque.',
      },
    ],
    relatedLinks: [
      { href: '/categorias/bombas-submersas/', label: 'Bombas Submersas' },
      {
        href: '/guias/bomba-submersa-caneta-ou-periferica/',
        label: 'Bomba Submersa Caneta ou Periférica',
      },
    ],
    showWhereToBuyBlock: true,
  },
  {
    code: '087',
    slug: 'fossa-septica-biodigestor-fortlev-1500l',
    categorySlug: 'fossas-e-biodigestores',
    brand: 'Fortlev',
    name: 'Fossa Séptica Biodigestor 1500L/Dia Fortlev Polietileno Preto',
    h1Title: 'Fossa Séptica Biodigestor Fortlev 1500L/Dia é Boa? Vale a Pena?',
    seoTitle: 'Biodigestor Fortlev 1500L é Bom? Vale a Pena?',
    metaDescription:
      'Análise do biodigestor Fortlev 1500L/dia em polietileno: ficha do manual, cloração, NBR 7229, avaliações reais e onde comprar com segurança.',
    price: 'R$ 2.174,97',
    priceNum: 2174.97,
    originalPrice: 'R$ 2.718,90',
    discountPercent: 20,
    priceDate: '02/01/2027',
    publishedAt: '02/01/2027',
    updatedAt: '02/01/2027',
    availability: 'https://schema.org/InStock',
    omitReturnPolicy: true,
    affiliateUrl: 'https://meli.la/2cFPFoJ',
    videoYoutubeUrl: 'https://youtu.be/ETyWYEPvNxc',
    videoTitle: 'Biodigestor Fortlev 1500L Vale a Pena? Análise Completa',
    videoDescription:
      'Análise direta da Fossa Séptica Biodigestor Fortlev 1500L/Dia em polietileno preto no Mercado Livre: indicadores reais de confiança, ficha técnica confrontada com o manual oficial e avaliações de compradores.',
    videoUploadDate: '2027-01-02T10:00:00-03:00',
    videoHeading: 'Análise em vídeo: Biodigestor Fortlev 1500L',
    videoCaption:
      'Assista no canal @Guia-Do-Sítio aos indicadores de confiança do anúncio, ficha técnica confrontada com o manual oficial e avaliações de compradores.',
    videoAriaLabel: 'Reproduzir vídeo: Biodigestor Fortlev 1500L Vale a Pena? Análise Completa',
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_701481-MLA99992062379_112025-O.webp',
    summaryAnswer:
      'Indicada para residências, sítios, fazendas e pequenas instalações comerciais sem rede pública de esgoto que precisem de capacidade de tratamento de até 1.500 litros por dia em sistema fechado de polietileno. Antes de comprar, confirme o frete pelo seu CEP e planeje a escavação totalmente enterrada com solo-cimento 1:10, caixa de gordura na cozinha e leito de secagem de lodo, conforme o manual oficial da Fortlev.',
    manualUrl:
      'https://www.fortlev.com.br/wp-content/uploads/2024/03/9000003543-Manual-Biodigestor-Fortlev-1.500L_148x21cm.pdf',
    extraManualLinks: [
      {
        url: 'https://www.fortlev.com.br/wp-content/uploads/2020/02/Manual-Catalogo-Tecnico-Biodigestor-Fortlev.pdf',
        label: 'Catálogo Técnico Fortlev (PDF, 02/2020) ↗',
      },
      {
        url: 'https://www.fortlev.com.br/produtos/meio-ambiente/biodigestor-1500l-esgoto-dia/',
        label: 'Página oficial do produto Fortlev ↗',
      },
      {
        url: 'https://www.fortlev.com.br/wp-content/uploads/2022/08/Manual_tecnico_fortlev_fossa_septica.pdf',
        label: 'Manual Fossa Séptica Fortlev (PDF, 08/2022) ↗',
      },
      {
        url: 'https://www.reclameaqui.com.br/empresa/fortlev/lista-reclamacoes/',
        label: 'Reclame Aqui — Fortlev ↗',
      },
    ],
    manualNote:
      '**Manuais oficiais localizados** (Manual Biodigestor MAX 1.500L de 03/2024, Catálogo Técnico de 02/2020, Manual de Fossa Séptica de 08/2022 e página oficial da Fortlev). **Confronto direto Manual vs Anúncio:** (1) **Itens inclusos (omissão do anúncio)** — o anúncio não detalha os acessórios enviados; segundo o manual oficial Biodigestor MAX 1.500L (03/2024), acompanham o equipamento tubo de entrada DN 100, tampa ¼ de volta, tubo de descompactação 60 mm, saída de gás, joelho DN 75 e 1 registro de esfera união soldável 60 mm (recomenda-se confirmar com a loja Efizi se o lote enviado corresponde à versão MAX atualizada antes da compra); (2) **Eficiência (diferença entre manuais da marca)** — o catálogo técnico de 02/2020 informa remoção de até 80%, enquanto o manual de 03/2024 atualiza para até 89%, com eficiência mínima de 60% atingida entre 3 e 6 meses de operação; (3) **Instalação e recuos obrigatórios (NBR 7229 — ausentes no anúncio)** — deve ficar totalmente enterrado (nunca acima do solo ou semienterrado), com enchimento inicial de 300 L de água e solo-cimento 1:10, respeitando distâncias mínimas de 1,5 m de construções/limites/sumidouros, 3,0 m de árvores/rede pública e 15 m de poços freáticos e corpos d\'água, além de caixa de gordura na cozinha (óleos ≤ 50 mg/L) e leito de secagem sem curvas ou reduções no tubo de lodo; (4) **Manutenção periódica (ausente no anúncio)** — repor 1 pastilha de cloro de 200 g a cada 15 dias, extrair o lodo a cada 6 meses (neutralizando com 30% de cal virgem, conforme CONAMA 498/2020 — nunca usar em plantas comestíveis) e fazer limpeza interna com jato d\'água a cada 3 extrações sem remover o meio filtrante.',
    thermometer:
      'Avaliação geral no **Mercado Livre (02/01/2027)**: **4,8 / 5 em 881 avaliações** (**286 comentários reais**), com destaque para rapidez de obra frente à falta de mão de obra de alvenaria, leveza do equipamento e saídas separadas para lodo, gás e água filtrada. **Comentários reais representativos:** 5/5 (há 4 meses, 22 votos úteis): *"O filtro é mto bom, leve e fácil de instalar. Tem saída pra lodo, gás e água filtrada. Eu recomendo."* · 4/5 (há mais de 1 ano, 11 votos úteis): *"Optei por comprar uma fossa séptico pronta devido a rapidez para executar minha necessidade diante da dificuldade de encontrar pedreiro e encanador para trabalhar."* · 5/5 (há mais de 1 ano, 10 votos úteis): *"Sugestão de venda! deveria ser oferecido a caixa de sumidouro junto."* **Reputação externa — Reclame Aqui (Fortlev):** reputação **Boa**, nota **7,5/10** (últimos 6 meses), **79,2%** das reclamações resolvidas e **1º lugar em Sustentabilidade Residencial** (855 reclamações ativas no total da marca; o maior volume está na categoria Caixas D\'Água: 450 registros, sendo 214 por vazamento). Reclamações específicas isoladas de instalação do modelo 1500L em fóruns externos não foram verificadas além do escopo listado no anúncio e no Reclame Aqui. **Condição registrada em 02/01/2027:** **R$ 2.174,97** (**20% OFF** sobre R$ 2.718,90, sem cupom; **10x de R$ 217,50 sem juros**; menção no anúncio a até 12x sem juros / Mercado Parcelado — confirme o valor atual, o prazo e o frete pelo seu CEP diretamente no anúncio).',
    trustIndicators: {
      checkedDate: '02/01/2027',
      rows: [
        {
          label: 'Vendas do produto',
          value: "+1.000 vendidos — selo MAIS VENDIDO (5º em Caixas D'água), +50 disponíveis, produto novo",
        },
        {
          label: 'Loja / Vendedor',
          value:
            'Efizi (Loja Oficial verificada no Mercado Livre) — +5 mil vendas, +3.300 seguidores, +500 produtos, Bom atendimento, Entrega no prazo (sem selo MercadoLíder exibido)',
        },
        {
          label: 'Avaliações reais',
          value: '4,8 / 5 em 881 avaliações (286 comentários reais)',
        },
        {
          label: 'Frete, devolução e garantia',
          value:
            'Garantia de fábrica de 60 meses (5 anos). Frete depende de cálculo por CEP (não exibido se é grátis sem CEP). Devolução grátis não exibida na captura — aparece Compra Garantida do Mercado Livre.',
        },
      ],
      editorNote:
        'O volume de +1.000 vendas aliado à nota 4,8/5 em 881 avaliações e à venda via Loja Oficial (Efizi) dá forte previsibilidade de entrega e histórico real de uso. Como é um equipamento volumoso para obra rural, vale conferir o prazo e o custo de frete no CEP antes de fechar e já incluir no orçamento os itens complementares exigidos pela instalação (caixa de gordura, tubos, cimento e areia).',
    },
    pros: [
      'Sistema 3 em 1 (reator, filtro anaeróbio patenteado e cloração integrada) segundo o manual oficial 03/2024',
      'Remoção de até 89% de poluentes (versão do manual 03/2024; eficiência mínima de 60% estabiliza entre 3 e 6 meses)',
      'Polietileno leve, facilitando transporte e posicionamento sem alvenaria pesada de fossa tradicional',
      '60 meses (5 anos) de garantia de fábrica exibida no anúncio',
      'Alta aprovação real no Mercado Livre (4,8/5 em 881 avaliações, +1.000 vendidos) e reputação Boa (7,5/10) da Fortlev no Reclame Aqui',
    ],
    cons: [
      'Inclui base: Não — exige escavação totalmente enterrada e envelopamento em solo-cimento 1:10',
      'Exige manutenção recorrente: 1 pastilha de cloro de 200 g a cada 15 dias e extração de lodo a cada 6 meses',
      'Anúncio não detalha todos os itens inclusos na caixa nem informa frete/devolução grátis sem CEP',
      'Requer caixa de gordura obrigatória na saída da cozinha e leito de secagem (não incluídos no anúncio)',
    ],
    bestFor:
      'Residências, sítios, fazendas e instalações comerciais de pequeno porte sem rede coletora pública que buscam instalação mais rápida que alvenaria, com espaço para respeitar os recuos da NBR 7229.',
    avoidIf:
      'Quem pretende instalar o equipamento acima do solo ou semienterrado (proibido pelo manual), não dispõe de distância mínima de 15 m de poços freáticos e corpos d\'água, ou não pretende fazer a reposição quinzenal de cloro e a extração semestral de lodo.',
    safetyAlerts: [
      {
        title: 'Instalação totalmente enterrada e solo-cimento 1:10',
        text: 'Nunca instale acima do solo ou semienterrado. O manual oficial exige **enchimento inicial com 300 L de água** durante a instalação e envelopamento em **solo-cimento 1:10** com folga lateral de **0,30 m** (sob trânsito de veículos, exige laje de fechamento e escavação total de **2,08 m**).',
      },
      {
        title: 'Recuos obrigatórios pela NBR 7229',
        text: 'Respeite distâncias mínimas de **1,5 m** de construções, limites do terreno e sumidouros; **3,0 m** de árvores e rede pública; e **15 m** de poços freáticos e corpos d\'água. Instale **caixa de gordura** na saída da cozinha (óleos ≤ 50 mg/L) e leito de secagem sem curvas ou reduções no tubo de lodo.',
      },
      {
        title: 'Manutenção periódica e manuseio do lodo',
        text: 'Reponha **1 pastilha de cloro de 200 g a cada 15 dias**, extraia o lodo a cada **6 meses** (neutralizando com **30% de cal virgem**, conforme **CONAMA 498/2020** — nunca use em plantas comestíveis) e lave internamente com jato d\'água a cada 3 extrações sem remover o meio filtrante.',
      },
    ],
    specs: [
      { label: 'Marca / Modelo', value: 'Fortlev / Fossa Séptica Biodigestor 1500L/Dia' },
      { label: 'Material / Cor', value: 'Polietileno / Preto' },
      { label: 'Capacidade nominal', value: '1.500 L (também existe opção 700 L na linha)' },
      { label: 'Dimensões / Orientação', value: '1,23 m diâmetro × 1,96 m altura (vertical)' },
      { label: 'Adequado para exteriores', value: 'Sim (instalação totalmente enterrada)' },
      { label: 'Inclui base / É cisterna', value: 'Não / Não' },
      { label: 'Usos indicados', value: 'Residências, fazendas, sítios e instalações comerciais' },
      { label: 'Garantia de fábrica', value: '60 meses (5 anos)' },
      {
        label: 'Eficiência (manual 03/2024)',
        value: 'Até 89% de remoção de poluentes (80% no catálogo 02/2020)',
      },
      { label: 'Cloração (manual 03/2024)', value: '1 pastilha de 200 g de cloro a cada 15 dias' },
      { label: 'Enchimento inicial', value: '300 L de água durante a instalação' },
      { label: 'Mistura de aterro', value: 'Solo-cimento 1:10 (folga lateral de 0,30 m)' },
      {
        label: 'Escavação sob trânsito',
        value: 'Exige laje de fechamento (escavação total 2,08 m)',
      },
    ],
    customFaqs: [
      {
        question: 'A fossa séptica biodigestor Fortlev 1500L precisa ser enterrada?',
        answer:
          'Sim. Segundo o manual oficial da Fortlev, ela deve ser instalada totalmente enterrada — não pode ficar acima do solo nem semienterrada — com enchimento inicial de 300 L de água e aterro em solo-cimento 1:10.',
      },
      {
        question: 'Qual a manutenção necessária no biodigestor Fortlev 1500L?',
        answer:
          'O manual indica colocar 1 pastilha de 200 g de cloro a cada 15 dias no dispositivo de cloração, extrair o lodo a cada 6 meses (neutralizado com 30% de cal virgem conforme a CONAMA 498/2020) e lavar internamente com jato d\'água a cada 3 extrações, sem remover o meio filtrante.',
      },
      {
        question: 'Qual a distância mínima entre o biodigestor Fortlev 1500L e um poço d\'água?',
        answer:
          'Seguindo a NBR 7229 citada no manual da marca, mantenha no mínimo 15 m de poços freáticos e corpos d\'água, 3,0 m de árvores ou rede pública e 1,5 m de construções, limites do terreno e sumidouros.',
      },
      {
        question: 'O anúncio inclui caixa de gordura, sumidouro ou base pronta?',
        answer:
          'Não. O anúncio informa Inclui base: Não e não inclui caixa de gordura nem sumidouro — esses itens precisam ser providenciados à parte na obra.',
      },
      {
        question: 'Qual é a garantia do biodigestor Fortlev 1500L no Mercado Livre?',
        answer:
          'O anúncio exibe 60 meses (5 anos) de garantia de fábrica, vendido pela Loja Oficial Efizi, com proteção da Compra Garantida do Mercado Livre.',
      },
    ],
    relatedLinks: [
      { href: '/categorias/fossas-e-biodigestores/', label: 'Fossas e Biodigestores' },
      { href: '/como-avaliamos/', label: 'Como avaliamos os equipamentos' },
    ],
    showWhereToBuyBlock: true,
  },
];

export const CATEGORY_BY_SLUG = new Map<string, Category>(CATEGORIES.map((c) => [c.slug, c]));
export const PRODUCT_BY_SLUG = new Map<string, Product>(PRODUCTS.map((p) => [p.slug, p]));
export const PRODUCT_BY_CODE = new Map<string, Product>(PRODUCTS.map((p) => [p.code, p]));

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryFirstImage(categorySlug: string): string {
  const first = PRODUCTS.find((p) => p.categorySlug === categorySlug);
  return first ? first.imageUrl : "/images/brand/logo-416w.jpg";
}

export function getCatalogStats(): {
  totalProdutosAtivos: number;
  totalCategorias: number;
  activeCategories: Category[];
  dataUltimaVerificacao: string;
} {
  const inactiveCodes = new Set(['004', '024', '034', '035', '042']);
  const activeProducts = PRODUCTS.filter((p) => !inactiveCodes.has(p.code));
  const activeCategories = CATEGORIES.filter((c) =>
    activeProducts.some((p) => p.categorySlug === c.slug)
  );

  let latestKey = '';
  let latestLabel = '';
  for (const p of activeProducts) {
    for (const candidate of [p.priceDate, p.updatedAt]) {
      if (!candidate) continue;
      const parts = candidate.split('/');
      if (parts.length === 3) {
        const isoKey = `${parts[2]}-${parts[1]}-${parts[0]}`;
        if (isoKey > latestKey) {
          latestKey = isoKey;
          latestLabel = candidate;
        }
      }
    }
  }

  return {
    totalProdutosAtivos: activeProducts.length,
    totalCategorias: activeCategories.length,
    activeCategories,
    dataUltimaVerificacao: latestLabel,
  };
}
