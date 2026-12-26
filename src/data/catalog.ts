import {
  CATEGORY_LABELS,
  DUPLICATE_OFFER_TO_PRIMARY,
  getAllAffiliateItems,
  getCategoryGeneralLink,
  type AffiliateItem,
  type CategoryId,
  type PillarId,
} from '../utils/links.ts';

export type BrandStatus = 'confirmada' | 'generico';
export type ScopeStatus = 'rural' | 'fora-de-escopo';
export type IndexStatus = 'complete' | 'pending';
export type CatalogStatus = 'publicado' | 'revisado';

export interface ProductImageMeta {
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceNote: string;
}

export interface ProductPriceInfo {
  minBrl: number;
  maxBrl: number;
  formattedRange: string;
  dayDiscountPercent: number;
  discountSummary: string;
  couponAvailable: boolean;
  couponTitle: string;
  couponSteps: string[];
  collectedAtBr: string;
  collectedAtIso: string;
}

export interface ProductSalesAndReviews {
  productSalesLabel: string;
  rating: string;
  totalRatings: number;
  totalComments: number;
  productSalesFloor?: number;
  oneStarCount?: number;
  sampleReadSummary: string;
  catalogNotice: string;
  collectedAtBr: string;
}

export interface ProductSellerInfo {
  storeName: string;
  isOfficialStore: boolean;
  badge: string;
  storeSalesLabel: string;
  invoiceAndSeals: string;
  trustSignals: string[];
  problemSignals: string[];
}

export interface ProductWarrantyReturn {
  specificWarranty: string;
  platformReturn: string;
  sellerGuaranteeNote: string;
}

export interface ManufacturerManualMeta {
  sourceLabel: string;
  officialUrl?: string;
  capacities?: string[];
  initialUseAndMaintenance?: string[];
  safetyAndPpe?: string[];
}

export interface UniqueProductRecord {
  id: string;
  primaryOfferId: string;
  secondaryOfferIds: string[];
  fallbackCategoryLinkId: string;
  pillar: PillarId;
  category: CategoryId;
  spreadsheetName: string;
  confirmedDisplayName: string;
  brand: string;
  brandStatus: BrandStatus;
  brandScanAudit?: string;
  scopeStatus: ScopeStatus;
  scopeNote?: string;
  articleSlug?: string;
  image?: ProductImageMeta;
  ruralUsefulness: string;
  priceInfo?: ProductPriceInfo;
  salesAndReviews?: ProductSalesAndReviews;
  sellerInfo?: ProductSellerInfo;
  warrantyReturn?: ProductWarrantyReturn;
  manufacturerManual?: ManufacturerManualMeta;
  /** Single canonical verification date (DD/MM/YYYY) shared by every block on the product page. */
  dataVerificacao?: string;
  sku?: string;
  mpn?: string;
  indexStatus: IndexStatus;
  /** Editorial catalog status after the 22/12/2026 CSV review (never 'Em revisão'). */
  catalogStatus: CatalogStatus;
  missingChecklistFields: string[];
}

/**
 * Expected exact Section 4 offer names & URLs (44 rows) used by validation gate.
 */
export const SECTION_4_EXPECTED_OFFERS: Record<
  string,
  { spreadsheetName: string; categoryKey: string; url: string }
> = {
  'rocadeira-2t-gasolina-aparador-motopoda': {
    spreadsheetName: 'Roçadeira 2 Tempos A Gasolina Aparador + Motopoda',
    categoryKey: 'rocadeiras',
    url: 'https://meli.la/16M6krM',
  },
  'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda': {
    spreadsheetName: 'Roçadeira Gasolina 75cc 3.6hp Knakasaki + Motopoda',
    categoryKey: 'rocadeiras',
    url: 'https://meli.la/258fLDV',
  },
  'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina': {
    spreadsheetName: 'Roçadeira Nakasaki 2t 78cc 3,8hp Profissional Gasolina',
    categoryKey: 'rocadeiras',
    url: 'https://meli.la/2CoFDy9',
  },
  'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402': {
    spreadsheetName: 'Roçadeira A Gasolina 52cc Lateral 4 Em 1 1200ml 1450w Mestri M-402',
    categoryKey: 'rocadeiras',
    url: 'https://meli.la/2HNuimR',
  },
  'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina': {
    spreadsheetName: 'Roçadeira Fortg FG9130 43cc Semi-Profissional 2T',
    categoryKey: 'rocadeiras',
    url: 'https://meli.la/14Sg84S',
  },
  'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools': {
    spreadsheetName: 'Roçadeira Lateral A Gasolina 4 Em 1 52cc 1200ml 9500 Rpm The Black Tools',
    categoryKey: 'rocadeiras',
    url: 'https://meli.la/1EfJTwo',
  },
  'motosserra-gasolina-stihl-ms-162': {
    spreadsheetName: 'Motosserra A Gasolina Stihl Ms 162',
    categoryKey: 'motosserras',
    url: 'https://meli.la/2BdoHXe',
  },
  'motosserra-toyama-tcs58h-18snb-gasolina-branco': {
    spreadsheetName: 'Motosserra Toyama Tcs58h-18snb A Gasolina',
    categoryKey: 'motosserras',
    url: 'https://meli.la/17p1ScW',
  },
  'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri': {
    spreadsheetName: 'Motosserra A Gasolina Profissional 52cc 20 Polegadas Mestri',
    categoryKey: 'motosserras',
    url: 'https://meli.la/1SXEWks',
  },
  'motosserra-husqvarna-120-35cc-gasolina-sabre-14pol': {
    spreadsheetName: 'Motosserra Husqvarna 120 35cc Sabre 14 Pol 1,93cv',
    categoryKey: 'motosserras',
    url: 'https://meli.la/1gnddoo',
  },
  'motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol': {
    spreadsheetName: 'Motosserra Husqvarna 61 61,5cc 3,9hp Sabre 18 Pol',
    categoryKey: 'motosserras',
    url: 'https://meli.la/2vLJw4g',
  },
  'pulverizador-costal-vila-12l-compressao-previa-manual-laranja': {
    spreadsheetName: 'Pulverizador Costal Vila 12L Compressão Prévia Manual',
    categoryKey: 'pulverizadores',
    url: 'https://meli.la/1DLSau3',
  },
  'pulverizador-eletrico-costal-brudden-ss20b-20l-12v': {
    spreadsheetName: 'Pulverizador Elétrico Costal Brudden SS20B 20L Bateria 12V',
    categoryKey: 'pulverizadores',
    url: 'https://meli.la/21neRTD',
  },
  'pulverizador-costal-bomba-maquina-20l-bpm200e-the-black-tools': {
    spreadsheetName: 'Pulverizador Costal Manual 20 Litros Bpm200e The Black Tools',
    categoryKey: 'pulverizadores',
    url: 'https://meli.la/2B6F4ZG',
  },
  'pulverizador-manual-2l-compressao-previa-vonder-amarelo': {
    spreadsheetName: 'Pulverizador Manual 2 Litros Compressão Prévia Vonder',
    categoryKey: 'pulverizadores',
    url: 'https://meli.la/2Lwiqdw',
  },
  'pulverizador-eletrico-10l-jardim-agricultura-plus-lotus': {
    spreadsheetName: 'Pulverizador Elétrico 10l Jardim E Agricultura Plus Lotus',
    categoryKey: 'pulverizadores',
    url: 'https://meli.la/2vLMBSQ',
  },
  'bomba-pressurizadora-1-2cv-pressostato-vonder': {
    spreadsheetName: 'Bomba Pressurizadora De 1/2cv Com Pressostato Vonder',
    categoryKey: 'bombas-pressurizadoras',
    url: 'https://meli.la/14yQTNW',
  },
  'bomba-pressurizadora-jst-p300-220v-320w': {
    spreadsheetName: 'Bomba Pressurizadora JST P300 220V Compacta Silenciosa 320W',
    categoryKey: 'bombas-pressurizadoras',
    url: 'https://meli.la/2eVscKF',
  },
  'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v1': {
    spreadsheetName: 'Bomba Pressurizadora 120w 1600l/h Tssaper TBFL120',
    categoryKey: 'bombas-pressurizadoras',
    url: 'https://meli.la/18CwJbp',
  },
  'mini-bomba-hidraulica-120w-komeco-220v-tp-40-g4': {
    spreadsheetName: 'Mini Bomba Hidraulica 120w Komeco 220v Tp 40 G4',
    categoryKey: 'bombas-pressurizadoras',
    url: 'https://meli.la/24vAFZh',
  },
  'bomba-pressurizadora-agua-foxlux-360w-220v-3600lh-12mca': {
    spreadsheetName: 'Bomba Pressurizadora Foxlux 360W 220V 3600L/h 12mca',
    categoryKey: 'bombas-pressurizadoras',
    url: 'https://meli.la/1ymcZNU',
  },
  'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2': {
    spreadsheetName: 'Bomba Pressurizadora 120W 1600L/h Tssaper TBFL120',
    categoryKey: 'bombas-pressurizadoras',
    url: 'https://meli.la/1qNrmJf',
  },
  'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst': {
    spreadsheetName: 'Bomba Submersa Caneta JST2 2,5 1/4HP 50L 32m Monofásica JST',
    categoryKey: 'bombas-submersas',
    url: 'https://meli.la/18M3Qi7',
  },
  'bomba-submersivel-tohwpef-agua-limpa-suja-1200w-boia': {
    spreadsheetName: 'Bomba Submersível TOHWPEF Água Limpa e Suja 1200W Boia Automática',
    categoryKey: 'bombas-submersas',
    url: 'https://meli.la/11skA5y',
  },
  'bomba-submersa-meg-2100-poco-320w-aco-inox-3-4': {
    spreadsheetName: 'Bomba Submersa Meg 2100 Poço 320w Paraf. Aço Inox 3/4',
    categoryKey: 'bombas-submersas',
    url: 'https://meli.la/2bD9AGo',
  },
  'bomba-agua-submersa-megbombas-2100-parafusos-aco-inox': {
    spreadsheetName: 'Bomba Submersa Megbombas 2100 Parafusos Aço Inox',
    categoryKey: 'bombas-submersas',
    url: 'https://meli.la/33Z2Dhy',
  },
  'estacao-energia-premium-30-v2-bluetti-solar-320wh-600w-127v': {
    spreadsheetName: 'Estação Energia Premium 30 V2 Bluetti 320wh 600w 127v',
    categoryKey: 'geradores',
    url: 'https://meli.la/2B45xci',
  },
  'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico': {
    spreadsheetName: 'Gerador Portátil Toyama Tg3100cxr Bivolt 3.1 Kw',
    categoryKey: 'geradores',
    url: 'https://meli.la/1C8xRfR',
  },
  'gerador-inteligente-24v-1800w-caminhao-motorhome': {
    spreadsheetName: 'Gerador Inteligente 24v 1800w Caminhão Motorhome',
    categoryKey: 'geradores',
    url: 'https://meli.la/2yaA3Es',
  },
  'gerador-energia-3-75kva-3000w-partida-eletrica': {
    spreadsheetName: 'Gerador De Energia 3,75kva 3000w Partida Eletrica',
    categoryKey: 'geradores',
    url: 'https://meli.la/1WKFw1w',
  },
  'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-avr-115v-230v': {
    spreadsheetName: 'Gerador Portátil Toyama TG3100CXR Bivolt 3,1kW AVR 115V/230V',
    categoryKey: 'geradores',
    url: 'https://meli.la/1BJTnJ2',
  },
  'gerador-gasolina-toyama-tg950th-110-850w-monofasico': {
    spreadsheetName: 'Gerador Gasolina Toyama TG950TH-110 850W',
    categoryKey: 'geradores',
    url: 'https://meli.la/1KWRwEe',
  },
  'eletrificador-cerca-eletrica-rural-38km-sentinela': {
    spreadsheetName: 'Eletrificador Cerca Elétrica Rural 38km Sentinela',
    categoryKey: 'cerca-eletrica',
    url: 'https://meli.la/28xQkh2',
  },
  'eletrificador-cerca-eletrica-gado-30km-ppcr': {
    spreadsheetName: 'Eletrificador Cerca Eletrica Gado 30km Ppcr',
    categoryKey: 'cerca-eletrica',
    url: 'https://meli.la/1UxppQF',
  },
  'eletrificador-solar-cerca-eletrica-rural-50km-bateria': {
    spreadsheetName: 'Eletrificador Solar Cerca Elétrica Rural 50km Com Bateria',
    categoryKey: 'cerca-eletrica',
    url: 'https://meli.la/2UH88e8',
  },
  'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km': {
    spreadsheetName: 'Eletrificador De Cerca Elétrica Rural Fortek Ef400 2.2km',
    categoryKey: 'cerca-eletrica',
    url: 'https://meli.la/1Cv5yEw',
  },
  'central-cerca-eletrica-ecr-18-plus-jfl-bateria-12v-branco': {
    spreadsheetName: 'Central Para Cerca Elétrica Ecr-18 Plus Jfl Com Bateria 12v',
    categoryKey: 'cerca-eletrica',
    url: 'https://meli.la/1B4T5bY',
  },
  'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km': {
    spreadsheetName: 'Aparelho de Choque Eletrificador Cerca Elétrica Fortek 40km 127/220V',
    categoryKey: 'cerca-eletrica',
    url: 'https://meli.la/2WUTag7',
  },
  'cortador-grama-gasolina-trapp-lf-600rm-6-5hp-4t-48cm': {
    spreadsheetName: 'Cortador de Grama Trapp LF 600RM 6,5HP Corte 48cm',
    categoryKey: 'cortadores-de-grama',
    url: 'https://meli.la/1bcwb1u',
  },
  'cortador-grama-toyama-7-5hp-tracao-eletrica-tlm560trmse-75xp': {
    spreadsheetName: 'Cortador de Grama Toyama 7.5HP Tração Elétrica TLM560TRMSE-75XP',
    categoryKey: 'cortadores-de-grama',
    url: 'https://meli.la/2aBzyPQ',
  },
  'cortador-grama-gasolina-4hp-4t-recolhedor-tekna-t430g40r': {
    spreadsheetName: 'Cortador De Grama 4 Hp 4t Com Recolhedor Tekna T430G40R',
    categoryKey: 'cortadores-de-grama',
    url: 'https://meli.la/2Ft4yrf',
  },
  'cortador-grama-gasolina-6-5cv-196cc-4t-lf600g-trapp-verde': {
    spreadsheetName: 'Cortador Grama 6,5cv 196cc 4 Tempos Lf600g Trapp',
    categoryKey: 'cortadores-de-grama',
    url: 'https://meli.la/214CzCC',
  },
  'carrinho-cortar-grama-gasolina-22pol-6-5hp-tracionado-vonder': {
    spreadsheetName: 'Carrinho Cortar Grama Gasolina 22 6,5hp Tracionado Vonder',
    categoryKey: 'cortadores-de-grama',
    url: 'https://meli.la/1v5g25H',
  },
  'trator-cortador-grama-107cm-gasolina-dirigivel-17hp-tekna': {
    spreadsheetName: 'Trator Cortador de Grama 107cm Gasolina Dirigível 17hp Tekna',
    categoryKey: 'cortadores-de-grama',
    url: 'https://meli.la/31LtVCF',
  },
};

const ARTICLE_SLUG_BY_LINK_ID: Record<string, string> = {
  'rocadeira-2t-gasolina-aparador-motopoda': 'rocadeira-2t-aparador-motopoda',
  'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda': 'rocadeira-knakasaki-75cc-motopoda',
  'bomba-pressurizadora-jst-p300-220v-320w': 'bomba-pressurizadora-jst-p300-320w',
  'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2':
    'bomba-pressurizadora-tssaper-tbfl120-120w',
  'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst':
    'bomba-submersa-caneta-jst2-1-4hp',
  'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico':
    'gerador-toyama-tg3100cxr-3-1kw',
  'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km':
    'eletrificador-cerca-fortek-ef400-2-2km',
  'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km':
    'eletrificador-cerca-fortek-40km',
};

const UNBRANDED_GENERIC_IDS = new Set([
  'gerador-energia-3-75kva-3000w-partida-eletrica',
  'gerador-inteligente-24v-1800w-caminhao-motorhome',
  'eletrificador-cerca-eletrica-rural-38km-sentinela',
  'eletrificador-cerca-eletrica-gado-30km-ppcr',
  'eletrificador-solar-cerca-eletrica-rural-50km-bateria',
]);

const OUT_OF_SCOPE_INFO: Record<string, string> = {
  'gerador-inteligente-24v-1800w-caminhao-motorhome':
    'Fora do escopo rural convencional (AC 127/220V): voltado a bancos 24V DC de caminhão ou motorhome; não atende tomadas residenciais comuns do sítio.',
  'central-cerca-eletrica-ecr-18-plus-jfl-bateria-12v-branco':
    'Fora do escopo de pastagem: é uma central de alarme predial/residencial para muros e portões da sede; não contém gado nem tolera vegetação encostando no fio.',
};

const RURAL_USEFULNESS_BY_LINK_ID: Record<string, string> = {
  'rocadeira-2t-gasolina-aparador-motopoda':
    'Reúne roçada de capim em volta de cercas e podas eventuais no pomar com um único motor a gasolina, evitando manter duas máquinas paradas em chácaras de uso mensal ou quinzenal.',
  'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda':
    'Atua na limpeza de braquiária alta, rebrota ao redor de cercas e podas baixas de pomar quando o comprador precisa de mais cilindrada declarada e haste acoplável no mesmo kit.',
  'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina':
    'Direcionada para corte contínuo de pasto sujo e vegetação densa com lâmina metálica em propriedades que não exigem acessório de motopoda acoplado.',
  'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402':
    'Atende chácaras que intercalam acabamento em grama, cerca viva e galhos ocasionais usando um bloco intermediário de 52cc e tanque de 1.200 ml.',
  'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina':
    'Indicada para limpeza periódica de gramados rústicos, pomar doméstico e bordas de cerca onde o menor peso de um motor 43cc reduz o cansaço lombar.',
  'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools':
    'Alternativa multifuncional de 52cc com tanque de 1.200 ml para proprietários que querem roçar aceiros e fazer podas ocasionais sem comprar máquinas separadas.',
  'motosserra-gasolina-stihl-ms-162':
    'Facilita podas de limpeza, corte de galhos caídos após temporais e preparo eventual de lenha na chácara com máquina leve de entrada.',
  'motosserra-toyama-tcs58h-18snb-gasolina-branco':
    'Ajuda no corte de toras médias, mourões e árvores caídas no sítio onde sabres curtos de 14 polegadas já não atravessam o tronco.',
  'motosserra-gasolina-profissional-52cc-20pol-3-0hp-mestri':
    'Indicada para desdobro de troncos largos no campo aproveitando o alcance maior de um sabre de 20 polegadas.',
  'motosserra-husqvarna-120-35cc-gasolina-sabre-14pol':
    'Equilibra leveza e controle para podar frutíferas e cortar lenha fina em pequenas propriedades sem cansar os braços rapidamente.',
  'motosserra-husqvarna-61-61-5cc-3-9hp-gasolina-sabre-18pol':
    'Voltada a manejo pesado de madeira dura, mourões e toras espessas em propriedades rurais com demanda frequente de corte.',
  'pulverizador-costal-vila-12l-compressao-previa-manual-laranja':
    'Permite aplicar caldas e defensivos em hortas e pomares pequenos carregando menor volume cheio nas costas (12 L) e sem depender de tomada ou bateria.',
  'pulverizador-eletrico-costal-brudden-ss20b-20l-12v':
    'Elimina o bombeamento contínuo no braço e mantém pressão estável ao aplicar em pomares, lavouras pequenas e aceiros com bateria recarregável 12V.',
  'pulverizador-costal-bomba-maquina-20l-bpm200e-the-black-tools':
    'Entrega autonomia de 20 litros por abastecimento com acionamento manual simples para propriedades sem infraestrutura fácil de recarga no campo.',
  'pulverizador-manual-2l-compressao-previa-vonder-amarelo':
    'Resolve aplicações localizadas em mudas, horta doméstica, estufas e vasos perto da sede sem peso nas costas.',
  'pulverizador-eletrico-10l-jardim-agricultura-plus-lotus':
    'Combina acionamento elétrico sem esforço manual com tanque menor de 10 litros para reduzir carga lombar em hortas e pomares médios.',
  'bomba-pressurizadora-1-2cv-pressostato-vonder':
    'Mantém a tubulação da sede rural pressurizada e reforça múltiplos pontos externos e internos quando a caixa d’água fica baixa.',
  'bomba-pressurizadora-jst-p300-220v-320w':
    'Aumenta a pressão de chuveiros, aquecedores e torneiras em casas de sítio onde dois pontos funcionam ao mesmo tempo e modelos de 120 W não dão conta.',
  'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2':
    'Dá pressão silenciosa em 1 ou 2 pontos internos (como chuveiro ou aquecedor a gás) trabalhando após a caixa d’água sem ruído alto perto dos quartos.',
  'mini-bomba-hidraulica-120w-komeco-220v-tp-40-g4':
    'Atende linhas de água quente até 90 °C em aquecedores solares ou a gás da sede rural com baixo ruído em rede 220V.',
  'bomba-pressurizadora-agua-foxlux-360w-220v-3600lh-12mca':
    'Fornece vazão mais alta declarada (3.600 L/h) para casas de chácara com perdas de carga maiores em rede 220V.',
  'bomba-submersa-caneta-jst2-2-5-1-4hp-50l-32m-monofasica-jst':
    'Capta água limpa em poços tubulares estreitos onde bombas vibratórias comuns não passam pelo diâmetro do revestimento.',
  'bomba-submersivel-tohwpef-agua-limpa-suja-1200w-boia':
    'Esgota rapidamente cisternas, enxurradas, tanques e pontos alagados com sólidos leves usando boia automática de desligamento.',
  'bomba-submersa-meg-2100-poco-320w-aco-inox-3-4':
    'Eleva água limpa de poço caipira ou cisterna rasa para a caixa d’água elevada com parafusos resistentes à corrosão.',
  'estacao-energia-premium-30-v2-bluetti-solar-320wh-600w-127v':
    'Mantém internet via satélite, notebook e luz LED funcionando em silêncio dentro da casa durante apagões rurais, sem gasolina nem fumaça.',
  'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico':
    'Garante contingência na sede do sítio durante quedas longas de energia para sustentar geladeira, freezer e iluminação básica.',
  'gerador-inteligente-24v-1800w-caminhao-motorhome':
    'Equipamento voltado à recarga de bancos de baterias 24V em caminhões e motorhomes; listado apenas por rastreabilidade do catálogo e fora do uso rural AC padrão.',
  'gerador-energia-3-75kva-3000w-partida-eletrica':
    'Permite acionar energia de reserva na chave durante tempestades noturnas para manter freezers e ferramentas em propriedades afastadas.',
  'gerador-gasolina-toyama-tg950th-110-850w-monofasico':
    'Opção portátil leve para acender lâmpadas 110V, carregar baterias e tocar cargas pequenas onde não há rede elétrica.',
  'eletrificador-cerca-eletrica-rural-38km-sentinela':
    'Energiza cercas divisórias em propriedades médias e grandes com folga nominal para compensar perdas leves de isolamento.',
  'eletrificador-cerca-eletrica-gado-30km-ppcr':
    'Ajuda a conter bovinos em piquetes de pastagem rotacionada mantendo pulso forte desde que o aterramento esteja bem dimensionado.',
  'eletrificador-solar-cerca-eletrica-rural-50km-bateria':
    'Leva choque de cerca elétrica para piquetes distantes onde não chega rede da concessionária usando painel solar e bateria.',
  'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km':
    'Protege hortas, pomares, galinheiros ou pequenos piquetes próximos à tomada da sede sem investimento alto.',
  'central-cerca-eletrica-ecr-18-plus-jfl-bateria-12v-branco':
    'Monitora muros e portões residenciais da casa sede com bateria de backup 12V e sirene; não indicada para pasto ou gado.',
  'aparelho-choque-eletrificador-cerca-eletrica-fortek-40km':
    'Mantém o pulso firme em cercas rurais médias e extensas conectadas à rede 127V ou 220V para contenção de rebanho.',
  'cortador-grama-gasolina-trapp-lf-600rm-6-5hp-4t-48cm':
    'Facilita manter o gramado da sede uniforme com ajuste de 9 alturas e rodas traseiras de 12 polegadas para piso rústico.',
  'cortador-grama-toyama-7-5hp-tracao-eletrica-tlm560trmse-75xp':
    'Reduz o esforço físico em gramados extensos ou inclinados somando motor de 7,5 HP com tração própria nas rodas.',
  'cortador-grama-gasolina-4hp-4t-recolhedor-tekna-t430g40r':
    'Mantém jardins planos em volta da casa e piscina limpos recolhendo as aparas direto no cesto traseiro.',
  'cortador-grama-gasolina-6-5cv-196cc-4t-lf600g-trapp-verde':
    'Entrega boa largura de corte e motor 4 tempos de 196cc para gramados amplos ao redor das construções do sítio.',
  'carrinho-cortar-grama-gasolina-22pol-6-5hp-tracionado-vonder':
    'Corta faixas largas de 22 polegadas em chácaras com leve aclive aproveitando a tração nas rodas para cansar menos o operador.',
  'trator-cortador-grama-107cm-gasolina-dirigivel-17hp-tekna':
    'Reduz para fração do tempo o corte de áreas abertas, haras e campos gramados acima de 5.000 m² com plataforma de 107 cm.',
};

const RESEARCHED_PARTIALS: Record<
  string,
  Partial<
    Pick<
      UniqueProductRecord,
      | 'confirmedDisplayName'
      | 'brand'
      | 'brandStatus'
      | 'brandScanAudit'
      | 'image'
      | 'priceInfo'
      | 'salesAndReviews'
      | 'sellerInfo'
      | 'warrantyReturn'
      | 'sku'
      | 'mpn'
      | 'indexStatus'
      | 'missingChecklistFields'
    >
  >
> = {
  'rocadeira-2t-gasolina-aparador-motopoda': {
    confirmedDisplayName:
      'Roçadeira 2 Tempos a Gasolina Aparador + Motopoda Yosaka 63cc',
    brand: 'Yosaka',
    brandStatus: 'confirmada',
    brandScanAudit:
      'Varredura de 20/12/2026 no anúncio principal (meli.la/16M6krM) confirmou marca Yosaka e ficha de 63cc contra variações comerciais de 75 cc.',
    image: {
      src: '/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp',
      alt: 'Roçadeira 2 tempos a gasolina Yosaka 63cc com haste bipartida, ponteira de motopoda acoplável, lâminas e carretel para sítio e chácara',
      width: 575,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 757.15,
      maxBrl: 757.15,
      formattedRange: 'R$ 757,15',
      dayDiscountPercent: 5,
      discountSummary: '5% de desconto exibido no anúncio',
      couponAvailable: true,
      couponTitle: 'Cupom por seguir a loja oficial Policarpo Máquinas',
      couponSteps: [
        'Abra o anúncio no Mercado Livre pelo botão "Ver oferta no Mercado Livre".',
        'Toque no nome da loja Policarpo Máquinas (ou no selo de cupom exibido abaixo do preço).',
        'Clique em "Seguir loja" e depois em "Aplicar" / "Resgatar cupom" antes de concluir o carrinho.',
        'Confira na tela final de pagamento se o desconto do cupom foi somado aos 5% do anúncio.',
      ],
      collectedAtBr: '20/12/2026',
      collectedAtIso: '2026-12-20',
    },
    salesAndReviews: {
      productSalesLabel: 'Mais de 500 vendidos',
      rating: '4,3 de 5',
      totalRatings: 249,
      totalComments: 111,
      productSalesFloor: 500,
      oneStarCount: 15,
      sampleReadSummary: 'Amostra completa de comentários públicos lidos.',
      catalogNotice:
        'Nota referente ao catálogo agregado do anúncio no Mercado Livre (inclui variações de kits próximos), não avaliação própria do Guia do Sítio.',
      collectedAtBr: '20/12/2026',
    },
    sellerInfo: {
      storeName: 'Policarpo Máquinas',
      isOfficialStore: true,
      badge: 'MercadoLíder Platinum',
      storeSalesLabel: 'Mais de 50 mil vendas',
      invoiceAndSeals: 'Loja Oficial com emissão de nota fiscal e Compra Garantida Mercado Livre.',
      trustSignals: [
        'Logística integrada com código de rastreamento pelo próprio Mercado Livre.',
        'Proteção de devolução grátis em até 30 dias pela plataforma a contar do recebimento.',
      ],
      problemSignals: [
        'Divergência entre ficha técnica (63cc / 3 hp / 1,1 L) e título ou adesivo em foto (75 cc / 3.5HP / 1,2 L).',
        'Cobertura de assistência técnica presencial da marca varia por cidade; fotografe itens e plaqueta antes de abastecer.',
      ],
    },
    warrantyReturn: {
      specificWarranty: '3 meses de garantia informada (cobertura legal de 90 dias para bens duráveis).',
      platformReturn: '30 dias para devolução pela plataforma Mercado Livre a contar do recebimento.',
      sellerGuaranteeNote:
        'Guarde a nota fiscal emitida pela Policarpo Máquinas e fotografe peças e plaqueta ao abrir a caixa.',
    },
    indexStatus: 'complete',
    missingChecklistFields: [],
  },
  'rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda': {
    confirmedDisplayName: 'Roçadeira Gasolina 75cc 3.6hp Knakasaki + Motopoda',
    brand: 'KNakasaki',
    brandStatus: 'confirmada',
    sku: 'MLB4673674017',
    mpn: 'MLB63160825',
    image: {
      src: '/images/produtos/rocadeira-knakasaki-75cc-motopoda.webp',
      alt: 'Roçadeira a gasolina 75cc 3.6hp Knakasaki com motopoda, lâmina 3 pontas e carretel de nylon',
      width: 600,
      height: 597,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 603.98,
      maxBrl: 603.98,
      formattedRange: 'R$ 603,98',
      dayDiscountPercent: 32,
      discountSummary:
        '32% OFF com cupom exibido no anúncio (tabela R$ 899,00) · 12x de R$ 58,40 · Frete grátis para todo o país',
      couponAvailable: true,
      couponTitle: 'Selo "32% OFF com Cupom" (sem código público visível sem login)',
      couponSteps: [
        'Abra o anúncio no Mercado Livre pelo botão "Ver oferta no Mercado Livre".',
        'Faça login na sua conta Mercado Livre para verificar se há cupom automático ou botão de resgate abaixo do preço.',
        'Confira na tela final do carrinho/pagamento se o valor fecha próximo à referência de R$ 603,98 (ou compare com as outras 11 opções novas a partir de R$ 610,98).',
        'Caso não apareça cupom ativo na sua conta, considere o preço final exibido no checkout antes de confirmar.',
      ],
      collectedAtBr: '22/12/2026',
      collectedAtIso: '2026-12-22',
    },
    salesAndReviews: {
      productSalesLabel: 'Mais de 5.000 vendidos',
      productSalesFloor: 5000,
      rating: '4,6 de 5',
      totalRatings: 680,
      totalComments: 281,
      sampleReadSummary:
        'Resumo de opiniões destaca resistência, potência e praticidade da motopoda; falta de manual de montagem é citada. Filtro de 1 e 2 estrelas não abriu sem login na coleta de 22/12/2026.',
      catalogNotice:
        'Nota referente ao catálogo agregado do anúncio no Mercado Livre (inclui avaliações de outros países), não avaliação própria do Guia do Sítio.',
      collectedAtBr: '22/12/2026',
    },
    sellerInfo: {
      storeName: 'Led Home',
      isOfficialStore: true,
      badge: 'Mercado Livre · 20° Mais Vendido em A Combustão',
      storeSalesLabel: '+100 mil vendas',
      invoiceAndSeals: 'Outras 11 opções novas no catálogo a partir de R$ 610,98 · Compra Garantida',
      trustSignals: [
        'Loja oficial Led Home com selo azul de Loja Oficial e mais de 100 mil vendas na plataforma.',
        'Volume consolidado de mais de 5 mil unidades vendidas (20° Mais Vendido em A Combustão) e 680 avaliações (nota 4,6/5).',
        'Frete grátis nacional, Compra Garantida e devolução grátis em até 30 dias.',
      ],
      problemSignals: [
        'Anúncio não informa prazo de garantia de fábrica nem lista os itens inclusos por escrito na descrição.',
        'Em perguntas públicas (17/11/2026), há relato de entrega sem a motopoda e divergência sobre o cinto/arnês.',
        'Resumo de avaliações aponta falta de manual de montagem; filtro de críticas de 1 e 2 estrelas não estava acessível na coleta pública de 22/12/2026.',
      ],
    },
    warrantyReturn: {
      specificWarranty:
        'Prazo de garantia contratual não informado na página do anúncio (cobertura legal de 90 dias para bens duráveis pelo CDC).',
      platformReturn: '30 dias para devolução grátis pela plataforma Mercado Livre a contar do recebimento.',
      sellerGuaranteeNote:
        'Frete grátis nacional e Compra Garantida Mercado Livre. Guarde a nota fiscal e fotografe caixa, plaqueta do motor e todos os acessórios ao abrir o volume.',
    },
    indexStatus: 'complete',
    missingChecklistFields: [],
  },
  'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina': {
    confirmedDisplayName: 'Roçadeira a Gasolina Profissional Nakasaki 2 tempos 78cc 3,8hp',
    brand: 'KNakasaki',
    brandStatus: 'confirmada',
    image: {
      src: '/images/produtos/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina.webp',
      alt: 'Roçadeira a gasolina profissional Nakasaki 2 tempos 78cc 3,8hp em operação de roçada de capim alto com guidão aberto',
      width: 600,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 567.3,
      maxBrl: 567.3,
      formattedRange: 'R$ 567,30',
      dayDiscountPercent: 0,
      discountSummary: 'Parcelamento exibido: 10x R$ 56,73 sem juros · preço cheio riscado R$ 769',
      couponAvailable: false,
      couponTitle: 'Consulte condições vigentes diretamente no anúncio',
      couponSteps: [],
      collectedAtBr: '22/12/2026',
      collectedAtIso: '2026-12-22',
    },
    salesAndReviews: {
      productSalesLabel: 'Mais de 1.000 vendidos',
      productSalesFloor: 1000,
      rating: '4,7 de 5',
      totalRatings: 1097,
      totalComments: 481,
      sampleReadSummary: '481 comentários públicos registrados no anúncio.',
      catalogNotice:
        'Nota pública exibida no anúncio oficial do Mercado Livre, não avaliação própria do Guia do Sítio.',
      collectedAtBr: '22/12/2026',
    },
    sellerInfo: {
      storeName: 'Led Tools',
      isOfficialStore: true,
      badge: 'Loja oficial',
      storeSalesLabel: '+100 mil vendas',
      invoiceAndSeals: 'NF-e verificada',
      trustSignals: [
        'Envio FULL com logística integrada e rastreamento pelo Mercado Livre.',
        'Devolução grátis em 30 dias e Compra Garantida Mercado Livre.',
      ],
      problemSignals: [
        'Descrição do vendedor recomenda não utilizar óleo Stihl/Castrol neste motor — utilizar óleo 2 tempos API-TC / Lubrax (1 L de gasolina para 40 ml).',
        'Conferir gravação da cilindrada, etiqueta no motor e itens do kit antes de abastecer.',
      ],
    },
    warrantyReturn: {
      specificWarranty: '3 meses de garantia do vendedor (conforme descrição do anúncio).',
      platformReturn: 'Devolução grátis em 30 dias e Compra Garantida Mercado Livre.',
      sellerGuaranteeNote:
        'Guarde a nota fiscal (NF-e) emitida pela loja oficial Led Tools e confira todas as peças antes do primeiro abastecimento.',
    },
    indexStatus: 'complete',
    missingChecklistFields: [],
  },
  'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402': {
    confirmedDisplayName: 'Roçadeira A Gasolina 52cc Lateral 4 Em 1 1200ml 1450w Mestri M-402',
    brand: 'Mestri',
    brandStatus: 'confirmada',
    image: {
      src: '/images/produtos/rocadeira-gasolina-52cc-4-em-1-mestri-m-402.webp',
      alt: 'Roçadeira a gasolina 52cc lateral 4 em 1 Mestri M-402 com lâmina 3 pontas, carretel de nylon, dosador, chaves, cinta e caixa original',
      width: 600,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 515.04,
      maxBrl: 515.04,
      formattedRange: 'R$ 515,04',
      dayDiscountPercent: 0,
      discountSummary: 'Preço de referência do anúncio principal (sujeito a alteração)',
      couponAvailable: false,
      couponTitle: 'Consulte cupom ativo diretamente no anúncio',
      couponSteps: [],
      collectedAtBr: '20/12/2026',
      collectedAtIso: '2026-12-20',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Lista exata de todas as ponteiras e acessórios incluídos no kit 4 em 1',
      'Peso total montado e proporção exata de mistura no manual',
      'Reputação da loja, garantia específica e amostra de avaliações verificadas',
      'Disponibilidade de assistência técnica e peças na sua região',
    ],
  },
  'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina': {
    confirmedDisplayName: 'Roçadeira Fortg FG9130 43cc Semi-Profissional 2T',
    brand: 'Fortg',
    brandStatus: 'confirmada',
    image: {
      src: '/images/produtos/rocadeira-fortg-fg9130-43cc-semi-profissional-2t.webp',
      alt: 'Roçadeira Fortg FG9130 43cc semi-profissional 2 tempos com motor laranja, motopoda, lâmina 3 pontas, aparador de cerca viva e carretel de nylon',
      width: 591,
      height: 600,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 1100.09,
      maxBrl: 1100.09,
      formattedRange: 'R$ 1.100,09',
      dayDiscountPercent: 0,
      discountSummary: 'Preço de referência do anúncio principal (sujeito a alteração)',
      couponAvailable: false,
      couponTitle: 'Consulte cupom ativo diretamente no anúncio',
      couponSteps: [],
      collectedAtBr: '20/12/2026',
      collectedAtIso: '2026-12-20',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Potência nominal declarada em HP/kW e peso montado',
      'Itens exatos de série inclusos na versão anunciada (lâmina, carretel, cinto, dosador e ponteiras)',
      'Histórico público de avaliações do vendedor específico e condições de garantia',
      'Condições vigentes de frete e parcelamento no anúncio',
    ],
  },
  'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools': {
    confirmedDisplayName: 'Roçadeira Lateral Gasolina 4 em 1 52cc The Black Tools',
    brand: 'The Black Tools',
    brandStatus: 'confirmada',
    image: {
      src: '/images/produtos/rocadeira-lateral-4-em-1-52cc-the-black-tools.webp',
      alt: 'Roçadeira lateral a gasolina 52cc 4 em 1 The Black Tools amarela e preta com lâminas, serra circular, carretel de nylon, dosador, ferramentas, cinta e caixa original',
      width: 600,
      height: 425,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 581.9,
      maxBrl: 581.9,
      formattedRange: 'R$ 581,90',
      dayDiscountPercent: 0,
      discountSummary: 'Preço de referência do anúncio principal (sujeito a alteração)',
      couponAvailable: false,
      couponTitle: 'Consulte cupom ativo diretamente no anúncio',
      couponSteps: [],
      collectedAtBr: '20/12/2026',
      collectedAtIso: '2026-12-20',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Relação nominal de cada acessório e lâmina incluídos no kit',
      'Potência em HP/kW confirmada na ficha textual (caixa exibida na foto cita 1,55 kW)',
      'Peso montado e histórico público de reclamações do lote',
      'Condições vigentes de frete e parcelamento no anúncio',
    ],
  },
  'motosserra-gasolina-stihl-ms-162': {
    confirmedDisplayName: 'Motosserra a Gasolina Stihl MS 162',
    brand: 'Stihl',
    brandStatus: 'confirmada',
    image: {
      src: '/images/produtos/motosserra-a-gasolina-stihl-ms-162.webp',
      alt: 'Motosserra a gasolina Stihl MS 162 laranja e branca com sabre Stihl Light e corrente montada (imagem oficial exibe inscrição MS 162 C)',
      width: 600,
      height: 294,
      sourceNote: 'Imagem oficial do anúncio principal no Mercado Livre (arquivo local versionado).',
    },
    priceInfo: {
      minBrl: 1299.9,
      maxBrl: 1299.9,
      formattedRange: 'R$ 1.299,90',
      dayDiscountPercent: 0,
      discountSummary: 'Preço de referência do anúncio principal (sujeito a alteração)',
      couponAvailable: false,
      couponTitle: 'Consulte cupom ativo diretamente no anúncio',
      couponSteps: [],
      collectedAtBr: '20/12/2026',
      collectedAtIso: '2026-12-20',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Tamanho exato do sabre e passo da corrente incluídos no kit',
      'Potência nominal em kW/cv e peso seco',
      'Versão exata enviada (foto oficial mostra inscrição MS 162 C)',
      'Histórico público de reclamações específicas do vendedor e condições de frete/parcelamento',
    ],
  },
  'bomba-pressurizadora-jst-p300-220v-320w': {
    confirmedDisplayName: 'Bomba Pressurizadora JST P300 220V Compacta Silenciosa 320W',
    brand: 'JST',
    brandStatus: 'confirmada',
    salesAndReviews: {
      productSalesLabel: 'Mais de 10 mil vendidos',
      rating: '4,7 de 5',
      totalRatings: 0,
      totalComments: 0,
      productSalesFloor: 10000,
      sampleReadSummary:
        'Nota 4,7 registrada no cartão de catálogo com mais de 10 mil unidades vendidas; contagem exata de avaliações e amostra de comentários positivos/negativos pendentes de leitura.',
      catalogNotice:
        'Nota de catálogo exibida no cartão do Mercado Livre; amostra detalhada pendente.',
      collectedAtBr: '18/12/2026',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Foto local verificada do anúncio',
      'Contagem total de avaliações e leitura datada de comentários positivos e críticos',
      'Faixa de preço arredondada datada, desconto do dia e cupom',
      'Loja, reputação e número de vendas da loja',
      'Garantia específica e prazo de devolução',
    ],
  },
  'eletrificador-cerca-eletrica-rural-fortek-ef400-2-2km': {
    confirmedDisplayName: 'Eletrificador De Cerca Elétrica Rural Fortek Ef400 2.2km',
    brand: 'Fortek',
    brandStatus: 'confirmada',
    warrantyReturn: {
      specificWarranty: 'Garantia declarada no anúncio (prazo exato a confirmar na varredura final).',
      platformReturn: 'Prazo de devolução na plataforma pendente de registro com data.',
      sellerGuaranteeNote: 'Ficha indica ausência de haste de aterramento e incompatibilidade com placa solar.',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Foto local verificada do anúncio',
      'Nota geral, total de avaliações e amostra lida de comentários',
      'Faixa de preço arredondada datada, desconto do dia e cupom',
      'Loja, reputação, selo e volume de vendas',
      'Prazo exato de garantia e devolução com data de coleta',
    ],
  },
  'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico': {
    confirmedDisplayName: 'Gerador Portátil Toyama TG3100CXR Bivolt 3,1 kW',
    brand: 'Toyama',
    brandStatus: 'confirmada',
    salesAndReviews: {
      productSalesLabel: 'Vendas totais pendentes de confirmação',
      rating: '4,8 de 5',
      totalRatings: 72,
      totalComments: 34,
      sampleReadSummary:
        'Amostra visível preliminar apenas de notas 5 estrelas em 72 avaliações e 34 comentários; leitura de críticas e notas baixas pendente.',
      catalogNotice:
        'Nota de catálogo agregado do Mercado Livre; leitura de comentários críticos pendente.',
      collectedAtBr: '18/12/2026',
    },
    warrantyReturn: {
      specificWarranty: '6 meses de garantia declarada pelo fabricante/vendedor.',
      platformReturn: 'Prazo de devolução na plataforma pendente de confirmação na oferta principal.',
      sellerGuaranteeNote: 'Motor 4T entregue sem óleo no cárter; conferir antes da primeira partida.',
    },
    indexStatus: 'pending',
    missingChecklistFields: [
      'Foto local verificada do anúncio',
      'Leitura de comentários críticos e reclamações',
      'Faixa de preço arredondada datada, desconto do dia e cupom',
      'Loja, reputação e volume de vendas',
      'Prazo de devolução detalhado',
    ],
  },
};

function inferBrand(name: string, id: string): string {
  if (UNBRANDED_GENERIC_IDS.has(id)) {
    return 'Genérico (marca não confirmada na planilha)';
  }
  const knownBrands = [
    'Yosaka',
    'Knakasaki',
    'Nakasaki',
    'Mestri',
    'Fortg',
    'The Black Tools',
    'Stihl',
    'Toyama',
    'Husqvarna',
    'Vila',
    'Brudden',
    'Vonder',
    'Lotus',
    'JST',
    'Tssaper',
    'Komeco',
    'Foxlux',
    'TOHWPEF',
    'Megbombas',
    'Bluetti',
    'Fortek',
    'JFL',
    'Trapp',
    'Tekna',
  ];
  const lower = name.toLowerCase();
  for (const b of knownBrands) {
    if (lower.includes(b.toLowerCase())) return b;
  }
  if (lower.includes('meg 2100') || lower.includes('megbombas')) return 'Megbombas';
  return 'Pendente de confirmação de fabricante';
}

function buildUniqueCatalog(): UniqueProductRecord[] {
  const allItems = getAllAffiliateItems();
  const secondaryByPrimary: Record<string, string[]> = {};

  for (const [secId, primId] of Object.entries(DUPLICATE_OFFER_TO_PRIMARY)) {
    if (!secondaryByPrimary[primId]) secondaryByPrimary[primId] = [];
    secondaryByPrimary[primId].push(secId);
  }

  return allItems
    .filter((item): item is AffiliateItem => item.type === 'product' && !DUPLICATE_OFFER_TO_PRIMARY[item.id])
    .map((item) => {
      const partial = RESEARCHED_PARTIALS[item.id] ?? {};
      const isGeneric = UNBRANDED_GENERIC_IDS.has(item.id);
      const isOutOfScope = Boolean(OUT_OF_SCOPE_INFO[item.id]);
      const generalLink = getCategoryGeneralLink(item.category);
      const expectedRow = SECTION_4_EXPECTED_OFFERS[item.id];

      return {
        id: item.id,
        primaryOfferId: item.id,
        secondaryOfferIds: secondaryByPrimary[item.id] ?? [],
        fallbackCategoryLinkId: generalLink?.id ?? '',
        pillar: item.pillar,
        category: item.category,
        spreadsheetName: expectedRow?.spreadsheetName ?? item.name,
        confirmedDisplayName: partial.confirmedDisplayName ?? item.name,
        brand: partial.brand ?? inferBrand(item.name, item.id),
        brandStatus: partial.brandStatus ?? (isGeneric ? 'generico' : 'confirmada'),
        brandScanAudit: partial.brandScanAudit,
        scopeStatus: isOutOfScope ? 'fora-de-escopo' : 'rural',
        scopeNote: OUT_OF_SCOPE_INFO[item.id],
        articleSlug: ARTICLE_SLUG_BY_LINK_ID[item.id],
        image: partial.image,
        ruralUsefulness:
          RURAL_USEFULNESS_BY_LINK_ID[item.id] ??
          `Equipamento da categoria ${CATEGORY_LABELS[item.category]} voltado à rotina de sítios e chácaras.`,
        priceInfo: partial.priceInfo,
        salesAndReviews: partial.salesAndReviews,
        sellerInfo: partial.sellerInfo,
        warrantyReturn: partial.warrantyReturn,
        dataVerificacao: partial.priceInfo?.collectedAtBr ?? partial.salesAndReviews?.collectedAtBr,
        sku: partial.sku,
        mpn: partial.mpn,
        indexStatus: partial.indexStatus ?? 'pending',
        catalogStatus:
          (partial.indexStatus ?? 'pending') === 'complete' ||
          Boolean(ARTICLE_SLUG_BY_LINK_ID[item.id]) ||
          new Set([
            'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina',
            'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402',
            'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina',
            'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools',
            'motosserra-gasolina-stihl-ms-162',
          ]).has(item.id)
            ? 'publicado'
            : 'revisado',
        missingChecklistFields: partial.missingChecklistFields ?? [
          'Foto local verificada do produto',
          'Faixa de preço arredondada datada e desconto do dia',
          'Cupom e passo a passo',
          'Loja, reputação e número de vendas',
          'Nota geral com total e amostra lida de avaliações',
          'Garantia específica e prazo de devolução detalhados',
        ],
      };
    });
}

export const UNIQUE_PRODUCTS: UniqueProductRecord[] = buildUniqueCatalog();

export const UNIQUE_PRODUCTS_BY_OFFER_ID: Record<string, UniqueProductRecord> = (() => {
  const map: Record<string, UniqueProductRecord> = {};
  for (const prod of UNIQUE_PRODUCTS) {
    map[prod.primaryOfferId] = prod;
    for (const secId of prod.secondaryOfferIds) {
      map[secId] = prod;
    }
  }
  return map;
})();

export function getUniqueProductByOfferId(offerId: string): UniqueProductRecord | undefined {
  return UNIQUE_PRODUCTS_BY_OFFER_ID[offerId];
}

export function getUniqueProductsByCategory(category: CategoryId): UniqueProductRecord[] {
  return UNIQUE_PRODUCTS.filter((p) => p.category === category);
}

export function getUniqueProductsByPillar(pillar: PillarId): UniqueProductRecord[] {
  return UNIQUE_PRODUCTS.filter((p) => p.pillar === pillar);
}

export function getCompletedProducts(): UniqueProductRecord[] {
  return UNIQUE_PRODUCTS.filter((p) => p.indexStatus === 'complete');
}

export function getPendingProducts(): UniqueProductRecord[] {
  return UNIQUE_PRODUCTS.filter((p) => p.indexStatus === 'pending');
}

export function getProductVerificationDate(
  product: UniqueProductRecord,
  fallback: string
): string {
  return (
    product.dataVerificacao ??
    product.priceInfo?.collectedAtBr ??
    product.salesAndReviews?.collectedAtBr ??
    fallback
  );
}
