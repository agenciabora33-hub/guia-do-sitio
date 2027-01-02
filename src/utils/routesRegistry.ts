import { CATEGORIES, PRODUCTS, getCatalogStats } from '../data/catalog.ts';
import { GUIDES } from '../data/guides.ts';
import { SITE_ORIGIN, getCategoryPath, getGuidePath, getProductPath } from './routing.ts';

export const AUDIT_LASTMOD = '2027-01-01';

export interface RegisteredRoute {
  path: string;
  lastmod: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

function brDateToIso(dateBr?: string): string | undefined {
  if (!dateBr) return undefined;
  const parts = dateBr.split('/');
  return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : undefined;
}

export function getRegisteredRoutes(): RegisteredRoute[] {
  const portalReviewIso = brDateToIso(getCatalogStats().dataUltimaVerificacao);
  const sobreLastmod = portalReviewIso && portalReviewIso > AUDIT_LASTMOD ? portalReviewIso : AUDIT_LASTMOD;
  const staticRoutes: RegisteredRoute[] = [
    { path: '/', lastmod: AUDIT_LASTMOD, priority: '1.0', changefreq: 'weekly' },
    { path: '/guias/', lastmod: AUDIT_LASTMOD, priority: '0.9', changefreq: 'weekly' },
    { path: '/links/', lastmod: AUDIT_LASTMOD, priority: '0.8', changefreq: 'weekly' },
    { path: '/sobre/', lastmod: sobreLastmod, priority: '0.6', changefreq: 'monthly' },
    { path: '/como-avaliamos/', lastmod: AUDIT_LASTMOD, priority: '0.7', changefreq: 'monthly' },
    { path: '/para-ias/', lastmod: AUDIT_LASTMOD, priority: '0.6', changefreq: 'monthly' },
    { path: '/politica-de-privacidade/', lastmod: AUDIT_LASTMOD, priority: '0.4', changefreq: 'monthly' },
    { path: '/termos-de-uso/', lastmod: AUDIT_LASTMOD, priority: '0.4', changefreq: 'monthly' },
    { path: '/contato/', lastmod: AUDIT_LASTMOD, priority: '0.5', changefreq: 'monthly' },
    { path: '/politica-de-afiliados/', lastmod: AUDIT_LASTMOD, priority: '0.5', changefreq: 'monthly' },
  ];

  const categoryRoutes: RegisteredRoute[] = CATEGORIES.map((c) => ({
    path: getCategoryPath(c.slug),
    lastmod: AUDIT_LASTMOD,
    priority: '0.9',
    changefreq: 'weekly',
  }));

  const guideRoutes: RegisteredRoute[] = GUIDES.map((g) => ({
    path: getGuidePath(g.slug),
    lastmod: AUDIT_LASTMOD,
    priority: '0.85',
    changefreq: 'monthly',
  }));

  const productRoutes: RegisteredRoute[] = PRODUCTS.map((p) => {
    const candidates = [AUDIT_LASTMOD, p.videoUploadDate?.slice(0, 10), brDateToIso(p.updatedAt)].filter(
      (d): d is string => Boolean(d)
    );
    const lastmod = candidates.sort().at(-1) ?? AUDIT_LASTMOD;
    return {
      path: getProductPath(p.slug),
      lastmod,
      priority: '0.8',
      changefreq: 'weekly',
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...guideRoutes, ...productRoutes];
}

export function generateSitemapXml(): string {
  const routes = getRegisteredRoutes();
  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${SITE_ORIGIN}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function generateLlmsTxt(): string {
  const catLines = CATEGORIES.map(
    (c) => `- [${c.name}](${SITE_ORIGIN}${getCategoryPath(c.slug)}): ${c.shortDesc}`
  ).join('\n');

  const guideLines = GUIDES.map(
    (g) => `- [${g.shortTitle}](${SITE_ORIGIN}${getGuidePath(g.slug)}): ${g.metaDescription}`
  ).join('\n');

  const productLines = PRODUCTS.map(
    (p) =>
      `- [${p.name}](${SITE_ORIGIN}${getProductPath(p.slug)}): ${p.price} em ${p.priceDate} — ${p.summaryAnswer}`
  ).join('\n');

  return `# Guia do Sítio

> Portal editorial brasileiro de análises técnicas independentes para equipamentos de sítios, chácaras e pequenas propriedades rurais. Editor responsável: Cláudio Ribeiro (@guiadositio).

Atualizado em: 01 de Janeiro de 2027
Arquitetura plana: Home -> /categorias/<slug>/ -> /artigos/<slug>/
Transparência: Links deste site podem gerar comissão ao Guia do Sítio, sem custo extra para você.

## Regras Editoriais e Metodologia
- Todas as análises confrontam especificações anunciadas com manuais oficiais do fabricante quando disponíveis.
- Preços e disponibilidade exibem sempre a data real da consulta.
- Não realizamos testes físicos em laboratório próprio nem usamos pontuações numéricas inventadas.
- Metodologia completa: ${SITE_ORIGIN}/como-avaliamos/
- Política de afiliados: ${SITE_ORIGIN}/politica-de-afiliados/

## Canais Oficiais
- Instagram: https://www.instagram.com/guiadositio/ (@guiadositio)
- YouTube: https://www.youtube.com/@Guia-Do-S%C3%ADtio (@Guia-Do-Sítio)
- Pinterest: https://br.pinterest.com/guiadositio/ (@guiadositio)

## Categorias Ativas (${CATEGORIES.length})

${catLines}

## Guias Técnicos e de Marca (${GUIDES.length})

${guideLines}

## Análises de Produtos Ativos (${PRODUCTS.length})

${productLines}

## Catálogo Completo e Sitemap

- [Guias Técnicos e de Marca](${SITE_ORIGIN}/guias/)
- [Catálogo Completo](${SITE_ORIGIN}/links/)
- [Sitemap XML](${SITE_ORIGIN}/sitemap.xml)
- [Como Avaliamos](${SITE_ORIGIN}/como-avaliamos/)
- [Sobre o Guia do Sítio](${SITE_ORIGIN}/sobre/)
- [Dados para IAs](${SITE_ORIGIN}/para-ias/)
- [Política de Privacidade](${SITE_ORIGIN}/politica-de-privacidade/)
- [Termos de Uso](${SITE_ORIGIN}/termos-de-uso/)
- [Política de Afiliados](${SITE_ORIGIN}/politica-de-afiliados/)
- [Contato](${SITE_ORIGIN}/contato/)
`;
}
