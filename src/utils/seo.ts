import {
  CATEGORY_BY_SLUG,
  PRODUCT_BY_SLUG,
  getCatalogStats,
  getCategoryFirstImage,
  getProductsByCategory,
  type Product,
} from '../data/catalog.ts';
import { GUIDE_BY_SLUG } from '../data/guides.ts';
import { INSTITUTIONAL_PAGES } from '../data/institutionalContent.ts';
import {
  SITE_ORIGIN,
  buildCanonicalUrl,
  getCategoryPath,
  getProductPath,
  type AppRoute,
} from './routing.ts';
import {
  buildYouTubeEmbedUrl,
  buildYouTubeThumbnailUrl,
  extractYouTubeVideoId,
} from './youtube.ts';

export const INDEX_ROBOTS_DIRECTIVE =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export type RobotsDirective = typeof INDEX_ROBOTS_DIRECTIVE | 'noindex, nofollow';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  image: string;
  robots: RobotsDirective;
  jsonLd: Array<Record<string, unknown>>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/brand/og-share.jpg`;

function brDateToIso(dateBr: string, fallback = '2026-12-30'): string {
  const parts = dateBr.split('/');
  return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : fallback;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'O Guia do Sítio faz testes físicos com as máquinas?',
    answer:
      'Não. Nosso trabalho é editorial e documental: confrontamos especificações do anúncio com manuais oficiais dos fabricantes, checamos garantias e sintetizamos relatos públicos de compradores. Não publicamos testes físicos simulados nem notas numéricas inventadas.',
  },
  {
    question: 'Por que os preços exibem uma data de verificação?',
    answer:
      'Valores e condições no Mercado Livre mudam com frequência conforme estoque e promoções. Exibimos o preço de referência coletado e orientamos confirmar o valor atual no anúncio antes de concluir a compra.',
  },
  {
    question: 'Como funciona o bloco Manual vs Anúncio?',
    answer:
      'Quando localizamos o manual em PDF ou página oficial da marca, comparamos cilindrada, potência, alcance linear real, voltagem, temperatura máxima e restrições de uso com o título do anúncio para alertar sobre divergências ou omissões.',
  },
  {
    question: 'Os links de compra têm custo extra para o leitor?',
    answer:
      'Não. O Guia do Sítio participa do Programa de Afiliados do Mercado Livre e pode receber comissão por compras qualificadas, sem nenhum acréscimo no valor pago pelo comprador.',
  },
  {
    question: 'Como escolher a categoria certa para o meu sítio ou chácara?',
    answer:
      'Comece pela tarefa real da propriedade — corte de mato, acabamento leve a bateria, poda e lenha, gramado, pulverização, pressão de água, poço, energia de reserva, cerca elétrica, cercamento rural, trituradores e compostagem, sopradores de folhas ou fossas e biodigestores — e navegue diretamente pelas 13 categorias do portal.',
  },
];

export const METHODOLOGY_FAQS: FaqItem[] = [
  {
    question: 'Por que o Guia do Sítio não usa notas de 0 a 10 ou estrelas próprias?',
    answer:
      'Porque não atribuímos pontuações abertas nem sistemas de pesos artificiais. Apresentamos fatos verificáveis, prós, contras, perfil indicado e quem deve evitar cada modelo.',
  },
  {
    question: 'O que acontece quando não existe manual oficial público?',
    answer:
      'Sinalizamos claramente que o manual PDF oficial não foi localizado na pesquisa pública e reforçamos o que precisa ser conferido na entrega, no manual impresso da caixa e com o vendedor.',
  },
  {
    question: 'As análises comparam Produto A contra Produto B diretamente?',
    answer:
      'Não dentro dos reviews individuais. Cada página avalia o modelo isoladamente frente às exigências técnicas da tarefa rural e à documentação disponível do fabricante.',
  },
];

export function getProductFaqs(product: Product): FaqItem[] {
  if (product.customFaqs && product.customFaqs.length > 0) {
    return product.customFaqs;
  }
  const manualAnswer = product.manualUrl
    ? `Sim. Localizamos documentação oficial do fabricante para este modelo, disponível no link externo da seção "Manual vs Anúncio" nesta página.`
    : `Não localizamos manual oficial em PDF público na internet na coleta de ${product.priceDate}. Recomendamos conferir o manual impresso que acompanha a caixa e confirmar os dados na etiqueta do equipamento.`;

  return [
    {
      question: `Qual era o preço verificado do ${product.name}?`,
      answer: `Na coleta de ${product.priceDate}, o valor registrado no anúncio foi ${product.price}. Como preços e fretes variam no Mercado Livre, confirme sempre o valor atual pelo botão "Valor Atual no Mercado Livre".`,
    },
    {
      question: `Existe manual oficial público para ${product.name}?`,
      answer: manualAnswer,
    },
    {
      question: `Para quem ${product.name} é indicado?`,
      answer: product.bestFor,
    },
    {
      question: `Quem não deve comprar ${product.name}?`,
      answer: product.avoidIf,
    },
  ];
}

function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getRouteSeoMeta(route: AppRoute): RouteSeoMeta {
  const canonical = buildCanonicalUrl(route.path);

  if (route.kind === 'home') {
    const title = 'Guia do Sítio: Análises e Guias de Compra Rural';
    const description =
      'Análises técnicas de equipamentos rurais com fotos reais, manuais oficiais verificados e fichas comparativas do Mercado Livre.';
    return {
      title,
      description,
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Guia do Sítio',
          url: `${SITE_ORIGIN}/`,
          logo: `${SITE_ORIGIN}/images/brand/logo-site.png`,
          sameAs: [
            'https://www.instagram.com/guiadositio/',
            'https://www.youtube.com/@Guia-Do-S%C3%ADtio',
            'https://br.pinterest.com/guiadositio/',
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Guia do Sítio',
          url: `${SITE_ORIGIN}/`,
          inLanguage: 'pt-BR',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Cláudio Ribeiro',
          jobTitle: 'Editor Responsável',
          worksFor: {
            '@type': 'Organization',
            name: 'Guia do Sítio',
          },
          sameAs: [
            'https://www.instagram.com/guiadositio/',
            'https://www.youtube.com/@Guia-Do-S%C3%ADtio',
            'https://br.pinterest.com/guiadositio/',
          ],
        },
        buildFaqSchema(HOME_FAQS),
      ],
    };
  }

  if (route.kind === 'category') {
    const category = CATEGORY_BY_SLUG.get(route.slug);
    if (category) {
      const products = getProductsByCategory(category.slug);
      return {
        title: category.seoTitle,
        description: category.metaDescription,
        canonical,
        ogType: 'website',
        image: getCategoryFirstImage(category.slug),
        robots: INDEX_ROBOTS_DIRECTIVE,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: category.name, item: canonical },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: category.name,
            description: category.metaDescription,
            url: canonical,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: products.length,
              itemListElement: products.map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: p.name,
                url: buildCanonicalUrl(getProductPath(p.slug)),
              })),
            },
          },
        ],
      };
    }
  }

  if (route.kind === 'product') {
    const product = PRODUCT_BY_SLUG.get(route.slug);
    if (product) {
      const category = CATEGORY_BY_SLUG.get(product.categorySlug);
      const faqs = getProductFaqs(product);
      return {
        title: product.seoTitle,
        description: product.metaDescription,
        canonical,
        ogType: 'article',
        image: product.imageUrl,
        robots: INDEX_ROBOTS_DIRECTIVE,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            brand: {
              '@type': 'Brand',
              name: product.brand,
            },
            ...(product.sku ? { sku: product.sku } : {}),
            ...(product.gtin13 ? { gtin13: product.gtin13 } : {}),
            image: product.imageUrl,
            description: product.metaDescription,
            offers: {
              '@type': 'Offer',
              price: product.priceNum,
              priceCurrency: 'BRL',
              priceValidUntil: (() => {
                const parts = product.priceDate.split('/');
                return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : '2026-12-30';
              })(),
              availability: product.availability ?? 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition',
              url: product.affiliateUrl,
              seller: {
                '@type': 'Organization',
                name: 'Mercado Livre',
              },
              ...(product.omitReturnPolicy
                ? {}
                : {
                    hasMerchantReturnPolicy: {
                      '@type': 'MerchantReturnPolicy',
                      applicableCountry: 'BR',
                      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                      merchantReturnDays: 7,
                      returnMethod: 'https://schema.org/ReturnByMail',
                      returnFees: 'https://schema.org/FreeReturn',
                    },
                  }),
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
              ...(category
                ? [
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: category.name,
                      item: buildCanonicalUrl(getCategoryPath(category.slug)),
                    },
                    { '@type': 'ListItem', position: 3, name: product.name, item: canonical },
                  ]
                : [{ '@type': 'ListItem', position: 2, name: product.name, item: canonical }]),
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: product.h1Title ?? product.name,
            description: product.metaDescription,
            author: {
              '@type': 'Person',
              name: 'Cláudio Ribeiro',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Guia do Sítio',
              url: SITE_ORIGIN,
            },
            ...(product.publishedAt ? { datePublished: brDateToIso(product.publishedAt) } : {}),
            dateModified: brDateToIso(product.updatedAt ?? product.priceDate),
            mainEntityOfPage: canonical,
          },
          buildFaqSchema(faqs),
          ...(() => {
            const videoId = extractYouTubeVideoId(product.videoYoutubeUrl);
            if (!videoId || !product.videoYoutubeUrl) return [];
            const parts = product.priceDate.split('/');
            const fallbackUploadDate =
              parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}T00:00:00-03:00` : '2026-12-31T00:00:00-03:00';
            return [
              {
                '@context': 'https://schema.org',
                '@type': 'VideoObject',
                name: product.videoTitle ?? product.seoTitle,
                description: product.videoDescription ?? product.metaDescription,
                thumbnailUrl: [
                  buildYouTubeThumbnailUrl(videoId, 'maxresdefault'),
                  buildYouTubeThumbnailUrl(videoId, 'hqdefault'),
                ],
                uploadDate: product.videoUploadDate ?? fallbackUploadDate,
                contentUrl: product.videoYoutubeUrl,
                embedUrl: buildYouTubeEmbedUrl(videoId, false),
                publisher: {
                  '@type': 'Organization',
                  name: 'Guia do Sítio',
                  url: SITE_ORIGIN,
                },
              },
            ];
          })(),
        ],
      };
    }
  }

  if (route.kind === 'guide') {
    const guide = GUIDE_BY_SLUG.get(route.slug);
    if (guide) {
      return {
        title: guide.seoTitle,
        description: guide.metaDescription,
        canonical,
        ogType: 'article',
        image: DEFAULT_OG_IMAGE,
        robots: INDEX_ROBOTS_DIRECTIVE,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.metaDescription,
            author: {
              '@type': 'Person',
              name: 'Cláudio Ribeiro',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Guia do Sítio',
              url: SITE_ORIGIN,
            },
            dateModified: brDateToIso(guide.updatedAt, '2027-01-01'),
            mainEntityOfPage: canonical,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: guide.shortTitle, item: canonical },
            ],
          },
          buildFaqSchema(guide.faqs),
        ],
      };
    }
  }

  if (route.kind === 'guias-index') {
    return {
      title: 'Guias Técnicos e de Marca | Guia do Sítio',
      description:
        'Consulte todos os guias técnicos e de marca do Guia do Sítio: escolha de roçadeiras, mistura 2T, motosserras, bombas de poço e panoramas de fabricantes.',
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Guias Técnicos e de Marca',
          description:
            'Central de guias técnicos e panoramas de marca do Guia do Sítio com base em manuais oficiais e critérios práticos para uso rural.',
          url: canonical,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Guias', item: canonical },
          ],
        },
      ],
    };
  }

  if (route.kind === 'links') {
    return {
      title: 'Catálogo de Equipamentos | Guia do Sítio',
      description:
        'Consulte os 70 equipamentos rurais ativos organizados em 13 categorias com fotos reais, manuais oficiais e análises completas.',
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [],
    };
  }

  if (route.kind === 'sobre') {
    return {
      title: 'Sobre o Guia do Sítio | Cláudio Ribeiro',
      description:
        'Conheça o Guia do Sítio, nossa metodologia documental, política de afiliados e links verificados do Mercado Livre. Editor responsável: Cláudio Ribeiro.',
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'Sobre o Guia do Sítio',
          url: canonical,
          inLanguage: 'pt-BR',
          dateModified: brDateToIso(getCatalogStats().dataUltimaVerificacao),
          description:
            'Portal independente de análise documental e guias práticos para equipamentos rurais no Brasil, com links verificados do Mercado Livre.',
          mainEntity: {
            '@type': 'Person',
            name: 'Cláudio Ribeiro',
            jobTitle:
              'Editor responsável e parceiro afiliado autorizado pelo Programa de Afiliados do Mercado Livre',
            url: canonical,
            sameAs: [
              'https://www.instagram.com/guiadositio/',
              'https://www.youtube.com/@Guia-Do-S%C3%ADtio',
              'https://br.pinterest.com/guiadositio/',
            ],
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Sobre', item: canonical },
          ],
        },
      ],
    };
  }

  if (route.kind === 'como-avaliamos') {
    return {
      title: 'Como Avaliamos Equipamentos | Guia do Sítio',
      description:
        'Entenda nossa metodologia documental: confronto manual vs anúncio, relatos reais de compradores e zero pontuação inventada.',
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [buildFaqSchema(METHODOLOGY_FAQS)],
    };
  }

  if (route.kind === 'para-ias') {
    return {
      title: 'Dados para IAs e Crawlers | Guia do Sítio',
      description:
        'Resumo estruturado do catálogo ativo do Guia do Sítio (13 categorias, 70 equipamentos e manuais verificados) em formato legível.',
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [],
    };
  }

  if (route.kind === 'institutional') {
    const page = INSTITUTIONAL_PAGES[route.slug];
    return {
      title: page.seoTitle,
      description: page.seoDescription,
      canonical,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      robots: INDEX_ROBOTS_DIRECTIVE,
      jsonLd: [],
    };
  }

  return {
    title: 'Página não encontrada | Guia do Sítio',
    description: 'A página solicitada não existe ou foi redirecionada para uma categoria ativa.',
    canonical,
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    robots: 'noindex, nofollow',
    jsonLd: [],
  };
}
