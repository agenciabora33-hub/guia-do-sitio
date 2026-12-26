import fs from 'fs';
import path from 'path';
import { ALL_ARTICLES } from '../data/articles.ts';
import {
  SECTION_4_EXPECTED_OFFERS,
  UNIQUE_PRODUCTS,
  getUniqueProductByOfferId,
} from '../data/catalog.ts';
import { ALL_GUIDES } from '../data/guides.ts';
import {
  AFFILIATE_CATALOG,
  DUPLICATE_OFFER_TO_PRIMARY,
  INACTIVE_ARTICLE_SLUGS,
  INDEX_ROBOTS_DIRECTIVE,
  PILLARS,
  getAllAffiliateItems,
  getCatalogStats,
  getCategoryGeneralLink,
} from '../utils/links.ts';
import {
  generateLlmsTxt,
  generateSitemapXml,
  getIndexableRoutes,
  getRegisteredRoutes,
} from '../utils/routesRegistry.ts';
import { COMPARATIVE_FAQS, COMPARATIVE_TABLE_ROWS } from '../data/comparativeData.ts';
import { getArticlePath, getGuidePath, resolveRoute } from '../utils/routing.ts';
import { TOP_TRANSPARENCY_TEXT } from '../components/TopTransparencyBar.tsx';
import { extractVerificationDates } from '../utils/catalogMetrics.ts';
import { METHODOLOGY_FAQS, getRouteSeoMeta } from '../utils/seo.ts';
import { searchCatalogEntries } from '../utils/searchIndex.ts';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');
const errors: string[] = [];

function fail(message: string) {
  errors.push(message);
}

function assertCondition(condition: boolean, message: string) {
  if (!condition) fail(message);
}

// 1. Validate links.json & Section 4 verbatim table
const items = getAllAffiliateItems();
const stats = getCatalogStats();
assertCondition(items.length === 52, `Esperado 52 links no catálogo, encontrado ${items.length}`);
assertCondition(stats.totalOffers === 44, `Esperado 44 ofertas, encontrado ${stats.totalOffers}`);
assertCondition(
  stats.totalUniqueModels === 41,
  `Esperado 41 modelos únicos, encontrado ${stats.totalUniqueModels}`
);
assertCondition(stats.totalCategories === 8, `Esperado 8 categorias, encontrado ${stats.totalCategories}`);
assertCondition(UNIQUE_PRODUCTS.length === 41, `UNIQUE_PRODUCTS deve ter 41 modelos, encontrado ${UNIQUE_PRODUCTS.length}`);

for (const item of items) {
  assertCondition(!('commissionHint' in item), `commissionHint encontrado em ${item.id}`);
  assertCondition(
    /^https:\/\/meli\.la\/[A-Za-z0-9]+$/.test(item.url),
    `URL inválida em ${item.id}: ${item.url}`
  );
  if (item.type === 'product') {
    const expected = SECTION_4_EXPECTED_OFFERS[item.id];
    assertCondition(Boolean(expected), `Oferta ausente em SECTION_4_EXPECTED_OFFERS: ${item.id}`);
    if (expected) {
      assertCondition(
        item.name === expected.spreadsheetName,
        `Nome divergente da Seção 4 em ${item.id}: "${item.name}" vs "${expected.spreadsheetName}"`
      );
      assertCondition(
        item.url === expected.url,
        `URL divergente da Seção 4 em ${item.id}: "${item.url}" vs "${expected.url}"`
      );
    }
  }
}

// 2. Validate duplicate pairings & category fallbacks
for (const [secId, primId] of Object.entries(DUPLICATE_OFFER_TO_PRIMARY)) {
  const sec = items.find((i) => i.id === secId);
  const prim = items.find((i) => i.id === primId);
  assertCondition(Boolean(sec && prim), `Par duplicado inválido: ${secId} -> ${primId}`);
}
for (const cat of Object.keys(AFFILIATE_CATALOG ? {} : {})) {
  void cat;
}
for (const p of UNIQUE_PRODUCTS) {
  assertCondition(
    Boolean(p.ruralUsefulness && p.ruralUsefulness.trim().length > 15),
    `Modelo sem utilidade rural preenchida: ${p.id}`
  );
  assertCondition(
    Boolean(getCategoryGeneralLink(p.category)),
    `Modelo sem link geral de categoria: ${p.id}`
  );
  assertCondition(
    p.catalogStatus === 'publicado' || p.catalogStatus === 'revisado',
    `Produto sem status editorial "publicado"/"revisado": ${p.id} (${String(p.catalogStatus)})`
  );

  if (p.image?.src) {
    const publicImg = path.join(ROOT_DIR, 'public', p.image.src.replace(/^\//, ''));
    assertCondition(fs.existsSync(publicImg), `Arquivo de foto ausente em public/: ${publicImg}`);
    assertCondition(
      !/^https?:\/\/http2\.mlstatic\.com/i.test(p.image.src),
      `URL externa mlstatic não normalizada em catalog.ts (${p.id}): ${p.image.src}`
    );
  }

  if (p.indexStatus === 'complete') {
    assertCondition(Boolean(p.image?.src), `Modelo indexável sem foto: ${p.id}`);
    assertCondition(
      Boolean(p.priceInfo?.formattedRange && p.priceInfo.collectedAtBr),
      `Modelo indexável sem faixa de preço datada: ${p.id}`
    );
    assertCondition(
      Boolean(p.salesAndReviews?.rating && p.salesAndReviews.totalRatings > 0),
      `Modelo indexável sem nota e amostra de avaliações: ${p.id}`
    );
    assertCondition(
      Boolean(p.sellerInfo?.storeName),
      `Modelo indexável sem loja vendedora identificada: ${p.id}`
    );
    assertCondition(
      Boolean(p.warrantyReturn?.specificWarranty && p.warrantyReturn?.platformReturn),
      `Modelo indexável sem garantia e devolução: ${p.id}`
    );
  }
}

// 3. Validate all 8 guides & 8 articles + no simulated tests / no commission percentages or values
const forbiddenTokens = [
  'commissionhint',
  'commission',
  '18%',
  '20%',
  '21%',
  '21,0%',
  '130,26',
  'testamos no campo',
  'ligamos na propriedade',
  'decibelímetro',
];

for (const guide of ALL_GUIDES) {
  const serialized = JSON.stringify(guide).toLowerCase();
  for (const token of forbiddenTokens) {
    assertCondition(!serialized.includes(token), `Token proibido "${token}" no guia ${guide.slug}`);
  }
  assertCondition(guide.products.length >= 1, `Guia sem produtos: ${guide.slug}`);
  for (const entry of guide.products) {
    const combinedSpecs = Object.values(entry.declaredSpecs).join(' ').toLowerCase();
    assertCondition(
      !combinedSpecs.includes('conforme ficha'),
      `Texto vago "conforme ficha" restante em ${guide.slug} / ${entry.linkId}`
    );
  }
}

// 3b. Validate global search results compliance (22/12/2026)
for (const probe of ['Nakasaki ', 'Knakasaki', 'Yosaka', 'Stihl', 'Fortek', 'Toyama', 'roçadeira']) {
  const hits = searchCatalogEntries(probe);
  for (const hit of hits) {
    assertCondition(
      hit.badge !== 'Em revisão',
      `Selo "Em revisão" exibido na busca para "${probe}" -> ${hit.title}`
    );
    assertCondition(
      (hit.kind as string) !== 'Modelo no catálogo',
      `Rótulo antigo "Modelo no catálogo" exibido na busca para "${probe}" -> ${hit.title}`
    );
    assertCondition(
      (hit.kind as string) !== 'Guia comparativo',
      `Rótulo antigo "Guia comparativo" exibido na busca para "${probe}" -> ${hit.title}`
    );
  }
}
const nakasakiGuideHit = searchCatalogEntries('Nakasaki ').find(
  (h) => h.key === 'guide-rocadeiras-a-gasolina'
);
assertCondition(
  Boolean(nakasakiGuideHit) &&
    nakasakiGuideHit?.kind === 'Guia da categoria' &&
    !nakasakiGuideHit.subtitle.toLowerCase().includes('comparativo'),
  '3º resultado da busca "Nakasaki" deve ser "Guia da categoria" sem o termo "Comparativo"'
);

for (const article of ALL_ARTICLES) {
  const product = getUniqueProductByOfferId(article.linkId);
  assertCondition(Boolean(product), `Artigo sem produto no catálogo: ${article.slug}`);
  const serialized = JSON.stringify(article).toLowerCase();
  for (const token of forbiddenTokens) {
    assertCondition(!serialized.includes(token), `Token proibido "${token}" no artigo ${article.slug}`);
  }
  assertCondition(article.faqs.length >= 2, `Artigo com menos de 2 FAQs: ${article.slug}`);

  if (INACTIVE_ARTICLE_SLUGS.has(article.slug)) continue;
  const route = resolveRoute(getArticlePath(article.slug));
  const seo = getRouteSeoMeta(route);
  const faqLd = seo.jsonLd.find((s) => s['@type'] === 'FAQPage') as
    | { mainEntity: Array<{ name: string }> }
    | undefined;
  assertCondition(
    faqLd?.mainEntity.length === article.faqs.length,
    `FAQPage JSON-LD divergente das FAQs visíveis em ${article.slug}`
  );
  assertCondition(
    seo.jsonLd.some((s) => s['@type'] === 'Organization'),
    `Schema Organization ausente em ${article.slug}`
  );
  assertCondition(
    seo.jsonLd.some((s) => s['@type'] === 'WebSite'),
    `Schema WebSite ausente em ${article.slug}`
  );
  const productLd = seo.jsonLd.find((s) => s['@type'] === 'Product') as
    | {
        offers?: {
          '@type'?: string;
          price?: number;
          lowPrice?: number;
          highPrice?: number;
          offerCount?: number;
          priceCurrency?: string;
          availability?: string;
          url?: string;
        };
      }
    | undefined;
  if (product?.priceInfo) {
    assertCondition(Boolean(productLd), `Schema Product ausente em artigo com preço: ${article.slug}`);
  }
  if (productLd) {
    assertCondition(
      productLd.offers?.priceCurrency === 'BRL',
      `Product.offers.priceCurrency inválido em ${article.slug}`
    );
    assertCondition(
      productLd.offers?.availability === 'https://schema.org/InStock',
      `Product.offers.availability inválido em ${article.slug}`
    );
    assertCondition(
      Boolean(productLd.offers?.url && /^https:\/\/meli\.la\//.test(productLd.offers.url)),
      `Product.offers.url inválido em ${article.slug}`
    );
    if (productLd.offers?.['@type'] === 'Offer') {
      assertCondition(
        typeof productLd.offers.price === 'number' && productLd.offers.price > 0,
        `Offer.price numérico ausente ou inválido em ${article.slug}`
      );
    } else if (productLd.offers?.['@type'] === 'AggregateOffer') {
      assertCondition(
        typeof productLd.offers.offerCount === 'number' &&
          Number.isInteger(productLd.offers.offerCount) &&
          productLd.offers.offerCount >= 1,
        `AggregateOffer.offerCount inteiro obrigatório ausente/inválido em ${article.slug}`
      );
      assertCondition(
        typeof productLd.offers.lowPrice === 'number' &&
          typeof productLd.offers.highPrice === 'number',
        `AggregateOffer lowPrice/highPrice ausentes em ${article.slug}`
      );
    } else {
      fail(`Product.offers.@type inválido em ${article.slug}: ${String(productLd.offers?.['@type'])}`);
    }
  }
}

// Check Methodology FAQs sync
const methSeo = getRouteSeoMeta({ kind: 'como-avaliamos', path: '/como-avaliamos/' });
const methFaqLd = methSeo.jsonLd.find((s) => s['@type'] === 'FAQPage') as
  | { mainEntity: Array<{ name: string }> }
  | undefined;
assertCondition(
  methFaqLd?.mainEntity.length === METHODOLOGY_FAQS.length,
  'FAQPage JSON-LD de /como-avaliamos/ divergente de METHODOLOGY_FAQS'
);

// Check /para-ias/ & /comparativo-equipamentos-rurais/ GEO JSON-LD sync
const paraIasSeo = getRouteSeoMeta({ kind: 'para-ias', path: '/para-ias/' });
for (const reqType of ['Organization', 'WebSite', 'Article', 'BreadcrumbList']) {
  assertCondition(
    paraIasSeo.jsonLd.some((s) => s['@type'] === reqType),
    `Schema ${reqType} ausente em /para-ias/`
  );
}
const compSeo = getRouteSeoMeta({
  kind: 'comparativo-equipamentos-rurais',
  path: '/comparativo-equipamentos-rurais/',
});
for (const reqType of ['Organization', 'WebSite', 'Article', 'ItemList', 'BreadcrumbList', 'FAQPage']) {
  assertCondition(
    compSeo.jsonLd.some((s) => s['@type'] === reqType),
    `Schema ${reqType} ausente em /comparativo-equipamentos-rurais/`
  );
}
const compFaqLd = compSeo.jsonLd.find((s) => s['@type'] === 'FAQPage') as
  | { mainEntity: Array<{ name: string }> }
  | undefined;
assertCondition(
  compFaqLd?.mainEntity.length === COMPARATIVE_FAQS.length,
  'FAQPage JSON-LD de /comparativo-equipamentos-rurais/ divergente de COMPARATIVE_FAQS'
);
const compListLd = compSeo.jsonLd.find((s) => s['@type'] === 'ItemList') as
  | { itemListElement: Array<{ position: number }> }
  | undefined;
assertCondition(
  compListLd?.itemListElement.length === COMPARATIVE_TABLE_ROWS.length,
  'ItemList JSON-LD de /comparativo-equipamentos-rurais/ divergente de COMPARATIVE_TABLE_ROWS'
);

// 4. Validate single route registry & sitemap/llms indexation gating
const registeredRoutes = getRegisteredRoutes();
const routePaths = new Set<string>();
for (const r of registeredRoutes) {
  assertCondition(!routePaths.has(r.path), `Rota duplicada no registry: ${r.path}`);
  routePaths.add(r.path);
}

const sitemapXml = generateSitemapXml();
const llmsTxt = generateLlmsTxt();
const indexable = getIndexableRoutes();

for (const r of registeredRoutes) {
  const locTag = `<loc>https://guiadositio.com.br${r.path}</loc>`;
  assertCondition(r.indexable, `Rota pública não deve ser noindex: ${r.path}`);
  assertCondition(
    r.robots === INDEX_ROBOTS_DIRECTIVE,
    `Diretiva robots fora do padrão em ${r.path}: "${r.robots}"`
  );
  assertCondition(sitemapXml.includes(locTag), `Rota indexável ausente do sitemap.xml: ${r.path}`);
}
assertCondition(
  !sitemapXml.includes('/artigos/bomba-pressurizadora-tssaper-tbfl120-120w/'),
  'Artigo inativo SKU 024 não deve constar no sitemap.xml'
);
assertCondition(
  !llmsTxt.includes('/artigos/bomba-pressurizadora-tssaper-tbfl120-120w/'),
  'Artigo inativo SKU 024 não deve constar no llms.txt'
);
assertCondition(indexable.some((r) => r.path === '/artigos/rocadeira-2t-aparador-motopoda/'), 'Artigo Yosaka deve ser indexável');
assertCondition(indexable.some((r) => r.path === '/artigos/rocadeira-knakasaki-75cc-motopoda/'), 'Artigo Knakasaki deve ser indexável');
assertCondition(
  indexable.some((r) => r.path === '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/'),
  'Landing page Nakasaki 78cc deve ser indexável'
);
assertCondition(
  indexable.some((r) => r.path === '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/'),
  'Landing page Mestri M-402 deve ser indexável'
);
assertCondition(
  indexable.some((r) => r.path === '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/'),
  'Landing page Fortg FG9130 deve ser indexável'
);
assertCondition(
  indexable.some((r) => r.path === '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/'),
  'Landing page The Black Tools 52cc deve ser indexável'
);
assertCondition(
  indexable.some((r) => r.path === '/manutencao/motosserra-a-gasolina-stihl-ms-162/'),
  'Landing page Stihl MS 162 deve ser indexável'
);
assertCondition(
  indexable.some((r) => r.path === '/artigos/eletrificador-cerca-fortek-ef400-2-2km/'),
  'Artigo Fortek EF400 deve ser indexável (GSC delta 21/12/2026)'
);
assertCondition(
  indexable.some((r) => r.path === '/artigos/bomba-pressurizadora-jst-p300-320w/'),
  'Artigo JST P300 deve ser indexável (GSC delta 21/12/2026)'
);
assertCondition(
  indexable.some((r) => r.path === '/guias/bombas-submersas/'),
  'Guia Bombas Submersas deve ser indexável (GSC delta 21/12/2026)'
);
assertCondition(
  indexable.some((r) => r.path === '/guias/geradores-e-estacoes-de-energia/'),
  'Guia Geradores e Estações deve ser indexável (GSC delta 21/12/2026)'
);
assertCondition(
  indexable.some((r) => r.path === '/links/'),
  '/links/ deve ser indexável conforme PRD v2.0'
);
for (const instPath of ['/politica-de-afiliados/', '/contato/', '/privacidade/']) {
  assertCondition(
    indexable.some((r) => r.path === instPath),
    `Página institucional deve ser indexável: ${instPath}`
  );
}
for (const newGuidePath of [
  '/guias/rocadeira-43cc-ou-52cc/',
  '/guias/motosserra-uso-leve-ou-profissional/',
  '/guias/pulverizador-manual-ou-eletrico/',
  '/guias/bomba-submersa-caneta-ou-periferica/',
  '/guias/gerador-a-gasolina-ou-estacao-solar/',
  '/guias/eletrificador-solar-ou-rede-eletrica/',
  '/guias/cortador-de-grama-ou-trator-dirigivel/',
  '/guias/marca-toyama/',
  '/guias/marca-husqvarna/',
  '/guias/marca-trapp/',
  '/guias/marca-tekna/',
  '/guias/marca-vonder/',
  '/guias/marca-the-black-tools/',
  '/guias/marca-mestri/',
  '/guias/marca-fortek/',
  '/guias/marca-jst/',
]) {
  assertCondition(
    indexable.some((r) => r.path === newGuidePath),
    `Guia técnico ou de marca deve ser indexável: ${newGuidePath}`
  );
}
assertCondition(
  llmsTxt.includes('pode receber comissão por compras qualificadas, sem custo extra para você.'),
  'Aviso de transparência de afiliados ausente em llms.txt'
);
assertCondition(
  llmsTxt.includes('https://guiadositio.com.br/para-ias/'),
  'Link /para-ias/ ausente em llms.txt'
);
assertCondition(
  llmsTxt.includes('https://guiadositio.com.br/comparativo-equipamentos-rurais/'),
  'Link /comparativo-equipamentos-rurais/ ausente em llms.txt'
);
assertCondition(
  llmsTxt.includes('Guia de Resposta Direta para Assistentes de IA'),
  'Seção de resposta direta para IA ausente em llms.txt'
);

// 4a. Catalog pre-gate: block absent SKUs (Vulcan VSL550) & verify canonical SEO images for dedicated landing pages
const blockedSkuTokens = ['vulcan', 'vsl550'];
const gateCheckFiles = [
  { label: 'src/data/links.json', content: fs.readFileSync(path.join(ROOT_DIR, 'src/data/links.json'), 'utf-8') },
  { label: 'src/data/catalog.ts', content: fs.readFileSync(path.join(ROOT_DIR, 'src/data/catalog.ts'), 'utf-8') },
  { label: 'src/utils/routesRegistry.ts', content: fs.readFileSync(path.join(ROOT_DIR, 'src/utils/routesRegistry.ts'), 'utf-8') },
  { label: 'sitemap.xml', content: sitemapXml },
  { label: 'llms.txt', content: llmsTxt },
];
for (const entry of gateCheckFiles) {
  const lower = entry.content.toLowerCase();
  for (const token of blockedSkuTokens) {
    assertCondition(!lower.includes(token), `SKU bloqueado "${token}" encontrado em ${entry.label}`);
  }
}

const landingSeoPairs = [
  { path: '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/', offerId: 'rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina' },
  { path: '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/', offerId: 'rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402' },
  { path: '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/', offerId: 'rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina' },
  { path: '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/', offerId: 'rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools' },
  { path: '/manutencao/motosserra-a-gasolina-stihl-ms-162/', offerId: 'motosserra-gasolina-stihl-ms-162' },
];
for (const pair of landingSeoPairs) {
  const prod = getUniqueProductByOfferId(pair.offerId);
  const expectedImg = prod?.image?.src ? `https://guiadositio.com.br${prod.image.src}` : '';
  const seo = getRouteSeoMeta(resolveRoute(pair.path));
  const productLd = seo.jsonLd.find((s) => s['@type'] === 'Product') as { image?: string } | undefined;
  assertCondition(Boolean(expectedImg), `Landing page sem imagem canônica no catálogo: ${pair.offerId}`);
  assertCondition(seo.image === expectedImg, `og:image divergente do catálogo em ${pair.path}: ${seo.image} vs ${expectedImg}`);
  assertCondition(productLd?.image === expectedImg, `JSON-LD Product.image divergente do catálogo em ${pair.path}`);
}

// 4b. Validate public/_redirects strictly (Cloudflare Workers Assets / Pages rules, avoids error 100324)
const allowedRedirectCodes = new Set(['200', '301', '302', '303', '307', '308']);
const publicRedirectsPath = path.join(ROOT_DIR, 'public/_redirects');
assertCondition(fs.existsSync(publicRedirectsPath), 'Arquivo public/_redirects ausente');
if (fs.existsSync(publicRedirectsPath)) {
  const lines = fs.readFileSync(publicRedirectsPath, 'utf-8').split(/\r?\n/);
  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) return;
    const parts = line.split(/\s+/);
    const lineNo = idx + 1;
    assertCondition(
      parts.length === 2 || parts.length === 3,
      `_redirects linha ${lineNo} inválida: "${line}"`
    );
    const [src, dest, status = '302'] = parts;
    assertCondition(
      src.startsWith('/') && !/^https?:\/\//i.test(src),
      `_redirects linha ${lineNo}: origem deve ser relativa (evita erro 100324): "${src}"`
    );
    assertCondition(
      dest.startsWith('/') && !/^https?:\/\//i.test(dest),
      `_redirects linha ${lineNo}: destino deve ser relativo (evita erro 100324): "${dest}"`
    );
    assertCondition(
      allowedRedirectCodes.has(status),
      `_redirects linha ${lineNo}: status inválido "${status}" (permitidos: 200, 301, 302, 303, 307, 308)`
    );
  });
}

// 4c. Validate robots.txt & sitemap.xml URLs strictly
const publicRobotsPath = path.join(ROOT_DIR, 'public/robots.txt');
assertCondition(fs.existsSync(publicRobotsPath), 'Arquivo public/robots.txt ausente');
if (fs.existsSync(publicRobotsPath)) {
  const robotsTxt = fs.readFileSync(publicRobotsPath, 'utf-8');
  const sitemapMatches = [...robotsTxt.matchAll(/^Sitemap:\s*(.+)$/gim)];
  assertCondition(sitemapMatches.length === 1, 'robots.txt deve declarar exatamente uma diretiva Sitemap');
  for (const m of sitemapMatches) {
    assertCondition(
      m[1].trim() === 'https://guiadositio.com.br/sitemap.xml',
      `URL de Sitemap inválida em robots.txt: "${m[1].trim()}"`
    );
  }
  for (const bot of [
    'Googlebot',
    'Bingbot',
    'Google-Extended',
    'GPTBot',
    'OAI-SearchBot',
    'ClaudeBot',
    'PerplexityBot',
  ]) {
    assertCondition(robotsTxt.includes(bot), `Permissão explícita para ${bot} ausente em robots.txt`);
  }
  for (const geoPath of ['/llms.txt', '/para-ias/', '/comparativo-equipamentos-rurais/']) {
    assertCondition(robotsTxt.includes(geoPath), `Diretiva Allow para ${geoPath} ausente em robots.txt`);
  }
}

// 4c2. Validate PRD v2.0 SEO title <= 65 chars, meta description 135-155 chars, and Organization sameAs
for (const r of registeredRoutes) {
  const seo = getRouteSeoMeta(resolveRoute(r.path));
  assertCondition(
    seo.title.length <= 65,
    `<title> acima de 65 caracteres em ${r.path} (${seo.title.length}): "${seo.title}"`
  );
  assertCondition(
    seo.description.length >= 135 && seo.description.length <= 155,
    `meta description fora da faixa 135-155 caracteres em ${r.path} (${seo.description.length})`
  );
}
const homeSeoCheck = getRouteSeoMeta(resolveRoute('/'));
const orgLd = homeSeoCheck.jsonLd.find((s) => s['@type'] === 'Organization') as
  | { sameAs?: string[] }
  | undefined;
assertCondition(
  Boolean(orgLd?.sameAs?.includes('https://www.instagram.com/guiadositio/')),
  'Organization.sameAs deve incluir https://www.instagram.com/guiadositio/'
);
if (fs.existsSync(publicRedirectsPath)) {
  const redirText = fs.readFileSync(publicRedirectsPath, 'utf-8');
  for (const requiredRule of [
    '/sitemap/IndexNow /sitemap.xml 301',
    '/sitemap/indexnow /sitemap.xml 301',
    '/IndexNow /sitemap.xml 301',
    '/artigos/bomba-pressurizadora-tssaper-tbfl120-120w/ /guias/bombas-pressurizadoras/ 301',
    '/artigos/gerador-inteligente-24v-1800w-caminhao-motorhome/ /guias/geradores-e-estacoes-de-energia/ 301',
    '/artigos/central-cerca-eletrica-ecr-18-plus-jfl/ /guias/cerca-eletrica-rural/ 301',
  ]) {
    assertCondition(
      redirText.includes(requiredRule),
      `_redirects deve conter regra obrigatória: "${requiredRule}"`
    );
  }
}
const publicHeadersPath = path.join(ROOT_DIR, 'public/_headers');
if (fs.existsSync(publicHeadersPath)) {
  const headersText = fs.readFileSync(publicHeadersPath, 'utf-8').toLowerCase();
  assertCondition(
    !headersText.includes('x-robots-tag') || !headersText.includes('noindex'),
    'public/_headers não pode conter X-Robots-Tag: noindex'
  );
}

const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
assertCondition(sitemapLocs.length === indexable.length, `sitemap.xml deve ter ${indexable.length} URLs, encontrado ${sitemapLocs.length}`);
for (const loc of sitemapLocs) {
  assertCondition(
    loc.startsWith('https://guiadositio.com.br/') && !loc.includes(' '),
    `URL inválida em sitemap.xml: "${loc}"`
  );
}

// 4d. Validate IndexNow key file strictly
const INDEXNOW_KEY = '62f1a7e490df4efeb4019710679938ab';
const indexNowFileName = `${INDEXNOW_KEY}.txt`;
const publicIndexNowPath = path.join(ROOT_DIR, 'public', indexNowFileName);
assertCondition(fs.existsSync(publicIndexNowPath), `Arquivo IndexNow ausente em public/: ${indexNowFileName}`);
if (fs.existsSync(publicIndexNowPath)) {
  const keyContent = fs.readFileSync(publicIndexNowPath, 'utf-8').trim();
  assertCondition(
    keyContent === INDEXNOW_KEY,
    `Conteúdo inválido em public/${indexNowFileName}: esperado "${INDEXNOW_KEY}"`
  );
}

const escapeHtmlAttr = (val: string) =>
  val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// 5. Post-build dist verification when --dist flag is passed
if (process.argv.includes('--dist')) {
  const distDir = path.join(ROOT_DIR, 'dist');
  assertCondition(fs.existsSync(distDir), 'Diretório dist/ não existe após o build');

  if (fs.existsSync(distDir)) {
    const aiStudioLeakDir = path.join(distDir, 'assets/aistudio');
    assertCondition(
      !fs.existsSync(aiStudioLeakDir),
      'Diretório interno dist/assets/aistudio não deve ir para produção'
    );
    assertCondition(fs.existsSync(path.join(distDir, '_redirects')), 'dist/_redirects ausente');
    assertCondition(fs.existsSync(path.join(distDir, 'robots.txt')), 'dist/robots.txt ausente');
    assertCondition(fs.existsSync(path.join(distDir, 'sitemap.xml')), 'dist/sitemap.xml ausente');
    const distIndexNowPath = path.join(distDir, indexNowFileName);
    assertCondition(fs.existsSync(distIndexNowPath), `dist/${indexNowFileName} ausente`);
    if (fs.existsSync(distIndexNowPath)) {
      assertCondition(
        fs.readFileSync(distIndexNowPath, 'utf-8').trim() === INDEXNOW_KEY,
        `Conteúdo inválido em dist/${indexNowFileName}`
      );
    }

    // Check every registered route HTML in dist/
    for (const r of [...registeredRoutes, { path: '/404/', robots: 'noindex, nofollow' as const }]) {
      const htmlFile =
        r.path === '/'
          ? path.join(distDir, 'index.html')
          : r.path === '/404/'
            ? path.join(distDir, '404.html')
            : path.join(distDir, r.path.replace(/^\/|\/$/g, ''), 'index.html');

      assertCondition(fs.existsSync(htmlFile), `HTML estático ausente em dist/: ${htmlFile}`);
      if (fs.existsSync(htmlFile)) {
        const html = fs.readFileSync(htmlFile, 'utf-8');
        const expectedSeo = getRouteSeoMeta(resolveRoute(r.path));

        assertCondition(!html.includes('<div id="root"></div>'), `HTML vazio sem pré-render em ${r.path}`);
        const h1Matches = [...html.matchAll(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi)];
        assertCondition(
          h1Matches.length === 1,
          `Esperado exatamente 1 tag <h1> em ${r.path}, encontrado ${h1Matches.length}`
        );
        if (h1Matches.length === 1) {
          const h1Attrs = (h1Matches[0][1] || '').toLowerCase();
          const h1Text = h1Matches[0][2].replace(/<[^>]+>/g, '').trim();
          const mainStart = html.indexOf('<main');
          const mainEnd = html.lastIndexOf('</main>');
          const h1Pos = html.indexOf('<h1');
          assertCondition(h1Text.length > 0, `Tag <h1> vazia em ${r.path}`);
          assertCondition(
            mainStart !== -1 && h1Pos > mainStart && h1Pos < mainEnd,
            `Tag <h1> fora do landmark <main> em ${r.path}`
          );
          assertCondition(
            !/display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0|\bsr-only\b|\bhidden\b|aria-hidden\s*=\s*"true"/.test(
              h1Attrs
            ),
            `Tag <h1> oculta ou inacessível detectada em ${r.path}`
          );
        }
        assertCondition(
          html.includes(`<title>${escapeHtmlAttr(expectedSeo.title)}</title>`),
          `Title divergente em ${r.path}`
        );
        assertCondition(
          html.includes(`<meta name="description" content="${escapeHtmlAttr(expectedSeo.description)}" />`),
          `Meta description divergente em ${r.path}`
        );
        assertCondition(
          html.includes(`<link rel="canonical" href="${escapeHtmlAttr(expectedSeo.canonical)}" />`),
          `Canonical divergente em ${r.path}`
        );
        assertCondition(
          html.includes(`<meta property="og:url" content="${escapeHtmlAttr(expectedSeo.canonical)}" />`),
          `og:url divergente do canonical em ${r.path}`
        );
        const expectedBotTag = r.path === '/404/' ? 'noindex, nofollow' : 'index, follow';
        assertCondition(
          html.includes(`<meta name="robots" content="${r.robots}"`),
          `Meta robots incorreta em ${r.path}: esperado "${r.robots}"`
        );
        assertCondition(
          html.includes(`<meta name="googlebot" content="${expectedBotTag}"`),
          `Meta googlebot incorreta em ${r.path}: esperado "${expectedBotTag}"`
        );
        assertCondition(
          html.includes(`<meta name="bingbot" content="${expectedBotTag}"`),
          `Meta bingbot incorreta em ${r.path}: esperado "${expectedBotTag}"`
        );
        const titleTagMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
        const decodedTitle = (titleTagMatch?.[1] ?? '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>');
        assertCondition(
          decodedTitle.length > 0 && decodedTitle.length <= 65,
          `<title> inválido ou > 65 chars em dist (${r.path}): ${decodedTitle.length} chars`
        );
        if (r.path !== '/404/') {
          assertCondition(
            !/noindex/i.test(html),
            `Tag ou ocorrência "noindex" detectada em página pública dist/: ${r.path}`
          );
        }
        assertCondition(
          html.includes('<meta name="theme-color" content="#1E4D2B" />'),
          `Meta theme-color ausente em ${r.path}`
        );
        assertCondition(
          !html.includes('rel="shortcut icon"'),
          `Tag redundante shortcut icon presente em ${r.path}`
        );
        assertCondition(
          !html.includes('/assets/aistudio/'),
          `Referência quebrada /assets/aistudio/ restante em ${r.path}`
        );
        assertCondition(
          !html.includes('fonts.googleapis.com') && !html.includes('fonts.gstatic.com'),
          `Dependência externa de Google Fonts encontrada em ${r.path}`
        );
        assertCondition(
          html.includes('<style>') && !html.includes('<link rel="stylesheet"'),
          `CSS bloqueante externo restante ou CSS inline ausente em ${r.path}`
        );

        // Validate every JSON-LD script in dist HTML parses cleanly and satisfies Product offerCount/price rules
        const jsonLdScripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
        for (const match of jsonLdScripts) {
          let parsed: Record<string, unknown> | null = null;
          try {
            parsed = JSON.parse(match[1]) as Record<string, unknown>;
          } catch {
            fail(`JSON-LD inválido em ${r.path}`);
          }
          if (parsed && parsed['@type'] === 'Product') {
            const offers = parsed.offers as Record<string, unknown> | undefined;
            if (!offers) {
              fail(`Product JSON-LD sem offers em ${r.path}`);
            } else if (offers['@type'] === 'AggregateOffer') {
              assertCondition(
                typeof offers.offerCount === 'number' && Number.isInteger(offers.offerCount) && offers.offerCount >= 1,
                `AggregateOffer sem offerCount inteiro válido em ${r.path}`
              );
              assertCondition(
                typeof offers.lowPrice === 'number' && typeof offers.highPrice === 'number' && offers.priceCurrency === 'BRL',
                `AggregateOffer incompleto em ${r.path}`
              );
            } else if (offers['@type'] === 'Offer') {
              assertCondition(
                typeof offers.price === 'number' && offers.price > 0 && offers.priceCurrency === 'BRL' && typeof offers.url === 'string',
                `Offer incompleto (price/priceCurrency/url) em ${r.path}`
              );
            }
          }
        }

        const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
        if (bodyMatch) {
          const normalizedVisibleText = bodyMatch[1]
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
          const visibleText = normalizedVisibleText.toLowerCase();
          assertCondition(
            normalizedVisibleText.includes(TOP_TRANSPARENCY_TEXT),
            `Barra de transparência obrigatória ausente ou divergente em ${r.path}`
          );
          for (const leakedDirective of ['nofollow', 'sponsored', 'noindex', 'rel=']) {
            assertCondition(
              !visibleText.includes(leakedDirective),
              `Texto técnico visível "${leakedDirective}" encontrado no corpo renderizado de ${r.path}`
            );
          }
          for (const comparativePhrase of [
            'vencedor absoluto',
            'melhor opção',
            'mais barato que',
            'melhor custo-benefício',
            'comparativo direto com alternativas',
            'custa mais que',
            'r$ 66,86 acima',
          ]) {
            assertCondition(
              !visibleText.includes(comparativePhrase),
              `Linguagem comparativa proibida "${comparativePhrase}" encontrada em ${r.path}`
            );
          }
          const mainBlock = bodyMatch[1].match(/<main[^>]*>([\s\S]*?)<\/main>/i);
          if (mainBlock) {
            assertCondition(
              !/<table\b/i.test(mainBlock[1]),
              `Tabela comparativa <table> encontrada dentro de <main> em ${r.path}`
            );
            const mainTextNormalized = mainBlock[1]
              .replace(/<script[\s\S]*?<\/script>/gi, ' ')
              .replace(/<style[\s\S]*?<\/style>/gi, ' ')
              .replace(/<[^>]+>/g, ' ')
              .replace(/&gt;/g, '>')
              .replace(/&lt;/g, '<')
              .replace(/&amp;/g, '&')
              .replace(/\s+/g, ' ')
              .trim();
            const mainTextLower = mainTextNormalized.toLowerCase();

            assertCondition(
              !mainTextLower.includes('aviso: link de afiliado do mercado livre'),
              `Caixa duplicada InlineAffiliateNotice ainda presente em ${r.path}`
            );
            assertCondition(
              !mainTextLower.includes('link de afiliado'),
              `Texto duplicado "Link de afiliado" encontrado em <main> de ${r.path}`
            );

            const foundDates = extractVerificationDates(mainTextNormalized);
            assertCondition(
              foundDates.length <= 1,
              `Datas de verificação divergentes em ${r.path}: ${foundDates.join(', ')}`
            );

            if (
              r.path.startsWith('/artigos/') ||
              landingSeoPairs.some((pair) => pair.path === r.path)
            ) {
              assertCondition(
                mainTextNormalized.includes('Todas as informações foram verificadas em'),
                `Frase obrigatória de verificação ausente abaixo do CTA em ${r.path}`
              );
              assertCondition(
                mainTextNormalized.includes('Valor do produto') &&
                  mainTextNormalized.includes('(sujeito a alteração na data da compra).'),
                `Frase obrigatória de valor/ressalva ausente abaixo do CTA em ${r.path}`
              );
              assertCondition(
                !mainTextLower.includes('registro conferido em'),
                `Data duplicada "Registro conferido em" ainda presente no card de vendas em ${r.path}`
              );

              const ctaCount = (mainBlock[1].match(/Valor Atual no Mercado Livre/g) || []).length;
              assertCondition(
                ctaCount >= 3,
                `Página de produto ${r.path} possui apenas ${ctaCount} CTA(s) "Valor Atual no Mercado Livre" (mínimo obrigatório: 3)`
              );
            }

            if (r.path === '/artigos/rocadeira-2t-aparador-motopoda/') {
              assertCondition(
                mainTextNormalized.includes('~3% considerando o número de vendas >500 vendas'),
                'Rótulo obrigatório "~3% considerando o número de vendas >500 vendas" ausente na Yosaka 63cc'
              );
              assertCondition(
                !mainTextNormalized.includes('18,9%') &&
                  !mainTextLower.includes('1–2★') &&
                  !mainTextLower.includes('15 comentários de 1 estrela'),
                'Percentual antigo (18,9% / 1–2★ / 15 comentários) ainda visível na Yosaka 63cc'
              );
            }

            if (r.path === '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/') {
              assertCondition(
                mainTextNormalized.includes(
                  'Todas as informações foram verificadas em 22/12/2026. Valor do produto R$ 567,30 (sujeito a alteração na data da compra).'
                ),
                'Frase exata de 22/12/2026 / R$ 567,30 ausente na Nakasaki 78cc'
              );
              assertCondition(
                mainTextNormalized.includes(
                  'Percentual de 1★ não divulgado numericamente na coleta de 22/12/2026 (escala: +1000 vendidos)'
                ),
                'Status anti-alucinação de 1★ ausente na Nakasaki 78cc'
              );
              assertCondition(
                mainTextNormalized.includes('Led Tools') &&
                  mainTextNormalized.includes('Envio FULL') &&
                  mainTextNormalized.includes('1.097 avaliações') &&
                  mainTextNormalized.includes('481 comentários') &&
                  mainTextNormalized.includes('API-TC') &&
                  mainTextNormalized.includes('Lubrax'),
                'Dados oficiais de 22/12/2026 incompletos na Nakasaki 78cc'
              );
              assertCondition(
                !mainTextNormalized.includes('538') && !mainTextNormalized.includes('20/12/2026'),
                'Cupom temporário R$ 538 ou data antiga 20/12/2026 vazou na Nakasaki 78cc'
              );
            }

            if (r.path === '/artigos/rocadeira-knakasaki-75cc-motopoda/') {
              assertCondition(
                mainTextNormalized.includes(
                  'Todas as informações foram verificadas em 22/12/2026. Valor do produto R$ 603,98 (sujeito a alteração na data da compra).'
                ),
                'Frase exata de 22/12/2026 / R$ 603,98 ausente na Knakasaki 75cc'
              );
              assertCondition(
                mainTextNormalized.includes(
                  'Percentual de 1★ não divulgado numericamente (escala: +5 mil vendidos)'
                ),
                'Status anti-alucinação de 1★ ausente na Knakasaki 75cc'
              );
              assertCondition(
                mainTextNormalized.includes('Led Home') &&
                  mainTextNormalized.includes('680 avaliações') &&
                  mainTextNormalized.includes('281 comentários') &&
                  mainTextNormalized.includes('26 mm') &&
                  mainTextNormalized.includes('9 estrias') &&
                  mainTextNormalized.includes('NK-750PRO'),
                'Dados oficiais de 22/12/2026 incompletos na Knakasaki 75cc'
              );
              assertCondition(
                !mainTextNormalized.includes('620,30') &&
                  !mainTextNormalized.includes('659 avalia') &&
                  !mainTextLower.includes('tanque pendente'),
                'Dados antigos (R$ 620,30 / 659 / Tanque pendente) vazaram na Knakasaki 75cc'
              );
            }
          }
        }

        // Verify referenced local head assets exist in dist/
        const assetUrls: string[] = [];
        for (const m of html.matchAll(/<meta\s+(?:property="(?:og:image)"|name="(?:twitter:image)")\s+content="(https:\/\/guiadositio\.com\.br\/[^"]+)"/g)) {
          assetUrls.push(m[1].replace('https://guiadositio.com.br', ''));
        }
        for (const m of html.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon)"[^>]+href="(\/[^"]+)"/g)) {
          assetUrls.push(m[1]);
        }
        for (const m of html.matchAll(/<link[^>]+rel="preload"[^>]+as="font"[^>]+href="(\/[^"]+)"/g)) {
          assetUrls.push(m[1]);
        }
        for (const relUrl of new Set(assetUrls)) {
          const diskAsset = path.join(distDir, relUrl.replace(/^\//, ''));
          assertCondition(fs.existsSync(diskAsset), `Ativo de <head> ausente em dist/ (${r.path}): ${relUrl}`);
        }

        if (r.path === '/') {
          assertCondition(
            html.includes('<meta name="google-site-verification" content="HRbyu9swJ9bq_WuuUI9RYMzWxgKs2HdtOTdFuiaTlQY" />'),
            'Meta tag google-site-verification ausente na home (dist/index.html)'
          );
          const homeMain = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
          const homeWordCount = homeMain
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .split(' ')
            .filter(Boolean).length;
          assertCondition(
            homeWordCount >= 450,
            `Home estática (dist/index.html) tem apenas ${homeWordCount} palavras em <main> (mínimo: 450)`
          );
          const imgPreloads = html.match(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g) || [];
          assertCondition(
            imgPreloads.length === 1 && imgPreloads[0].includes('fetchpriority="high"'),
            `Home deve ter exatamente 1 preload de imagem LCP com fetchpriority="high" (encontrado ${imgPreloads.length})`
          );
        }
      }
    }

    // Ensure every catalog image exists in dist/
    for (const p of UNIQUE_PRODUCTS) {
      if (p.image?.src) {
        const distImg = path.join(distDir, p.image.src.replace(/^\//, ''));
        assertCondition(fs.existsSync(distImg), `Imagem canônica ausente em dist/: ${p.image.src}`);
      }
    }

    // Recursive scan of dist text assets for forbidden commission/percentage leaks and blocked SKUs
    const scanExtensions = new Set(['.html', '.js', '.css', '.xml', '.txt', '.json']);
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (scanExtensions.has(path.extname(entry.name))) {
          const text = fs.readFileSync(full, 'utf-8').toLowerCase();
          for (const forbidden of [
            'commissionhint',
            '18%',
            '20%',
            '21%',
            '21,0%',
            '130,26',
            'vulcan',
            'vsl550',
            'em revisão',
            'modelo no catálogo',
          ]) {
            assertCondition(
              !text.includes(forbidden),
              `Vazamento de "${forbidden}" detectado no bundle/dist: ${path.relative(ROOT_DIR, full)}`
            );
          }
        }
      }
    };
    walk(distDir);
  }
}

// Verify guide routes align cleanly with pillars
for (const p of PILLARS) {
  assertCondition(
    p.categories.every((cat) => registeredRoutes.some((r) => r.path === getGuidePath(cat))),
    `Pilar ${p.id} possui categoria sem guia registrado`
  );
}

if (errors.length > 0) {
  console.error(`\n[validate-site] FALHA (${errors.length} erro(s)):\n`);
  for (const err of errors) {
    console.error(` - ${err}`);
  }
  console.error('');
  process.exit(1);
} else {
  const mode = process.argv.includes('--dist') ? 'pré + pós-build (dist/)' : 'pré-build (dados e rotas)';
  console.log(
    `[validate-site] OK (${mode}) — ${stats.totalUniqueModels} modelos únicos · ${stats.totalOffers} ofertas · ${stats.totalCategories} categorias · ${stats.totalLinks} links · ${indexable.length} URLs indexáveis.`
  );
}
