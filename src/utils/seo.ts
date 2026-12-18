import { PILLARS, type PillarId } from './links.ts';
import { buildCanonicalUrl, getGuidePath, type AppRoute } from './routing.ts';
import { ARTICLES_BY_SLUG } from '../data/articles.ts';
import { GUIDES_BY_CATEGORY } from '../data/guides.ts';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  image: string;
  jsonLd: Record<string, unknown>[];
}

export const DEFAULT_OG_IMAGE =
  'https://guiadositio.com.br/assets/aistudio/guia_do_sitio_logo_377a8b46.jpg';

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
  logo: 'https://guiadositio.com.br/assets/aistudio/guia_do_sitio_logo_377a8b46.jpg',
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

function getPillarById(pillarId: PillarId) {
  return PILLARS.find((p) => p.id === pillarId)!;
}

export function getRouteSeoMeta(route: AppRoute): RouteSeoMeta {
  const canonical = buildCanonicalUrl(route.path);

  if (route.kind === 'home') {
    return {
      title: 'Guia do Sítio — Comparativos Técnicos e Guias de Compra Rural',
      description:
        'Guias de compra e comparativos técnicos para sítios e chácaras no Brasil. Análises baseadas em fichas técnicas declaradas e relatos recorrentes de compradores.',
      canonical,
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
          { '@type': 'ListItem', position: 2, name: pillar.shortTitle, item: buildCanonicalUrl(pillar.path) },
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
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd,
    };
  }

  if (route.kind === 'article') {
    const article = ARTICLES_BY_SLUG[route.slug];
    const guide = GUIDES_BY_CATEGORY[article.category];
    const pillar = getPillarById(article.pillar);
    const guideCanonical = buildCanonicalUrl(getGuidePath(article.category));
    const isYosakaArticle = route.slug === 'rocadeira-2t-aparador-motopoda';

    const seoTitle = isYosakaArticle
      ? 'Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc: vale a pena? | Guia do Sítio'
      : `${article.title} | Guia do Sítio`;
    const seoImage = isYosakaArticle
      ? 'https://guiadositio.com.br/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp'
      : DEFAULT_OG_IMAGE;

    const jsonLd: Record<string, unknown>[] = [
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
        itemListElement: guide.products.slice(0, 4).map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.shortName,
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
      ogType: 'article',
      image: seoImage,
      jsonLd,
    };
  }

  if (route.kind === 'links') {
    return {
      title: 'Central de Links e Consulta Rápida | Guia do Sítio',
      description:
        'Consulte e filtre todos os equipamentos rurais catalogados no Guia do Sítio com links diretos para o Mercado Livre nos 4 pilares editoriais.',
      canonical,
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
        'Conheça o propósito editorial do Guia do Sítio, a atuação de Cláudio Ribeiro e nossa política transparente de afiliados do Mercado Livre.',
      canonical,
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
        'Entenda nossa metodologia editorial transparente: leitura rigorosa de fichas técnicas declaradas e análise de padrões recorrentes de compradores verificados.',
      canonical,
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Como Avaliamos os Equipamentos no Guia do Sítio',
          description:
            'Metodologia baseada em especificações técnicas declaradas e padrões de avaliação de compradores reais, sem testes simulados.',
          url: canonical,
          inLanguage: 'pt-BR',
          author: EDITORIAL_AUTHOR_PERSON,
          publisher: SITE_ORGANIZATION,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'O Guia do Sítio realiza testes físicos de campo ou de laboratório?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Não. Assumimos o compromisso estrito de nunca simular testes presenciais ou medições instrumentais não realizadas. Todas as análises decorrem do cruzamento de fichas técnicas oficiais e padrões de avaliação de compradores verificados.',
              },
            },
            {
              '@type': 'Question',
              name: 'Por que os comparativos não exibem notas numéricas ou preços fixos?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Notas numéricas arbitrárias costumam dar falsa sensação de medição laboratorial. Da mesma forma, preços e fretes no Mercado Livre mudam diariamente conforme região e vendedor; preferimos orientar pelos critérios técnicos e direcionar ao anúncio atualizado.',
              },
            },
            {
              '@type': 'Question',
              name: 'A comissão de afiliado altera a recomendação editorial?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Não. Os links de afiliado existem para viabilizar a manutenção gratuita do portal, mas os comparativos destacam limitações reais relatadas por compradores (como peso excessivo, necessidade de ajuste de carburação ou exigência de tensão 220V) independentemente do modelo.',
              },
            },
          ],
        },
      ],
    };
  }

  return {
    title: 'Página não encontrada | Guia do Sítio',
    description: 'A rota solicitada não foi encontrada no Guia do Sítio.',
    canonical,
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    jsonLd: [{ '@context': 'https://schema.org', ...SITE_ORGANIZATION }],
  };
}
