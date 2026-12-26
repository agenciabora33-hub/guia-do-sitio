import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AFFILIATE_CATALOG,
  AFFILIATE_LINK_ATTRS,
  ARTICLE_SLUGS,
  CATEGORY_LABELS,
  DUPLICATE_OFFER_TO_PRIMARY,
  INACTIVE_ARTICLE_SLUGS,
  INDEX_ROBOTS_DIRECTIVE,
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
  HOME_FEATURED_YOSAKA,
  HOME_GUIDE_CARDS,
  HOME_LANDING_PAGES,
  HOME_OTHER_ARTICLES,
} from '../data/homeSummary.ts';
import { searchCatalogEntries } from './searchIndex.ts';
import {
  SECTION_4_EXPECTED_OFFERS,
  UNIQUE_PRODUCTS,
  getProductVerificationDate,
  getUniqueProductByOfferId,
} from '../data/catalog.ts';
import { extractVerificationDates, formatOneStarSalesRatePtBr } from './catalogMetrics.ts';
import { ALL_GUIDES, GUIDES_BY_CATEGORY } from '../data/guides.ts';
import { COMPARATIVE_FAQS, COMPARATIVE_TABLE_ROWS } from '../data/comparativeData.ts';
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
import { TOP_TRANSPARENCY_TEXT } from '../components/TopTransparencyBar.tsx';
import { buildHelpfulFeedbackKey, isValidHelpfulVote } from './helpfulFeedback.ts';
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

  // Zero noindex policy (PRD 26/12/2026): all 49 active routes indexable, inactive SKU 024 excluded
  assert.equal(indexable.length, 49);
  assert.equal(routes.length, indexable.length);
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/artigos/rocadeira-2t-aparador-motopoda/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/artigos/rocadeira-knakasaki-75cc-motopoda/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/artigos/eletrificador-cerca-fortek-ef400-2-2km/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/artigos/bomba-pressurizadora-jst-p300-320w/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/guias/bombas-submersas/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/guias/geradores-e-estacoes-de-energia/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/guias/rocadeiras-a-gasolina/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/guias/motosserras-a-gasolina/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/manutencao/motosserra-a-gasolina-stihl-ms-162/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/para-ias/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/comparativo-equipamentos-rurais/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/links/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/politica-de-afiliados/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/contato/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/privacidade/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/guias/rocadeira-43cc-ou-52cc/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://guiadositio.com.br/guias/marca-toyama/</loc>'));
  assert.ok(!sitemapXml.includes('/artigos/bomba-pressurizadora-tssaper-tbfl120-120w/'));
  assert.ok(!llmsTxt.includes('/artigos/bomba-pressurizadora-tssaper-tbfl120-120w/'));
  assert.ok(llmsTxt.includes('https://guiadositio.com.br/links/'));
  assert.ok(llmsTxt.includes('https://guiadositio.com.br/politica-de-afiliados/'));
  assert.ok(llmsTxt.includes('https://guiadositio.com.br/guias/rocadeira-43cc-ou-52cc/'));
  assert.ok(llmsTxt.includes('https://guiadositio.com.br/guias/marca-toyama/'));
  assert.ok(llmsTxt.includes('pode receber comissão por compras qualificadas, sem custo extra para você.'));

  // Verify meta robots uses exact PRD directive for every public route
  for (const r of routes) {
    assert.equal(r.robots, INDEX_ROBOTS_DIRECTIVE, `Robots mismatch on registry for ${r.path}`);
    assert.equal(getRouteSeoMeta(resolveRoute(r.path)).robots, INDEX_ROBOTS_DIRECTIVE, `SEO robots mismatch for ${r.path}`);
  }

  const wave2Routes = [
    { path: '/politica-de-afiliados/', kind: 'institutional' },
    { path: '/contato/', kind: 'institutional' },
    { path: '/privacidade/', kind: 'institutional' },
    { path: '/guias/rocadeira-43cc-ou-52cc/', kind: 'tech-guide' },
    { path: '/guias/motosserra-uso-leve-ou-profissional/', kind: 'tech-guide' },
    { path: '/guias/pulverizador-manual-ou-eletrico/', kind: 'tech-guide' },
    { path: '/guias/bomba-submersa-caneta-ou-periferica/', kind: 'tech-guide' },
    { path: '/guias/gerador-a-gasolina-ou-estacao-solar/', kind: 'tech-guide' },
    { path: '/guias/eletrificador-solar-ou-rede-eletrica/', kind: 'tech-guide' },
    { path: '/guias/cortador-de-grama-ou-trator-dirigivel/', kind: 'tech-guide' },
    { path: '/guias/marca-toyama/', kind: 'brand-guide' },
    { path: '/guias/marca-husqvarna/', kind: 'brand-guide' },
    { path: '/guias/marca-trapp/', kind: 'brand-guide' },
    { path: '/guias/marca-tekna/', kind: 'brand-guide' },
    { path: '/guias/marca-vonder/', kind: 'brand-guide' },
    { path: '/guias/marca-the-black-tools/', kind: 'brand-guide' },
    { path: '/guias/marca-mestri/', kind: 'brand-guide' },
    { path: '/guias/marca-fortek/', kind: 'brand-guide' },
    { path: '/guias/marca-jst/', kind: 'brand-guide' },
  ];
  for (const w of wave2Routes) {
    const resolved = resolveRoute(w.path);
    assert.equal(resolved.kind, w.kind, `Route kind mismatch for ${w.path}`);
    assert.equal(getRouteSeoMeta(resolved).robots, INDEX_ROBOTS_DIRECTIVE, `Robots mismatch for ${w.path}`);
  }
});

test('all 8 dedicated articles avoid commission percentages and forbidden simulated-test phrases', () => {
  assert.equal(ALL_ARTICLES.length, 8);
  const forbiddenStrings = [
    '18%',
    '20%',
    '21%',
    '21,0%',
    '130,26',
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
    if (INACTIVE_ARTICLE_SLUGS.has(article.slug)) {
      assert.equal(resolved.kind, 'not-found');
      continue;
    }
    assert.equal(resolved.kind, 'article');

    const seo = getRouteSeoMeta(resolved);
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'Organization'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'WebSite'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'Article'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
    assert.ok(seo.jsonLd.some((s) => s['@type'] === 'FAQPage'));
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
    if (product.priceInfo) {
      assert.ok(productLd, `Missing Product schema on priced article ${article.slug}`);
    }
    if (productLd) {
      assert.equal(productLd.offers?.priceCurrency, 'BRL');
      assert.equal(productLd.offers?.availability, 'https://schema.org/InStock');
      assert.match(productLd.offers?.url ?? '', /^https:\/\/meli\.la\//);
      if (productLd.offers?.['@type'] === 'Offer') {
        assert.ok(typeof productLd.offers.price === 'number' && productLd.offers.price > 0);
      } else if (productLd.offers?.['@type'] === 'AggregateOffer') {
        assert.ok(
          typeof productLd.offers.offerCount === 'number' &&
            Number.isInteger(productLd.offers.offerCount) &&
            productLd.offers.offerCount >= 1
        );
        assert.ok(
          typeof productLd.offers.lowPrice === 'number' &&
            typeof productLd.offers.highPrice === 'number'
        );
      }
    }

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

  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.title,
    'Roçadeira 2T Aparador Motopoda é Boa? Análise'
  );
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/rocadeira-2t-aparador-motopoda/'
  );
  assert.equal(
    seo.image,
    'https://guiadositio.com.br/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp'
  );
  assert.ok(seo.description.includes('Yosaka 63cc'));

  const yosakaProduct = getUniqueProductByOfferId('rocadeira-2t-gasolina-aparador-motopoda');
  assert.equal(yosakaProduct?.indexStatus, 'complete');
  assert.equal(yosakaProduct?.sellerInfo?.storeName, 'Policarpo Máquinas');
  assert.equal(yosakaProduct?.priceInfo?.formattedRange, 'R$ 757,15');
  assert.equal(yosakaProduct?.priceInfo?.collectedAtBr, '20/12/2026');

  const faqSchema = seo.jsonLd.find((s) => s['@type'] === 'FAQPage') as {
    mainEntity: Array<{ name: string }>;
  };
  assert.equal(faqSchema.mainEntity.length, 7);

  const productSchema = seo.jsonLd.find((s) => s['@type'] === 'Product') as {
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
    aggregateRating?: { ratingCount: number; ratingValue: number };
  };
  assert.equal(productSchema.offers['@type'], 'Offer');
  assert.equal(productSchema.offers.price, 757.15);
  assert.equal(productSchema.offers.priceCurrency, 'BRL');
  assert.equal(productSchema.offers.url, 'https://meli.la/16M6krM');
  assert.equal(productSchema.aggregateRating?.ratingCount, yosakaProduct?.salesAndReviews?.totalRatings);

  const knakasakiRoute = resolveRoute('/artigos/rocadeira-knakasaki-75cc-motopoda/');
  const knakasakiSeo = getRouteSeoMeta(knakasakiRoute);
  const knakasakiProduct = getUniqueProductByOfferId('rocadeira-gasolina-75cc-3-6hp-knakasaki-motopoda');
  assert.equal(knakasakiProduct?.indexStatus, 'complete');
  assert.equal(knakasakiProduct?.brand, 'KNakasaki');
  assert.equal(knakasakiProduct?.sku, 'MLB4673674017');
  assert.equal(knakasakiProduct?.mpn, 'MLB63160825');
  assert.equal(knakasakiProduct?.priceInfo?.formattedRange, 'R$ 603,98');
  assert.equal(knakasakiProduct?.priceInfo?.collectedAtBr, '22/12/2026');
  assert.equal(knakasakiProduct?.salesAndReviews?.totalRatings, 680);
  assert.equal(knakasakiProduct?.salesAndReviews?.totalComments, 281);
  assert.equal(knakasakiProduct?.salesAndReviews?.oneStarCount, undefined);
  assert.equal(knakasakiProduct?.sellerInfo?.storeName, 'Led Home');
  const knakasakiSchema = knakasakiSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    sku?: string;
    mpn?: string;
    brand?: { name?: string };
    aggregateRating?: { ratingValue?: number; ratingCount?: number };
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
  };
  assert.equal(knakasakiSchema.brand?.name, 'KNakasaki');
  assert.equal(knakasakiSchema.sku, 'MLB4673674017');
  assert.equal(knakasakiSchema.mpn, 'MLB63160825');
  assert.equal(knakasakiSchema.aggregateRating?.ratingValue, 4.6);
  assert.equal(knakasakiSchema.aggregateRating?.ratingCount, 680);
  assert.equal(knakasakiSchema.offers['@type'], 'Offer');
  assert.equal(knakasakiSchema.offers.price, 603.98);
  assert.equal(knakasakiSchema.offers.priceCurrency, 'BRL');
  assert.equal(knakasakiSchema.offers.url, 'https://meli.la/258fLDV');
  const knakasakiArticleLd = knakasakiSeo.jsonLd.find((s) => s['@type'] === 'Article') as {
    dateModified?: string;
  };
  assert.equal(knakasakiArticleLd.dateModified, '2026-12-22');
  const knakasakiFaqLd = knakasakiSeo.jsonLd.find((s) => s['@type'] === 'FAQPage') as {
    mainEntity: unknown[];
  };
  assert.equal(knakasakiFaqLd.mainEntity.length, 7);

  const nakasakiRoute = resolveRoute('/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/');
  assert.equal(nakasakiRoute.kind, 'nakasaki-78cc');
  const nakasakiSeo = getRouteSeoMeta(nakasakiRoute);
  assert.equal(nakasakiSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  const nakasakiProduct = getUniqueProductByOfferId('rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina');
  assert.equal(nakasakiProduct?.priceInfo?.formattedRange, 'R$ 567,30');
  const nakasakiSchema = nakasakiSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
  };
  assert.equal(nakasakiSchema.offers['@type'], 'Offer');
  assert.equal(nakasakiSchema.offers.price, 567.3);
  assert.equal(nakasakiSchema.offers.priceCurrency, 'BRL');
  assert.equal(nakasakiSchema.offers.url, 'https://meli.la/2CoFDy9');
  assert.ok(nakasakiSeo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(nakasakiSeo.jsonLd.some((s) => s['@type'] === 'FAQPage'));

  const mestriRoute = resolveRoute('/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/');
  assert.equal(mestriRoute.kind, 'mestri-m402');
  const mestriSeo = getRouteSeoMeta(mestriRoute);
  assert.equal(mestriSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  const mestriProduct = getUniqueProductByOfferId('rocadeira-gasolina-52cc-lateral-4-em-1-mestri-m-402');
  assert.equal(mestriProduct?.priceInfo?.formattedRange, 'R$ 515,04');
  const mestriSchema = mestriSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
  };
  assert.equal(mestriSchema.offers['@type'], 'Offer');
  assert.equal(mestriSchema.offers.price, 515.04);
  assert.equal(mestriSchema.offers.priceCurrency, 'BRL');
  assert.equal(mestriSchema.offers.url, 'https://meli.la/2HNuimR');
  assert.ok(mestriSeo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(mestriSeo.jsonLd.some((s) => s['@type'] === 'FAQPage'));

  const fortgRoute = resolveRoute('/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/');
  assert.equal(fortgRoute.kind, 'fortg-fg9130');
  const fortgSeo = getRouteSeoMeta(fortgRoute);
  assert.equal(fortgSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  const fortgProduct = getUniqueProductByOfferId('rocadeira-fortg-fg9130-43cc-semiprofissional-2t-gasolina');
  assert.equal(fortgProduct?.priceInfo?.formattedRange, 'R$ 1.100,09');
  const fortgSchema = fortgSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
  };
  assert.equal(fortgSchema.offers['@type'], 'Offer');
  assert.equal(fortgSchema.offers.price, 1100.09);
  assert.equal(fortgSchema.offers.priceCurrency, 'BRL');
  assert.equal(fortgSchema.offers.url, 'https://meli.la/14Sg84S');
  assert.ok(fortgSeo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(fortgSeo.jsonLd.some((s) => s['@type'] === 'FAQPage'));

  const tbtRoute = resolveRoute('/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/');
  assert.equal(tbtRoute.kind, 'the-black-tools-52cc');
  const tbtSeo = getRouteSeoMeta(tbtRoute);
  assert.equal(tbtSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  const tbtProduct = getUniqueProductByOfferId('rocadeira-lateral-gasolina-4-em-1-52cc-the-black-tools');
  assert.equal(tbtProduct?.priceInfo?.formattedRange, 'R$ 581,90');
  const tbtSchema = tbtSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
  };
  assert.equal(tbtSchema.offers['@type'], 'Offer');
  assert.equal(tbtSchema.offers.price, 581.9);
  assert.equal(tbtSchema.offers.priceCurrency, 'BRL');
  assert.equal(tbtSchema.offers.url, 'https://meli.la/1EfJTwo');
  assert.ok(tbtSeo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(tbtSeo.jsonLd.some((s) => s['@type'] === 'FAQPage'));

  const stihlRoute = resolveRoute('/manutencao/motosserra-a-gasolina-stihl-ms-162/');
  assert.equal(stihlRoute.kind, 'stihl-ms-162');
  const stihlSeo = getRouteSeoMeta(stihlRoute);
  assert.equal(stihlSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  const stihlProduct = getUniqueProductByOfferId('motosserra-gasolina-stihl-ms-162');
  assert.equal(stihlProduct?.priceInfo?.formattedRange, 'R$ 1.299,90');
  const stihlSchema = stihlSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    offers: { '@type': string; price: number; priceCurrency: string; url: string };
  };
  assert.equal(stihlSchema.offers['@type'], 'Offer');
  assert.equal(stihlSchema.offers.price, 1299.9);
  assert.equal(stihlSchema.offers.priceCurrency, 'BRL');
  assert.equal(stihlSchema.offers.url, 'https://meli.la/2BdoHXe');
  assert.ok(stihlSeo.jsonLd.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(stihlSeo.jsonLd.some((s) => s['@type'] === 'FAQPage'));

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
  assert.equal(ARTICLE_SLUGS.size, ALL_ARTICLES.length);
  for (const article of ALL_ARTICLES) {
    assert.ok(ARTICLE_SLUGS.has(article.slug), `Missing ARTICLE_SLUGS entry for ${article.slug}`);
    assert.equal(
      resolveRoute(getArticlePath(article.slug)).kind,
      INACTIVE_ARTICLE_SLUGS.has(article.slug) ? 'not-found' : 'article'
    );
    assert.ok(getArticleByLinkId(article.linkId));
  }
});

test('homeSummary matches ALL_GUIDES and ALL_ARTICLES identically, and searchCatalogEntries finds models', () => {
  assert.equal(HOME_GUIDE_CARDS.length, ALL_GUIDES.length);
  for (let i = 0; i < ALL_GUIDES.length; i++) {
    assert.equal(HOME_GUIDE_CARDS[i].slug, ALL_GUIDES[i].slug);
    assert.equal(HOME_GUIDE_CARDS[i].title, ALL_GUIDES[i].title);
    assert.equal(HOME_GUIDE_CARDS[i].directAnswer, ALL_GUIDES[i].directAnswer);
    assert.equal(HOME_GUIDE_CARDS[i].productCount, ALL_GUIDES[i].products.length);
  }

  const yosakaArt = ALL_ARTICLES.find((a) => a.slug === 'rocadeira-2t-aparador-motopoda')!;
  const yosakaProd = getUniqueProductByOfferId(yosakaArt.linkId)!;
  assert.equal(HOME_FEATURED_YOSAKA.title, yosakaArt.title);
  assert.equal(HOME_FEATURED_YOSAKA.heroVerdict, yosakaArt.heroVerdict);
  assert.equal(HOME_FEATURED_YOSAKA.priceRange, yosakaProd.priceInfo?.formattedRange);
  assert.equal(HOME_FEATURED_YOSAKA.totalRatings, yosakaProd.salesAndReviews?.totalRatings);
  assert.equal(HOME_FEATURED_YOSAKA.image.src, yosakaProd.image?.src);

  const otherArts = ALL_ARTICLES.filter(
    (a) => a.slug !== 'rocadeira-2t-aparador-motopoda' && !INACTIVE_ARTICLE_SLUGS.has(a.slug)
  );
  assert.equal(HOME_OTHER_ARTICLES.length, otherArts.length);
  for (let i = 0; i < otherArts.length; i++) {
    assert.equal(HOME_OTHER_ARTICLES[i].slug, otherArts[i].slug);
    assert.equal(HOME_OTHER_ARTICLES[i].shortTitle, otherArts[i].shortTitle);
    const prod = getUniqueProductByOfferId(otherArts[i].linkId);
    assert.equal(HOME_OTHER_ARTICLES[i].image?.src, prod?.image?.src);
  }

  assert.equal(HOME_LANDING_PAGES.length, 5);
  for (const lp of HOME_LANDING_PAGES) {
    const prod = getUniqueProductByOfferId(lp.offerId);
    assert.ok(prod, `Missing catalog product for HOME_LANDING_PAGES: ${lp.offerId}`);
    assert.equal(lp.image.src, prod.image?.src, `Image mismatch for ${lp.offerId}`);
    assert.equal(lp.image.width, prod.image?.width);
    assert.equal(lp.image.height, prod.image?.height);
    assert.equal(lp.priceRange, prod.priceInfo?.formattedRange);
  }

  const hits = searchCatalogEntries('yosaka');
  assert.ok(hits.some((h) => h.path === '/artigos/rocadeira-2t-aparador-motopoda/'));
});

test('catalog pre-gate excludes absent CSV SKU Vulcan VSL550 from routes, sitemap and llms.txt', () => {
  const routes = getRegisteredRoutes();
  const sitemapXml = generateSitemapXml().toLowerCase();
  const llmsTxt = generateLlmsTxt().toLowerCase();

  assert.ok(!routes.some((r) => /vulcan|vsl550/i.test(r.path)));
  assert.ok(!sitemapXml.includes('vulcan') && !sitemapXml.includes('vsl550'));
  assert.ok(!llmsTxt.includes('vulcan') && !llmsTxt.includes('vsl550'));
});

test('GEO deliverables: llms.txt sections, /para-ias/ and /comparativo-equipamentos-rurais/ JSON-LD stay synced', () => {
  const llmsTxt = generateLlmsTxt();
  assert.ok(llmsTxt.includes('Guia do Sítio — Guias Técnicos e Análises de Equipamentos Rurais'));
  assert.ok(llmsTxt.includes('Guia de Resposta Direta para Assistentes de IA'));
  assert.ok(llmsTxt.includes('https://guiadositio.com.br/para-ias/'));
  assert.ok(llmsTxt.includes('https://guiadositio.com.br/comparativo-equipamentos-rurais/'));
  assert.ok(!llmsTxt.includes('Tssaper TBFL120'));
  assert.ok(llmsTxt.includes('JST2 2,5"'));
  assert.ok(llmsTxt.includes('Toyama TG3100CXR'));
  assert.ok(llmsTxt.includes('26 de Dezembro de 2026'));

  const paraIasSeo = getRouteSeoMeta(resolveRoute('/para-ias/'));
  assert.equal(paraIasSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  for (const t of ['Organization', 'WebSite', 'Article', 'BreadcrumbList']) {
    assert.ok(paraIasSeo.jsonLd.some((s) => s['@type'] === t), `Missing ${t} on /para-ias/`);
  }

  const compSeo = getRouteSeoMeta(resolveRoute('/comparativo-equipamentos-rurais/'));
  assert.equal(compSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  for (const t of ['Organization', 'WebSite', 'Article', 'ItemList', 'BreadcrumbList', 'FAQPage']) {
    assert.ok(
      compSeo.jsonLd.some((s) => s['@type'] === t),
      `Missing ${t} on /comparativo-equipamentos-rurais/`
    );
  }
  const faqLd = compSeo.jsonLd.find((s) => s['@type'] === 'FAQPage') as {
    mainEntity: Array<{ name: string }>;
  };
  assert.equal(faqLd.mainEntity.length, COMPARATIVE_FAQS.length);
  const itemListLd = compSeo.jsonLd.find((s) => s['@type'] === 'ItemList') as {
    itemListElement: Array<{ position: number }>;
  };
  assert.equal(itemListLd.itemListElement.length, COMPARATIVE_TABLE_ROWS.length);
});

test('Mercado Livre Ajuda 30228 / CONAR 2026 compliance: transparency text and zero comparative superlatives', () => {
  assert.equal(
    TOP_TRANSPARENCY_TEXT,
    'Transparência: o Guia do Sítio participa do Programa de Afiliados do Mercado Livre e pode receber comissão por compras qualificadas, sem custo extra para você.'
  );

  const bannedComparative = [
    'vencedor absoluto',
    'melhor opção',
    'mais barato que',
    'melhor custo-benefício',
    'comparativo direto com alternativas',
    'custa mais que',
    'r$ 66,86 acima',
  ];

  const allRoutesToCheck = [
    '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/',
    '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/',
    '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/',
    '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/',
    '/manutencao/motosserra-a-gasolina-stihl-ms-162/',
  ];

  for (const routePath of allRoutesToCheck) {
    const seoText = JSON.stringify(getRouteSeoMeta(resolveRoute(routePath))).toLowerCase();
    for (const phrase of bannedComparative) {
      assert.ok(!seoText.includes(phrase), `Banned comparative phrase "${phrase}" on ${routePath}`);
    }
  }

  for (const article of ALL_ARTICLES) {
    const text = JSON.stringify(article).toLowerCase();
    for (const phrase of bannedComparative) {
      assert.ok(!text.includes(phrase), `Banned comparative phrase "${phrase}" in article ${article.slug}`);
    }
  }
});

test('Editorial standardization (22/12/2026): unified dataVerificacao, 1-star-over-sales formula and zero card duplication', () => {
  // 1-star rating divided strictly by total sales floor (ignores 2-star & read comment sample)
  const yosakaRate = formatOneStarSalesRatePtBr(15, 500);
  assert.equal(yosakaRate?.percentLabel, '3%');
  assert.equal(yosakaRate?.label, '~3% considerando o número de vendas >500 vendas');

  const decimalRate = formatOneStarSalesRatePtBr(7, 500);
  assert.equal(decimalRate?.label, '~1,4% considerando o número de vendas >500 vendas');

  const highSalesRate = formatOneStarSalesRatePtBr(50, 10000);
  assert.equal(highSalesRate?.label, '~0,5% considerando o número de vendas >10 mil vendas');

  assert.equal(formatOneStarSalesRatePtBr(1, 0), null);
  assert.equal(formatOneStarSalesRatePtBr(-1, 500), null);

  // Date extraction helper
  assert.deepEqual(
    extractVerificationDates(
      'Todas as informações foram verificadas em 20/12/2026. Conferidos em 20/12/2026.'
    ),
    ['20/12/2026']
  );
  assert.deepEqual(
    extractVerificationDates(
      'Todas as informações foram verificadas em 20/12/2026. lidos em 18/12/2026.'
    ),
    ['20/12/2026', '18/12/2026']
  );

  // Single canonical date per product
  for (const prod of UNIQUE_PRODUCTS) {
    if (prod.priceInfo && prod.salesAndReviews) {
      assert.equal(
        prod.priceInfo.collectedAtBr,
        prod.salesAndReviews.collectedAtBr,
        `Divergent price vs reviews date on ${prod.id}`
      );
      assert.equal(prod.dataVerificacao, prod.priceInfo.collectedAtBr);
    } else if (prod.priceInfo) {
      assert.equal(prod.dataVerificacao, prod.priceInfo.collectedAtBr);
    } else if (prod.salesAndReviews) {
      assert.equal(prod.dataVerificacao, prod.salesAndReviews.collectedAtBr);
    }
  }

  // Article date & buyerSentiment cleanliness
  for (const article of ALL_ARTICLES) {
    const prod = getUniqueProductByOfferId(article.linkId)!;
    const expectedDate = getProductVerificationDate(prod, article.updatedAtBr);
    assert.equal(
      article.updatedAtBr,
      expectedDate,
      `Article updatedAtBr diverges from product dataVerificacao on ${article.slug}`
    );
    for (const block of article.buyerSentiment) {
      assert.ok(
        !/\d{2}\/\d{2}\/\d{4}/.test(block.subtitle),
        `Hardcoded date left in buyerSentiment subtitle on ${article.slug}: "${block.subtitle}"`
      );
      assert.ok(
        !/18,9%|1–2★|2 estrelas/i.test(`${block.subtitle} ${block.summary}`),
        `Legacy 1–2 star comment ratio leaked in buyerSentiment on ${article.slug}`
      );
    }
  }

  // Yosaka 1-star-only data & Row 3 deduplication
  const yosaka = getUniqueProductByOfferId('rocadeira-2t-gasolina-aparador-motopoda')!;
  assert.equal(yosaka.salesAndReviews?.oneStarCount, 15);
  assert.equal(yosaka.salesAndReviews?.productSalesFloor, 500);
  const trustJoined = (yosaka.sellerInfo?.trustSignals ?? []).join(' ').toLowerCase();
  const problemJoined = (yosaka.sellerInfo?.problemSignals ?? []).join(' ').toLowerCase();
  for (const dup of ['policarpo', 'mercadolíder', '50 mil', '500 unidades', '249 avaliações']) {
    assert.ok(!trustJoined.includes(dup), `Duplicate Row 1 metric "${dup}" in Yosaka trustSignals`);
  }
  for (const dup of ['15 de 1 estrela', '6 de 2 estrelas', '111 comentários', '18,9%']) {
    assert.ok(!problemJoined.includes(dup), `Duplicate Row 2 metric "${dup}" in Yosaka problemSignals`);
  }

  // Nakasaki 78cc (22/12/2026): official data & anti-hallucination 1-star guard
  const nakasaki = getUniqueProductByOfferId('rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina')!;
  assert.equal(nakasaki.brand, 'KNakasaki');
  assert.equal(nakasaki.dataVerificacao, '22/12/2026');
  assert.equal(nakasaki.indexStatus, 'complete');
  assert.equal(nakasaki.sellerInfo?.storeName, 'Led Tools');
  assert.equal(nakasaki.sellerInfo?.storeSalesLabel, '+100 mil vendas');
  assert.equal(nakasaki.salesAndReviews?.rating, '4,7 de 5');
  assert.equal(nakasaki.salesAndReviews?.totalRatings, 1097);
  assert.equal(nakasaki.salesAndReviews?.totalComments, 481);
  assert.equal(nakasaki.salesAndReviews?.productSalesFloor, 1000);
  assert.equal(nakasaki.salesAndReviews?.oneStarCount, undefined);
  assert.equal(nakasaki.warrantyReturn?.specificWarranty, '3 meses de garantia do vendedor (conforme descrição do anúncio).');
  const nakasakiSeo = getRouteSeoMeta(
    resolveRoute('/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/')
  );
  const nakasakiLd = nakasakiSeo.jsonLd.find((s) => s['@type'] === 'Product') as {
    brand?: { name?: string };
    aggregateRating?: { ratingValue?: number; ratingCount?: number };
    offers?: { price?: number; priceCurrency?: string };
  };
  assert.equal(nakasakiLd.brand?.name, 'KNakasaki');
  assert.equal(nakasakiLd.aggregateRating?.ratingValue, 4.7);
  assert.equal(nakasakiLd.aggregateRating?.ratingCount, 1097);
  assert.equal(nakasakiLd.offers?.price, 567.3);
  assert.equal(nakasakiLd.offers?.priceCurrency, 'BRL');
});

test('global search removes Em revisão, unifies labels, uses Guia da categoria without Comparativo, and trims footer query', () => {
  for (const prod of UNIQUE_PRODUCTS) {
    assert.ok(
      prod.catalogStatus === 'publicado' || prod.catalogStatus === 'revisado',
      `Unexpected catalogStatus for ${prod.id}: ${String(prod.catalogStatus)}`
    );
    const hits = searchCatalogEntries(prod.brand === 'Genérico (marca não confirmada na planilha)' ? prod.confirmedDisplayName.slice(0, 10) : prod.brand);
    for (const hit of hits) {
      assert.notEqual(hit.badge, 'Em revisão', `Badge "Em revisão" leaked for query "${prod.brand}"`);
      assert.notEqual(hit.kind, 'Modelo no catálogo', `Label "Modelo no catálogo" leaked for query "${prod.brand}"`);
      assert.notEqual(hit.kind, 'Guia comparativo', `Label "Guia comparativo" leaked for query "${prod.brand}"`);
    }
  }

  const nakasakiHits = searchCatalogEntries('Nakasaki ');
  assert.ok(nakasakiHits.length >= 3);
  const productHits = nakasakiHits.filter((h) => h.key.startsWith('prod-'));
  assert.equal(productHits.length, 2);
  for (const ph of productHits) {
    assert.equal(ph.kind, 'Análise de modelo');
    assert.notEqual(ph.badge, 'Em revisão');
  }
  const guideHit = nakasakiHits.find((h) => h.key === 'guide-rocadeiras-a-gasolina');
  assert.ok(guideHit, 'Roçadeiras guide hit missing for Nakasaki');
  assert.equal(guideHit.kind, 'Guia da categoria');
  assert.ok(
    guideHit.subtitle.startsWith('Panorama de 6 modelos de roçadeiras a gasolina (43cc a 78cc e kits com motopoda)'),
    `Unexpected guide subtitle: ${guideHit.subtitle}`
  );
  assert.ok(!guideHit.subtitle.toLowerCase().includes('comparativo'));
});

test('PRD v2.0 & 26/12/2026 SEO limits (title <= 60, description 135-155, Instagram sameAs) and helpfulFeedback helpers', () => {
  for (const r of getRegisteredRoutes()) {
    const seo = getRouteSeoMeta(resolveRoute(r.path));
    assert.ok(
      seo.title.length <= 60,
      `Title too long on ${r.path} (${seo.title.length}): ${seo.title}`
    );
    assert.ok(
      seo.description.length >= 135 && seo.description.length <= 155,
      `Description out of 135-155 range on ${r.path} (${seo.description.length}): ${seo.description}`
    );
  }

  const homeOrg = getRouteSeoMeta(resolveRoute('/')).jsonLd.find(
    (s) => s['@type'] === 'Organization'
  ) as { sameAs?: string[] } | undefined;
  assert.ok(homeOrg?.sameAs?.includes('https://www.instagram.com/guiadositio/'));

  assert.equal(
    buildHelpfulFeedbackKey('/guias//rocadeiras-a-gasolina/ '),
    'guia_do_sitio_helpful_v1:/guias/rocadeiras-a-gasolina/'
  );
  assert.equal(buildHelpfulFeedbackKey('   '), 'guia_do_sitio_helpful_v1:/');
  assert.equal(isValidHelpfulVote('sim'), true);
  assert.equal(isValidHelpfulVote('nao'), true);
  assert.equal(isValidHelpfulVote('talvez'), false);
  assert.equal(isValidHelpfulVote(null), false);
});
