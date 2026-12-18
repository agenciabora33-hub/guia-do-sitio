import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AFFILIATE_CATALOG,
  AFFILIATE_LINK_ATTRS,
  CATEGORY_LABELS,
  PILLARS,
  filterAffiliateItems,
  getAllAffiliateItems,
  getCatalogStats,
  getCategoryGeneralLink,
  getPillarStats,
  type CategoryId,
} from './links.ts';
import { ALL_ARTICLES, getArticleByLinkId } from '../data/articles.ts';
import { ALL_GUIDES, GUIDES_BY_CATEGORY } from '../data/guides.ts';
import {
  buildCanonicalUrl,
  getArticlePath,
  getGuidePath,
  normalizePath,
  resolveRoute,
} from './routing.ts';
import { getRouteSeoMeta } from './seo.ts';

test('links.json contains all 52 items with clean https://meli.la URLs and unique IDs', () => {
  const items = getAllAffiliateItems();
  const stats = getCatalogStats();
  assert.equal(items.length, 52);
  assert.equal(stats.totalLinks, 52);
  assert.equal(stats.totalProducts, 44);
  assert.equal(stats.totalCategories, 8);
  assert.equal(stats.totalPillars, 4);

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
    assert.match(item.url, /^https:\/\/meli\.la\/[A-Za-z0-9]+$/, `Invalid URL on ${item.id}: ${item.url}`);
  }
});

test('every product in links.json is covered in technical guides with scenarios and attentionPoint', () => {
  const allProducts = getAllAffiliateItems().filter((i) => i.type === 'product');
  const guideProductIds = new Set(ALL_GUIDES.flatMap((g) => g.products.map((p) => p.linkId)));

  assert.equal(allProducts.length, 44);
  for (const prod of allProducts) {
    assert.ok(guideProductIds.has(prod.id), `Product missing from guides: ${prod.id}`);
  }

  for (const guide of ALL_GUIDES) {
    assert.ok(guide.scenarios.length >= 3, `Guide ${guide.slug} missing scenarios`);
    for (const product of guide.products) {
      assert.ok(product.attentionPoint.trim().length > 10, `Missing attentionPoint on ${product.linkId}`);
    }
  }

  const categories = Object.keys(CATEGORY_LABELS) as CategoryId[];
  assert.equal(categories.length, 8);
  for (const cat of categories) {
    assert.ok(GUIDES_BY_CATEGORY[cat], `Missing guide for ${cat}`);
    const generalLink = getCategoryGeneralLink(cat);
    assert.ok(generalLink, `Missing general category link for ${cat}`);
  }
});

test('all 8 priority items (>= 18%) have dedicated articles without exposing commission percentages', () => {
  const priorityItems = getAllAffiliateItems().filter((item) => {
    if (!item.commissionHint) return false;
    const pct = parseFloat(item.commissionHint.replace('%', ''));
    return pct >= 18;
  });

  assert.equal(priorityItems.length, 8);
  assert.equal(ALL_ARTICLES.length, 8);

  const forbiddenCommissionStrings = ['18%', '20%', '21%', 'comissão'];

  for (const item of priorityItems) {
    const article = getArticleByLinkId(item.id);
    assert.ok(article, `Missing dedicated article for priority linkId ${item.id}`);

    const routePath = getArticlePath(article.slug);
    const resolved = resolveRoute(routePath);
    assert.equal(resolved.kind, 'article');

    const seo = getRouteSeoMeta(resolved);
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'Article'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'FAQPage'));
    assert.ok(!seo.jsonLd.some((s) => s['@type'] === 'Product'));

    if (article.slug !== 'rocadeira-2t-aparador-motopoda') {
      assert.ok(seo.jsonLd.some((s) => s['@type'] === 'ItemList'));
    }

    const serializedArticle = `${JSON.stringify(article)} ${JSON.stringify(seo)}`.toLowerCase();
    for (const forbidden of forbiddenCommissionStrings) {
      assert.ok(
        !serializedArticle.includes(forbidden),
        `Commission detail "${forbidden}" leaked in article ${article.slug}`
      );
    }
  }
});

test('Yosaka 63cc article SEO, links, and 7 FAQs meet Section 3 and Section 6 requirements', () => {
  const yosakaRoute = resolveRoute('/artigos/rocadeira-2t-aparador-motopoda/');
  assert.equal(yosakaRoute.kind, 'article');
  const seo = getRouteSeoMeta(yosakaRoute);

  assert.equal(
    seo.title,
    'Roçadeira 2 Tempos Aparador + Motopoda Yosaka 63cc: vale a pena? | Guia do Sítio'
  );
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-2t-aparador-motopoda/');
  assert.equal(
    seo.image,
    'https://guiadositio.com.br/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp'
  );
  assert.ok(seo.description.includes('249 avaliações'));
  assert.ok(seo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(seo.jsonLd.some((s) => s['@type'] === 'Article'));
  assert.ok(seo.jsonLd.some((s) => s['@type'] === 'FAQPage'));
  assert.ok(!seo.jsonLd.some((s) => s['@type'] === 'Product'));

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

  const allUrls = getAllAffiliateItems().map((i) => i.url);
  assert.ok(!allUrls.some((u) => u.includes('1Z1eA1T') || u.includes('2v1GzCq')));
});

test('filterAffiliateItems filters by pillar, type, and accent-insensitive query', () => {
  const manutencaoProducts = filterAffiliateItems({ pillar: 'manutencao', type: 'product' });
  assert.equal(manutencaoProducts.length, 17);

  const rocadeiraSearch = filterAffiliateItems({ query: 'rocadeira' });
  assert.ok(rocadeiraSearch.length >= 6);

  const bruddenSearch = filterAffiliateItems({ query: 'brudden' });
  assert.equal(bruddenSearch.length, 1);
  assert.equal(bruddenSearch[0].pillar, 'pulverizacao');
});

test('routing normalizes paths and resolves all pillars, guides, articles, and institutional pages', () => {
  assert.equal(normalizePath('/manutencao'), '/manutencao/');
  assert.equal(normalizePath('/'), '/');

  assert.equal(resolveRoute('/').kind, 'home');
  for (const pillar of PILLARS) {
    const r = resolveRoute(pillar.path);
    assert.equal(r.kind, 'pillar');
  }

  for (const guide of ALL_GUIDES) {
    const r = resolveRoute(getGuidePath(guide.category));
    assert.equal(r.kind, 'guide');
  }

  for (const article of ALL_ARTICLES) {
    const r = resolveRoute(getArticlePath(article.slug));
    assert.equal(r.kind, 'article');
  }

  assert.equal(resolveRoute('/sobre').kind, 'sobre');
  assert.equal(resolveRoute('/como-avaliamos/').kind, 'como-avaliamos');
  assert.equal(resolveRoute('/links').kind, 'links');
  assert.equal(resolveRoute('/rota-inexistente/').kind, 'not-found');
  assert.equal(buildCanonicalUrl('/sobre'), 'https://guiadositio.com.br/sobre/');
});

test('SEO metadata, guides, and articles follow non-simulation rules and include Cláudio Ribeiro attribution', () => {
  const homeSeo = getRouteSeoMeta({ kind: 'home', path: '/' });
  assert.equal(homeSeo.canonical, 'https://guiadositio.com.br/');
  assert.ok(JSON.stringify(homeSeo.jsonLd).includes('Cláudio Ribeiro'));

  const methodologySeo = getRouteSeoMeta({ kind: 'como-avaliamos', path: '/como-avaliamos/' });
  assert.ok(methodologySeo.jsonLd.some((s) => s['@type'] === 'FAQPage'));

  const forbiddenPhrases = ['testamos no campo', 'ligamos na propriedade', 'decibelímetro'];
  for (const guide of ALL_GUIDES) {
    const serialized = JSON.stringify(guide).toLowerCase();
    for (const phrase of forbiddenPhrases) {
      assert.ok(!serialized.includes(phrase), `Forbidden phrase "${phrase}" found in ${guide.slug}`);
    }
    const seo = getRouteSeoMeta({
      kind: 'guide',
      slug: guide.slug,
      category: guide.category,
      path: getGuidePath(guide.category),
    });
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'TechArticle'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'ItemList'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'FAQPage'));
  }

  for (const article of ALL_ARTICLES) {
    const serialized = JSON.stringify(article).toLowerCase();
    for (const phrase of forbiddenPhrases) {
      assert.ok(!serialized.includes(phrase), `Forbidden phrase "${phrase}" found in article ${article.slug}`);
    }
  }
});
