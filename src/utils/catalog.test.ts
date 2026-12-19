import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AFFILIATE_CATALOG,
  AFFILIATE_LINK_ATTRS,
  CATEGORY_LABELS,
  DUPLICATE_OFFER_TO_PRIMARY,
  PILLARS,
  filterAffiliateItems,
  formatIsoToBrazilianDate,
  getAllAffiliateItems,
  getCatalogStats,
  getCategoryGeneralLink,
  getPillarStats,
  type CategoryId,
} from './links.ts';
import { ALL_ARTICLES, getArticleByLinkId } from '../data/articles.ts';
import {
  SECTION_4_EXPECTED_OFFERS,
  UNIQUE_PRODUCTS,
  getUniqueProductByOfferId,
} from '../data/catalog.ts';
import { ALL_GUIDES, GUIDES_BY_CATEGORY } from '../data/guides.ts';
import {
  generateLlmsTxt,
  generateSitemapXml,
  getIndexableRoutes,
  getRegisteredRoutes,
} from './routesRegistry.ts';
import {
  buildCanonicalUrl,
  getArticlePath,
  getGuidePath,
  normalizePath,
  resolveRoute,
} from './routing.ts';
import { METHODOLOGY_FAQS, getRouteSeoMeta } from './seo.ts';

test('links.json contains 52 items (44 offers = 41 unique models + 8 categories) with clean URLs and zero commissionHint', () => {
  const items = getAllAffiliateItems();
  const stats = getCatalogStats();
  assert.equal(items.length, 52);
  assert.equal(stats.totalLinks, 52);
  assert.equal(stats.totalOffers, 44);
  assert.equal(stats.totalUniqueModels, 41);
  assert.equal(stats.totalCategories, 8);
  assert.equal(stats.totalPillars, 4);
  assert.equal(UNIQUE_PRODUCTS.length, 41);
  assert.equal(Object.keys(DUPLICATE_OFFER_TO_PRIMARY).length, 3);

  const pillarSum = PILLARS.reduce((sum, p) => sum + getPillarStats(p.id).totalCount, 0);
  assert.equal(pillarSum, stats.totalLinks);

  assert.equal(AFFILIATE_CATALOG.affiliateProgram, 'Mercado Livre');
  assert.equal(AFFILIATE_CATALOG.relAttribute, 'nofollow sponsored');
  assert.ok(AFFILIATE_LINK_ATTRS.rel.includes('nofollow sponsored'));
  assert.equal(AFFILIATE_LINK_ATTRS.target, '_blank');

  const ids = new Set<string>();
  for (const item of items) {
    assert.ok(!ids.has(item.id), `Duplicate id: ${item.id}`);
    ids.add(item.id);
    assert.ok(!('commissionHint' in item), `commissionHint must be removed from ${item.id}`);
    assert.match(
      item.url,
      /^https:\/\/meli\.la\/[A-Za-z0-9]+$/,
      `Invalid URL on ${item.id}: ${item.url}`
    );
    if (item.type === 'product') {
      const expected = SECTION_4_EXPECTED_OFFERS[item.id];
      assert.ok(expected, `Missing Section 4 expected row for ${item.id}`);
      assert.equal(item.name, expected.spreadsheetName);
      assert.equal(item.url, expected.url);
    }
  }
});

test('every unique model (41) is covered in technical guides without vague placeholder specs', () => {
  const guideProductIds = new Set(ALL_GUIDES.flatMap((g) => g.products.map((p) => p.linkId)));
  assert.equal(guideProductIds.size, 41);

  for (const prod of UNIQUE_PRODUCTS) {
    assert.ok(
      guideProductIds.has(prod.primaryOfferId),
      `Unique model missing from guides: ${prod.primaryOfferId}`
    );
    assert.ok(prod.ruralUsefulness.trim().length > 15);
  }

  for (const guide of ALL_GUIDES) {
    assert.ok(guide.scenarios.length >= 3, `Guide ${guide.slug} missing scenarios`);
    assert.ok(guide.receiptChecklist.length >= 2, `Guide ${guide.slug} missing receiptChecklist`);
    for (const product of guide.products) {
      assert.ok(product.attentionPoint.trim().length > 10, `Missing attentionPoint on ${product.linkId}`);
      const combinedSpecs = Object.values(product.declaredSpecs).join(' ').toLowerCase();
      assert.ok(
        !combinedSpecs.includes('conforme ficha'),
        `Vague spec left in ${guide.slug}`
      );
    }
  }

  const categories = Object.keys(CATEGORY_LABELS) as CategoryId[];
  assert.equal(categories.length, 8);
  for (const cat of categories) {
    assert.ok(GUIDES_BY_CATEGORY[cat], `Missing guide for ${cat}`);
    assert.ok(getCategoryGeneralLink(cat), `Missing general category link for ${cat}`);
  }
});

test('indexation gating allows only complete articles + core pages in sitemap.xml and llms.txt', () => {
  const routes = getRegisteredRoutes();
  const indexable = getIndexableRoutes();
  const sitemapXml = generateSitemapXml();
  const llmsTxt = generateLlmsTxt();

  // Core + Yosaka article = 8 indexable routes
  assert.equal(indexable.length, 8);
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/artigos/rocadeira-2t-aparador-motopoda/</loc>'));
  assert.ok(!sitemapXml.includes('/links/'));
  assert.ok(!sitemapXml.includes('/guias/rocadeiras-a-gasolina/'));
  assert.ok(!sitemapXml.includes('/artigos/rocadeira-knakasaki-75cc-motopoda/'));
  assert.ok(!llmsTxt.includes('/links/'));
  assert.ok(!llmsTxt.toLowerCase().includes('comissão'));

  for (const r of routes) {
    if (!r.indexable) {
      assert.equal(r.robots, 'noindex, follow');
    }
  }
});

test('all 8 dedicated articles avoid commission percentages and forbidden simulated-test phrases', () => {
  assert.equal(ALL_ARTICLES.length, 8);
  const forbiddenStrings = [
    '18%',
    '20%',
    '21%',
    'comissão',
    'commission',
    'testamos no campo',
    'ligamos na propriedade',
    'decibelímetro',
  ];

  for (const article of ALL_ARTICLES) {
    const product = getUniqueProductByOfferId(article.linkId);
    assert.ok(product, `Missing UniqueProductRecord for ${article.slug}`);

    const routePath = getArticlePath(article.slug);
    const resolved = resolveRoute(routePath);
    assert.equal(resolved.kind, 'article');

    const seo = getRouteSeoMeta(resolved);
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'Article'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'FAQPage'));
    assert.ok(!seo.jsonLd.some((s) => s['@type'] === 'Product'));

    const serializedArticle = `${JSON.stringify(article)} ${JSON.stringify(seo)}`.toLowerCase();
    for (const forbidden of forbiddenStrings) {
      assert.ok(
        !serializedArticle.includes(forbidden),
        `Forbidden string "${forbidden}" leaked in article ${article.slug}`
      );
    }
  }
});

test('Yosaka 63cc article SEO, links, price range, seller and 7 FAQs meet complete checklist', () => {
  const yosakaRoute = resolveRoute('/artigos/rocadeira-2t-aparador-motopoda/');
  assert.equal(yosakaRoute.kind, 'article');
  const seo = getRouteSeoMeta(yosakaRoute);

  assert.equal(seo.robots, 'index, follow');
  assert.equal(
    seo.title,
    'Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc: vale a pena? | Guia do Sítio'
  );
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/rocadeira-2t-aparador-motopoda/'
  );
  assert.equal(
    seo.image,
    'https://guiadositio.com.br/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp'
  );
  assert.ok(seo.description.includes('249 avaliações'));

  const yosakaProduct = getUniqueProductByOfferId('rocadeira-2t-gasolina-aparador-motopoda');
  assert.equal(yosakaProduct?.indexStatus, 'complete');
  assert.equal(yosakaProduct?.sellerInfo?.storeName, 'Policarpo Máquinas');
  assert.equal(yosakaProduct?.priceInfo?.formattedRange, 'R$ 600 a R$ 900');

  const faqSchema = seo.jsonLd.find((s) => s['@type'] === 'FAQPage') as {
    mainEntity: Array<{ name: string }>;
  };
  assert.equal(faqSchema.mainEntity.length, 7);

  const primary = getAllAffiliateItems().find(
    (item) => item.id === 'rocadeira-2t-gasolina-aparador-motopoda'
  );
  const fallback = getCategoryGeneralLink('rocadeiras-gasolina');
  assert.equal(primary?.url, 'https://meli.la/16M6krM');
  assert.equal(fallback?.url, 'https://meli.la/1xggEvP');
});

test('filterAffiliateItems, routing, dates, and Methodology FAQs work deterministically', () => {
  assert.equal(formatIsoToBrazilianDate('2026-12-18'), '18/12/2026');
  assert.equal(normalizePath('/agua-irrigacao'), '/agua-irrigacao/');
  assert.equal(buildCanonicalUrl('/sobre'), 'https://guiadositio.com.br/sobre/');

  const manutencaoProducts = filterAffiliateItems({ pillar: 'manutencao', type: 'product' });
  assert.equal(manutencaoProducts.length, 17);

  const bruddenSearch = filterAffiliateItems({ query: 'brudden' });
  assert.equal(bruddenSearch.length, 1);
  assert.equal(bruddenSearch[0].pillar, 'pulverizacao');

  const methSeo = getRouteSeoMeta({ kind: 'como-avaliamos', path: '/como-avaliamos/' });
  const methFaqSchema = methSeo.jsonLd.find((s) => s['@type'] === 'FAQPage') as {
    mainEntity: Array<{ name: string }>;
  };
  assert.equal(methFaqSchema.mainEntity.length, METHODOLOGY_FAQS.length);

  for (const guide of ALL_GUIDES) {
    assert.equal(resolveRoute(getGuidePath(guide.category)).kind, 'guide');
  }
  for (const article of ALL_ARTICLES) {
    assert.ok(getArticleByLinkId(article.linkId));
  }
});
