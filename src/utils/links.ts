import rawCatalog from '../data/links.json' with { type: 'json' };

export type PillarId =
  | 'manutencao'
  | 'pulverizacao'
  | 'agua-irrigacao'
  | 'cerca-energia';

export type CategoryId =
  | 'rocadeiras-gasolina'
  | 'motosserras-gasolina'
  | 'cortadores-grama'
  | 'pulverizadores'
  | 'bombas-pressurizadoras'
  | 'bombas-submersas'
  | 'cerca-eletrica'
  | 'geradores-energia';

export type AffiliateItemType = 'category' | 'product';

export interface AffiliateItem {
  id: string;
  pillar: PillarId;
  category: CategoryId;
  type: AffiliateItemType;
  name: string;
  url: string;
}

export interface AffiliateCatalog {
  affiliateProgram: string;
  relAttribute: string;
  items: AffiliateItem[];
}

export interface PillarMeta {
  id: PillarId;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  categories: CategoryId[];
}

export const PILLARS: PillarMeta[] = [
  {
    id: 'manutencao',
    slug: 'manutencao',
    path: '/manutencao/',
    title: 'Manutenção de Terreno e Pomar',
    shortTitle: 'Manutenção',
    description:
      'Roçadeiras a gasolina, motosserras e cortadores ou tratores de grama comparados por cilindrada, motorização 2T/4T, ergonomia e critérios de recebimento.',
    categories: ['rocadeiras-gasolina', 'motosserras-gasolina', 'cortadores-grama'],
  },
  {
    id: 'pulverizacao',
    slug: 'pulverizacao',
    path: '/pulverizacao/',
    title: 'Pulverização e Manejo Agrícola',
    shortTitle: 'Pulverização',
    description:
      'Pulverizadores de compressão prévia (2 L a 12 L), costais manuais de 20 L e elétricos com bateria 12V organizados por porte da horta, pomar e pasto.',
    categories: ['pulverizadores'],
  },
  {
    id: 'agua-irrigacao',
    slug: 'agua-irrigacao',
    path: '/agua-irrigacao/',
    title: 'Água e Irrigação no Sítio',
    shortTitle: 'Água e Irrigação',
    description:
      'Bombas pressurizadoras para a sede rural e bombas submersas ou submersíveis para poço e drenagem comparadas por vazão (L/h), altura manométrica (mca) e tensão.',
    categories: ['bombas-pressurizadoras', 'bombas-submersas'],
  },
  {
    id: 'cerca-energia',
    slug: 'cerca-energia',
    path: '/cerca-energia/',
    title: 'Cerca e Energia Rural',
    shortTitle: 'Cerca e Energia',
    description:
      'Eletrificadores de cerca elétrica rural, geradores a gasolina e estações de energia portáteis avaliados por alcance, energia por pulso (Joules), potência nominal e partidas.',
    categories: ['cerca-eletrica', 'geradores-energia'],
  },
];

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  'rocadeiras-gasolina': 'Roçadeiras a Gasolina',
  'motosserras-gasolina': 'Motosserras a Gasolina',
  'cortadores-grama': 'Cortadores e Tratores de Grama',
  pulverizadores: 'Pulverizadores Rurais',
  'bombas-pressurizadoras': 'Bombas Pressurizadoras',
  'bombas-submersas': 'Bombas Submersas e Submersíveis',
  'cerca-eletrica': 'Cerca Elétrica Rural',
  'geradores-energia': 'Geradores e Estações de Energia',
};

export const GUIDE_SLUGS: Record<CategoryId, string> = {
  'rocadeiras-gasolina': 'rocadeiras-a-gasolina',
  'motosserras-gasolina': 'motosserras-a-gasolina',
  'cortadores-grama': 'cortadores-e-tratores-de-grama',
  pulverizadores: 'pulverizadores-rurais',
  'bombas-pressurizadoras': 'bombas-pressurizadoras',
  'bombas-submersas': 'bombas-submersas',
  'cerca-eletrica': 'cerca-eletrica-rural',
  'geradores-energia': 'geradores-e-estacoes-de-energia',
};

export const ARTICLE_SLUGS = new Set<string>([
  'rocadeira-2t-aparador-motopoda',
  'rocadeira-knakasaki-75cc-motopoda',
  'bomba-pressurizadora-jst-p300-320w',
  'bomba-pressurizadora-tssaper-tbfl120-120w',
  'bomba-submersa-caneta-jst2-1-4hp',
  'gerador-toyama-tg3100cxr-3-1kw',
  'eletrificador-cerca-fortek-ef400-2-2km',
  'eletrificador-cerca-fortek-40km',
]);

/** Exact robots directive required on every public indexable page (PRD 26/12/2026) */
export const INDEX_ROBOTS_DIRECTIVE =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' as const;

export type RobotsDirective =
  | typeof INDEX_ROBOTS_DIRECTIVE
  | 'index, follow'
  | 'noindex, follow'
  | 'noindex, nofollow';

/** Inactive product articles removed from sitemap/build and redirected via 301 (SKU 024) */
export const INACTIVE_ARTICLE_SLUGS = new Set<string>([
  'bomba-pressurizadora-tssaper-tbfl120-120w',
]);

/** All active category guides are indexable (zero noindex policy, PRD 26/12/2026) */
export const RELEASED_INDEXABLE_GUIDE_SLUGS = new Set<string>([
  'rocadeiras-a-gasolina',
  'motosserras-a-gasolina',
  'cortadores-e-tratores-de-grama',
  'pulverizadores-rurais',
  'bombas-pressurizadoras',
  'bombas-submersas',
  'cerca-eletrica-rural',
  'geradores-e-estacoes-de-energia',
]);

/** All active product articles are indexable (zero noindex policy, PRD 26/12/2026) */
export const RELEASED_INDEXABLE_ARTICLE_SLUGS = new Set<string>([
  'rocadeira-2t-aparador-motopoda',
  'rocadeira-knakasaki-75cc-motopoda',
  'bomba-pressurizadora-jst-p300-320w',
  'bomba-submersa-caneta-jst2-1-4hp',
  'gerador-toyama-tg3100cxr-3-1kw',
  'eletrificador-cerca-fortek-ef400-2-2km',
  'eletrificador-cerca-fortek-40km',
]);

export const AFFILIATE_CATALOG: AffiliateCatalog = rawCatalog as AffiliateCatalog;

/** Map duplicate secondary offer linkId -> primary unified offer linkId (3 unified pairs = 41 unique models) */
export const DUPLICATE_OFFER_TO_PRIMARY: Record<string, string> = {
  'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v1':
    'bomba-pressurizadora-120w-1600lh-tssaper-tbfl120-v2',
  'bomba-agua-submersa-megbombas-2100-parafusos-aco-inox':
    'bomba-submersa-meg-2100-poco-320w-aco-inox-3-4',
  'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-avr-115v-230v':
    'gerador-portatil-toyama-tg3100cxr-bivolt-3-1kw-monofasico',
};

export interface CatalogStats {
  totalLinks: number;
  totalOffers: number;
  totalUniqueModels: number;
  totalCategories: number;
  totalPillars: number;
}

export function getCatalogStats(): CatalogStats {
  const totalLinks = AFFILIATE_CATALOG.items.length;
  const productItems = AFFILIATE_CATALOG.items.filter((i) => i.type === 'product');
  const totalOffers = productItems.length;
  const uniquePrimaryCount = productItems.filter(
    (i) => !DUPLICATE_OFFER_TO_PRIMARY[i.id]
  ).length;
  const totalCategories = AFFILIATE_CATALOG.items.filter((i) => i.type === 'category').length;
  return {
    totalLinks,
    totalOffers,
    totalUniqueModels: uniquePrimaryCount,
    totalCategories,
    totalPillars: PILLARS.length,
  };
}

export function getPillarStats(pillar: PillarId) {
  const items = getItemsByPillar(pillar);
  const offers = items.filter((i) => i.type === 'product');
  const uniqueModelCount = offers.filter((i) => !DUPLICATE_OFFER_TO_PRIMARY[i.id]).length;
  const categoryCount = items.filter((i) => i.type === 'category').length;
  return {
    offerCount: offers.length,
    uniqueModelCount,
    categoryCount,
    totalCount: items.length,
  };
}

export function getCategoryStats(category: CategoryId) {
  const items = getItemsByCategory(category);
  const offers = items.filter((i) => i.type === 'product');
  const uniqueModelCount = offers.filter((i) => !DUPLICATE_OFFER_TO_PRIMARY[i.id]).length;
  const categoryCount = items.filter((i) => i.type === 'category').length;
  return {
    offerCount: offers.length,
    uniqueModelCount,
    categoryCount,
    totalCount: items.length,
  };
}

export function getAllAffiliateItems(): AffiliateItem[] {
  return AFFILIATE_CATALOG.items;
}

export function getAffiliateItemById(id: string): AffiliateItem | undefined {
  return AFFILIATE_CATALOG.items.find((item) => item.id === id);
}

export function getItemsByPillar(pillar: PillarId, type?: AffiliateItemType): AffiliateItem[] {
  return AFFILIATE_CATALOG.items.filter(
    (item) => item.pillar === pillar && (type ? item.type === type : true)
  );
}

export function getItemsByCategory(category: CategoryId, type?: AffiliateItemType): AffiliateItem[] {
  return AFFILIATE_CATALOG.items.filter(
    (item) => item.category === category && (type ? item.type === type : true)
  );
}

export function getCategoryGeneralLink(category: CategoryId): AffiliateItem | undefined {
  return AFFILIATE_CATALOG.items.find(
    (item) => item.category === category && item.type === 'category'
  );
}

export function filterAffiliateItems(options: {
  pillar?: PillarId | 'all';
  category?: CategoryId | 'all';
  type?: AffiliateItemType | 'all';
  query?: string;
}): AffiliateItem[] {
  const { pillar = 'all', category = 'all', type = 'all', query = '' } = options;
  const normalizedQuery = query
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return AFFILIATE_CATALOG.items.filter((item) => {
    if (pillar !== 'all' && item.pillar !== pillar) return false;
    if (category !== 'all' && item.category !== category) return false;
    if (type !== 'all' && item.type !== type) return false;
    if (normalizedQuery) {
      const haystack = `${item.name} ${CATEGORY_LABELS[item.category]} ${item.id}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(normalizedQuery);
    }
    return true;
  });
}

export function getCleanDisplayName(item: AffiliateItem): string {
  if (item.type === 'category') {
    return `${item.name} no Mercado Livre`;
  }
  return item.name;
}

export const AFFILIATE_LINK_ATTRS = {
  target: '_blank' as const,
  rel: 'nofollow sponsored noopener noreferrer' as const,
};

export function formatIsoToBrazilianDate(isoOrBr: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoOrBr.trim());
  if (!match) return isoOrBr;
  return `${match[3]}/${match[2]}/${match[1]}`;
}
