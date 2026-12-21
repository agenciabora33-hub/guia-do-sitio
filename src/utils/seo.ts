import { ALL_ARTICLES } from '../data/articles.ts';
import { getUniqueProductByOfferId, UNIQUE_PRODUCTS } from '../data/catalog.ts';
import { COMPARATIVE_FAQS, COMPARATIVE_TABLE_ROWS } from '../data/comparativeData.ts';
import { ALL_GUIDES, GUIDES_BY_CATEGORY } from '../data/guides.ts';
import {
  PILLARS,
  RELEASED_INDEXABLE_ARTICLE_SLUGS,
  RELEASED_INDEXABLE_GUIDE_SLUGS,
  getAffiliateItemById,
  getCatalogStats,
  type PillarId,
} from './links.ts';
import { buildCanonicalUrl, FORTG_FG9130_PATH, getArticlePath, getGuidePath, MESTRI_M402_PATH, NAKASAKI_78CC_PATH, STIHL_MS_162_PATH, THE_BLACK_TOOLS_52CC_PATH, type AppRoute } from './routing.ts';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  robots: 'index, follow' | 'noindex, follow' | 'noindex, nofollow';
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
  description:
    'Portal editorial e comparativo independente voltado para proprietários e gestores de sítios, chácaras e propriedades rurais no Brasil.',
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
      title: 'Guia do Sítio — Comparativos Técnicos e Guias de Compra Rural',
      description: `Guias de compra e comparativos para sítios e chácaras cobrindo ${stats.totalUniqueModels} modelos únicos (${stats.totalCategories} categorias) com base em fichas declaradas e avaliações reais.`,
      canonical,
      robots: 'index, follow',
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        { '@context': 'https://schema.org', ...EDITORIAL_AUTHOR_PERSON },
      ],
    };
  }

  if (route.kind === 'pillar') {
    const pillar = getPillarById(route.pillar);
    return {
      title: `${pillar.title} | Guia do Sítio`,
      description: pillar.description,
      canonical,
      robots: 'index, follow',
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
    const robots =
      guide.indexStatus === 'complete' || RELEASED_INDEXABLE_GUIDE_SLUGS.has(guide.slug)
        ? 'index, follow'
        : 'noindex, follow';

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

    return {
      title: `${guide.title} | Guia do Sítio`,
      description: guide.metaDescription,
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
    const robots =
      product?.image?.src ||
      product?.indexStatus === 'complete' ||
      RELEASED_INDEXABLE_ARTICLE_SLUGS.has(article.slug)
        ? 'index, follow'
        : 'noindex, follow';

    const seoTitle = isYosakaArticle
      ? 'Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc: vale a pena? | Guia do Sítio'
      : `${article.title} | Guia do Sítio`;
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
      description: article.metaDescription,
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
      description: `Consulte e filtre ${UNIQUE_PRODUCTS.length} modelos únicos (${stats.totalOffers} ofertas e ${stats.totalCategories} categorias gerais) organizados nos 4 pilares rurais.`,
      canonical,
      robots: 'noindex, follow',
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
        'Conheça a missão editorial do Guia do Sítio, a atuação de Cláudio Ribeiro, nossos canais de contato, privacidade, termos e política transparente de afiliados.',
      canonical,
      robots: 'index, follow',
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
        'Metodologia editorial transparente: leitura de fichas técnicas declaradas, faixa de preço datada, reputação da loja, garantia e análise de avaliações verificadas.',
      canonical,
      robots: 'index, follow',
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
      robots: 'index, follow',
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
      title: 'Comparativo Técnico de Equipamentos Rurais para Sítios e Chácaras | Guia do Sítio',
      description:
        'Matriz comparativa completa de roçadeiras, motosserras, bombas pressurizadoras, submersas, pulverizadores, eletrificadores e geradores para propriedades rurais.',
      canonical,
      robots: 'index, follow',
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
        question: 'Qual o preço de referência da Roçadeira Nakasaki 2T 78cc 3,8HP?',
        answer:
          'O preço de referência registrado para o anúncio principal no Mercado Livre é de R$ 567,30. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Nakasaki 78cc antes de finalizar a compra?',
        answer:
          'Confirme a relação exata de lâminas e carretel incluídos no kit, o peso seco montado, o comprimento do eixo/guidão, a disponibilidade de peças de reposição na sua região e as condições vigentes de frete e parcelamento.',
      },
      {
        question: 'Quando vale escolher a Nakasaki 78cc em vez de um kit com motopoda?',
        answer:
          'A Nakasaki 78cc faz mais sentido quando a prioridade é força bruta para derrubar mato alto e capoeira densa ao nível do solo. Se você também precisa de poda aérea de galhos no pomar, vale comparar os kits com motopoda como a Knakasaki 75cc ou a Yosaka 63cc.',
      },
      {
        question: 'O Guia do Sítio realizou teste físico de campo na Nakasaki 78cc?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise reúne apenas especificações declaradas no anúncio principal, imagem oficial e checagem objetiva dos itens que precisam ser confirmados antes do primeiro corte.',
      },
    ];

    return {
      title: 'Roçadeira Nakasaki 2T 78cc 3,8HP Profissional Gasolina: vale a pena? | Guia do Sítio',
      description:
        'Análise técnica da Roçadeira Nakasaki 2T 78cc 3,8HP a gasolina (referência R$ 567,30): o que consta no anúncio, pontos de atenção, prós, contras e comparativo rural.',
      canonical: buildCanonicalUrl(NAKASAKI_78CC_PATH),
      robots: 'index, follow',
      ogType: 'article',
      image: nakasakiImage,
      jsonLd: [
        { '@context': 'https://schema.org', ...SITE_ORGANIZATION },
        { '@context': 'https://schema.org', ...SITE_WEBSITE },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Roçadeira Nakasaki 2T 78cc 3,8HP Profissional Gasolina',
          description:
            'Roçadeira 2 tempos a gasolina de 78cc e 3,8HP declarados voltada para mato alto, capoeira densa e limpeza de bordas.',
          image: nakasakiImage,
          url: buildCanonicalUrl(NAKASAKI_78CC_PATH),
          brand: { '@type': 'Brand', name: 'Nakasaki' },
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
          'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 515,04. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Mestri M-402 antes de finalizar a compra?',
        answer:
          'Confirme a lista exata de todas as ponteiras e acessórios incluídos no kit 4 em 1, o peso total montado, a proporção de mistura gasolina/óleo 2T indicada no manual, a disponibilidade de assistência técnica local e a identificação exata na caixa (a foto exibida no anúncio traz a inscrição MT402 e 2,8 kW).',
      },
      {
        question: 'Qual a diferença prática entre a Mestri M-402 52cc e modelos de 75cc–78cc?',
        answer:
          'A Mestri M-402 52cc foca em preço de entrada e versatilidade para roçada lateral e acabamento em chácaras menores. Para mato lenhoso denso e pastagem fechada com uso contínuo, modelos de maior cilindrada declarada como a Nakasaki 78cc ou a Knakasaki 75cc oferecem apelo de torque superior.',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a Mestri M-402?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia nas especificações declaradas no anúncio principal, imagem oficial e nos pontos práticos que exigem conferência antes do primeiro corte.',
      },
    ];

    return {
      title: 'Roçadeira Mestri M-402 52cc 4 em 1: vale a pena para sítio e chácara? | Guia do Sítio',
      description:
        'Análise técnica da Roçadeira a Gasolina 52cc Lateral 4 em 1 Mestri M-402 (R$ 515,04): tanque 1.200 ml, 1.450 W declarados, checklist do anúncio e comparativo rural.',
      canonical: buildCanonicalUrl(MESTRI_M402_PATH),
      robots: 'index, follow',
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
          'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 1.100,09. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Fortg FG9130 antes de finalizar a compra?',
        answer:
          'Confirme a potência nominal declarada em HP/kW, a lista exata de acessórios de série incluídos (a foto oficial exibe motor laranja FORTG com ponteiras de motopoda, lâmina 3 pontas, aparador de cerca viva e carretel de nylon), o peso montado, o histórico público de avaliações do vendedor específico e as condições vigentes de frete e parcelamento.',
      },
      {
        question: 'Por que a Fortg FG9130 43cc custa mais que roçadeiras de 52cc a 78cc da lista?',
        answer:
          'O posicionamento da linha semi-profissional FG9130 prioriza marca conhecida no segmento e previsibilidade de catálogo em vez de menor preço por cilindrada bruta. Se o foco for maior cilindrada por menor valor, compare diretamente com a Nakasaki 78cc (R$ 567,30) e a Knakasaki 75cc (R$ 620,30).',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a Fortg FG9130?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
      },
    ];

    return {
      title: 'Roçadeira Fortg FG9130 43cc 2T: vale a pena para sítio e chácara? | Guia do Sítio',
      description:
        'Análise técnica da Roçadeira Fortg FG9130 43cc Semi-Profissional 2T (R$ 1.100,09): o que consta no anúncio, pontos de atenção, prós, contras e comparativo rural.',
      canonical: buildCanonicalUrl(FORTG_FG9130_PATH),
      robots: 'index, follow',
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
          'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 581,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da The Black Tools 52cc antes de finalizar a compra?',
        answer:
          'Confirme a relação nominal de cada acessório e lâmina incluídos no kit (a foto oficial exibe lâmina de 3 pontas, lâmina de 2 pontas, serra circular, carretel de nylon, dosador, chaves, cinta e caixa identificada como BR0520 / 1,55 kW), o peso montado, o histórico público de reclamações do lote e as condições vigentes de frete e parcelamento.',
      },
      {
        question: 'Qual a diferença de preço para a Mestri M-402 52cc 4 em 1?',
        answer:
          'A The Black Tools 52cc 4 em 1 (R$ 581,90) fica R$ 66,86 acima da Mestri M-402 52cc 4 em 1 (R$ 515,04) na mesma tabela comparativa. Antes de escolher, compare a rotação nominal declarada (9.500 RPM na The Black Tools), a lista exata de lâminas/ponteiras e a disponibilidade de assistência técnica.',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a The Black Tools 52cc?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia nas especificações declaradas na ficha e tabela, na imagem oficial do anúncio e nos pontos práticos que exigem conferência antes do primeiro uso.',
      },
    ];

    return {
      title: 'Roçadeira The Black Tools 52cc 4 em 1: vale a pena para sítio e chácara? | Guia do Sítio',
      description:
        'Análise técnica da Roçadeira Lateral 4 em 1 52cc The Black Tools (R$ 581,90): 9.500 RPM declarados, tanque 1.200 ml, checklist do anúncio e comparativo rural.',
      canonical: buildCanonicalUrl(THE_BLACK_TOOLS_52CC_PATH),
      robots: 'index, follow',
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
          'O preço de referência registrado no anúncio principal do Mercado Livre é de R$ 1.299,90. Valores, frete e parcelamento podem mudar conforme região, estoque e campanhas do vendedor.',
      },
      {
        question: 'O que conferir no anúncio da Stihl MS 162 antes de finalizar a compra?',
        answer:
          'Confirme o tamanho exato do sabre e o passo da corrente incluídos no kit, a potência nominal em kW/cv, o peso seco, se a versão enviada corresponde à MS 162 padrão ou à MS 162 C (inscrição exibida na foto oficial), além do histórico público do vendedor e das condições de frete e parcelamento.',
      },
      {
        question: 'Quando vale escolher a Stihl MS 162 frente a modelos mais baratos?',
        answer:
          'A Stihl MS 162 faz sentido para quem prioriza marca consolidada, previsibilidade de assistência técnica e valor de revenda no corte de lenha e poda em pequenas propriedades. Se o foco for menor investimento inicial, vale comparar a Husqvarna 120 (R$ 925,00), a Toyama TCS58H (R$ 642,00) ou a Mestri 52cc (R$ 422,72).',
      },
      {
        question: 'O Guia do Sítio realizou testes físicos com a Stihl MS 162?',
        answer:
          'Não. O Guia do Sítio não simula testes presenciais de campo. Esta análise se baseia na identificação do modelo na ficha e tabela, na imagem oficial do anúncio e nos pontos objetivos que exigem conferência antes do primeiro uso.',
      },
    ];

    return {
      title: 'Motosserra Stihl MS 162 a gasolina: vale a pena para sítio e chácara? | Guia do Sítio',
      description:
        'Análise técnica da Motosserra a Gasolina Stihl MS 162 (R$ 1.299,90): o que consta no anúncio, pontos de atenção, prós, contras e comparativo rural.',
      canonical: buildCanonicalUrl(STIHL_MS_162_PATH),
      robots: 'index, follow',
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
