import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryFirstImage,
  getProductsByCategory,
} from '../data/catalog.ts';
import { generateLlmsTxt, generateSitemapXml, getRegisteredRoutes } from './routesRegistry.ts';
import { resolveRoute } from './routing.ts';
import { HOME_FAQS, INDEX_ROBOTS_DIRECTIVE, getRouteSeoMeta } from './seo.ts';

test('PRD Master V5 catalog has exactly 8 categories and 40 active products', () => {
  assert.equal(CATEGORIES.length, 8);
  assert.equal(PRODUCTS.length, 40);

  for (const cat of CATEGORIES) {
    assert.ok(cat.seoTitle.length <= 60, `Category title too long: ${cat.seoTitle}`);
    assert.ok(cat.fallbackUrl.startsWith('https://meli.la/'));
    assert.ok(getProductsByCategory(cat.slug).length > 0, `Empty category: ${cat.slug}`);
    assert.ok(getCategoryFirstImage(cat.slug).includes('.webp'));
  }

  const inactiveCodes = new Set(['024', '035', '042']);
  for (const p of PRODUCTS) {
    assert.equal(inactiveCodes.has(p.code), false, `Inactive code leaked: ${p.code}`);
    assert.ok(p.seoTitle.length <= 60, `Product title too long (${p.code}): ${p.seoTitle}`);
    assert.ok(p.imageUrl.startsWith('https://http2.mlstatic.com/'));
    assert.ok(p.imageUrl.includes('.webp'));
    assert.ok(p.price.startsWith('R$ '));
    assert.equal(p.priceDate, '20/12/2026');
    assert.ok(p.affiliateUrl.startsWith('https://meli.la/'));
    assert.ok(p.pros.length >= 2);
    assert.ok(p.cons.length >= 2);
  }
});

test('Old 4 pillar routes and inactive SKUs 035/042 do not resolve to active pages', () => {
  assert.equal(resolveRoute('/manutencao/').kind, 'not-found');
  assert.equal(resolveRoute('/pulverizacao/').kind, 'not-found');
  assert.equal(resolveRoute('/agua-irrigacao/').kind, 'not-found');
  assert.equal(resolveRoute('/cerca-energia/').kind, 'not-found');
  assert.equal(
    resolveRoute('/artigos/gerador-inteligente-24v-1800w-caminhao-motorhome/').kind,
    'not-found'
  );
  assert.equal(
    resolveRoute('/artigos/central-cerca-eletrica-ecr-18-plus-jfl/').kind,
    'not-found'
  );
});

test('All registered public routes are indexable with exact directives and <= 60 char titles', () => {
  const routes = getRegisteredRoutes();
  assert.equal(routes.length, 9 + 8 + 40); // 57 total active indexable routes

  for (const r of routes) {
    const resolved = resolveRoute(r.path);
    assert.notEqual(resolved.kind, 'not-found', `Route failed to resolve: ${r.path}`);
    const seo = getRouteSeoMeta(resolved);
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE, `Wrong robots on ${r.path}`);
    assert.ok(seo.title.length <= 60, `Title > 60 chars on ${r.path}: ${seo.title}`);
  }

  const notFoundSeo = getRouteSeoMeta(resolveRoute('/nao-existe/'));
  assert.equal(notFoundSeo.robots, 'noindex, nofollow');
});

test('Honest JSON-LD schemas on Home and Product pages (zero fabricated ratings)', () => {
  const homeSeo = getRouteSeoMeta(resolveRoute('/'));
  const homeTypes = homeSeo.jsonLd.map((s) => s['@type']);
  assert.deepEqual(homeTypes, ['Organization', 'WebSite', 'Person', 'FAQPage']);
  assert.equal(HOME_FAQS.length, 5);

  const sampleProduct = resolveRoute('/artigos/gerador-toyama-tg3100cxr-3-1kw/');
  const prodSeo = getRouteSeoMeta(sampleProduct);
  const prodTypes = prodSeo.jsonLd.map((s) => s['@type']);
  assert.deepEqual(prodTypes, ['Product', 'BreadcrumbList', 'FAQPage']);

  const productSchema = prodSeo.jsonLd[0] as Record<string, unknown>;
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('hasMerchantReturnPolicy' in productSchema, false);
  assert.equal('shippingDetails' in productSchema, false);
});

test('sitemap.xml and llms.txt stay synchronized and exclude inactive SKUs 035/042', () => {
  const sitemap = generateSitemapXml();
  const routes = getRegisteredRoutes();
  assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length);
  assert.ok(sitemap.includes('<lastmod>2026-12-26</lastmod>'));
  assert.equal(sitemap.includes('gerador-inteligente-24v-1800w-caminhao-motorhome'), false);
  assert.equal(sitemap.includes('central-cerca-eletrica-ecr-18-plus-jfl'), false);

  const llms = generateLlmsTxt();
  assert.ok(llms.includes('26 de Dezembro de 2026'));
  assert.ok(llms.includes('Cláudio Ribeiro'));
  assert.ok(llms.includes('@guiadositio'));
  assert.ok(sitemap.includes('/artigos/pulverizador-kawashima-pem-p20-20l/'));
  assert.ok(llms.includes('/artigos/pulverizador-kawashima-pem-p20-20l/'));
});

test('Código 051 Kawashima PEM-P20 20L has complete specs, custom FAQs, official URL and zero commission text', () => {
  const kawashima = PRODUCTS.find((p) => p.code === '051');
  assert.ok(kawashima);
  assert.equal(kawashima.slug, 'pulverizador-kawashima-pem-p20-20l');
  assert.equal(kawashima.price, 'R$ 283,00');
  assert.equal(kawashima.priceNum, 283);
  assert.equal(kawashima.affiliateUrl, 'https://meli.la/2R3hjMz');
  assert.equal(kawashima.specs?.length, 13);
  assert.equal(kawashima.customFaqs?.length, 4);
  const seo = getRouteSeoMeta(resolveRoute('/artigos/pulverizador-kawashima-pem-p20-20l/'));
  assert.equal(seo.title, 'Pulverizador Kawashima PEM-P20 20L é Bom? Análise');
  assert.equal(seo.title.length, 49);
  assert.equal(JSON.stringify(kawashima).includes('33,96'), false);
  assert.equal(JSON.stringify(kawashima).includes('12%'), false);
});
