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
  commissionHint: string | null;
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
      'Roçadeiras a gasolina, motosserras e cortadores ou tratores de grama analisados por cilindrada, motorização 2T/4T e manutenção preventiva.',
    categories: ['rocadeiras-gasolina', 'motosserras-gasolina', 'cortadores-grama'],
  },
  {
    id: 'pulverizacao',
    slug: 'pulverizacao',
    path: '/pulverizacao/',
    title: 'Pulverização e Manejo Agrícola',
    shortTitle: 'Pulverização',
    description:
      'Pulverizadores costais manuais, elétricos com bateria 12V e modelos de compressão prévia comparados por capacidade, ergonomia e vedação.',
    categories: ['pulverizadores'],
  },
  {
    id: 'agua-irrigacao',
    slug: 'agua-irrigacao',
    path: '/agua-irrigacao/',
    title: 'Água, Pressurização e Poços',
    shortTitle: 'Água e Irrigação',
    description:
      'Bombas pressurizadoras para sede rural e bombas submersas ou submersíveis comparadas por vazão (L/h), altura manométrica (mca) e tensão.',
    categories: ['bombas-pressurizadoras', 'bombas-submersas'],
  },
  {
    id: 'cerca-energia',
    slug: 'cerca-energia',
    path: '/cerca-energia/',
    title: 'Cerca Elétrica e Energia Rural',
    shortTitle: 'Cerca e Energia',
    description:
      'Eletrificadores de cerca elétrica rural, geradores a gasolina e estações de energia portáteis avaliados por alcance, autonomia e partida.',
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

export const AFFILIATE_CATALOG: AffiliateCatalog = rawCatalog as AffiliateCatalog;

export interface CatalogStats {
  totalLinks: number;
  totalProducts: number;
  totalCategories: number;
  totalPillars: number;
}

export function getCatalogStats(): CatalogStats {
  const totalLinks = AFFILIATE_CATALOG.items.length;
  const totalProducts = AFFILIATE_CATALOG.items.filter((i) => i.type === 'product').length;
  const totalCategories = AFFILIATE_CATALOG.items.filter((i) => i.type === 'category').length;
  return {
    totalLinks,
    totalProducts,
    totalCategories,
    totalPillars: PILLARS.length,
  };
}

export function getPillarStats(pillar: PillarId) {
  const items = getItemsByPillar(pillar);
  const productCount = items.filter((i) => i.type === 'product').length;
  const categoryCount = items.filter((i) => i.type === 'category').length;
  return {
    productCount,
    categoryCount,
    totalCount: items.length,
  };
}

export function getCategoryStats(category: CategoryId) {
  const items = getItemsByCategory(category);
  const productCount = items.filter((i) => i.type === 'product').length;
  const categoryCount = items.filter((i) => i.type === 'category').length;
  return {
    productCount,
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
    if (item.id === 'geral-carrinhos-cortadores-grama') {
      return 'Ver catálogo geral de cortadores e carrinhos de grama no Mercado Livre';
    }
    const label = CATEGORY_LABELS[item.category];
    return `Ver catálogo geral de ${label.toLowerCase()} no Mercado Livre`;
  }
  return item.name;
}

export const AFFILIATE_LINK_ATTRS = {
  target: '_blank' as const,
  rel: 'nofollow sponsored noopener noreferrer' as const,
};
