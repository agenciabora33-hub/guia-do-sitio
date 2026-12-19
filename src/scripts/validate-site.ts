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
import { getArticlePath, getGuidePath, resolveRoute } from '../utils/routing.ts';
import { METHODOLOGY_FAQS, getRouteSeoMeta } from '../utils/seo.ts';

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

  if (p.indexStatus === 'complete') {
    assertCondition(Boolean(p.image?.src), `Modelo indexável sem foto: ${p.id}`);
    if (p.image?.src) {
      const publicImg = path.join(ROOT_DIR, 'public', p.image.src.replace(/^\//, ''));
      assertCondition(fs.existsSync(publicImg), `Arquivo de foto ausente em public/: ${publicImg}`);
    }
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

// 3. Validate all 8 guides & 8 articles + no simulated tests / no commission leakage
const forbiddenTokens = [
  'commissionhint',
  'comissão',
  'commission',
  '18%',
  '20%',
  '21%',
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

for (const article of ALL_ARTICLES) {
  const product = getUniqueProductByOfferId(article.linkId);
  assertCondition(Boolean(product), `Artigo sem produto no catálogo: ${article.slug}`);
  const serialized = JSON.stringify(article).toLowerCase();
  for (const token of forbiddenTokens) {
    assertCondition(!serialized.includes(token), `Token proibido "${token}" no artigo ${article.slug}`);
  }
  assertCondition(article.faqs.length >= 2, `Artigo com menos de 2 FAQs: ${article.slug}`);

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
    !seo.jsonLd.some((s) => s['@type'] === 'Product'),
    `Schema Product proibido detectado em ${article.slug}`
  );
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
  if (r.indexable) {
    assertCondition(sitemapXml.includes(locTag), `Rota indexável ausente do sitemap.xml: ${r.path}`);
  } else {
    assertCondition(
      !sitemapXml.includes(locTag),
      `Rota noindex incluída indevidamente no sitemap.xml: ${r.path}`
    );
    assertCondition(
      !llmsTxt.includes(`https://guiadositio.com.br${r.path}`),
      `Rota noindex incluída indevidamente no llms.txt: ${r.path}`
    );
  }
}
assertCondition(indexable.some((r) => r.path === '/artigos/rocadeira-2t-aparador-motopoda/'), 'Artigo Yosaka deve ser indexável');
assertCondition(!llmsTxt.toLowerCase().includes('comissão'), 'Palavra "comissão" encontrada em llms.txt');

// 5. Post-build dist verification when --dist flag is passed
if (process.argv.includes('--dist')) {
  const distDir = path.join(ROOT_DIR, 'dist');
  assertCondition(fs.existsSync(distDir), 'Diretório dist/ não existe após o build');

  if (fs.existsSync(distDir)) {
    const pasteLeakDir = path.join(distDir, 'assets/aistudio');
    if (fs.existsSync(pasteLeakDir)) {
      for (const f of fs.readdirSync(pasteLeakDir)) {
        assertCondition(!f.startsWith('Paste_'), `Arquivo Paste vazou para dist/: ${f}`);
      }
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
        assertCondition(!html.includes('<div id="root"></div>'), `HTML vazio sem pré-render em ${r.path}`);
        assertCondition(html.includes('<h1'), `Sem H1 estático sem JS em ${r.path}`);
        assertCondition(
          html.includes(`<meta name="robots" content="${r.robots}"`),
          `Meta robots incorreta em ${r.path}: esperado "${r.robots}"`
        );
        assertCondition(
          !html.includes('fonts.googleapis.com') && !html.includes('fonts.gstatic.com'),
          `Dependência externa de Google Fonts encontrada em ${r.path}`
        );
        assertCondition(
          html.includes('<style>') && !html.includes('<link rel="stylesheet"'),
          `CSS bloqueante externo restante ou CSS inline ausente em ${r.path}`
        );
        if (r.path === '/') {
          const imgPreloads = html.match(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g) || [];
          assertCondition(
            imgPreloads.length === 1 && imgPreloads[0].includes('fetchpriority="high"'),
            `Home deve ter exatamente 1 preload de imagem LCP com fetchpriority="high" (encontrado ${imgPreloads.length})`
          );
        }
      }
    }

    // Recursive scan of dist text assets for forbidden commission/percentage leaks
    const scanExtensions = new Set(['.html', '.js', '.css', '.xml', '.txt', '.json']);
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (scanExtensions.has(path.extname(entry.name))) {
          const text = fs.readFileSync(full, 'utf-8').toLowerCase();
          for (const forbidden of ['comissão', 'commissionhint', '18%', '20%', '21%']) {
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
