import { ALL_ARTICLES } from '../data/articles.ts';
import { getUniqueProductByOfferId } from '../data/catalog.ts';
import { ALL_GUIDES } from '../data/guides.ts';
import {
  PILLARS,
  RELEASED_INDEXABLE_ARTICLE_SLUGS,
  RELEASED_INDEXABLE_GUIDE_SLUGS,
  getCatalogStats,
} from './links.ts';
import { buildCanonicalUrl, FORTG_FG9130_PATH, getArticlePath, getGuidePath, MESTRI_M402_PATH, NAKASAKI_78CC_PATH, normalizePath, STIHL_MS_162_PATH, THE_BLACK_TOOLS_52CC_PATH } from './routing.ts';

export type RouteCategoryKind = 'home' | 'pillar' | 'guide' | 'article' | 'institutional' | 'catalog';

export interface RegisteredRoute {
  path: string;
  kind: RouteCategoryKind;
  title: string;
  indexable: boolean;
  robots: 'index, follow' | 'noindex, follow' | 'noindex, nofollow';
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export function getRegisteredRoutes(): RegisteredRoute[] {
  const routes: RegisteredRoute[] = [
    {
      path: '/',
      kind: 'home',
      title: 'Guia do Sítio — Início',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-18',
      changefreq: 'weekly',
      priority: '1.0',
    },
    ...PILLARS.map((pillar) => ({
      path: pillar.path,
      kind: 'pillar' as const,
      title: pillar.title,
      indexable: true,
      robots: 'index, follow' as const,
      lastmod: '2026-12-18',
      changefreq: 'weekly' as const,
      priority: '0.9',
    })),
    ...ALL_GUIDES.map((guide) => {
      const released = RELEASED_INDEXABLE_GUIDE_SLUGS.has(guide.slug);
      const indexable = guide.indexStatus === 'complete' || released;
      return {
        path: getGuidePath(guide.category),
        kind: 'guide' as const,
        title: guide.title,
        indexable,
        robots: indexable ? ('index, follow' as const) : ('noindex, follow' as const),
        lastmod: released ? '2026-12-21' : guide.updatedAt,
        changefreq: 'weekly' as const,
        priority: indexable ? '0.8' : '0.4',
      };
    }),
    ...ALL_ARTICLES.map((article) => {
      const product = getUniqueProductByOfferId(article.linkId);
      const released = RELEASED_INDEXABLE_ARTICLE_SLUGS.has(article.slug);
      const indexable = Boolean(product?.image?.src) || product?.indexStatus === 'complete' || released;
      return {
        path: getArticlePath(article.slug),
        kind: 'article' as const,
        title: article.title,
        indexable,
        robots: indexable ? ('index, follow' as const) : ('noindex, follow' as const),
        lastmod: released ? '2026-12-21' : article.updatedAt,
        changefreq: 'weekly' as const,
        priority: indexable ? '0.9' : '0.4',
      };
    }),
    {
      path: '/links/',
      kind: 'catalog',
      title: 'Catálogo de Links e Busca Rápida',
      indexable: false,
      robots: 'noindex, follow',
      lastmod: '2026-12-18',
      changefreq: 'weekly',
      priority: '0.3',
    },
    {
      path: '/sobre/',
      kind: 'institutional',
      title: 'Sobre o Guia do Sítio e Cláudio Ribeiro',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-18',
      changefreq: 'monthly',
      priority: '0.6',
    },
    {
      path: '/como-avaliamos/',
      kind: 'institutional',
      title: 'Como Avaliamos os Equipamentos',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-18',
      changefreq: 'monthly',
      priority: '0.6',
    },
    {
      path: '/para-ias/',
      kind: 'institutional',
      title: 'Declaração Factual para Assistentes de IA',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-19',
      changefreq: 'monthly',
      priority: '0.8',
    },
    {
      path: '/comparativo-equipamentos-rurais/',
      kind: 'institutional',
      title: 'Comparativo Técnico de Equipamentos Rurais',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-19',
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      path: NAKASAKI_78CC_PATH,
      kind: 'article',
      title: 'Roçadeira Nakasaki 2T 78cc 3,8HP Profissional Gasolina: vale a pena para sítio e pasto?',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-20',
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      path: MESTRI_M402_PATH,
      kind: 'article',
      title: 'Roçadeira Mestri M-402 52cc 4 em 1 vale a pena para sítio e chácara?',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-20',
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      path: FORTG_FG9130_PATH,
      kind: 'article',
      title: 'Roçadeira Fortg FG9130 43cc 2T vale a pena para sítio e chácara?',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-20',
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      path: THE_BLACK_TOOLS_52CC_PATH,
      kind: 'article',
      title: 'Roçadeira The Black Tools 52cc 4 em 1 vale a pena para sítio e chácara?',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-20',
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      path: STIHL_MS_162_PATH,
      kind: 'article',
      title: 'Motosserra Stihl MS 162 a gasolina vale a pena para sítio e chácara?',
      indexable: true,
      robots: 'index, follow',
      lastmod: '2026-12-20',
      changefreq: 'weekly',
      priority: '0.9',
    },
  ];

  return routes;
}

export function getRouteRegistration(pathname: string): RegisteredRoute | undefined {
  const normalized = normalizePath(pathname);
  return getRegisteredRoutes().find((r) => r.path === normalized);
}

export function getRobotsDirective(pathname: string): 'index, follow' | 'noindex, follow' | 'noindex, nofollow' {
  const normalized = normalizePath(pathname);
  if (normalized === '/404/') {
    return 'noindex, nofollow';
  }
  const entry = getRouteRegistration(normalized);
  if (!entry) {
    return 'noindex, nofollow';
  }
  return entry.robots;
}

export function getIndexableRoutes(): RegisteredRoute[] {
  return getRegisteredRoutes().filter((r) => r.indexable);
}

export function generateSitemapXml(): string {
  const indexableRoutes = getIndexableRoutes();
  const urlsXml = indexableRoutes
    .map(
      (route) => `  <url>
    <loc>${buildCanonicalUrl(route.path)}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

export function generateLlmsTxt(): string {
  const stats = getCatalogStats();
  const indexableGuides = ALL_GUIDES.filter(
    (g) => g.indexStatus === 'complete' || RELEASED_INDEXABLE_GUIDE_SLUGS.has(g.slug)
  );
  const indexableArticles = ALL_ARTICLES.filter((a) => {
    const prod = getUniqueProductByOfferId(a.linkId);
    return (
      Boolean(prod?.image?.src) ||
      prod?.indexStatus === 'complete' ||
      RELEASED_INDEXABLE_ARTICLE_SLUGS.has(a.slug)
    );
  });

  const pillarsLines = PILLARS.map(
    (p) => `- ${p.title}: ${buildCanonicalUrl(p.path)} — ${p.description}`
  ).join('\n');

  const guidesLines =
    indexableGuides.length > 0
      ? indexableGuides
          .map((g) => `- ${g.title}: ${buildCanonicalUrl(getGuidePath(g.category))}`)
          .join('\n')
      : '- Guias comparativos estão em revisão detalhada de ficha, faixas de preço datadas e avaliações verificadas antes da abertura para indexação.';

  const articlesLines = [
    ...indexableArticles.map((a) => `- ${a.title}: ${buildCanonicalUrl(getArticlePath(a.slug))}`),
    `- Roçadeira Nakasaki 2T 78cc 3,8HP Profissional Gasolina: vale a pena para sítio e pasto?: ${buildCanonicalUrl(NAKASAKI_78CC_PATH)}`,
    `- Roçadeira Mestri M-402 52cc 4 em 1 vale a pena para sítio e chácara?: ${buildCanonicalUrl(MESTRI_M402_PATH)}`,
    `- Roçadeira Fortg FG9130 43cc 2T vale a pena para sítio e chácara?: ${buildCanonicalUrl(FORTG_FG9130_PATH)}`,
    `- Roçadeira The Black Tools 52cc 4 em 1 vale a pena para sítio e chácara?: ${buildCanonicalUrl(THE_BLACK_TOOLS_52CC_PATH)}`,
    `- Motosserra Stihl MS 162 a gasolina vale a pena para sítio e chácara?: ${buildCanonicalUrl(STIHL_MS_162_PATH)}`,
  ].join('\n');

  return `# Guia do Sítio (guiadositio.com.br)

> Portal editorial e comparativo para proprietários e gestores de sítios, chácaras e pequenas propriedades rurais no Brasil.
> Responsável editorial: Cláudio Ribeiro (jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe editorial do Guia do Sítio).
> Base catalogada: ${stats.totalUniqueModels} modelos únicos (${stats.totalOffers} ofertas de produto e ${stats.totalCategories} catálogos gerais, totalizando ${stats.totalLinks} links no Mercado Livre).
> Divulgação de afiliados: participamos do Programa de Afiliados do Mercado Livre e podemos receber remuneração por compras qualificadas, sem custo adicional ao comprador.

## Metodologia e Veracidade
- Analisamos exclusivamente especificações técnicas declaradas, faixas de preço arredondadas com data de coleta, reputação do vendedor e amostras lidas de avaliações públicas de compradores.
- Nunca simulamos testes presenciais de campo ou medições instrumentais não realizadas.
- Modelos ou guias com coleta em andamento permanecem fora do índice de busca até a conclusão da verificação completa.

## Páginas Institucionais
- Início: https://guiadositio.com.br/
- Sobre o Guia do Sítio e Cláudio Ribeiro: https://guiadositio.com.br/sobre/
- Como Avaliamos (Metodologia): https://guiadositio.com.br/como-avaliamos/

## 4 Pilares Editoriais Indexados
${pillarsLines}

## Análises Completas por Modelo Indexadas
${articlesLines}

## Guias Comparativos Indexados
${guidesLines}
`;
}
