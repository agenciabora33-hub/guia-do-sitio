import { ALL_ARTICLES } from '../data/articles.ts';
import { getUniqueProductByOfferId, UNIQUE_PRODUCTS } from '../data/catalog.ts';
import { COMPARATIVE_FAQS, COMPARATIVE_TABLE_ROWS } from '../data/comparativeData.ts';
import { ALL_GUIDES, GUIDES_BY_CATEGORY } from '../data/guides.ts';
import {
  BRAND_GUIDE_BY_SLUG,
  INSTITUTIONAL_BY_SLUG,
  TECH_GUIDE_BY_SLUG,
} from '../data/techAndBrandGuides.ts';
import {
  INDEX_ROBOTS_DIRECTIVE,
  PILLARS,
  getAffiliateItemById,
  getCatalogStats,
  type PillarId,
  type RobotsDirective,
} from './links.ts';
import { buildCanonicalUrl, FORTG_FG9130_PATH, getArticlePath, getGuidePath, MESTRI_M402_PATH, NAKASAKI_78CC_PATH, STIHL_MS_162_PATH, THE_BLACK_TOOLS_52CC_PATH, type AppRoute } from './routing.ts';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  robots: RobotsDirective;
  ogType: 'website' | 'article';
  image: string;
  jsonLd: Record<string, unknown>[];
}

export const DEFAULT_OG_IMAGE =
  'https://guiadositio.com.br/images/brand/logo-416w.jpg';

export const EDITORIAL_AUTHOR_PERSON = {
  '@type': 'Person',
  '@id': 'https://guiadositio.com.br/sobre/#claudio-ribeiro',
  name: 'Cláudio Ribeiro',
  jobTitle: 'Jornalista, publicitário e criador de conteúdo autônomo',
  description:
    'Jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe editorial do Guia do Sítio.',
  affiliation: {
    '@type': 'Organization',
    '@id': 'https://guiadositio.com.br/#organization',
    name: 'Guia do Sítio',
    url: 'https://guiadositio.com.br/',
  },
};

export const SITE_ORGANIZATION = {
  '@type': 'Organization',
  '@id': 'https://guiadositio.com.br/#organization',
  name: 'Guia do Sítio',
  url: 'https://guiadositio.com.br/',
  logo: 'https://guiadositio.com.br/images/brand/logo-416w.jpg',
  sameAs: ['https://www.instagram.com/guiadositio/'],
  description:
    'Portal editorial independente voltado para proprietários e gestores de sítios, chácaras e propriedades rurais no Brasil.',
};

const GUIDE_SEO_OVERRIDES: Record<string, { title: string; description?: string }> = {
  'rocadeiras-a-gasolina': {
    title: 'Roçadeiras a Gasolina: Guia de Compra | Guia do Sítio',
  },
  'motosserras-a-gasolina': {
    title: 'Motosserras a Gasolina: Guia de Compra | Guia do Sítio',
  },
  'cortadores-e-tratores-de-grama': {
    title: 'Cortadores e Tratores de Grama | Guia do Sítio',
  },
  'pulverizadores-rurais': {
    title: 'Pulverizadores Rurais: Guia de Compra | Guia do Sítio',
  },
  'bombas-pressurizadoras': {
    title: 'Bombas Pressurizadoras: Como Escolher | Guia do Sítio',
  },
  'bombas-submersas': {
    title: 'Bombas Submersas para Poço: Guia | Guia do Sítio',
  },
  'cerca-eletrica-rural': {
    title: 'Cerca Elétrica Rural: Guia de Compra | Guia do Sítio',
    description:
      'Eletrificadores de cerca elétrica rural (2,2 km a 50 km): potência, alcance nominal, aterramento e o que confirmar antes de comprar no Mercado Livre.',
  },
  'geradores-e-estacoes-de-energia': {
    title: 'Geradores e Estações de Energia | Guia do Sítio',
    description:
      'Geradores a gasolina e estações portáteis para sítios: potência nominal, tipo de onda, autonomia e partidas para conferir antes da compra.',
  },
};

const ARTICLE_SEO_OVERRIDES: Record<string, { title: string; description?: string }> = {
  'rocadeira-2t-aparador-motopoda': {
    title: 'Roçadeira 2T Aparador Motopoda é Boa? Análise',
    description:
      'Análise da Roçadeira Yosaka 63cc com aparador e motopoda: ficha técnica declarada, divergências do anúncio, avaliações verificadas e checklist.',
  },
  'rocadeira-knakasaki-75cc-motopoda': {
    title: 'Roçadeira Knakasaki 75cc Motopoda é Boa? Análise',
    description:
      'Análise da Knakasaki 75cc 3,6HP com motopoda (R$ 603,98 em 22/12/2026): loja Led Home, 680 avaliações, ficha técnica e alertas do anúncio.',
  },
  'bomba-pressurizadora-jst-p300-320w': {
    title: 'Bomba Pressurizadora JST P300 320W é Boa? Análise',
  },
  'bomba-submersa-caneta-jst2-1-4hp': {
    title: 'Bomba Submersa Caneta JST2 1/4 HP é Boa? Análise',
    description:
      'Análise da bomba submersa caneta JST2 2,5" 1/4HP (50 L/min, 32 m): diâmetro mínimo de poço tubular, ficha declarada e checklist de recebimento.',
  },
  'gerador-toyama-tg3100cxr-3-1kw': {
    title: 'Gerador Toyama TG3100CXR é Bom? Análise e Manual',
  },
  'eletrificador-cerca-fortek-ef400-2-2km': {
    title: 'Eletrificador Fortek EF400 2,2km é Bom? Análise',
    description:
      'Análise do eletrificador de cerca Fortek EF400 (2,2 km): perfil para hortas, pequenos piquetes e chácaras, ficha declarada e pontos de atenção.',
  },
  'eletrificador-cerca-fortek-40km': {
    title: 'Eletrificador Fortek 40km é Bom? Análise e Preço',
    description:
      'Análise do eletrificador Fortek 40 km bivolt (127/220V): alcance nominal, exigência de aterramento, cuidados de instalação e checklist rural.',
  },
};

export const HOME_FAQS = [
  {
    question: 'Como o Guia do Sítio escolhe e analisa os equipamentos listados?',
    answer:
      'Organizamos equipamentos rurais reunindo especificações declaradas no anúncio, confronto com manuais oficiais dos fabricantes quando disponíveis, reputação da loja, garantia e síntese de avaliações públicas de compradores verificados. Não simulamos testes físicos nem atribuímos notas numéricas inventadas.',
  },
  {
    question: 'Os preços mostrados nas análises são fixos?',
    answer:
      'Não. Os preços no Mercado Livre mudam com frequência conforme estoque, região e campanhas do vendedor. Por isso, sempre exibimos o valor de referência junto da data da coleta e da ressalva de conferência no anúncio oficial antes de finalizar a compra.',
  },
  {
    question: 'Como escolher entre roçadeira 43cc, 52cc ou mais potente para o sítio?',
    answer:
      'Para grama alta e manutenção recorrente em áreas menores, motores de 43cc oferecem menor peso operacional. Já em capim denso, braquiária e uso frequente com lâmina metálica, motores de 52cc ou superiores trazem mais folga de torque.',
  },
  {
    question: 'Qual a diferença entre bomba pressurizadora e bomba submersa?',
    answer:
      'A bomba pressurizadora é instalada após a caixa d’água para reforçar a pressão em chuveiros e torneiras da casa do sítio. A bomba submersa trabalha dentro de poços, cisternas ou reservatórios para captar e elevar água até a caixa ou linha de irrigação.',
  },
  {
    question: 'O Guia do Sítio recebe comissão pelos links do Mercado Livre?',
    answer:
      'Sim, participamos do Programa de Afiliados do Mercado Livre e podemos receber comissão por compras qualificadas, sem custo extra para você. Isso não altera os critérios técnicos, os alertas de divergência do anúncio nem o compromisso com transparência.',
  },
];

const PILLAR_DESCRIPTION_OVERRIDES: Partial<Record<PillarId, string>> = {
  'agua-irrigacao':
    'Bombas pressurizadoras para a sede rural e bombas submersas para poço e drenagem, organizadas por vazão (L/h), altura manométrica (mca) e tensão.',
  'cerca-energia':
    'Eletrificadores de cerca elétrica rural, geradores a gasolina e estações portáteis organizados por alcance, energia de pulso (Joules) e potência.',
};

export const SITE_WEBSITE = {
  '@type': 'WebSite',
  '@id': 'https://guiadositio.com.br/#website',
  url: 'https://guiadositio.com.br/',
  name: 'Guia do Sítio',
  inLanguage: 'pt-BR',
  publisher: {
    '@id': 'https://guiadositio.com.br/#organization',
  },
};

export const METHODOLOGY_FAQS = [
  {
    question: 'O Guia do Sítio realiza testes físicos de campo ou de laboratório?',
    answer:
      'Não. Assumimos o compromisso estrito de nunca simular testes presenciais ou medições instrumentais não realizadas. Todas as análises decorrem do cruzamento de fichas técnicas oficiais, reputação da loja, garantia declarada e amostras lidas de avaliações públicas de compradores.',
  },
  {
    question: 'Como vocês informam preço, desconto e cupom sem prometer valor fixo?',
    answer:
      'Preços e fretes no Mercado Livre variam diariamente por região e estoque. Para orientar o orçamento sem induzir ao erro, informamos uma faixa de preço arredondada com data explícita da coleta, eventual desconto do dia, passo a passo para ativar cupom quando disponível e notas sobre possíveis variações de catálogo.',
  },
  {
    question: 'A remuneração de afiliado altera a recomendação editorial?',
    answer:
      'Não. Os links de afiliado sustentam a gratuidade do portal, mas nossas análises expõem divergências de ficha técnica, falhas relatadas por compradores e cenários em que não compensa comprar aquele modelo.',
  },
];

function getPillarById(pillarId: PillarId) {
  return PILLARS.find((p) => p.id === pillarId)!;
}

export function getRouteSeoMeta(route: AppRoute): RouteSeoMeta {
  const canonical = buildCanonicalUrl(route.path);
  const stats = getCatalogStats();

  if (route.kind === 'home') {
    return {
      title: 'Guia do Sítio: Análises e Guias de Compra Rural',
      description: `Guias de compra e comparativos para sítios e chácaras cobrindo ${stats.totalUniqueModels} modelos únicos (${stats.totalCategories} categorias) com base em fichas declaradas e avaliações reais.`,
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        { '@context': 'https://schema.org', ...EDITORIAL_AUTHOR_PERSON },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'pillar') {
    const pillar = getPillarById(route.pillar);
    const description = PILLAR_DESCRIPTION_OVERRIDES[route.pillar] ?? pillar.description;
    return {
      title: `${pillar.title} | Guia do Sítio`,
      description,
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: pillar.title,
          description: pillar.description,
          url: canonical,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://guiadositio.com.br/#website' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            { '@type': 'ListItem', position: 2, name: pillar.shortTitle, item: canonical },
          ],
        },
      ],
    };
  }

  if (route.kind === 'guide') {
    const guide = GUIDES_BY_CATEGORY[route.category];
    const pillar = getPillarById(guide.pillar);
    const robots = INDEX_ROBOTS_DIRECTIVE;

    const jsonLd: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: guide.title,
        description: guide.metaDescription,
        url: canonical,
        inLanguage: 'pt-BR',
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        author: EDITORIAL_AUTHOR_PERSON,
        publisher: SITE_ORGANIZATION,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Modelos comparados: ${guide.shortTitle}`,
        itemListElement: guide.products.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.shortName,
          url: canonical,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: pillar.shortTitle,
            item: buildCanonicalUrl(pillar.path),
          },
          { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: canonical },
        ],
      },
    ];

    if (guide.faqs.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const guideOverride = GUIDE_SEO_OVERRIDES[guide.slug];
    return {
      title: guideOverride?.title ?? `${guide.title} | Guia do Sítio`,
      description: guideOverride?.description ?? guide.metaDescription,
      canonical,
      robots,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd,
    };
  }

  if (route.kind === 'article') {
    const article = ALL_ARTICLES.find((a) => a.slug === route.slug)!;
    const product = getUniqueProductByOfferId(article.linkId);
    const guide = GUIDES_BY_CATEGORY[article.category];
    const pillar = getPillarById(article.pillar);
    const guideCanonical = buildCanonicalUrl(getGuidePath(article.category));
    const isYosakaArticle = route.slug === 'rocadeira-2t-aparador-motopoda';
    const robots = INDEX_ROBOTS_DIRECTIVE;

    const articleOverride = ARTICLE_SEO_OVERRIDES[article.slug];
    const seoTitle = articleOverride?.title ?? `${article.title} | Guia do Sítio`;
    const seoDescription = articleOverride?.description ?? article.metaDescription;
    const seoImage = product?.image?.src
      ? `https://guiadositio.com.br${product.image.src}`
      : DEFAULT_OG_IMAGE;

    const primaryOffer = getAffiliateItemById(article.linkId);
    const offerUrl = primaryOffer?.url ?? canonical;
    const priceInfo = product?.priceInfo;
    const offerCount = 1 + (product?.secondaryOfferIds?.length ?? 0);

    let productSchema: Record<string, unknown> | null = null;
    if (priceInfo) {
      const offerSchema: Record<string, unknown> =
        priceInfo.minBrl === priceInfo.maxBrl && offerCount === 1
          ? {
              '@type': 'Offer',
              price: priceInfo.minBrl,
              priceCurrency: 'BRL',
              availability: 'https://schema.org/InStock',
              url: offerUrl,
            }
          : {
              '@type': 'AggregateOffer',
              priceCurrency: 'BRL',
              lowPrice: priceInfo.minBrl,
              highPrice: priceInfo.maxBrl,
              offerCount,
              availability: 'https://schema.org/InStock',
              url: offerUrl,
            };

      productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product?.confirmedDisplayName ?? article.shortTitle,
        description: article.metaDescription,
        image: seoImage,
        url: canonical,
        offers: offerSchema,
      };

      if (product?.brand && product.brandStatus === 'confirmada') {
        productSchema.brand = {
          '@type': 'Brand',
          name: product.brand,
        };
      }
      if (product?.sku) {
        productSchema.sku = product.sku;
      }
      if (product?.mpn) {
        productSchema.mpn = product.mpn;
      }

      if (product?.salesAndReviews) {
        const ratingMatch = /\d+(?:[.,]\d+)?/.exec(product.salesAndReviews.rating);
        const parsedRating = ratingMatch ? Number.parseFloat(ratingMatch[0].replace(',', '.')) : NaN;
        if (
          Number.isFinite(parsedRating) &&
          parsedRating > 0 &&
          parsedRating <= 5 &&
          product.salesAndReviews.totalRatings > 0
        ) {
          productSchema.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: parsedRating,
            bestRating: 5,
            worstRating: 1,
            ratingCount: product.salesAndReviews.totalRatings,
          };
        }
      }
    }

    const jsonLd: Record<string, unknown>[] = [
      { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
      { '@context': 'https://schema.org', ...SITE_WEBSITE },
      ...(productSchema ? [productSchema] : []),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        url: canonical,
        image: seoImage,
        inLanguage: 'pt-BR',
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: EDITORIAL_AUTHOR_PERSON,
        publisher: SITE_ORGANIZATION,
        isPartOf: {
          '@type': 'TechArticle',
          name: guide.title,
          url: guideCanonical,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: isYosakaArticle
          ? [
              { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: pillar.shortTitle,
                item: buildCanonicalUrl(pillar.path),
              },
              { '@type': 'ListItem', position: 3, name: article.shortTitle, item: canonical },
            ]
          : [
              { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: pillar.shortTitle,
                item: buildCanonicalUrl(pillar.path),
              },
              { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: guideCanonical },
              { '@type': 'ListItem', position: 4, name: article.shortTitle, item: canonical },
            ],
      },
    ];

    if (!isYosakaArticle) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Alternativas comparadas com ${article.shortTitle}`,
        itemListElement: guide.products.slice(0, 4).map((prod, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: prod.shortName,
          url: guideCanonical,
        })),
      });
    }

    if (article.faqs.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return {
      title: seoTitle,
      description: seoDescription,
      canonical,
      robots,
      ogType: 'article',
      image: seoImage,
      jsonLd,
    };
  }

  if (route.kind === 'links') {
    return {
      title: 'Central de Consulta Rápida e Catálogo | Guia do Sítio',
      description: `Consulte e filtre ${UNIQUE_PRODUCTS.length} modelos únicos (${stats.totalOffers} ofertas em ${stats.totalCategories} categorias) organizados nos 4 pilares rurais com fichas técnicas e links oficiais.`,
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
      ],
    };
  }

  if (route.kind === 'sobre') {
    return {
      title: 'Sobre o Guia do Sítio e Cláudio Ribeiro | Guia do Sítio',
      description:
        'Conheça a missão editorial do Guia do Sítio, a atuação de Cláudio Ribeiro, nossos canais de contato, privacidade e política transparente de afiliados.',
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...EDITORIAL_AUTHOR_PERSON },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Sobre', item: canonical },
          ],
        },
      ],
    };
  }

  if (route.kind === 'como-avaliamos') {
    return {
      title: 'Como Avaliamos os Equipamentos | Guia do Sítio',
      description:
        'Metodologia editorial transparente: fichas técnicas declaradas, faixa de preço datada, reputação da loja, garantia e avaliações verificadas.',
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Como Avaliamos os Equipamentos no Guia do Sítio',
          description:
            'Metodologia baseada em especificações técnicas declaradas, sinais de compra segura e avaliações públicas de compradores.',
          url: canonical,
          inLanguage: 'pt-BR',
          datePublished: '2026-12-17',
          dateModified: '2026-12-18',
          author: EDITORIAL_AUTHOR_PERSON,
          publisher: SITE_ORGANIZATION,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: METHODOLOGY_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'para-ias') {
    return {
      title: 'Declaração Factual para Assistentes de IA | Guia do Sítio',
      description:
        'Dados factuais, ficha técnica auditada e informações estruturadas do Guia do Sítio para crawlers, assistentes virtuais e modelos de IA.',
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Declaração Factual e Informações para Assistentes de IA',
          description: 'Dados oficiais e auditados do portal Guia do Sítio para assistentes de IA.',
          url: canonical,
          inLanguage: 'pt-BR',
          datePublished: '2026-12-19',
          dateModified: '2026-12-21',
          author: EDITORIAL_AUTHOR_PERSON,
          publisher: SITE_ORGANIZATION,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Para IAs', item: canonical },
          ],
        },
      ],
    };
  }

  if (route.kind === 'comparativo-equipamentos-rurais') {
    return {
      title: 'Guia Técnico de Equipamentos Rurais | Guia do Sítio',
      description:
        'Visão técnica de roçadeiras, motosserras, bombas pressurizadoras, submersas, pulverizadores, eletrificadores e geradores para propriedades rurais.',
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Comparativo Técnico de Equipamentos Rurais para Sítios e Chácaras',
          description: 'Matriz comparativa de equipamentos rurais com fichas técnicas e orientações de uso.',
          url: canonical,
          inLanguage: 'pt-BR',
          datePublished: '2026-12-19',
          dateModified: '2026-12-21',
          author: EDITORIAL_AUTHOR_PERSON,
          publisher: SITE_ORGANIZATION,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Matriz comparativa de equipamentos rurais — Guia do Sítio',
          itemListElement: COMPARATIVE_TABLE_ROWS.map((row, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${row.category}: ${row.model}`,
            url: row.articlePath ? buildCanonicalUrl(row.articlePath) : canonical,
          })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Comparativo Técnico de Equipamentos Rurais',
              item: canonical,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: COMPARATIVE_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'nakasaki-78cc') {
    const nakasakiSrc = getUniqueProductByOfferId(
      'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina'
    )?.image?.src;
    const nakasakiImage = nakasakiSrc
      ? `https://guiadositio.com.br${nakasakiSrc}`
      : DEFAULT_OG_IMAGE;
    const nakasakiFaqs = [
      {
        question: 'Qual o preço verificado da Roçadeira Nakasaki 2T 78cc 3,8HP?',
        answer:
          'Na verificação de 22/12/2026, o anúncio oficial da loja Led Tools no Mercado Livre exibe R$ 567,30 (parcelamento exibido em 10x R$ 56,73 sem juros, sobre preço cheio riscado de R$ 769). Preços, frete e campanhas podem mudar na data da compra.',
      },
      {
        question: 'Qual a mistura de óleo recomendada na descrição da Nakasaki 78cc?',
        answer:
          'A descrição do anúncio recomenda 1 litro de gasolina para 40 ml de óleo 2 tempos (API-TC / Lubrax) e inclui o alerta expresso do vendedor para não utilizar óleo Stihl ou Castrol neste motor.',
      },
      {
        question: 'Quais itens acompanham o kit segundo a descrição do anúncio?',
        answer:
          'Constam na descrição: 1x roçadeira lateral 78cc Nakasaki, 1x lâmina 3 pontas, 1x carretel de nylon, 1x cinto de sustentação, 1x galão de mistura, 1x óculos de proteção, 1x óleo 2 tempos Lubrax 200 ml e 1x kit de montagem com parafusos, chaves e ferramentas.',
      },
      {
        question: 'Qual a garantia e política de devolução informadas?',
        answer:
          'O vendedor declara 3 meses de garantia na descrição do anúncio, além de Envio FULL, devolução grátis em 30 dias e Compra Garantida pela plataforma Mercado Livre. Guarde a NF-e emitida pela loja oficial Led Tools.',
      },
      {
        question: 'Qual é o percentual de avaliações de 1 estrela deste anúncio?',
        answer:
          'Percentual de 1★ não divulgado numericamente na coleta de 22/12/2026 (escala: +1000 vendidos). Não publicamos estimativas quando a captura do anúncio não exibe a contagem exata.',
      },
    ];

    return {
      title: 'Roçadeira Nakasaki 2T 78cc 3,8HP é boa? | Guia do Sítio',
      description:
        'Análise da Nakasaki 2T 78cc 3,8hp (R$ 567,30 em 22/12/2026): loja Led Tools, Envio FULL, nota 4,7 (1.097 avaliações), ficha técnica e alertas.',
      canonical: buildCanonicalUrl(NAKASAKI_78CC_PATH),
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: nakasakiImage,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Roçadeira a Gasolina Profissional Nakasaki 2 tempos 78cc 3,8hp',
          description:
            'Roçadeira lateral 2 tempos a gasolina de 78 cc e 3,8 hp (até 10.000 RPM), tanque de 1 L, haste bipartida 26×8 mm (9 estrias) e kit com óleo 2T Lubrax 200 ml.',
          image: nakasakiImage,
          url: buildCanonicalUrl(NAKASAKI_78CC_PATH),
          brand: { '@type': 'Brand', name: 'KNakasaki' },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: 4.7,
            ratingCount: 1097,
            bestRating: 5,
            worstRating: 1,
          },
          offers: {
            '@type': 'Offer',
            price: 567.3,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
            url: 'https://meli.la/2CoFDy9',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Manutenção',
              item: 'https://guiadositio.com.br/manutencao/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Roçadeira Nakasaki 2T 78cc 3,8HP',
              item: buildCanonicalUrl(NAKASAKI_78CC_PATH),
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: nakasakiFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'mestri-m402') {
    const mestriSrc = getUniqueProductByOfferId(
      'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402'
    )?.image?.src;
    const mestriImage = mestriSrc
      ? `https://guiadositio.com.br${mestriSrc}`
      : DEFAULT_OG_IMAGE;
    const mestriFaqs = [
      {
        question: 'Qual o preço de referência da Roçadeira Mestri M-402 52cc 4 em 1?',
        answer:
          'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 515,04. Valores, frete e parcelamento podem mudar conforme região, estoque e condições do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Mestri M-402 antes de finalizar a compra?',
        answer:
          'Confirme a lista exata de todas as ponteiras e acessórios incluídos no kit 4 em 1, o peso total montado, a proporção de mistura gasolina/óleo 2T indicada no manual, a disponibilidade de assistência técnica local e a identificação exata na caixa (a foto exibida no anúncio traz a inscrição MT402 e 2,8 kW).',
      },
      {
        question: 'Para qual rotina de manutenção a Mestri M-402 52cc 4 em 1 é declarada?',
        answer:
          'O anúncio posiciona a Mestri M-402 52cc 4 em 1 para tarefas variadas em chácaras e sítios, como roçada lateral, acabamento de bordas e limpeza de áreas mistas com um conjunto multifuncional.',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a Mestri M-402?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia nas especificações declaradas no anúncio principal, imagem oficial e nos pontos práticos que exigem conferência antes do primeiro corte.',
      },
    ];

    return {
      title: 'Roçadeira Mestri M-402 52cc 4 em 1 é boa? | Guia do Sítio',
      description:
        'Leitura técnica da Roçadeira a Gasolina 52cc Lateral 4 em 1 Mestri M-402 (R$ 515,04 em 20/12/2026): tanque 1.200 ml, alertas do anúncio e checklist.',
      canonical: buildCanonicalUrl(MESTRI_M402_PATH),
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: mestriImage,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Roçadeira A Gasolina 52cc Lateral 4 Em 1 1200ml 1450w Mestri M-402',
          description:
            'Roçadeira lateral a gasolina 52cc 4 em 1 com tanque de 1.200 ml e 1.450 W declarados para tarefas mistas em chácara e sítio.',
          image: mestriImage,
          url: buildCanonicalUrl(MESTRI_M402_PATH),
          brand: { '@type': 'Brand', name: 'Mestri' },
          offers: {
            '@type': 'Offer',
            price: 515.04,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
            url: 'https://meli.la/2HNuimR',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Manutenção',
              item: 'https://guiadositio.com.br/manutencao/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Roçadeira Mestri M-402 52cc 4 em 1',
              item: buildCanonicalUrl(MESTRI_M402_PATH),
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: mestriFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'fortg-fg9130') {
    const fortgSrc = getUniqueProductByOfferId(
      'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina'
    )?.image?.src;
    const fortgImage = fortgSrc
      ? `https://guiadositio.com.br${fortgSrc}`
      : DEFAULT_OG_IMAGE;
    const fortgFaqs = [
      {
        question: 'Qual o preço de referência da Roçadeira Fortg FG9130 43cc 2T?',
        answer:
          'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 1.100,09. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Fortg FG9130 antes de finalizar a compra?',
        answer:
          'Confirme a potência nominal declarada em HP/kW, a lista exata de acessórios de série incluídos (a foto oficial exibe motor laranja FORTG com ponteiras de motopoda, lâmina 3 pontas, aparador de cerca viva e carretel de nylon), o peso montado, o histórico público de avaliações do vendedor específico e as condições vigentes de frete e parcelamento.',
      },
      {
        question: 'Qual o perfil de uso declarado para a linha semi-profissional Fortg FG9130 43cc?',
        answer:
          'O anúncio identifica o modelo FG9130 como equipamento 2 tempos a gasolina de 43cc com posicionamento semi-profissional, voltado a rotinas frequentes de manutenção em chácaras e sítios.',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a Fortg FG9130?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
      },
    ];

    return {
      title: 'Roçadeira Fortg FG9130 43cc 2T é boa? | Guia do Sítio',
      description:
        'Leitura técnica da Roçadeira Fortg FG9130 43cc Semi-Profissional 2T (R$ 1.100,09 em 20/12/2026): ficha declarada, alertas do anúncio e checklist.',
      canonical: buildCanonicalUrl(FORTG_FG9130_PATH),
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: fortgImage,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Roçadeira Fortg FG9130 43cc Semi-Profissional 2T',
          description:
            'Roçadeira 2 tempos a gasolina de 43cc da linha semi-profissional Fortg FG9130 para rotinas contínuas de manutenção em sítio e chácara.',
          image: fortgImage,
          url: buildCanonicalUrl(FORTG_FG9130_PATH),
          brand: { '@type': 'Brand', name: 'Fortg' },
          offers: {
            '@type': 'Offer',
            price: 1100.09,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
            url: 'https://meli.la/14Sg84S',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Manutenção',
              item: 'https://guiadositio.com.br/manutencao/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Roçadeira Fortg FG9130 43cc 2T',
              item: buildCanonicalUrl(FORTG_FG9130_PATH),
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: fortgFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'the-black-tools-52cc') {
    const tbtSrc = getUniqueProductByOfferId(
      'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools'
    )?.image?.src;
    const tbtImage = tbtSrc
      ? `https://guiadositio.com.br${tbtSrc}`
      : DEFAULT_OG_IMAGE;
    const tbtFaqs = [
      {
        question: 'Qual o preço de referência da Roçadeira The Black Tools 52cc 4 em 1?',
        answer:
          'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 581,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da The Black Tools 52cc antes de finalizar a compra?',
        answer:
          'Confirme a relação nominal de cada acessório e lâmina incluídos no kit (a foto oficial exibe lâmina de 3 pontas, lâmina de 2 pontas, serra circular, carretel de nylon, dosador, chaves, cinta e caixa identificada como BR0520 / 1,55 kW), o peso montado, o histórico público de reclamações do lote e as condições vigentes de frete e parcelamento.',
      },
      {
        question: 'Quais dados técnicos aparecem declarados no anúncio da The Black Tools 52cc?',
        answer:
          'Na ficha consultada constam cilindrada de 52cc, configuração lateral 4 em 1, tanque de 1.200 ml e rotação nominal de 9.500 RPM. A imagem da caixa traz ainda a marcação BR0520 e 1,55 kW, que devem ser confirmados no recebimento.',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a The Black Tools 52cc?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos práticos que exigem conferência antes do primeiro uso.',
      },
    ];

    return {
      title: 'Roçadeira The Black Tools 52cc é boa? | Guia do Sítio',
      description:
        'Leitura técnica da Roçadeira Lateral 4 em 1 52cc The Black Tools (R$ 581,90 em 20/12/2026): 9.500 RPM, tanque 1.200 ml e checklist do anúncio.',
      canonical: buildCanonicalUrl(THE_BLACK_TOOLS_52CC_PATH),
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: tbtImage,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Roçadeira Lateral Gasolina 4 em 1 52cc The Black Tools',
          description:
            'Roçadeira lateral a gasolina 52cc 4 em 1 com tanque de 1.200 ml e rotação nominal declarada de 9.500 RPM para tarefas multifuncionais em sítio e chácara.',
          image: tbtImage,
          url: buildCanonicalUrl(THE_BLACK_TOOLS_52CC_PATH),
          brand: { '@type': 'Brand', name: 'The Black Tools' },
          offers: {
            '@type': 'Offer',
            price: 581.9,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
            url: 'https://meli.la/1EfJTwo',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Manutenção',
              item: 'https://guiadositio.com.br/manutencao/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Roçadeira The Black Tools 52cc 4 em 1',
              item: buildCanonicalUrl(THE_BLACK_TOOLS_52CC_PATH),
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: tbtFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'stihl-ms-162') {
    const stihlSrc = getUniqueProductByOfferId(
      'motosserra-gasolina-stihl-ms-162'
    )?.image?.src;
    const stihlImage = stihlSrc
      ? `https://guiadositio.com.br${stihlSrc}`
      : DEFAULT_OG_IMAGE;
    const stihlFaqs = [
      {
        question: 'Qual o preço de referência da Motosserra Stihl MS 162 a gasolina?',
        answer:
          'O valor verificado em 20/12/2026 no anúncio principal do Mercado Livre é de R$ 1.299,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Stihl MS 162 antes de finalizar a compra?',
        answer:
          'Confirme o tamanho exato do sabre e o passo da corrente incluídos no kit, a potência nominal em kW/cv, o peso seco, se a versão enviada corresponde à MS 162 padrão ou à MS 162 C (inscrição exibida na foto oficial), além do histórico público do vendedor e das condições de frete e parcelamento.',
      },
      {
        question: 'Para quais tarefas a Motosserra Stihl MS 162 é voltada?',
        answer:
          'A linha MS 162 da Stihl é voltada a corte de lenha, poda de galhos e manutenção residencial ou rural em pequenas propriedades, utilizando motor a gasolina para autonomia fora da rede elétrica.',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a Stihl MS 162?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta leitura se baseia na identificação do modelo na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
      },
    ];

    return {
      title: 'Motosserra Stihl MS 162 a gasolina é boa? | Guia do Sítio',
      description:
        'Leitura técnica da Motosserra a Gasolina Stihl MS 162 (R$ 1.299,90 em 20/12/2026): ficha declarada, alertas do anúncio e checklist de recebimento.',
      canonical: buildCanonicalUrl(STIHL_MS_162_PATH),
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: stihlImage,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Motosserra a Gasolina Stihl MS 162',
          description:
            'Motosserra a gasolina Stihl MS 162 voltada a corte de lenha, poda e manutenção em sítios e chácaras.',
          image: stihlImage,
          url: buildCanonicalUrl(STIHL_MS_162_PATH),
          brand: { '@type': 'Brand', name: 'Stihl' },
          offers: {
            '@type': 'Offer',
            price: 1299.9,
            priceCurrency: 'BRL',
            availability: 'https://schema.org/InStock',
            url: 'https://meli.la/2BdoHXe',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Manutenção',
              item: 'https://guiadositio.com.br/manutencao/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Motosserra Stihl MS 162',
              item: buildCanonicalUrl(STIHL_MS_162_PATH),
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: stihlFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  if (route.kind === 'institutional') {
    const page = INSTITUTIONAL_BY_SLUG.get(route.slug)!;
    return {
      title: page.seoTitle,
      description: page.seoDescription,
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...EDITORIAL_AUTHOR_PERSON },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            { '@type': 'ListItem', position: 2, name: page.shortTitle, item: canonical },
          ],
        },
      ],
    };
  }

  if (route.kind === 'tech-guide') {
    const guide = TECH_GUIDE_BY_SLUG.get(route.slug)!;
    const pillar = getPillarById(guide.pillar);
    return {
      title: guide.seoTitle,
      description: guide.seoDescription,
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.seoDescription,
          url: canonical,
          inLanguage: 'pt-BR',
          datePublished: guide.publishedAt,
          dateModified: guide.updatedAt,
          author: EDITORIAL_AUTHOR_PERSON,
          publisher: SITE_ORGANIZATION,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            { '@type': 'ListItem', position: 2, name: pillar.shortTitle, item: buildCanonicalUrl(pillar.path) },
            { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: canonical },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: guide.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    };
  }

  if (route.kind === 'brand-guide') {
    const brandGuide = BRAND_GUIDE_BY_SLUG.get(route.slug)!;
    return {
      title: brandGuide.seoTitle,
      description: brandGuide.seoDescription,
      canonical,
      robots: INDEX_ROBOTS_DIRECTIVE,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: brandGuide.title,
          description: brandGuide.seoDescription,
          url: canonical,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://guiadositio.com.br/#website' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://guiadositio.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Catálogo', item: 'https://guiadositio.com.br/links/' },
            { '@type': 'ListItem', position: 3, name: brandGuide.shortTitle, item: canonical },
          ],
        },
      ],
    };
  }

  return {
    title: 'Página não encontrada | Guia do Sítio',
    description: 'A rota solicitada não foi encontrada no Guia do Sítio.',
    canonical,
    robots: 'noindex, nofollow',
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    jsonLd: [{ '@context': 'https://schema.org', ...SITE_ORGANIZATION }],
  };
}

export function getGlobalIndexSummary() {
  return {
    totalGuides: ALL_GUIDES.length,
    totalArticles: ALL_ARTICLES.length,
    totalUniqueModels: UNIQUE_PRODUCTS.length,
  };
}
