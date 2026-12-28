import { PRODUCTS, type Product } from './catalog.ts';
import type { FaqItem } from '../utils/seo.ts';

export type GuideKind = 'brand' | 'tech';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EditorialGuide {
  slug: string;
  kind: GuideKind;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  summaryAnswer: string;
  updatedAt: string;
  brandMatch?: string;
  relatedCategorySlugs: string[];
  relatedGuideSlugs: string[];
  sections: GuideSection[];
  faqs: FaqItem[];
}

export const GUIDES: EditorialGuide[] = [
  {
    slug: 'marca-stihl',
    kind: 'brand',
    title: 'Stihl no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: Stihl',
    seoTitle: 'Stihl no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Conheça os 4 equipamentos Stihl analisados no Guia do Sítio: motosserra MS 162 e roçadeiras FS 55, FS 85 e FS 120 com manuais oficiais e ficha técnica.',
    summaryAnswer:
      'Este guia reúne todos os equipamentos Stihl ativos já analisados documentalmente no Guia do Sítio. A marca mantém manuais oficiais em português publicados no próprio site, o que facilita conferir cilindrada, peso, tanque e itens de segurança antes da compra em vendedores terceiros ou revendas autorizadas.',
    updatedAt: '28/12/2026',
    brandMatch: 'Stihl',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'motosserras-a-gasolina'],
    relatedGuideSlugs: ['rocadeira-2-tempos-ou-4-tempos', 'rocadeira-a-gasolina-eletrica-ou-bateria'],
    sections: [
      {
        heading: 'O que conferir antes de comprar Stihl online',
        paragraphs: [
          'Ao adquirir uma motosserra ou roçadeira Stihl pela internet, o cuidado principal é verificar se o vendedor é Loja Oficial da marca ou revenda terceirizada. Em vendedores terceiros, confirme a emissão de nota fiscal e eventuais requisitos de entrega técnica junto à rede autorizada para assegurar a cobertura da garantia de fábrica.',
          'Outro ponto recorrente em fichas de marketplace são erros de preenchimento — como informar reservatório separado de óleo em motores 2 tempos (que funcionam com mistura de gasolina e óleo 2T no mesmo tanque). Sempre consulte o manual oficial em PDF da Stihl antes do primeiro abastecimento.',
        ],
        bullets: [
          'Confirme o código de referência do modelo (ex.: 41372000320 na FS 85 ou 4134-200-0396 na FS 120).',
          'Inspecione a presença do protetor de corte, óculos, cinto e lâmina ou carretel assim que abrir a caixa.',
          'Siga a proporção de óleo 2T indicada no manual do fabricante para evitar perda de força ou danos ao cilindro.',
        ],
      },
      {
        heading: 'Diferenças gerais de aplicação dentro do portfólio analisado',
        paragraphs: [
          'No catálogo ativo do portal, a linha Stihl abrange desde manutenção de poda e lenha (com a motosserra MS 162) até diferentes faixas de cilindrada em roçadeiras laterais a gasolina (FS 55, FS 85 e FS 120).',
          'Cada página individual abaixo detalha o cenário indicado, as divergências encontradas na ficha do anúncio, os links diretos para o manual oficial e os relatos públicos de compradores na data de coleta.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Os equipamentos Stihl analisados usam motor 2 tempos?',
        answer:
          'Sim. As roçadeiras FS 55, FS 85 e FS 120 e a motosserra MS 162 operam com motor 2 tempos, utilizando mistura de gasolina e óleo 2T conforme as instruções do manual oficial de cada modelo.',
      },
      {
        question: 'Onde baixar os manuais oficiais da Stihl em português?',
        answer:
          'A Stihl Brasil mantém uma página pública de manuais e instruções de segurança. Dentro de cada análise individual listada neste guia há links diretos para o manual correspondente.',
      },
      {
        question: 'Comprar Stihl fora de Loja Oficial invalida a garantia?',
        answer:
          'Não necessariamente, mas exige atenção à nota fiscal, à originalidade do equipamento e às exigências de entrega técnica e registro da rede autorizada Stihl. Confirme essas condições com o vendedor antes de fechar o pedido.',
      },
    ],
  },
  {
    slug: 'marca-toyama',
    kind: 'brand',
    title: 'Toyama no Sítio: Guia da Marca e Modelos Analisados',
    shortTitle: 'Guia de Marca: Toyama',
    seoTitle: 'Toyama no Sítio: Guia da Marca e Modelos',
    metaDescription:
      'Veja os 7 equipamentos Toyama analisados no Guia do Sítio: roçadeiras 2T e 4T, motosserra, cortador de grama e geradores com manuais e preços datados.',
    summaryAnswer:
      'A Toyama aparece em quatro categorias ativas do Guia do Sítio — roçadeiras a gasolina (2T e 4T), motosserras, cortadores de grama e geradores portáteis. Este guia organiza todas as análises já publicadas da marca, destacando pontos comuns de documentação técnica, assistência e cuidados de recebimento.',
    updatedAt: '28/12/2026',
    brandMatch: 'Toyama',
    relatedCategorySlugs: [
      'rocadeiras-a-gasolina',
      'motosserras-a-gasolina',
      'cortadores-e-tratores-de-grama',
      'geradores-e-estacoes-de-energia',
    ],
    relatedGuideSlugs: ['rocadeira-2-tempos-ou-4-tempos', 'rocadeira-a-gasolina-eletrica-ou-bateria'],
    sections: [
      {
        heading: 'Cuidados práticos ao escolher equipamentos Toyama',
        paragraphs: [
          'A Toyama publica fichas técnicas e manuais em seu site institucional brasileiro, permitindo validar cilindrada, potência, capacidade do tanque e códigos de peça antes da compra. Em alguns anúncios de marketplace, o título pode abreviar versões (como modelos 2 tempos versus 4 tempos), por isso vale conferir o código exato do fabricante.',
          'Antes de colocar qualquer equipamento a combustão em operação, verifique o nível de óleo (em motores 4 tempos e geradores), a mistura correta de óleo 2T (em modelos 2 tempos) e o aperto de parafusos e proteções.',
        ],
        bullets: [
          'Confira o código SKU do fabricante no anúncio e compare com o site oficial da Toyama.',
          'Identifique se o modelo é 2T (mistura no tanque) ou 4T (óleo em cárter separado) antes do primeiro uso.',
          'Guarde a nota fiscal e confirme a rede de assistência técnica autorizada próxima à sua região.',
        ],
      },
      {
        heading: 'Categorias cobertas pelas análises Toyama',
        paragraphs: [
          'Os 7 equipamentos ativos da marca reunidos abaixo cobrem tarefas distintas de rotina rural: limpeza de capim e bordas (roçadeiras laterais 2T e 4T), corte de lenha e poda (motosserra), corte de gramados residenciais amplos e energia de reserva com geradores portáteis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'A Toyama tem roçadeiras 2 tempos e 4 tempos?',
        answer:
          'Sim. No catálogo analisado no portal existem modelos 2 tempos (como TBC43H e TBC52H) e modelo 4 tempos (TBC40X-4S), com características distintas de abastecimento e manutenção.',
      },
      {
        question: 'Onde consultar os manuais oficiais da Toyama?',
        answer:
          'A marca disponibiliza documentação técnica e manuais no portal oficial Toyama Brasil. Os links diretos verificados aparecem na seção de conferência documental de cada review individual.',
      },
      {
        question: 'Por que os preços exibidos neste guia trazem data?',
        answer:
          'Preços, fretes e estoques no Mercado Livre mudam com frequência. Cada análise exibe o valor e a data exata da coleta para servir como referência transparente.',
      },
    ],
  },
  {
    slug: 'rocadeira-2-tempos-ou-4-tempos',
    kind: 'tech',
    title: 'Roçadeira 2 Tempos ou 4 Tempos: Entenda as Diferenças Técnicas',
    shortTitle: 'Roçadeira 2 Tempos ou 4 Tempos',
    seoTitle: 'Roçadeira 2 Tempos ou 4 Tempos: Diferenças',
    metaDescription:
      'Entenda as diferenças técnicas entre roçadeiras 2 tempos e 4 tempos: mistura de combustível, óleo no cárter, ruído, manutenção e uso ideal em sítios.',
    summaryAnswer:
      'A principal diferença entre roçadeiras 2 tempos (2T) e 4 tempos (4T) está no ciclo do motor e no sistema de lubrificação: motores 2T usam mistura de gasolina com óleo 2T no mesmo tanque, enquanto motores 4T recebem gasolina pura em um reservatório e óleo lubrificante em um cárter separado.',
    updatedAt: '28/12/2026',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria'],
    relatedGuideSlugs: ['rocadeira-a-gasolina-eletrica-ou-bateria', 'marca-stihl', 'marca-toyama'],
    sections: [
      {
        heading: 'Como funciona o motor 2 tempos (2T)',
        paragraphs: [
          'No motor 2T, o pistão completa o ciclo de trabalho em apenas duas passagens. Por não possuir cárter de óleo separado, a lubrificação interna ocorre pela queima controlada de óleo 2T misturado à gasolina no próprio tanque de combustível.',
          'Em geral, equipamentos 2T oferecem boa relação entre peso e potência e construção mecânica mais simples. Em contrapartida, costumam gerar mais ruído e fumaça, além de exigir atenção rigorosa à proporção de mistura indicada no manual (errar a medida pode travar ou carbonizar o motor).',
        ],
        bullets: [
          'Abastecimento: gasolina misturada com óleo 2T na proporção do manual.',
          'Erro comum em anúncios: fichas de marketplace que listam "tanque de óleo" separado em máquinas 2T.',
          'Indicação típica: trabalhos variados em capim alto, mato denso e inclinações, onde menor peso ajuda.',
        ],
      },
      {
        heading: 'Como funciona o motor 4 tempos (4T)',
        paragraphs: [
          'No motor 4T, o ciclo se completa em quatro tempos (admissão, compressão, combustão e exaustão), com lubrificação independente em um pequeno cárter de óleo. O abastecimento de combustível usa gasolina pura.',
          'Roçadeiras 4T tendem a apresentar funcionamento mais silencioso, menor emissão de fumaça e torque constante em rotações médias. A contrapartida está no peso ligeiramente maior em faixas similares, no preço inicial mais alto e na rotina de troca periódica de óleo do cárter.',
        ],
        bullets: [
          'Abastecimento: gasolina pura no tanque e óleo adequado no cárter (conferir nível na vareta).',
          'Erro comum em anúncios: fichas que indicam "1 L de óleo" — encher um cárter portátil com 1 L danifica o motor.',
          'Indicação típica: jornadas frequentes em terrenos amplos buscando menor ruído e sem preparar mistura 2T.',
        ],
      },
      {
        heading: 'Como decidir sem errar na compra',
        paragraphs: [
          'A escolha entre 2T e 4T depende da rotina de uso, da disposição para preparar a mistura de combustível, do conforto acústico desejado e da rede de assistência disponível na região.',
          'Independentemente da tecnologia escolhida, use sempre os EPIs obrigatórios (óculos, protetor auricular, perneiras e luvas), mantenha a guarda de corte instalada e confira o manual impresso antes da primeira partida.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Posso colocar gasolina pura em uma roçadeira 2 tempos?',
        answer:
          'Não. Usar gasolina pura em um motor 2T elimina a lubrificação interna e pode fundir o pistão e o cilindro rapidamente. Siga sempre a proporção de óleo 2T recomendada pelo fabricante.',
      },
      {
        question: 'Roçadeira 4 tempos usa menos óleo que 2 tempos?',
        answer:
          'Em geral, sim no uso cotidiano, pois o óleo circula no cárter sem ser queimado continuamente junto com o combustível, mas exige verificação de nível e trocas periódicas conforme o manual.',
      },
      {
        question: 'Por que alguns anúncios mostram capacidade de óleo errada?',
        answer:
          'Muitas fichas automáticas de marketplace preenchidas por vendedores contêm erros de digitação (como 1 mL, 1 L ou 5 L em motores 2T ou cárteres compactos). Valide sempre o dado no manual oficial do fabricante.',
      },
    ],
  },
  {
    slug: 'rocadeira-a-gasolina-eletrica-ou-bateria',
    kind: 'tech',
    title: 'Roçadeira a Gasolina, Elétrica ou a Bateria: Qual Tipo Faz Sentido?',
    shortTitle: 'Gasolina, Elétrica ou a Bateria',
    seoTitle: 'Roçadeira a Gasolina, Elétrica ou a Bateria',
    metaDescription:
      'Guia técnico para escolher a alimentação da roçadeira: diferenças entre gasolina, elétrica com fio e bateria 21V para quintais, chácaras e sítios.',
    summaryAnswer:
      'Roçadeiras a gasolina entregam maior autonomia e força para capim alto e áreas extensas sem tomada próxima; modelos elétricos com fio atendem jardins residenciais próximos da rede elétrica; e versões a bateria priorizam leveza, baixo ruído e ausência de fios ou combustível em acabamentos leves.',
    updatedAt: '28/12/2026',
    relatedCategorySlugs: ['rocadeiras-a-gasolina', 'rocadeiras-a-bateria', 'cortadores-e-tratores-de-grama'],
    relatedGuideSlugs: ['rocadeira-2-tempos-ou-4-tempos', 'marca-stihl', 'marca-toyama'],
    sections: [
      {
        heading: 'Quando faz sentido usar roçadeira a gasolina',
        paragraphs: [
          'Em sítios, pastos, cercas distantes da sede e terrenos com capim alto ou vegetação emaranhada, a roçadeira a gasolina (2T ou 4T) segue como a opção mais versátil por não depender de tomada nem de tempo de recarga.',
          'Em troca, exige armazenamento de combustível, manutenção de filtro de ar e velas, uso de protetor auricular devido ao ruído mais elevado e atenção ao peso durante sessões longas.',
        ],
      },
      {
        heading: 'Quando faz sentido usar roçadeira ou aparador elétrico com fio',
        paragraphs: [
          'Para gramados residenciais, quintais urbanos ou áreas imediatamente ao redor da casa do sítio onde há tomada 127V ou 220V acessível, equipamentos elétricos com fio reduzem manutenção mecânica e eliminam o preparo de combustível.',
          'A limitação natural é o alcance da extensão elétrica e o cuidado para não cortar o cabo durante o trabalho ou operar sob chuva e terreno alagado.',
        ],
      },
      {
        heading: 'Quando faz sentido usar roçadeira a bateria',
        paragraphs: [
          'Modelos a bateria (como as versões portáteis de 21V) combinam partida imediata, baixo ruído, pouco peso e total liberdade de movimento sem fios. Elas funcionam muito bem para bordas, canteiros, pequenas áreas de grama baixa e manutenção rápida.',
          'Antes de escolher essa categoria, verifique a autonomia real por bateria, o tempo de recarga, o número de baterias incluídas no kit e a limitação diante de capim grosso ou mato lenhoso.',
        ],
        bullets: [
          'Sempre confirme a tensão do carregador (bivolt ou específica) e a disponibilidade de baterias sobressalentes.',
          'Respeite o uso indicado: não force discos ou hastes leves em capoeira fechada.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Roçadeira a bateria substitui uma roçadeira a gasolina no pasto?',
        answer:
          'Normalmente não em modelos residenciais de 21V. Elas atendem bem acabamento de grama baixa e pequenos quintais, enquanto capim alto, macegas e áreas extensas exigem potência e autonomia superiores.',
      },
      {
        question: 'Qual tipo dá menos manutenção no dia a dia?',
        answer:
          'Equipamentos elétricos com fio e a bateria exigem menos manutenção preventiva mecânica, pois não usam carburador, vela nem mistura de combustível — restando apenas limpeza, inspeção de lâminas/fio e cuidado com cabos ou baterias.',
      },
      {
        question: 'Preciso usar EPI em roçadeiras a bateria ou elétricas?',
        answer:
          'Sim. Mesmo sendo mais silenciosas, elas arremessam pedras, galhos e detritos. Use óculos de proteção, calçado fechado, calça comprida e respeite distância segura de outras pessoas e animais.',
      },
    ],
  },
];

export const GUIDE_BY_SLUG = new Map<string, EditorialGuide>(GUIDES.map((g) => [g.slug, g]));

export function getBrandGuideForProduct(product: Product): EditorialGuide | null {
  const brandNorm = product.brand.trim().toLowerCase();
  return (
    GUIDES.find((g) => g.kind === 'brand' && g.brandMatch?.toLowerCase() === brandNorm) ?? null
  );
}

export function getTechGuideForCategory(categorySlug: string): EditorialGuide | null {
  if (categorySlug === 'rocadeiras-a-gasolina') {
    return GUIDE_BY_SLUG.get('rocadeira-2-tempos-ou-4-tempos') ?? null;
  }
  if (categorySlug === 'rocadeiras-a-bateria') {
    return GUIDE_BY_SLUG.get('rocadeira-a-gasolina-eletrica-ou-bateria') ?? null;
  }
  return null;
}

export function getProductsForBrandGuide(guide: EditorialGuide): Product[] {
  if (guide.kind !== 'brand' || !guide.brandMatch) return [];
  const target = guide.brandMatch.toLowerCase();
  return PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === target || p.name.toLowerCase().includes(target)
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter((p) => p.categorySlug === product.categorySlug);
  const currentIdx = sameCategory.findIndex((p) => p.slug === product.slug);
  if (sameCategory.length <= 1 || currentIdx === -1) return [];

  const rotated: Product[] = [];
  for (let offset = 1; offset < sameCategory.length && rotated.length < limit; offset++) {
    rotated.push(sameCategory[(currentIdx + offset) % sameCategory.length]);
  }
  return rotated;
}
