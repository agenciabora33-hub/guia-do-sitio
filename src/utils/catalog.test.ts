import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AFFILIATE_CATALOG,
  AFFILIATE_LINK_ATTRS,
  CATEGORY_LABELS,
  PILLARS,
  filterAffiliateItems,
  getAllAffiliateItems,
  getCategoryGeneralLink,
  type CategoryId,
} from './links';
import { ALL_GUIDES, GUIDES_BY_CATEGORY } from '../data/guides';
import { buildCanonicalUrl, getGuidePath, normalizePath, resolveRoute } from './routing';
import { getRouteSeoMeta } from './seo';

test('links.json contains all 52 items with clean https://meli.la URLs and unique IDs', () => {
  const items = getAllAffiliateItems();
  assert.equal(items.length, 52);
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

test('every product in links.json is covered in technical guides and every category has a general link', () => {
  const allProducts = getAllAffiliateItems().filter((i) => i.type === 'product');
  const guideProductIds = new Set(ALL_GUIDES.flatMap((g) => g.products.map((p) => p.linkId)));

  assert.equal(allProducts.length, 44);
  for (const prod of allProducts) {
    assert.ok(guideProductIds.has(prod.id), `Product missing from guides: ${prod.id}`);
  }

  const categories = Object.keys(CATEGORY_LABELS) as CategoryId[];
  assert.equal(categories.length, 8);
  for (const cat of categories) {
    assert.ok(GUIDES_BY_CATEGORY[cat], `Missing guide for ${cat}`);
    const generalLink = getCategoryGeneralLink(cat);
    assert.ok(generalLink, `Missing general category link for ${cat}`);
  }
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

test('routing normalizes paths and resolves all pillars, guides, and institutional pages', () => {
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

  assert.equal(resolveRoute('/sobre').kind, 'sobre');
  assert.equal(resolveRoute('/como-avaliamos/').kind, 'como-avaliamos');
  assert.equal(resolveRoute('/links').kind, 'links');
  assert.equal(resolveRoute('/rota-inexistente/').kind, 'not-found');
  assert.equal(buildCanonicalUrl('/sobre'), 'https://guiadositio.com.br/sobre/');
});

test('SEO metadata and guides follow non-simulation rules and include Cláudio Ribeiro attribution', () => {
  const homeSeo = getRouteSeoMeta({ kind: 'home', path: '/' });
  assert.equal(homeSeo.canonical, 'https://guiadositio.com.br/');
  assert.ok(JSON.stringify(homeSeo.jsonLd).includes('Cláudio Ribeiro'));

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
});
