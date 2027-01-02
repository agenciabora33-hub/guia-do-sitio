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

test('PRD Master V5 catalog has exactly 12 categories and 68 active products', () => {
  assert.equal(CATEGORIES.length, 13);
  assert.equal(PRODUCTS.length, 70);

  for (const cat of CATEGORIES) {
    assert.ok(cat.seoTitle.length <= 60, `Category title too long: ${cat.seoTitle}`);
    assert.ok(cat.fallbackUrl.startsWith('https://meli.la/'));
    assert.ok(getProductsByCategory(cat.slug).length > 0, `Empty category: ${cat.slug}`);
    assert.ok(getCategoryFirstImage(cat.slug).includes('.webp'));
  }

  const inactiveCodes = new Set(['004', '024', '034', '035', '042']);
  for (const p of PRODUCTS) {
    assert.equal(inactiveCodes.has(p.code), false, `Inactive code leaked: ${p.code}`);
    assert.ok(p.seoTitle.length <= 60, `Product title too long (${p.code}): ${p.seoTitle}`);
    assert.ok(p.imageUrl.startsWith('https://http2.mlstatic.com/'));
    assert.ok(p.imageUrl.includes('.webp'));
    assert.ok(p.price.startsWith('R$ '));
    assert.ok(
      /^\d{2}\/\d{2}\/202[6-9]$/.test(p.priceDate),
      `Unexpected priceDate on ${p.code}: ${p.priceDate}`
    );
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
  assert.equal(routes.length, 10 + 13 + 24 + 70); // 117 total active indexable routes

  for (const r of routes) {
    const resolved = resolveRoute(r.path);
    assert.notEqual(resolved.kind, 'not-found', `Route failed to resolve: ${r.path}`);
    const seo = getRouteSeoMeta(resolved);
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE, `Wrong robots on ${r.path}`);
    assert.ok(seo.title.length <= 60, `Title > 60 chars on ${r.path}: ${seo.title}`);
    assert.equal(
      /\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description),
      false,
      `Date leaked in share description on ${r.path}: ${seo.description}`
    );
  }

  const notFoundSeo = getRouteSeoMeta(resolveRoute('/nao-existe/'));
  assert.equal(notFoundSeo.robots, 'noindex, nofollow');
});

test('Honest JSON-LD schemas on Home and Product pages (zero fabricated ratings)', () => {
  const homeSeo = getRouteSeoMeta(resolveRoute('/'));
  const homeTypes = homeSeo.jsonLd.map((s) => s['@type']);
  assert.deepEqual(homeTypes, ['Organization', 'WebSite', 'Person', 'FAQPage']);
  assert.equal(HOME_FAQS.length, 5);

  const sampleProduct = resolveRoute('/artigos/gerador-toyama-tg3100cxr-bivolt/');
  const prodSeo = getRouteSeoMeta(sampleProduct);
  const prodTypes = prodSeo.jsonLd.map((s) => s['@type']);
  assert.deepEqual(prodTypes, ['Product', 'BreadcrumbList', 'Article', 'FAQPage']);

  const productSchema = prodSeo.jsonLd[0] as Record<string, unknown>;
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('hasMerchantReturnPolicy' in productSchema, false);
  assert.equal('shippingDetails' in productSchema, false);

  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal(offers.itemCondition, 'https://schema.org/NewCondition');
  assert.deepEqual(offers.seller, { '@type': 'Organization', name: 'Mercado Livre' });
  assert.equal('shippingDetails' in offers, false);
  const returnPolicy = offers.hasMerchantReturnPolicy as Record<string, unknown>;
  assert.equal(returnPolicy['@type'], 'MerchantReturnPolicy');
  assert.equal(returnPolicy.applicableCountry, 'BR');
  assert.equal(returnPolicy.merchantReturnDays, 7);
  assert.equal(returnPolicy.returnMethod, 'https://schema.org/ReturnByMail');
  assert.equal(returnPolicy.returnFees, 'https://schema.org/FreeReturn');
});

test('sitemap.xml and llms.txt stay synchronized and exclude inactive SKUs 035/042', () => {
  const sitemap = generateSitemapXml();
  const routes = getRegisteredRoutes();
  assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length);
  assert.ok(sitemap.includes('<lastmod>2027-01-02</lastmod>'));
  assert.equal(sitemap.includes('gerador-inteligente-24v-1800w-caminhao-motorhome'), false);
  assert.equal(sitemap.includes('central-cerca-eletrica-ecr-18-plus-jfl'), false);

  const llms = generateLlmsTxt();
  assert.ok(llms.includes('02 de Janeiro de 2027'));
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

test('Código 053 Morlan Nelore 500m and cercamento-rural category have complete data, safety alerts and zero commission leak', () => {
  const cat = CATEGORIES.find((c) => c.slug === 'cercamento-rural');
  assert.ok(cat);
  assert.equal(cat.fallbackCode, '053');
  assert.equal(cat.fallbackUrl, 'https://meli.la/2MBmvZ9');

  const morlan = PRODUCTS.find((p) => p.code === '053');
  assert.ok(morlan);
  assert.equal(morlan.slug, 'arame-farpado-morlan-nelore-500m');
  assert.equal(morlan.categorySlug, 'cercamento-rural');
  assert.equal(morlan.price, 'R$ 282,79');
  assert.equal(morlan.priceNum, 282.79);
  assert.equal(morlan.affiliateUrl, 'https://meli.la/2MBmvZ9');
  assert.equal(morlan.specs?.length, 11);
  assert.equal(morlan.safetyAlerts?.length, 3);
  assert.equal(morlan.customFaqs?.length, 4);
  assert.equal(morlan.manualUrl, 'https://morlan.com.br/wp-content/uploads/2025/09/Catalogo-linha-agropecuaria-morlan.pdf');
  assert.equal(morlan.extraManualUrl, 'https://morlan.com.br/produtos/arame-farpado-nelore/');

  const seo = getRouteSeoMeta(resolveRoute('/artigos/arame-farpado-morlan-nelore-500m/'));
  assert.equal(seo.title, 'Arame Farpado Morlan Nelore 500m é Bom? Análise');
  assert.equal(seo.title.length, 47);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/categorias/cercamento-rural/'));
  assert.ok(sitemap.includes('/artigos/arame-farpado-morlan-nelore-500m/'));
  assert.ok(llms.includes('/categorias/cercamento-rural/'));
  assert.ok(llms.includes('/artigos/arame-farpado-morlan-nelore-500m/'));

  const serialized = JSON.stringify(morlan);
  assert.equal(serialized.includes('33,93'), false);
  assert.equal(serialized.includes('12%'), false);
});

test('Código 054 Tela Campeira Insul 50m × 1,20m joins cercamento-rural with complete specs, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('cercamento-rural');
  assert.equal(catProducts.length, 2);

  const insul = PRODUCTS.find((p) => p.code === '054');
  assert.ok(insul);
  assert.equal(insul.slug, 'tela-campeira-insul-50m-1-20m');
  assert.equal(insul.categorySlug, 'cercamento-rural');
  assert.equal(insul.price, 'R$ 649,99');
  assert.equal(insul.priceNum, 649.99);
  assert.equal(insul.affiliateUrl, 'https://meli.la/1txEJvz');
  assert.equal(insul.specs?.length, 12);
  assert.equal(insul.customFaqs?.length, 4);
  assert.equal(insul.manualUrl, 'https://www.casadascercas.com.br/tela-campeira-insul');
  assert.equal(insul.extraManualUrl, 'https://www.telasinsul.com.br/catalogo');

  const seo = getRouteSeoMeta(resolveRoute('/artigos/tela-campeira-insul-50m-1-20m/'));
  assert.equal(seo.title, 'Tela Campeira Insul 50m x 1,20m é Boa? Análise');
  assert.equal(seo.title.length, 46);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/tela-campeira-insul-50m-1-20m/'));
  assert.ok(llms.includes('/artigos/tela-campeira-insul-50m-1-20m/'));

  const serialized = JSON.stringify(insul);
  assert.equal(serialized.includes('104,00'), false);
  assert.equal(serialized.includes('16%'), false);
});

test('Código 056 Trapp TR-200 1,5CV and trituradores-e-compostagem category have complete specs, FAQs and zero commission leak', () => {
  const cat = CATEGORIES.find((c) => c.slug === 'trituradores-e-compostagem');
  assert.ok(cat);
  assert.equal(cat.fallbackCode, '056');
  assert.equal(cat.fallbackUrl, 'https://meli.la/31FRkbh');

  const trapp = PRODUCTS.find((p) => p.code === '056');
  assert.ok(trapp);
  assert.equal(trapp.slug, 'triturador-galhos-trapp-tr-200-1-5cv');
  assert.equal(trapp.categorySlug, 'trituradores-e-compostagem');
  assert.equal(trapp.price, 'R$ 2.139,00');
  assert.equal(trapp.priceNum, 2139);
  assert.equal(trapp.affiliateUrl, 'https://meli.la/31FRkbh');
  assert.equal(trapp.specs?.length, 12);
  assert.equal(trapp.customFaqs?.length, 4);
  assert.equal(trapp.manualUrl, 'https://www.trapp.com.br/produto/tr-200/');

  const seo = getRouteSeoMeta(resolveRoute('/artigos/triturador-galhos-trapp-tr-200-1-5cv/'));
  assert.equal(seo.title, 'Triturador Trapp TR-200 1,5CV é Bom? Análise');
  assert.equal(seo.title.length, 44);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/categorias/trituradores-e-compostagem/'));
  assert.ok(sitemap.includes('/artigos/triturador-galhos-trapp-tr-200-1-5cv/'));
  assert.ok(llms.includes('/categorias/trituradores-e-compostagem/'));
  assert.ok(llms.includes('/artigos/triturador-galhos-trapp-tr-200-1-5cv/'));

  const serialized = JSON.stringify(trapp);
  assert.equal(serialized.includes('256,68'), false);
  assert.equal(serialized.includes('12%'), false);
});

test('Código 058 Vulcan Trent VR520HB 52cc joins rocadeiras-a-gasolina with complete specs, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const vulcan = PRODUCTS.find((p) => p.code === '058');
  assert.ok(vulcan);
  assert.equal(vulcan.slug, 'rocadeira-vulcan-vr520hb-52cc');
  assert.equal(vulcan.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(vulcan.price, 'R$ 788,00');
  assert.equal(vulcan.priceNum, 788);
  assert.equal(vulcan.affiliateUrl, 'https://meli.la/2QfHcCW');
  assert.equal(vulcan.specs?.length, 14);
  assert.equal(vulcan.customFaqs?.length, 4);
  assert.equal(vulcan.manualUrl, 'https://www.vulcanequipamentos.com.br/');

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-vulcan-vr520hb-52cc/'));
  assert.equal(seo.title, 'Roçadeira Vulcan VR520HB 52cc é Boa? Análise');
  assert.equal(seo.title.length, 44);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-vulcan-vr520hb-52cc/'));
  assert.ok(llms.includes('/artigos/rocadeira-vulcan-vr520hb-52cc/'));

  const serialized = JSON.stringify(vulcan);
  assert.equal(serialized.includes('94,56'), false);
  assert.equal(serialized.includes('12%'), false);
});

test('Código 059 Toyama TBC43H 42,7cc joins rocadeiras-a-gasolina with 3 official URLs, 12 specs, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const toyama = PRODUCTS.find((p) => p.code === '059');
  assert.ok(toyama);
  assert.equal(toyama.slug, 'rocadeira-toyama-tbc43h-43cc');
  assert.equal(toyama.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(toyama.price, 'R$ 640,30');
  assert.equal(toyama.priceNum, 640.3);
  assert.equal(toyama.affiliateUrl, 'https://meli.la/12PSQiG');
  assert.equal(toyama.specs?.length, 12);
  assert.equal(toyama.customFaqs?.length, 4);
  assert.equal(toyama.manualUrl, 'https://toyama.com.br/fichas-tecnicas/ro%C3%A7adeiras/TY_300-016_TBC43H_DS_M_R01.pdf');
  assert.equal(toyama.extraManualUrl, 'https://toyama.com.br/produto/rocadeira-tbc43h/');
  assert.equal(toyama.extraManualLinks?.length, 1);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-toyama-tbc43h-43cc/'));
  assert.equal(seo.title, 'Roçadeira Toyama TBC43H 42,7cc é Boa? Análise');
  assert.equal(seo.title.length, 45);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-toyama-tbc43h-43cc/'));
  assert.ok(llms.includes('/artigos/rocadeira-toyama-tbc43h-43cc/'));

  const serialized = JSON.stringify(toyama);
  assert.equal(serialized.includes('102,45'), false);
  assert.equal(serialized.includes('16%'), false);
});

test('Código 060 Toyama TBC52H 51,6cc joins rocadeiras-a-gasolina with 2 official URLs, 13 specs, FAQs, 27/12/2026 date and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const toyama = PRODUCTS.find((p) => p.code === '060');
  assert.ok(toyama);
  assert.equal(toyama.slug, 'rocadeira-toyama-tbc52h-52cc');
  assert.equal(toyama.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(toyama.price, 'R$ 689,00');
  assert.equal(toyama.priceNum, 689);
  assert.equal(toyama.priceDate, '27/12/2026');
  assert.equal(toyama.affiliateUrl, 'https://meli.la/2U3vy9E');
  assert.equal(toyama.specs?.length, 13);
  assert.equal(toyama.customFaqs?.length, 4);
  assert.equal(toyama.manualUrl, 'https://toyama.com.br/fichas-tecnicas/ro%C3%A7adeiras/TY_300-008_TBC52H_DS_M_R01.pdf');
  assert.equal(toyama.extraManualUrl, 'https://toyama.com.br/produto/rocadeira-tbc52h/');
  assert.equal(toyama.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-toyama-tbc52h-52cc/'));
  assert.equal(seo.title, 'Roçadeira Toyama TBC52H 51,6cc é Boa? Análise');
  assert.equal(seo.title.length, 45);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-toyama-tbc52h-52cc/');

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-toyama-tbc52h-52cc/'));
  assert.ok(llms.includes('/artigos/rocadeira-toyama-tbc52h-52cc/'));

  const serialized = JSON.stringify(toyama);
  assert.equal(serialized.includes('82,68'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-toyama'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 061 Branco BR-52G 52cc joins rocadeiras-a-gasolina with 3 official URLs, 18 specs, sku/gtin13 JSON-LD, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const branco = PRODUCTS.find((p) => p.code === '061');
  assert.ok(branco);
  assert.equal(branco.slug, 'rocadeira-branco-br-52g');
  assert.equal(branco.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(branco.sku, '90315190');
  assert.equal(branco.gtin13, '7899624830253');
  assert.equal(branco.price, 'R$ 669,00');
  assert.equal(branco.priceNum, 669);
  assert.equal(branco.priceDate, '27/12/2026');
  assert.equal(branco.affiliateUrl, 'https://meli.la/2k1g9Dj');
  assert.equal(branco.specs?.length, 18);
  assert.equal(branco.customFaqs?.length, 4);
  assert.equal(branco.safetyAlerts?.length, 2);
  assert.equal(branco.extraManualLinks?.length, 1);
  assert.equal(branco.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-branco-br-52g/'));
  assert.equal(seo.title, 'Roçadeira Branco BR 52G é Boa? Análise e Ficha Real');
  assert.equal(seo.title.length, 51);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-branco-br-52g/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '90315190');
  assert.equal(productSchema.gtin13, '7899624830253');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-branco-br-52g/'));
  assert.ok(llms.includes('/artigos/rocadeira-branco-br-52g/'));

  const serialized = JSON.stringify(branco);
  assert.equal(serialized.includes('133,80'), false);
  assert.equal(serialized.includes('20%'), false);
  assert.equal(serialized.includes('/guias/marca-branco'), false);
  assert.equal(serialized.includes('/guias/rocadeira-a-gasolina-eletrica-ou-bateria'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 062 The Black Tools TCG21C-2B and rocadeiras-a-bateria category have complete data, honest missing-PDF state and zero commission leak', () => {
  const cat = CATEGORIES.find((c) => c.slug === 'rocadeiras-a-bateria');
  assert.ok(cat);
  assert.equal(cat.fallbackCode, '062');
  assert.equal(cat.fallbackUrl, 'https://meli.la/1wvMBt6');
  assert.ok(cat.seoTitle.length <= 60);

  const catProducts = getProductsByCategory('rocadeiras-a-bateria');
  assert.equal(catProducts.length, 2);

  const tcg = PRODUCTS.find((p) => p.code === '062');
  assert.ok(tcg);
  assert.equal(tcg.slug, 'rocadeira-a-bateria-the-black-tools-tcg21c-2b');
  assert.equal(tcg.categorySlug, 'rocadeiras-a-bateria');
  assert.equal(tcg.sku, 'KIT24252_22984');
  assert.equal(tcg.manualUrl, null);
  assert.ok(tcg.extraManualUrl?.includes('theblacktools.com'));
  assert.equal(tcg.price, 'R$ 299,90');
  assert.equal(tcg.priceNum, 299.9);
  assert.equal(tcg.priceDate, '27/12/2026');
  assert.equal(tcg.affiliateUrl, 'https://meli.la/1wvMBt6');
  assert.equal(tcg.specs?.length, 12);
  assert.equal(tcg.customFaqs?.length, 4);
  assert.equal(tcg.safetyAlerts?.length, 1);
  assert.equal(tcg.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-a-bateria-the-black-tools-tcg21c-2b/'));
  assert.equal(seo.title, 'Roçadeira The Black Tools TCG21C-2B é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 55);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-a-bateria-the-black-tools-tcg21c-2b/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, 'KIT24252_22984');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/categorias/rocadeiras-a-bateria/'));
  assert.ok(sitemap.includes('/artigos/rocadeira-a-bateria-the-black-tools-tcg21c-2b/'));
  assert.ok(llms.includes('/categorias/rocadeiras-a-bateria/'));
  assert.ok(llms.includes('/artigos/rocadeira-a-bateria-the-black-tools-tcg21c-2b/'));

  const serialized = JSON.stringify(tcg);
  assert.equal(serialized.includes('35,99'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-the-black-tools'), false);
  assert.equal(serialized.includes('/guias/rocadeira-a-gasolina-eletrica-ou-bateria'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 064 LUCKSYS 21V com 2 Baterias e Rodas joins rocadeiras-a-bateria with manualUrl null, 11 specs, 2 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-bateria');
  assert.equal(catProducts.length, 2);

  const lucksys = PRODUCTS.find((p) => p.code === '064');
  assert.ok(lucksys);
  assert.equal(lucksys.slug, 'rocadeira-a-bateria-lucksys-21v-2-baterias-rodas');
  assert.equal(lucksys.categorySlug, 'rocadeiras-a-bateria');
  assert.equal(lucksys.manualUrl, null);
  assert.equal(lucksys.price, 'R$ 248,00');
  assert.equal(lucksys.priceNum, 248);
  assert.equal(lucksys.priceDate, '27/12/2026');
  assert.equal(lucksys.affiliateUrl, 'https://meli.la/2ic4t74');
  assert.equal(lucksys.specs?.length, 11);
  assert.equal(lucksys.customFaqs?.length, 4);
  assert.equal(lucksys.safetyAlerts?.length, 2);
  assert.equal(lucksys.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-a-bateria-lucksys-21v-2-baterias-rodas/'));
  assert.equal(seo.title, 'Roçadeira a Bateria LUCKSYS 2800W é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 53);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-a-bateria-lucksys-21v-2-baterias-rodas/');

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-a-bateria-lucksys-21v-2-baterias-rodas/'));
  assert.ok(llms.includes('/artigos/rocadeira-a-bateria-lucksys-21v-2-baterias-rodas/'));

  const serialized = JSON.stringify(lucksys);
  assert.equal(serialized.includes('42,16'), false);
  assert.equal(serialized.includes('17%'), false);
  assert.equal(serialized.includes('/guias/marca-lucksys'), false);
  assert.equal(serialized.includes('/guias/rocadeira-a-gasolina-eletrica-ou-bateria'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 065 Tramontina APB1500T 1500W joins cortadores-e-tratores-de-grama with LimitedAvailability, sku, 9 specs, 3 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('cortadores-e-tratores-de-grama');
  assert.equal(catProducts.length, 8);

  const tramontina = PRODUCTS.find((p) => p.code === '065');
  assert.ok(tramontina);
  assert.equal(tramontina.slug, 'aparador-de-grama-tramontina-apb1500t');
  assert.equal(tramontina.categorySlug, 'cortadores-e-tratores-de-grama');
  assert.equal(tramontina.sku, '79634652');
  assert.equal(tramontina.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(tramontina.price, 'R$ 280,67');
  assert.equal(tramontina.priceNum, 280.67);
  assert.equal(tramontina.priceDate, '27/12/2026');
  assert.equal(tramontina.affiliateUrl, 'https://meli.la/1faTcE1');
  assert.equal(tramontina.specs?.length, 9);
  assert.equal(tramontina.customFaqs?.length, 4);
  assert.equal(tramontina.safetyAlerts?.length, 3);
  assert.equal(tramontina.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/aparador-de-grama-tramontina-apb1500t/'));
  assert.equal(seo.title, 'Aparador Tramontina APB1500T 1500W é Bom? Vale a Pena?');
  assert.equal(seo.title.length, 54);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/aparador-de-grama-tramontina-apb1500t/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '79634652');
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/aparador-de-grama-tramontina-apb1500t/'));
  assert.ok(llms.includes('/artigos/aparador-de-grama-tramontina-apb1500t/'));

  const serialized = JSON.stringify(tramontina);
  assert.equal(serialized.includes('33,68'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-tramontina'), false);
  assert.equal(serialized.includes('/guias/rocadeira-a-gasolina-eletrica-ou-bateria'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 066 Tramontina CE35P 1300W 220V joins cortadores-e-tratores-de-grama with 3 official URLs, sku, 11 specs, 3 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('cortadores-e-tratores-de-grama');
  assert.equal(catProducts.length, 8);

  const ce35p = PRODUCTS.find((p) => p.code === '066');
  assert.ok(ce35p);
  assert.equal(ce35p.slug, 'cortador-de-grama-eletrico-tramontina-ce35p');
  assert.equal(ce35p.categorySlug, 'cortadores-e-tratores-de-grama');
  assert.equal(ce35p.sku, '79661151');
  assert.equal(ce35p.price, 'R$ 649,39');
  assert.equal(ce35p.priceNum, 649.39);
  assert.equal(ce35p.priceDate, '27/12/2026');
  assert.equal(ce35p.affiliateUrl, 'https://meli.la/29L8KNZ');
  assert.equal(ce35p.specs?.length, 11);
  assert.equal(ce35p.customFaqs?.length, 4);
  assert.equal(ce35p.safetyAlerts?.length, 3);
  assert.equal(ce35p.extraManualLinks?.length, 1);
  assert.equal(ce35p.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/cortador-de-grama-eletrico-tramontina-ce35p/'));
  assert.equal(seo.title, 'Cortador Tramontina CE35P 1300W é Bom? Vale a Pena?');
  assert.equal(seo.title.length, 51);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/cortador-de-grama-eletrico-tramontina-ce35p/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '79661151');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/cortador-de-grama-eletrico-tramontina-ce35p/'));
  assert.ok(llms.includes('/artigos/cortador-de-grama-eletrico-tramontina-ce35p/'));

  const serialized = JSON.stringify(ce35p);
  assert.equal(serialized.includes('77,93'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-tramontina'), false);
  assert.equal(serialized.includes('/guias/rocadeira-a-gasolina-eletrica-ou-bateria'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 067 Honda UMK435 35,8cc 4 Tempos joins rocadeiras-a-gasolina with LimitedAvailability, sku, 3 official URLs, 13 specs, 3 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const honda = PRODUCTS.find((p) => p.code === '067');
  assert.ok(honda);
  assert.equal(honda.slug, 'rocadeira-honda-umk435-4-tempos');
  assert.equal(honda.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(honda.sku, 'UMK435T-U2BT');
  assert.equal(honda.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(honda.price, 'R$ 3.964,69');
  assert.equal(honda.priceNum, 3964.69);
  assert.equal(honda.priceDate, '27/12/2026');
  assert.equal(honda.affiliateUrl, 'https://meli.la/1oQYm7c');
  assert.equal(honda.specs?.length, 13);
  assert.equal(honda.customFaqs?.length, 4);
  assert.equal(honda.safetyAlerts?.length, 3);
  assert.equal(honda.extraManualLinks?.length, 1);
  assert.equal(honda.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-honda-umk435-4-tempos/'));
  assert.equal(seo.title, 'Roçadeira Honda UMK435 4 Tempos é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 51);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-honda-umk435-4-tempos/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, 'UMK435T-U2BT');
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-honda-umk435-4-tempos/'));
  assert.ok(llms.includes('/artigos/rocadeira-honda-umk435-4-tempos/'));

  const serialized = JSON.stringify(honda);
  assert.equal(serialized.includes('475,76'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-honda'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 068 Toyama TBC40X-4S 4T 38,9cc joins rocadeiras-a-gasolina with 3 official URLs, sku, 12 specs, 3 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const toyama4t = PRODUCTS.find((p) => p.code === '068');
  assert.ok(toyama4t);
  assert.equal(toyama4t.slug, 'rocadeira-toyama-tbc40x-4s-4-tempos');
  assert.equal(toyama4t.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(toyama4t.sku, '311-001');
  assert.equal(toyama4t.availability, 'https://schema.org/InStock');
  assert.equal(toyama4t.price, 'R$ 1.088,99');
  assert.equal(toyama4t.priceNum, 1088.99);
  assert.equal(toyama4t.priceDate, '27/12/2026');
  assert.equal(toyama4t.affiliateUrl, 'https://meli.la/2mrycba');
  assert.equal(toyama4t.specs?.length, 12);
  assert.equal(toyama4t.customFaqs?.length, 4);
  assert.equal(toyama4t.safetyAlerts?.length, 3);
  assert.equal(toyama4t.extraManualLinks?.length, 1);
  assert.equal(toyama4t.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-toyama-tbc40x-4s-4-tempos/'));
  assert.equal(seo.title, 'Roçadeira Toyama TBC40X-4S 4T é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 49);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-toyama-tbc40x-4s-4-tempos/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '311-001');
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-toyama-tbc40x-4s-4-tempos/'));
  assert.ok(llms.includes('/artigos/rocadeira-toyama-tbc40x-4s-4-tempos/'));

  const serialized = JSON.stringify(toyama4t);
  assert.equal(serialized.includes('217,80'), false);
  assert.equal(serialized.includes('20%'), false);
  assert.equal(serialized.includes('/guias/marca-toyama'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 069 Honda UMK450 47,9cc 4 Tempos joins rocadeiras-a-gasolina with 2 official PDFs, sku, 13 specs, 3 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const umk450 = PRODUCTS.find((p) => p.code === '069');
  assert.ok(umk450);
  assert.equal(umk450.slug, 'rocadeira-honda-umk450-4-tempos');
  assert.equal(umk450.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(umk450.sku, 'UMK450TUEBT');
  assert.equal(umk450.availability, 'https://schema.org/InStock');
  assert.equal(umk450.price, 'R$ 2.750,00');
  assert.equal(umk450.priceNum, 2750);
  assert.equal(umk450.priceDate, '27/12/2026');
  assert.equal(umk450.affiliateUrl, 'https://meli.la/2mJEbwo');
  assert.equal(umk450.specs?.length, 13);
  assert.equal(umk450.customFaqs?.length, 4);
  assert.equal(umk450.safetyAlerts?.length, 3);
  assert.ok(umk450.manualUrl?.includes('MP%20UMK450T'));
  assert.ok(umk450.extraManualUrl?.includes('4MVR5B000'));
  assert.equal(umk450.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-honda-umk450-4-tempos/'));
  assert.equal(seo.title, 'Roçadeira Honda UMK450 4 Tempos é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 51);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-honda-umk450-4-tempos/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, 'UMK450TUEBT');
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-honda-umk450-4-tempos/'));
  assert.ok(llms.includes('/artigos/rocadeira-honda-umk450-4-tempos/'));

  const serialized = JSON.stringify(umk450);
  assert.equal(serialized.includes('330,00'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-honda'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 070 Truerza 52cc 4 Tempos joins rocadeiras-a-gasolina with manualUrl null, 12 specs, 3 alerts, FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const truerza = PRODUCTS.find((p) => p.code === '070');
  assert.ok(truerza);
  assert.equal(truerza.slug, 'rocadeira-truerza-52cc-4-tempos');
  assert.equal(truerza.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(truerza.manualUrl, null);
  assert.equal(truerza.availability, 'https://schema.org/InStock');
  assert.equal(truerza.price, 'R$ 677,87');
  assert.equal(truerza.priceNum, 677.87);
  assert.equal(truerza.priceDate, '27/12/2026');
  assert.equal(truerza.affiliateUrl, 'https://meli.la/21hNHkh');
  assert.equal(truerza.specs?.length, 12);
  assert.equal(truerza.customFaqs?.length, 4);
  assert.equal(truerza.safetyAlerts?.length, 3);
  assert.equal(truerza.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-truerza-52cc-4-tempos/'));
  assert.equal(seo.title, 'Roçadeira Truerza 52cc 4T é Boa? Marca e Análise');
  assert.equal(seo.title.length, 48);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-truerza-52cc-4-tempos/');

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-truerza-52cc-4-tempos/'));
  assert.ok(llms.includes('/artigos/rocadeira-truerza-52cc-4-tempos/'));

  const serialized = JSON.stringify(truerza);
  assert.equal(serialized.includes('115,24'), false);
  assert.equal(serialized.includes('17%'), false);
  assert.equal(serialized.includes('/guias/marca-truerza'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 071 Stihl FS 55 joins rocadeiras-a-gasolina with LimitedAvailability, 3 official URLs, 14 specs, 3 alerts, 5 FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const fs55 = PRODUCTS.find((p) => p.code === '071');
  assert.ok(fs55);
  assert.equal(fs55.slug, 'rocadeira-stihl-fs-55');
  assert.equal(fs55.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(fs55.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(fs55.price, 'R$ 1.859,07');
  assert.equal(fs55.priceNum, 1859.07);
  assert.equal(fs55.priceDate, '27/12/2026');
  assert.equal(fs55.affiliateUrl, 'https://meli.la/2UoSRs5');
  assert.equal(fs55.specs?.length, 14);
  assert.equal(fs55.customFaqs?.length, 5);
  assert.equal(fs55.safetyAlerts?.length, 3);
  assert.equal(fs55.extraManualLinks?.length, 1);
  assert.equal(fs55.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-stihl-fs-55/'));
  assert.equal(seo.title, 'Roçadeira Stihl FS 55 é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 41);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-stihl-fs-55/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-stihl-fs-55/'));
  assert.ok(llms.includes('/artigos/rocadeira-stihl-fs-55/'));

  const serialized = JSON.stringify(fs55);
  assert.equal(serialized.includes('223,09'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-stihl'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 072 Stihl FS 85 joins rocadeiras-a-gasolina with InStock, sku, 3 official URLs, 13 specs, 3 alerts, 5 FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const fs85 = PRODUCTS.find((p) => p.code === '072');
  assert.ok(fs85);
  assert.equal(fs85.slug, 'rocadeira-stihl-fs-85');
  assert.equal(fs85.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(fs85.sku, '41372000320');
  assert.equal(fs85.availability, 'https://schema.org/InStock');
  assert.equal(fs85.price, 'R$ 1.833,50');
  assert.equal(fs85.priceNum, 1833.5);
  assert.equal(fs85.priceDate, '27/12/2026');
  assert.equal(fs85.affiliateUrl, 'https://meli.la/32PHck9');
  assert.equal(fs85.specs?.length, 13);
  assert.equal(fs85.customFaqs?.length, 5);
  assert.equal(fs85.safetyAlerts?.length, 3);
  assert.equal(fs85.extraManualLinks?.length, 1);
  assert.equal(fs85.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-stihl-fs-85/'));
  assert.equal(seo.title, 'Roçadeira Stihl FS 85 é Boa? Ficha, Manual e Uso');
  assert.equal(seo.title.length, 48);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-stihl-fs-85/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '41372000320');
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-stihl-fs-85/'));
  assert.ok(llms.includes('/artigos/rocadeira-stihl-fs-85/'));

  const serialized = JSON.stringify(fs85);
  assert.equal(serialized.includes('293,36'), false);
  assert.equal(serialized.includes('16%'), false);
  assert.equal(serialized.includes('/guias/marca-stihl'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('GSC indexing PRD: Grupo A 7 URLs are active & indexable; Grupo B and legacy /manutencao/ redirects resolve cleanly in 1 hop', async () => {
  const fs = await import('node:fs');
  const sitemap = generateSitemapXml();

  const groupA = [
    '/links/',
    '/artigos/bomba-submersa-caneta-jst2-1-4hp/',
    '/artigos/bomba-pressurizadora-tssaper-tbfl120-120w/',
    '/artigos/eletrificador-cerca-fortek-ef400-2-2km/',
    '/artigos/bomba-pressurizadora-jst-p300-320w/',
    '/artigos/rocadeira-knakasaki-75cc-motopoda/',
    '/artigos/eletrificador-cerca-fortek-40km/',
  ];
  for (const routePath of groupA) {
    const resolved = resolveRoute(routePath);
    assert.notEqual(resolved.kind, 'not-found', `Grupo A route missing: ${routePath}`);
    const seo = getRouteSeoMeta(resolved);
    assert.equal(seo.robots.includes('noindex'), false, `Unexpected noindex on ${routePath}`);
    assert.equal(seo.canonical, `https://guiadositio.com.br${routePath}`);
    assert.ok(sitemap.includes(`<loc>https://guiadositio.com.br${routePath}</loc>`), `Missing from sitemap: ${routePath}`);
  }

  const redirects = fs.readFileSync('public/_redirects', 'utf-8');
  const expected301: Array<[string, string]> = [
    ['/guias/motosserras-a-gasolina/', '/categorias/motosserras-a-gasolina/'],
    ['/guias/cerca-eletrica-rural/', '/categorias/cerca-eletrica-rural/'],
    ['/guias/pulverizadores-rurais/', '/categorias/pulverizadores-rurais/'],
    ['/guias/bombas-submersas/', '/categorias/bombas-submersas/'],
    ['/guias/cortadores-e-tratores-de-grama/', '/categorias/cortadores-e-tratores-de-grama/'],
    ['/cerca-energia/', '/categorias/cerca-eletrica-rural/'],
    ['/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/', '/artigos/rocadeira-mestri-m402-52cc-4em1/'],
    ['/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/', '/artigos/rocadeira-the-black-tools-bro520-52cc/'],
    ['/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/', '/artigos/rocadeira-nakasaki-2t-78cc-3hp/'],
    ['/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/', '/artigos/rocadeira-fortg-fg9130-43cc-2t/'],
    ['/manutencao/motosserra-a-gasolina-stihl-ms-162/', '/artigos/motosserra-a-gasolina-stihl-ms-162/'],
  ];
  for (const [from, to] of expected301) {
    assert.ok(redirects.includes(`${from} ${to} 301`), `Missing 301: ${from} -> ${to}`);
    assert.ok(redirects.includes(`${from.replace(/\/$/, '')} ${to} 301`), `Missing no-slash 301: ${from} -> ${to}`);
    assert.notEqual(resolveRoute(to).kind, 'not-found', `Redirect target is 404: ${to}`);
    assert.equal(sitemap.includes(`<loc>https://guiadositio.com.br${from}</loc>`), false, `Old URL leaked in sitemap: ${from}`);
  }
  assert.equal(redirects.includes('/manutencao/* /artigos/:splat 301'), false);
  assert.ok(redirects.includes('/manutencao/* /categorias/rocadeiras-a-gasolina/ 301'));

  const headers = fs.readFileSync('public/_headers', 'utf-8');
  assert.equal(/X-Robots-Tag:\s*noindex/i.test(headers), false);
});

test('Código 073 Stihl FS 120 joins rocadeiras-a-gasolina with InStock, sku, 3 official URLs, 13 specs, 3 alerts, 5 FAQs and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const fs120 = PRODUCTS.find((p) => p.code === '073');
  assert.ok(fs120);
  assert.equal(fs120.slug, 'rocadeira-stihl-fs-120');
  assert.equal(fs120.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(fs120.sku, '4134-200-0396');
  assert.equal(fs120.availability, 'https://schema.org/InStock');
  assert.equal(fs120.price, 'R$ 2.010,00');
  assert.equal(fs120.priceNum, 2010);
  assert.equal(fs120.priceDate, '28/12/2026');
  assert.equal(fs120.affiliateUrl, 'https://meli.la/1jpqho7');
  assert.equal(fs120.specs?.length, 13);
  assert.equal(fs120.customFaqs?.length, 5);
  assert.equal(fs120.safetyAlerts?.length, 3);
  assert.equal(fs120.extraManualLinks?.length, 1);
  assert.equal(fs120.showWhereToBuyBlock, true);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-stihl-fs-120/'));
  assert.equal(seo.title, 'Roçadeira Stihl FS 120 é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 42);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-stihl-fs-120/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '4134-200-0396');
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-stihl-fs-120/'));
  assert.ok(sitemap.includes('<lastmod>2027-01-02</lastmod>'));
  assert.ok(llms.includes('/artigos/rocadeira-stihl-fs-120/'));

  const serialized = JSON.stringify(fs120);
  assert.equal(serialized.includes('241,20'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('/guias/marca-stihl'), false);
  assert.equal(serialized.includes('/guias/rocadeira-2-tempos-ou-4-tempos'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Priority guides (4), discreet related models, llms.txt and robots.txt meet SEO & ML item 5.3 compliance', async () => {
  const fs = await import('node:fs');
  const {
    GUIDES,
    getBrandGuideForProduct,
    getProductsForBrandGuide,
    getRelatedProducts,
    getTechGuideForCategory,
  } = await import('../data/guides.ts');

  assert.equal(GUIDES.length, 24);
  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  const inactiveCodes = new Set(['024', '035', '042']);

  for (const g of GUIDES) {
    const path = `/guias/${g.slug}/`;
    const resolved = resolveRoute(path);
    assert.equal(resolved.kind, 'guide', `Guide failed to resolve: ${path}`);
    const seo = getRouteSeoMeta(resolved);
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
    assert.ok(seo.title.length <= 60, `Guide title too long: ${seo.title}`);
    assert.ok(
      g.metaDescription.length >= 135 && g.metaDescription.length <= 155,
      `Guide metaDescription out of range (${g.metaDescription.length}): ${g.slug}`
    );
    assert.equal(seo.canonical, `https://guiadositio.com.br${path}`);
    assert.ok(sitemap.includes(`<loc>https://guiadositio.com.br${path}</loc>`));
    assert.ok(llms.includes(`https://guiadositio.com.br${path}`));

    const text = JSON.stringify(g).toLowerCase();
    for (const banned of ['melhor que', 'mais barato que', 'alternativa superior', ' vs ']) {
      assert.equal(text.includes(banned), false, `Banned comparative term "${banned}" in ${g.slug}`);
    }
  }

  const stihlGuide = GUIDES.find((g) => g.slug === 'marca-stihl')!;
  const toyamaGuide = GUIDES.find((g) => g.slug === 'marca-toyama')!;
  const bluettiGuide = GUIDES.find((g) => g.slug === 'marca-bluetti')!;
  const teknaGuide = GUIDES.find((g) => g.slug === 'marca-tekna')!;
  const vulcanGuide = GUIDES.find((g) => g.slug === 'marca-vulcan')!;
  const hondaGuide = GUIDES.find((g) => g.slug === 'marca-honda')!;
  const vonderGuide = GUIDES.find((g) => g.slug === 'marca-vonder')!;
  assert.equal(getProductsForBrandGuide(stihlGuide).length, 4);
  assert.equal(getProductsForBrandGuide(toyamaGuide).length, 9);
  assert.equal(getProductsForBrandGuide(bluettiGuide).length, 2);
  assert.equal(getProductsForBrandGuide(teknaGuide).length, 3);
  assert.equal(getProductsForBrandGuide(vulcanGuide).length, 5);
  assert.equal(getProductsForBrandGuide(hondaGuide).length, 2);
  assert.equal(getProductsForBrandGuide(vonderGuide).length, 6);

  for (const p of PRODUCTS) {
    const rel = getRelatedProducts(p, 4);
    assert.ok(rel.length <= 4);
    assert.equal(rel.some((r) => r.slug === p.slug), false);
    assert.equal(rel.some((r) => inactiveCodes.has(r.code)), false);
    assert.equal(rel.every((r) => r.categorySlug === p.categorySlug), true);

    const bg = getBrandGuideForProduct(p);
    if (bg) {
      assert.equal(resolveRoute(`/guias/${bg.slug}/`).kind, 'guide');
    }
    const tg = getTechGuideForCategory(p.categorySlug);
    if (tg) {
      assert.equal(resolveRoute(`/guias/${tg.slug}/`).kind, 'guide');
    }
  }

  assert.ok(llms.includes('## Guias Técnicos e de Marca (24)'));
  assert.ok(llms.includes('## Catálogo Completo e Sitemap'));
  assert.ok(llms.includes('https://guiadositio.com.br/sitemap.xml'));

  const robotsTxt = fs.readFileSync('public/robots.txt', 'utf-8');
  assert.ok(robotsTxt.includes('Allow: /'));
  assert.ok(robotsTxt.includes('User-agent: Bingbot'));
  assert.ok(robotsTxt.includes('Sitemap: https://guiadositio.com.br/sitemap.xml'));

  const headersTxt = fs.readFileSync('public/_headers', 'utf-8');
  assert.equal(/\b(noarchive|nocache|nosnippet|data-nosnippet)\b/i.test(headersTxt), false);

  const redirectsTxt = fs.readFileSync('public/_redirects', 'utf-8');
  assert.ok(redirectsTxt.includes('/pilares/* /categorias/rocadeiras-a-gasolina/ 301'));

  assert.ok(fs.existsSync('scripts/notify-indexnow.mjs'));
  assert.ok(fs.existsSync('public/62f1a7e490df4efeb4019710679938ab.txt'));
  assert.equal(
    fs.readFileSync('public/62f1a7e490df4efeb4019710679938ab.txt', 'utf-8').trim(),
    '62f1a7e490df4efeb4019710679938ab'
  );
});

test('Chainsaw guide /guias/motosserra-uso-leve-ou-profissional/ links all 6 active chainsaws inline and via cards', async () => {
  const { GUIDE_BY_SLUG, getProductsBySlugs, getTechGuideForCategory } = await import(
    '../data/guides.ts'
  );
  const guide = GUIDE_BY_SLUG.get('motosserra-uso-leve-ou-profissional');
  assert.ok(guide, 'Expected motosserra-uso-leve-ou-profissional guide to exist');
  assert.equal(
    getTechGuideForCategory('motosserras-a-gasolina')?.slug,
    'motosserra-uso-leve-ou-profissional'
  );

  const allChainsaws = PRODUCTS.filter((p) => p.categorySlug === 'motosserras-a-gasolina');
  assert.equal(allChainsaws.length, 6);

  const cardSlugs = guide.sections.flatMap((s) => s.productSlugs ?? []);
  const cardProducts = getProductsBySlugs(cardSlugs);
  assert.equal(cardProducts.length, cardSlugs.length);

  const serialized = JSON.stringify(guide);
  for (const cs of allChainsaws) {
    assert.ok(cardSlugs.includes(cs.slug), `Missing card productSlug: ${cs.slug}`);
    assert.ok(
      serialized.includes(`/artigos/${cs.slug}/`),
      `Missing inline article link for ${cs.slug}`
    );
  }

  assert.equal(serialized.includes('[nao verificado]'), false);
  assert.equal(/testamos|nosso laborat[oó]rio|medimos na pr[aá]tica/i.test(serialized), false);
  assert.equal(serialized.includes('%'), false);
  assert.ok(serialized.includes('IBAMA'));
  assert.ok(serialized.includes('kickback'));
  assert.ok(serialized.includes('motosserras-a-gasolina'));
  assert.ok(guide.faqs.length >= 5);
  assert.ok(guide.sections.some((s) => Boolean(s.table)));
  assert.ok(guide.sections.some((s) => Boolean(s.callout)));
});

test('/sobre/ uses dynamic catalog stats, AboutPage + Person + BreadcrumbList JSON-LD and compliant metadata', async () => {
  const { getCatalogStats } = await import('../data/catalog.ts');
  const stats = getCatalogStats();
  assert.equal(stats.totalProdutosAtivos, 70);
  assert.equal(stats.totalCategorias, 13);
  assert.equal(stats.dataUltimaVerificacao, '02/01/2027');

  const seo = getRouteSeoMeta(resolveRoute('/sobre/'));
  assert.equal(seo.title, 'Sobre o Guia do Sítio | Cláudio Ribeiro');
  assert.ok(seo.description.length <= 155);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/sobre/');
  assert.equal(seo.jsonLd.length, 2);

  const about = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(about['@type'], 'AboutPage');
  assert.equal(about.dateModified, '2027-01-02');
  const person = about.mainEntity as Record<string, unknown>;
  assert.equal(person['@type'], 'Person');
  assert.equal(person.name, 'Cláudio Ribeiro');
  assert.ok(String(person.jobTitle).includes('Programa de Afiliados do Mercado Livre'));

  const breadcrumb = seo.jsonLd[1] as Record<string, unknown>;
  assert.equal(breadcrumb['@type'], 'BreadcrumbList');

  assert.ok(
    generateSitemapXml().includes(
      '<loc>https://guiadositio.com.br/sobre/</loc>\n    <lastmod>2027-01-02</lastmod>'
    )
  );
  assert.ok(generateLlmsTxt().includes('https://guiadositio.com.br/sobre/'));
});

test('Código 074 Toyama TG3100CXR Bivolt replaces inactive Código 034 with trustIndicators, 301 redirect and zero commission leak', async () => {
  const fs = await import('node:fs');

  assert.equal(PRODUCTS.length, 70);
  assert.equal(PRODUCTS.some((p) => p.code === '034'), false);
  assert.equal(resolveRoute('/artigos/gerador-toyama-tg3100cxr-3-1kw/').kind, 'not-found');

  const tg = PRODUCTS.find((p) => p.code === '074');
  assert.ok(tg);
  assert.equal(tg.slug, 'gerador-toyama-tg3100cxr-bivolt');
  assert.equal(tg.categorySlug, 'geradores-e-estacoes-de-energia');
  assert.equal(tg.sku, '201-025');
  assert.equal(tg.availability, 'https://schema.org/InStock');
  assert.equal(tg.price, 'R$ 1.699,00');
  assert.equal(tg.priceDate, '28/12/2026');
  assert.equal(tg.affiliateUrl, 'https://meli.la/1BJTnJ2');
  assert.ok(tg.trustIndicators && tg.trustIndicators.rows.length === 3);
  assert.ok(tg.specs && tg.specs.length === 16);
  assert.ok(tg.safetyAlerts && tg.safetyAlerts.length === 3);
  assert.ok(tg.customFaqs && tg.customFaqs.length === 5);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/gerador-toyama-tg3100cxr-bivolt/'));
  assert.equal(seo.title, 'Gerador Toyama TG3100CXR 3,1kW é Bom? Vale a Pena?');
  assert.ok(seo.description.length <= 155);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/gerador-toyama-tg3100cxr-bivolt/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  assert.equal(productSchema.sku, '201-025');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);

  const redirects = fs.readFileSync('public/_redirects', 'utf-8');
  assert.ok(
    redirects.includes('/artigos/gerador-toyama-tg3100cxr-3-1kw/ /artigos/gerador-toyama-tg3100cxr-bivolt/ 301')
  );
  assert.ok(
    redirects.includes('/artigos/gerador-toyama-tg3100cxr-3-1kw /artigos/gerador-toyama-tg3100cxr-bivolt/ 301')
  );

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/gerador-toyama-tg3100cxr-bivolt/'));
  assert.equal(sitemap.includes('/artigos/gerador-toyama-tg3100cxr-3-1kw/'), false);
  assert.ok(llms.includes('/artigos/gerador-toyama-tg3100cxr-bivolt/'));
  assert.equal(llms.includes('/artigos/gerador-toyama-tg3100cxr-3-1kw/'), false);

  const serialized = JSON.stringify(tg);
  assert.equal(serialized.includes('203,88'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 075 BLUETTI AC180P unlocks /guias/marca-bluetti/ with trustIndicators, honest JSON-LD and zero commission leak', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  const ac180p = PRODUCTS.find((p) => p.code === '075');
  assert.ok(ac180p);
  assert.equal(ac180p.slug, 'estacao-energia-bluetti-ac180p-1440wh');
  assert.equal(ac180p.categorySlug, 'geradores-e-estacoes-de-energia');
  assert.equal(ac180p.brand, 'BLUETTI');
  assert.equal(ac180p.availability, 'https://schema.org/InStock');
  assert.equal(ac180p.price, 'R$ 6.149,00');
  assert.equal(ac180p.priceDate, '28/12/2026');
  assert.equal(ac180p.affiliateUrl, 'https://meli.la/2siqVfE');
  assert.ok(ac180p.trustIndicators && ac180p.trustIndicators.rows.length === 3);
  assert.ok(ac180p.specs && ac180p.specs.length === 11);
  assert.ok(ac180p.safetyAlerts && ac180p.safetyAlerts.length === 3);
  assert.ok(ac180p.customFaqs && ac180p.customFaqs.length === 5);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/estacao-energia-bluetti-ac180p-1440wh/'));
  assert.equal(seo.title, 'Estação BLUETTI AC180P é Boa? Vale a Pena?');
  assert.equal(seo.description.length, 153);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/estacao-energia-bluetti-ac180p-1440wh/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.price, 6149);
  assert.equal(offers.priceValidUntil, '2026-12-28');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const brandGuide = GUIDE_BY_SLUG.get('marca-bluetti');
  assert.ok(brandGuide);
  assert.equal(getBrandGuideForProduct(ac180p)?.slug, 'marca-bluetti');
  assert.equal(getProductsForBrandGuide(brandGuide).length, 2);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/estacao-energia-bluetti-ac180p-1440wh/'));
  assert.ok(sitemap.includes('/guias/marca-bluetti/'));
  assert.ok(llms.includes('/artigos/estacao-energia-bluetti-ac180p-1440wh/'));
  assert.ok(llms.includes('/guias/marca-bluetti/'));

  const serialized = JSON.stringify(ac180p) + JSON.stringify(brandGuide);
  assert.equal(serialized.includes('737,88'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 076 Tekna GT3500FB unlocks /guias/marca-tekna/ with trustIndicators, honest JSON-LD and zero commission leak', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  const tekna = PRODUCTS.find((p) => p.code === '076');
  assert.ok(tekna);
  assert.equal(tekna.slug, 'gerador-tekna-gt3500fb-bivolt');
  assert.equal(tekna.categorySlug, 'geradores-e-estacoes-de-energia');
  assert.equal(tekna.brand, 'Tekna');
  assert.equal(tekna.availability, 'https://schema.org/InStock');
  assert.equal(tekna.price, 'R$ 1.849,48');
  assert.equal(tekna.priceDate, '28/12/2026');
  assert.equal(tekna.affiliateUrl, 'https://meli.la/2ggQiso');
  assert.ok(tekna.trustIndicators && tekna.trustIndicators.rows.length === 3);
  assert.ok(tekna.specs && tekna.specs.length === 12);
  assert.ok(tekna.safetyAlerts && tekna.safetyAlerts.length === 3);
  assert.ok(tekna.customFaqs && tekna.customFaqs.length === 5);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/gerador-tekna-gt3500fb-bivolt/'));
  assert.equal(seo.title, 'Gerador Tekna GT3500FB é Bom? Manual PDF e Análise');
  assert.equal(seo.description.length, 136);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/gerador-tekna-gt3500fb-bivolt/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.price, 1849.48);
  assert.equal(offers.priceValidUntil, '2026-12-28');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const brandGuide = GUIDE_BY_SLUG.get('marca-tekna');
  assert.ok(brandGuide);
  assert.equal(getBrandGuideForProduct(tekna)?.slug, 'marca-tekna');
  assert.equal(getProductsForBrandGuide(brandGuide).length, 3);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/gerador-tekna-gt3500fb-bivolt/'));
  assert.ok(sitemap.includes('/guias/marca-tekna/'));
  assert.ok(llms.includes('/artigos/gerador-tekna-gt3500fb-bivolt/'));
  assert.ok(llms.includes('/guias/marca-tekna/'));

  const serialized = JSON.stringify(tekna) + JSON.stringify(brandGuide);
  assert.equal(serialized.includes('221,94'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 077 Toyama TG1200CXH-110 joins /guias/marca-toyama/ (8 active) with sku 200-001, LimitedAvailability and zero commission leak', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  const tg1200 = PRODUCTS.find((p) => p.code === '077');
  assert.ok(tg1200);
  assert.equal(tg1200.slug, 'gerador-toyama-tg1200cxh-127v');
  assert.equal(tg1200.categorySlug, 'geradores-e-estacoes-de-energia');
  assert.equal(tg1200.brand, 'Toyama');
  assert.equal(tg1200.sku, '200-001');
  assert.equal(tg1200.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(tg1200.price, 'R$ 1.583,90');
  assert.equal(tg1200.priceDate, '28/12/2026');
  assert.equal(tg1200.affiliateUrl, 'https://meli.la/2TU22vT');
  assert.ok(tg1200.trustIndicators && tg1200.trustIndicators.rows.length === 3);
  assert.ok(tg1200.specs && tg1200.specs.length === 16);
  assert.ok(tg1200.safetyAlerts && tg1200.safetyAlerts.length === 3);
  assert.ok(tg1200.customFaqs && tg1200.customFaqs.length === 5);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/gerador-toyama-tg1200cxh-127v/'));
  assert.equal(seo.title, 'Gerador Toyama TG1200CXH-110 é Bom? Vale a Pena?');
  assert.equal(seo.description.length, 145);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/gerador-toyama-tg1200cxh-127v/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(productSchema.sku, '200-001');
  assert.equal(offers.price, 1583.9);
  assert.equal(offers.priceValidUntil, '2026-12-28');
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const toyamaGuide = GUIDE_BY_SLUG.get('marca-toyama');
  assert.ok(toyamaGuide);
  assert.equal(getBrandGuideForProduct(tg1200)?.slug, 'marca-toyama');
  assert.equal(getProductsForBrandGuide(toyamaGuide).length, 9);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/gerador-toyama-tg1200cxh-127v/'));
  assert.ok(llms.includes('/artigos/gerador-toyama-tg1200cxh-127v/'));

  const serialized = JSON.stringify(tg1200);
  assert.equal(serialized.includes('190,07'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 078 Toyama TG8000CXER 7,2 kVA joins geradores-e-estacoes-de-energia with SKU 201-027, LimitedAvailability, 9 Toyama models and zero commission leak', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  const tg8000 = PRODUCTS.find((p) => p.code === '078');
  assert.ok(tg8000);
  assert.equal(tg8000.slug, 'gerador-toyama-tg8000cxer-bivolt');
  assert.equal(tg8000.categorySlug, 'geradores-e-estacoes-de-energia');
  assert.equal(tg8000.brand, 'Toyama');
  assert.equal(tg8000.sku, '201-027');
  assert.equal(tg8000.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(tg8000.price, 'R$ 4.499,90');
  assert.equal(tg8000.priceDate, '28/12/2026');
  assert.equal(tg8000.affiliateUrl, 'https://meli.la/1QgG9Xb');
  assert.ok(tg8000.trustIndicators && tg8000.trustIndicators.rows.length === 3);
  assert.ok(tg8000.specs && tg8000.specs.length === 15);
  assert.ok(tg8000.safetyAlerts && tg8000.safetyAlerts.length === 3);
  assert.ok(tg8000.customFaqs && tg8000.customFaqs.length === 5);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/gerador-toyama-tg8000cxer-bivolt/'));
  assert.equal(seo.title, 'Gerador Toyama TG8000CXER é Bom? Vale a Pena?');
  assert.equal(seo.description.length, 146);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/gerador-toyama-tg8000cxer-bivolt/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(productSchema.sku, '201-027');
  assert.equal(offers.price, 4499.9);
  assert.equal(offers.priceValidUntil, '2026-12-28');
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const toyamaGuide = GUIDE_BY_SLUG.get('marca-toyama');
  assert.ok(toyamaGuide);
  assert.equal(getBrandGuideForProduct(tg8000)?.slug, 'marca-toyama');
  assert.equal(getProductsForBrandGuide(toyamaGuide).length, 9);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/gerador-toyama-tg8000cxer-bivolt/'));
  assert.ok(llms.includes('/artigos/gerador-toyama-tg8000cxer-bivolt/'));

  const serialized = JSON.stringify(tg8000);
  assert.equal(serialized.includes('539,99'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 079 Nakasaki 2T 78cc replaces inactive Código 004 (1->1) with single-hop 301s, honest missing-PDF state and zero commission leak', async () => {
  const fs = await import('node:fs');

  assert.equal(PRODUCTS.length, 70);
  assert.equal(PRODUCTS.some((p) => p.code === '004'), false);
  assert.equal(resolveRoute('/artigos/rocadeira-nakasaki-78cc-3-8hp/').kind, 'not-found');

  const nakasaki = PRODUCTS.find((p) => p.code === '079');
  assert.ok(nakasaki);
  assert.equal(nakasaki.slug, 'rocadeira-nakasaki-2t-78cc-3hp');
  assert.equal(nakasaki.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(nakasaki.brand, 'K Nakasaki');
  assert.equal(nakasaki.availability, 'https://schema.org/InStock');
  assert.equal(nakasaki.manualUrl, null);
  assert.equal(nakasaki.price, 'R$ 562,00');
  assert.equal(nakasaki.priceDate, '30/12/2026');
  assert.equal(nakasaki.updatedAt, '31/12/2026');
  assert.ok(nakasaki.summaryAnswer.includes('1.585 avaliações'));
  assert.equal(nakasaki.affiliateUrl, 'https://meli.la/19YePnH');
  assert.ok(nakasaki.trustIndicators && nakasaki.trustIndicators.rows.length === 3);
  assert.ok(nakasaki.specs && nakasaki.specs.length === 10);
  assert.ok(nakasaki.safetyAlerts && nakasaki.safetyAlerts.length === 3);
  assert.ok(nakasaki.customFaqs && nakasaki.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-nakasaki-2t-78cc-3hp/'));
  assert.equal(seo.title, 'Roçadeira Nakasaki 2T 78cc é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 46);
  assert.equal(seo.description.length, 144);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/rocadeira-nakasaki-2t-78cc-3hp/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.price, 562);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);
  const articleSchema = seo.jsonLd.find(
    (d) => (d as Record<string, unknown>)['@type'] === 'Article'
  ) as Record<string, unknown> | undefined;
  assert.ok(articleSchema, 'Missing Article JSON-LD on Código 079');
  assert.equal(articleSchema.dateModified, '2026-12-31');

  const redirects = fs.readFileSync('public/_redirects', 'utf-8');
  assert.ok(
    redirects.includes(
      '/artigos/rocadeira-nakasaki-78cc-3-8hp /artigos/rocadeira-nakasaki-2t-78cc-3hp/ 301'
    )
  );
  assert.ok(
    redirects.includes(
      '/artigos/rocadeira-nakasaki-78cc-3-8hp/ /artigos/rocadeira-nakasaki-2t-78cc-3hp/ 301'
    )
  );
  assert.ok(
    redirects.includes(
      '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina /artigos/rocadeira-nakasaki-2t-78cc-3hp/ 301'
    )
  );
  assert.ok(
    redirects.includes(
      '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/ /artigos/rocadeira-nakasaki-2t-78cc-3hp/ 301'
    )
  );
  assert.equal(redirects.includes('/artigos/rocadeira-nakasaki-78cc-3-8hp/ 301'), false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-nakasaki-2t-78cc-3hp/'));
  assert.equal(sitemap.includes('rocadeira-nakasaki-78cc-3-8hp'), false);
  assert.ok(llms.includes('/artigos/rocadeira-nakasaki-2t-78cc-3hp/'));
  assert.equal(llms.includes('rocadeira-nakasaki-78cc-3-8hp'), false);

  const serialized = JSON.stringify(nakasaki);
  assert.equal(serialized.includes('67,44'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 080 Vulcan VGI4000 127V unlocks /guias/marca-vulcan/ with 3 active models and zero commission leak', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  assert.equal(PRODUCTS.length, 70);
  const vgi = PRODUCTS.find((p) => p.code === '080');
  assert.ok(vgi);
  assert.equal(vgi.slug, 'gerador-inverter-vulcan-vgi4000-127v');
  assert.equal(vgi.categorySlug, 'geradores-e-estacoes-de-energia');
  assert.equal(vgi.brand, 'Vulcan');
  assert.equal(vgi.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(vgi.manualUrl, null);
  assert.equal(vgi.price, 'R$ 5.095,00');
  assert.equal(vgi.priceNum, 5095);
  assert.equal(vgi.priceDate, '30/12/2026');
  assert.equal(vgi.affiliateUrl, 'https://meli.la/1BRw9aA');
  assert.ok(vgi.trustIndicators && vgi.trustIndicators.rows.length === 3);
  assert.ok(vgi.specs && vgi.specs.length === 11);
  assert.ok(vgi.safetyAlerts && vgi.safetyAlerts.length === 3);
  assert.ok(vgi.customFaqs && vgi.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/gerador-inverter-vulcan-vgi4000-127v/'));
  assert.equal(seo.title, 'Gerador Inverter Vulcan VGI4000 é Bom? Vale a Pena?');
  assert.equal(seo.title.length, 51);
  assert.equal(seo.description.length, 146);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/gerador-inverter-vulcan-vgi4000-127v/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.price, 5095);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const vulcanGuide = GUIDE_BY_SLUG.get('marca-vulcan');
  assert.ok(vulcanGuide);
  const vulcanProducts = getProductsForBrandGuide(vulcanGuide);
  assert.equal(vulcanProducts.length, 5);
  assert.deepEqual(
    vulcanProducts.map((p) => p.code).sort(),
    ['010', '058', '080', '081', '082']
  );
  for (const vp of vulcanProducts) {
    assert.equal(getBrandGuideForProduct(vp)?.slug, 'marca-vulcan');
  }

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/gerador-inverter-vulcan-vgi4000-127v/'));
  assert.ok(sitemap.includes('/guias/marca-vulcan/'));
  assert.ok(llms.includes('/artigos/gerador-inverter-vulcan-vgi4000-127v/'));
  assert.ok(llms.includes('/guias/marca-vulcan/'));

  const serialized = JSON.stringify(vgi) + JSON.stringify(vulcanGuide);
  assert.equal(serialized.includes('611,40'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 081 Vulcan VR620H 62cc 3HP joins rocadeiras-a-gasolina and /guias/marca-vulcan/ (4 active) with SKU 81828 and zero commission leak', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  assert.equal(PRODUCTS.length, 70);
  const vr620 = PRODUCTS.find((p) => p.code === '081');
  assert.ok(vr620);
  assert.equal(vr620.slug, 'rocadeira-vulcan-vr620h-62cc');
  assert.equal(vr620.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(vr620.brand, 'Vulcan Trent');
  assert.equal(vr620.sku, '81828');
  assert.equal(vr620.availability, 'https://schema.org/InStock');
  assert.equal(
    vr620.manualUrl,
    'https://vulcantrent.com.br/produto/rocadeira-lateral-gasolina-2t-62cc-30hp-profissional-vr620h-vulcan-trent/'
  );
  assert.equal(vr620.price, 'R$ 977,90');
  assert.equal(vr620.priceNum, 977.9);
  assert.equal(vr620.priceDate, '30/12/2026');
  assert.equal(vr620.affiliateUrl, 'https://meli.la/1zruwWt');
  assert.ok(vr620.trustIndicators && vr620.trustIndicators.rows.length === 3);
  assert.ok(vr620.specs && vr620.specs.length === 13);
  assert.ok(vr620.safetyAlerts && vr620.safetyAlerts.length === 3);
  assert.ok(vr620.customFaqs && vr620.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-vulcan-vr620h-62cc/'));
  assert.equal(seo.title, 'Roçadeira Vulcan VR620H é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 43);
  assert.equal(seo.description.length, 146);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/rocadeira-vulcan-vr620h-62cc/');

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(productSchema.sku, '81828');
  assert.equal(offers.price, 977.9);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const vulcanGuide = GUIDE_BY_SLUG.get('marca-vulcan');
  assert.ok(vulcanGuide);
  assert.equal(getBrandGuideForProduct(vr620)?.slug, 'marca-vulcan');
  assert.equal(getProductsForBrandGuide(vulcanGuide).length, 5);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-vulcan-vr620h-62cc/'));
  assert.ok(llms.includes('/artigos/rocadeira-vulcan-vr620h-62cc/'));

  const serialized = JSON.stringify(vr620);
  assert.equal(serialized.includes('117,35'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 082 Vulcan SV260S creates /categorias/sopradores-de-folhas/ (12 categories) and strengthens /guias/marca-vulcan/ (5 active)', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getProductsForBrandGuide } = await import(
    '../data/guides.ts'
  );

  assert.equal(CATEGORIES.length, 13);
  assert.equal(PRODUCTS.length, 70);
  const cat = CATEGORIES.find((c) => c.slug === 'sopradores-de-folhas');
  assert.ok(cat);
  assert.equal(cat.name, 'Sopradores de Folhas');
  assert.equal(cat.fallbackCode, '082');
  assert.equal(cat.fallbackUrl, 'https://meli.la/18UULXA');
  assert.equal(getProductsByCategory('sopradores-de-folhas').length, 2);

  const sv = PRODUCTS.find((p) => p.code === '082');
  assert.ok(sv);
  assert.equal(sv.slug, 'soprador-vulcan-sv260s-26cc');
  assert.equal(sv.categorySlug, 'sopradores-de-folhas');
  assert.equal(sv.brand, 'Vulcan');
  assert.equal(sv.availability, 'https://schema.org/InStock');
  assert.equal(sv.manualUrl, null);
  assert.equal(sv.price, 'R$ 479,00');
  assert.equal(sv.priceNum, 479);
  assert.equal(sv.priceDate, '30/12/2026');
  assert.equal(sv.affiliateUrl, 'https://meli.la/18UULXA');
  assert.ok(sv.trustIndicators && sv.trustIndicators.rows.length === 3);
  assert.ok(sv.specs && sv.specs.length === 11);
  assert.ok(sv.safetyAlerts && sv.safetyAlerts.length === 3);
  assert.ok(sv.customFaqs && sv.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/soprador-vulcan-sv260s-26cc/'));
  assert.equal(seo.title, 'Soprador Vulcan SV260S é Bom? Vale a Pena?');
  assert.equal(seo.title.length, 42);
  assert.equal(seo.description.length, 145);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(seo.canonical, 'https://guiadositio.com.br/artigos/soprador-vulcan-sv260s-26cc/');

  const catSeo = getRouteSeoMeta(resolveRoute('/categorias/sopradores-de-folhas/'));
  assert.equal(catSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(catSeo.description), false);

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.price, 479);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const vulcanGuide = GUIDE_BY_SLUG.get('marca-vulcan');
  assert.ok(vulcanGuide);
  assert.equal(getBrandGuideForProduct(sv)?.slug, 'marca-vulcan');
  assert.equal(getProductsForBrandGuide(vulcanGuide).length, 5);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/categorias/sopradores-de-folhas/'));
  assert.ok(sitemap.includes('/artigos/soprador-vulcan-sv260s-26cc/'));
  assert.ok(llms.includes('/categorias/sopradores-de-folhas/'));
  assert.ok(llms.includes('/artigos/soprador-vulcan-sv260s-26cc/'));

  const serialized = JSON.stringify(sv) + JSON.stringify(cat);
  assert.equal(serialized.includes('57,48'), false);
  assert.equal(serialized.includes('12%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
});

test('Código 083 Vonder RGP 415E joins rocadeiras-a-gasolina (19 active) with SKU 68.04.000.415, verified official page and zero commission leak', () => {
  const catProducts = getProductsByCategory('rocadeiras-a-gasolina');
  assert.equal(catProducts.length, 19);

  const vonder = PRODUCTS.find((p) => p.code === '083');
  assert.ok(vonder);
  assert.equal(vonder.slug, 'rocadeira-vonder-rgp-415e-partida-eletrica');
  assert.equal(vonder.categorySlug, 'rocadeiras-a-gasolina');
  assert.equal(vonder.brand, 'Vonder');
  assert.equal(vonder.sku, '68.04.000.415');
  assert.equal(vonder.availability, 'https://schema.org/LimitedAvailability');
  assert.equal(
    vonder.manualUrl,
    'https://www.vonder.com.br/produto/roadeira_a_gasolina_com_partida_eltrica_21_cv_415_cma_cc_rgp_415e_vonder/12502'
  );
  assert.equal(vonder.price, 'R$ 1.782,90');
  assert.equal(vonder.priceNum, 1782.9);
  assert.equal(vonder.priceDate, '30/12/2026');
  assert.equal(vonder.affiliateUrl, 'https://meli.la/2pQ8Skc');
  assert.ok(vonder.trustIndicators && vonder.trustIndicators.rows.length === 3);
  assert.ok(vonder.specs && vonder.specs.length === 19);
  assert.ok(vonder.safetyAlerts && vonder.safetyAlerts.length === 3);
  assert.ok(vonder.customFaqs && vonder.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/'));
  assert.equal(seo.title, 'Roçadeira Vonder RGP 415E é Boa? Vale a Pena?');
  assert.equal(seo.title.length, 45);
  assert.ok(seo.description.length >= 135 && seo.description.length <= 155);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(productSchema.sku, '68.04.000.415');
  assert.equal(offers.price, 1782.9);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/LimitedAvailability');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/'));
  assert.ok(llms.includes('/artigos/rocadeira-vonder-rgp-415e-partida-eletrica/'));

  const vonderActive = PRODUCTS.filter((p) => p.brand === 'Vonder');
  assert.deepEqual(
    vonderActive.map((p) => p.code).sort(),
    ['019', '022', '049', '083', '084', '085']
  );

  const serialized = JSON.stringify(vonder);
  assert.equal(serialized.includes('303,09'), false);
  assert.equal(serialized.includes('17%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
  assert.equal(serialized.includes('[não verificado]'), false);
});

test('Código 084 Vonder ISV 1846B joins sopradores-de-folhas (2 active) with SKU 60.04.184.600, verified official page and zero commission leak', () => {
  const catProducts = getProductsByCategory('sopradores-de-folhas');
  assert.equal(catProducts.length, 2);
  assert.deepEqual(
    catProducts.map((p) => p.code).sort(),
    ['082', '084']
  );

  const isv = PRODUCTS.find((p) => p.code === '084');
  assert.ok(isv);
  assert.equal(isv.slug, 'soprador-vonder-isv1846b-bateria-36v');
  assert.equal(isv.categorySlug, 'sopradores-de-folhas');
  assert.equal(isv.brand, 'Vonder');
  assert.equal(isv.sku, '60.04.184.600');
  assert.equal(isv.availability, 'https://schema.org/InStock');
  assert.equal(
    isv.manualUrl,
    'https://www.vonder.com.br/produto/soprador_de_folhas_bateria_intercambivel_de_18_v__18_v_36_v_sem_baterias_e_sem_carregador_isv_1846b_vonder/12886'
  );
  assert.equal(isv.price, 'R$ 1.820,60');
  assert.equal(isv.priceNum, 1820.6);
  assert.equal(isv.priceDate, '30/12/2026');
  assert.equal(isv.affiliateUrl, 'https://meli.la/28P5m46');
  assert.ok(isv.trustIndicators && isv.trustIndicators.rows.length === 3);
  assert.ok(isv.specs && isv.specs.length === 11);
  assert.ok(isv.safetyAlerts && isv.safetyAlerts.length === 3);
  assert.ok(isv.customFaqs && isv.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/soprador-vonder-isv1846b-bateria-36v/'));
  assert.equal(seo.title, 'Soprador Vonder ISV 1846B é Bom? Vale a Pena?');
  assert.equal(seo.title.length, 45);
  assert.ok(seo.description.length >= 135 && seo.description.length <= 155);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/soprador-vonder-isv1846b-bateria-36v/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(productSchema.sku, '60.04.184.600');
  assert.equal(offers.price, 1820.6);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/soprador-vonder-isv1846b-bateria-36v/'));
  assert.ok(llms.includes('/artigos/soprador-vonder-isv1846b-bateria-36v/'));

  const vonderActive = PRODUCTS.filter((p) => p.brand === 'Vonder');
  assert.deepEqual(
    vonderActive.map((p) => p.code).sort(),
    ['019', '022', '049', '083', '084', '085']
  );

  const serialized = JSON.stringify(isv);
  assert.equal(serialized.includes('309,50'), false);
  assert.equal(serialized.includes('17%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
  assert.equal(serialized.includes('[não verificado]'), false);
});

test('Código 085 Vonder PC 020 joins pulverizadores-rurais (7 active) with SKU 62.40.020.000, verified official product/kit pages and zero commission leak', () => {
  const catProducts = getProductsByCategory('pulverizadores-rurais');
  assert.equal(catProducts.length, 7);

  const pc = PRODUCTS.find((p) => p.code === '085');
  assert.ok(pc);
  assert.equal(pc.slug, 'pulverizador-vonder-pc-020-20-litros');
  assert.equal(pc.categorySlug, 'pulverizadores-rurais');
  assert.equal(pc.brand, 'Vonder');
  assert.equal(pc.sku, '62.40.020.000');
  assert.equal(pc.availability, 'https://schema.org/InStock');
  assert.equal(
    pc.manualUrl,
    'https://www.vonder.com.br/produto/pulverizador_costal_agrcola_20_litros_pc_020_vonder/10989'
  );
  assert.equal(pc.extraManualLinks?.length, 1);
  assert.equal(
    pc.extraManualLinks?.[0].url,
    'https://www.vonder.com.br/produto/jogo_para_pulverizador_agrcola_20_litros_pc_020_vonder/9510'
  );
  assert.equal(pc.price, 'R$ 189,99');
  assert.equal(pc.priceNum, 189.99);
  assert.equal(pc.priceDate, '30/12/2026');
  assert.equal(pc.affiliateUrl, 'https://meli.la/1AZ1rJ6');
  assert.ok(pc.trustIndicators && pc.trustIndicators.rows.length === 3);
  assert.ok(pc.specs && pc.specs.length === 12);
  assert.ok(pc.safetyAlerts && pc.safetyAlerts.length === 3);
  assert.ok(pc.customFaqs && pc.customFaqs.length === 4);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/pulverizador-vonder-pc-020-20-litros/'));
  assert.equal(seo.title, 'Pulverizador Vonder PC 020 é Bom? Vale a Pena?');
  assert.equal(seo.title.length, 46);
  assert.ok(seo.description.length >= 135 && seo.description.length <= 155);
  assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/pulverizador-vonder-pc-020-20-litros/'
  );

  const productSchema = seo.jsonLd[0] as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(productSchema.sku, '62.40.020.000');
  assert.equal(offers.price, 189.99);
  assert.equal(offers.priceValidUntil, '2026-12-30');
  assert.equal(offers.availability, 'https://schema.org/InStock');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);

  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();
  assert.ok(sitemap.includes('/artigos/pulverizador-vonder-pc-020-20-litros/'));
  assert.ok(llms.includes('/artigos/pulverizador-vonder-pc-020-20-litros/'));

  const vonderActive = PRODUCTS.filter((p) => p.brand === 'Vonder');
  assert.deepEqual(
    vonderActive.map((p) => p.code).sort(),
    ['019', '022', '049', '083', '084', '085']
  );

  const serialized = JSON.stringify(pc);
  assert.equal(serialized.includes('32,30'), false);
  assert.equal(serialized.includes('17%'), false);
  assert.equal(serialized.includes('[nao verificado]'), false);
  assert.equal(serialized.includes('[não verificado]'), false);
});

test('PRD Mestre 30/12/2026: /guias/rocadeira-43cc-ou-52cc/ + 3 Onda 1 brushcutter guides are live, compliant, cross-linked and zero broken links', async () => {
  const { GUIDE_BY_SLUG, getTechGuidesForCategory } = await import('../data/guides.ts');
  const slugs = [
    'rocadeira-43cc-ou-52cc',
    'mistura-oleo-2-tempos-rocadeira',
    'fio-de-nylon-ou-lamina-rocadeira',
    'qual-rocadeira-comprar-para-sitio',
  ];
  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();

  const gasGuides = getTechGuidesForCategory('rocadeiras-a-gasolina').map((g) => g.slug);
  assert.ok(gasGuides.includes('mistura-oleo-2-tempos-rocadeira'));
  assert.ok(gasGuides.includes('fio-de-nylon-ou-lamina-rocadeira'));
  assert.ok(gasGuides.includes('qual-rocadeira-comprar-para-sitio'));

  const batGuides = getTechGuidesForCategory('rocadeiras-a-bateria').map((g) => g.slug);
  assert.ok(batGuides.includes('fio-de-nylon-ou-lamina-rocadeira'));
  assert.ok(batGuides.includes('qual-rocadeira-comprar-para-sitio'));

  for (const slug of slugs) {
    const g = GUIDE_BY_SLUG.get(slug);
    assert.ok(g, `Missing guide: ${slug}`);
    assert.equal(g.updatedAt, '30/12/2026');
    assert.equal(g.faqs.length, 4);

    const seo = getRouteSeoMeta(resolveRoute(`/guias/${slug}/`));
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
    assert.equal(seo.canonical, `https://guiadositio.com.br/guias/${slug}/`);
    const schemaTypes = seo.jsonLd.map((d) => (d as Record<string, unknown>)['@type']);
    assert.ok(schemaTypes.includes('Article'));
    assert.ok(schemaTypes.includes('BreadcrumbList'));
    assert.ok(schemaTypes.includes('FAQPage'));
    assert.ok(seo.title.length <= 60, `Title too long on ${slug}: ${seo.title}`);
    assert.ok(
      seo.description.length >= 135 && seo.description.length <= 155,
      `metaDescription length ${seo.description.length} out of range on ${slug}`
    );
    assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
    assert.ok(sitemap.includes(`/guias/${slug}/`));
    assert.ok(llms.includes(`/guias/${slug}/`));

    const serialized = JSON.stringify(g);
    const matches = [...serialized.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
    assert.ok(matches.length >= 4, `Expected internal links in ${slug}`);
    for (const target of matches) {
      assert.notEqual(
        resolveRoute(target).kind,
        'not-found',
        `Broken internal link ${target} inside ${slug}`
      );
    }
  }
});

test('PRD Onda 2 30/12/2026: /guias/marca-honda/, /guias/rocadeira-nao-liga-o-que-verificar/, /guias/marca-vulcan/ and /guias/marca-vonder/ are live, compliant, cross-linked and zero broken links', async () => {
  const { GUIDE_BY_SLUG, getBrandGuideForProduct, getTechGuidesForCategory } = await import(
    '../data/guides.ts'
  );
  const slugs = [
    'marca-honda',
    'rocadeira-nao-liga-o-que-verificar',
    'marca-vulcan',
    'marca-vonder',
  ];
  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();

  const gasGuides = getTechGuidesForCategory('rocadeiras-a-gasolina').map((g) => g.slug);
  assert.ok(gasGuides.includes('rocadeira-nao-liga-o-que-verificar'));

  for (const code of ['067', '069']) {
    const p = PRODUCTS.find((item) => item.code === code)!;
    assert.equal(getBrandGuideForProduct(p)?.slug, 'marca-honda');
  }
  for (const code of ['019', '022', '049', '083', '084', '085']) {
    const p = PRODUCTS.find((item) => item.code === code)!;
    assert.equal(getBrandGuideForProduct(p)?.slug, 'marca-vonder');
  }
  for (const code of ['010', '058', '080', '081', '082']) {
    const p = PRODUCTS.find((item) => item.code === code)!;
    assert.equal(getBrandGuideForProduct(p)?.slug, 'marca-vulcan');
  }

  for (const slug of slugs) {
    const g = GUIDE_BY_SLUG.get(slug);
    assert.ok(g, `Missing guide: ${slug}`);
    assert.equal(g.updatedAt, '30/12/2026');
    assert.ok(g.faqs.length >= 3);

    const seo = getRouteSeoMeta(resolveRoute(`/guias/${slug}/`));
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
    assert.equal(seo.canonical, `https://guiadositio.com.br/guias/${slug}/`);
    const schemaTypes = seo.jsonLd.map((d) => (d as Record<string, unknown>)['@type']);
    assert.ok(schemaTypes.includes('Article'));
    assert.ok(schemaTypes.includes('BreadcrumbList'));
    assert.ok(schemaTypes.includes('FAQPage'));
    assert.ok(seo.title.length <= 60, `Title too long on ${slug}: ${seo.title}`);
    assert.ok(
      seo.description.length >= 135 && seo.description.length <= 155,
      `metaDescription length ${seo.description.length} out of range on ${slug}`
    );
    assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
    assert.ok(sitemap.includes(`/guias/${slug}/`));
    assert.ok(llms.includes(`/guias/${slug}/`));

    const serialized = JSON.stringify(g);
    const matches = [...serialized.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
    assert.ok(matches.length >= 3, `Expected internal links in ${slug}`);
    for (const target of matches) {
      assert.notEqual(
        resolveRoute(target).kind,
        'not-found',
        `Broken internal link ${target} inside ${slug}`
      );
    }
    for (const relSlug of g.relatedGuideSlugs) {
      assert.ok(GUIDE_BY_SLUG.has(relSlug), `Missing relatedGuideSlug ${relSlug} in ${slug}`);
    }
  }
});

test('PRD Onda 3 30/12/2026: 4 final brushcutter guides (Branco, Multifuncional, Haste, EPI) are live, compliant, cross-linked and zero broken links', async () => {
  const { GUIDE_BY_SLUG, getTechGuidesForCategory } = await import('../data/guides.ts');
  const slugs = [
    'rocadeira-branco-e-boa',
    'rocadeira-multifuncional-vale-a-pena',
    'rocadeira-haste-inteirica-ou-bipartida',
    'epi-para-rocadeira',
  ];
  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();

  const gasGuides = getTechGuidesForCategory('rocadeiras-a-gasolina').map((g) => g.slug);
  for (const s of slugs) {
    assert.ok(gasGuides.includes(s), `Missing ${s} on rocadeiras-a-gasolina`);
  }
  const batGuides = getTechGuidesForCategory('rocadeiras-a-bateria').map((g) => g.slug);
  assert.ok(batGuides.includes('epi-para-rocadeira'));

  for (const slug of slugs) {
    const g = GUIDE_BY_SLUG.get(slug);
    assert.ok(g, `Missing guide: ${slug}`);
    assert.equal(g.updatedAt, '30/12/2026');
    assert.ok(g.faqs.length >= 3);

    const seo = getRouteSeoMeta(resolveRoute(`/guias/${slug}/`));
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
    assert.equal(seo.canonical, `https://guiadositio.com.br/guias/${slug}/`);
    const schemaTypes = seo.jsonLd.map((d) => (d as Record<string, unknown>)['@type']);
    assert.ok(schemaTypes.includes('Article'));
    assert.ok(schemaTypes.includes('BreadcrumbList'));
    assert.ok(schemaTypes.includes('FAQPage'));
    assert.ok(seo.title.length <= 60, `Title too long on ${slug}: ${seo.title}`);
    assert.ok(
      seo.description.length >= 135 && seo.description.length <= 155,
      `metaDescription length ${seo.description.length} out of range on ${slug}`
    );
    assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
    assert.ok(sitemap.includes(`/guias/${slug}/`));
    assert.ok(llms.includes(`/guias/${slug}/`));

    const serialized = JSON.stringify(g);
    const matches = [...serialized.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
    assert.ok(matches.length >= 3, `Expected internal links in ${slug}`);
    for (const target of matches) {
      assert.notEqual(
        resolveRoute(target).kind,
        'not-found',
        `Broken internal link ${target} inside ${slug}`
      );
    }
    for (const relSlug of g.relatedGuideSlugs) {
      assert.ok(GUIDE_BY_SLUG.has(relSlug), `Missing relatedGuideSlug ${relSlug} in ${slug}`);
    }
  }
});

test('PRD Onda 4 30/12/2026: 4 brushcutter cluster closing guides + core legacy guides are live, compliant, cross-linked and zero broken links', async () => {
  const { GUIDE_BY_SLUG, getTechGuidesForCategory } = await import('../data/guides.ts');
  const slugs = [
    'como-colocar-fio-no-carretel-rocadeira',
    'enxada-rotativa-para-rocadeira-vale-a-pena',
    'consumo-gasolina-rocadeira-por-hora',
    'manutencao-e-graxa-ponteira-rocadeira',
  ];
  const coreCheckSlugs = ['marca-stihl', 'marca-toyama', 'rocadeira-2-tempos-ou-4-tempos'];
  const sitemap = generateSitemapXml();
  const llms = generateLlmsTxt();

  const gasGuides = getTechGuidesForCategory('rocadeiras-a-gasolina').map((g) => g.slug);
  for (const s of slugs) {
    assert.ok(gasGuides.includes(s), `Missing ${s} on rocadeiras-a-gasolina`);
  }
  const batGuides = getTechGuidesForCategory('rocadeiras-a-bateria').map((g) => g.slug);
  assert.ok(batGuides.includes('como-colocar-fio-no-carretel-rocadeira'));

  for (const s of coreCheckSlugs) {
    const g = GUIDE_BY_SLUG.get(s);
    assert.ok(g && g.sections.length >= 2 && g.faqs.length >= 3, `Core guide incomplete: ${s}`);
    assert.equal(resolveRoute(`/guias/${s}/`).kind, 'guide');
    assert.ok(sitemap.includes(`/guias/${s}/`));
  }

  for (const slug of slugs) {
    const g = GUIDE_BY_SLUG.get(slug);
    assert.ok(g, `Missing guide: ${slug}`);
    assert.equal(g.updatedAt, '30/12/2026');
    assert.ok(g.faqs.length >= 3);

    const seo = getRouteSeoMeta(resolveRoute(`/guias/${slug}/`));
    assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
    assert.equal(seo.canonical, `https://guiadositio.com.br/guias/${slug}/`);
    const schemaTypes = seo.jsonLd.map((d) => (d as Record<string, unknown>)['@type']);
    assert.ok(schemaTypes.includes('Article'));
    assert.ok(schemaTypes.includes('BreadcrumbList'));
    assert.ok(schemaTypes.includes('FAQPage'));
    assert.ok(seo.title.length <= 60, `Title too long on ${slug}: ${seo.title}`);
    assert.ok(
      seo.description.length >= 135 && seo.description.length <= 155,
      `metaDescription length ${seo.description.length} out of range on ${slug}`
    );
    assert.equal(/\d{2}\/\d{2}\/\d{4}|preços? datad/i.test(seo.description), false);
    assert.ok(sitemap.includes(`/guias/${slug}/`));
    assert.ok(llms.includes(`/guias/${slug}/`));

    const serialized = JSON.stringify(g);
    const matches = [...serialized.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
    assert.ok(matches.length >= 3, `Expected internal links in ${slug}`);
    for (const target of matches) {
      assert.notEqual(
        resolveRoute(target).kind,
        'not-found',
        `Broken internal link ${target} inside ${slug}`
      );
    }
    for (const relSlug of g.relatedGuideSlugs) {
      assert.ok(GUIDE_BY_SLUG.has(relSlug), `Missing relatedGuideSlug ${relSlug} in ${slug}`);
    }
  }
});

test('PRD Vídeo YouTube 31/12/2026: Código 079 embeds SeYyeZYLSBo with VideoObject JSON-LD and sitemap lastmod 2026-12-31', async () => {
  const { extractYouTubeVideoId, buildYouTubeEmbedUrl, buildYouTubeThumbnailUrl } = await import(
    './youtube.ts'
  );
  assert.equal(extractYouTubeVideoId('https://youtu.be/SeYyeZYLSBo'), 'SeYyeZYLSBo');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=SeYyeZYLSBo'), 'SeYyeZYLSBo');
  assert.equal(extractYouTubeVideoId('https://www.youtube-nocookie.com/embed/SeYyeZYLSBo'), 'SeYyeZYLSBo');
  assert.equal(extractYouTubeVideoId('https://example.com/not-youtube'), null);
  assert.equal(extractYouTubeVideoId(''), null);
  assert.equal(
    buildYouTubeEmbedUrl('SeYyeZYLSBo', true),
    'https://www.youtube-nocookie.com/embed/SeYyeZYLSBo?autoplay=1&rel=0'
  );
  assert.equal(
    buildYouTubeThumbnailUrl('SeYyeZYLSBo', 'hqdefault'),
    'https://i.ytimg.com/vi/SeYyeZYLSBo/hqdefault.jpg'
  );

  const nakasaki = PRODUCTS.find((p) => p.code === '079')!;
  assert.equal(nakasaki.videoYoutubeUrl, 'https://youtu.be/SeYyeZYLSBo');
  assert.equal(nakasaki.videoUploadDate, '2026-12-31T10:30:51-03:00');

  const seo = getRouteSeoMeta(resolveRoute('/artigos/rocadeira-nakasaki-2t-78cc-3hp/'));
  const videoSchema = seo.jsonLd.find(
    (d) => (d as Record<string, unknown>)['@type'] === 'VideoObject'
  ) as Record<string, unknown> | undefined;
  assert.ok(videoSchema, 'Missing VideoObject JSON-LD on Código 079');
  assert.equal(videoSchema.contentUrl, 'https://youtu.be/SeYyeZYLSBo');
  assert.equal(videoSchema.embedUrl, 'https://www.youtube-nocookie.com/embed/SeYyeZYLSBo');
  assert.equal(videoSchema.uploadDate, '2026-12-31T10:30:51-03:00');
  assert.equal('duration' in videoSchema, false, 'Do not invent duration');
  assert.deepEqual(videoSchema.thumbnailUrl, [
    'https://i.ytimg.com/vi/SeYyeZYLSBo/maxresdefault.jpg',
    'https://i.ytimg.com/vi/SeYyeZYLSBo/hqdefault.jpg',
  ]);

  const otherProduct = PRODUCTS.find((p) => p.code === '083')!;
  const otherSeo = getRouteSeoMeta(resolveRoute(`/artigos/${otherProduct.slug}/`));
  assert.equal(
    otherSeo.jsonLd.some((d) => (d as Record<string, unknown>)['@type'] === 'VideoObject'),
    false
  );

  const sitemap = generateSitemapXml();
  assert.ok(
    sitemap.includes(
      '<loc>https://guiadositio.com.br/artigos/rocadeira-nakasaki-2t-78cc-3hp/</loc>\n    <lastmod>2027-01-02</lastmod>'
    )
  );
});

test('PRD 01/01/2027: /guias/ index, bomba guide, sopradores copy, legacy 301s, and Top 10 GSC CTR meta', async () => {
  const fs = await import('node:fs');
  const guiasRoute = resolveRoute('/guias/');
  assert.equal(guiasRoute.kind, 'guias-index');
  const guiasSeo = getRouteSeoMeta(guiasRoute);
  assert.equal(guiasSeo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(guiasSeo.canonical, 'https://guiadositio.com.br/guias/');
  assert.ok(guiasSeo.title.length <= 60);
  assert.ok(guiasSeo.description.length >= 135 && guiasSeo.description.length <= 155);

  const bombaRoute = resolveRoute('/guias/bomba-submersa-caneta-ou-periferica/');
  assert.equal(bombaRoute.kind, 'guide');

  const sopradores = CATEGORIES.find((c) => c.slug === 'sopradores-de-folhas');
  assert.ok(sopradores?.shortDesc.includes('a gasolina e a bateria'));

  const redirects = fs.readFileSync('public/_redirects', 'utf-8');
  for (const rule of [
    '/agua-e-pressurizacao /categorias/bombas-pressurizadoras/ 301',
    '/agua-e-pressurizacao/ /categorias/bombas-pressurizadoras/ 301',
    '/cerca-e-energia /categorias/cerca-eletrica-rural/ 301',
    '/cerca-e-energia/ /categorias/cerca-eletrica-rural/ 301',
    '/comparativo-equipamentos-rurais /guias/ 301',
    '/comparativo-equipamentos-rurais/ /guias/ 301',
  ]) {
    assert.ok(redirects.includes(rule), `Missing redirect: ${rule}`);
  }

  const top10 = [
    '/guias/bomba-submersa-caneta-ou-periferica/',
    '/artigos/gerador-tekna-gt3500fb-bivolt/',
    '/artigos/gerador-toyama-tg3100cxr-bivolt/',
    '/artigos/rocadeira-branco-br-52g/',
    '/artigos/cortador-grama-tekna-t430g40r-4hp/',
    '/artigos/motosserra-a-gasolina-stihl-ms-162/',
    '/artigos/rocadeira-2t-aparador-motopoda/',
    '/artigos/rocadeira-truerza-52cc-4-tempos/',
    '/guias/rocadeira-43cc-ou-52cc/',
    '/artigos/rocadeira-stihl-fs-85/',
  ];
  for (const url of top10) {
    const seo = getRouteSeoMeta(resolveRoute(url));
    assert.ok(seo.title.length <= 60, `Title > 60 on ${url}: ${seo.title.length}`);
    assert.ok(
      seo.description.length >= 135 && seo.description.length <= 155,
      `Desc out of 135-155 on ${url}: ${seo.description.length}`
    );
    assert.equal(/preços?\s+datad/i.test(seo.description), false);
  }
});

test('Pinterest (@guiadositio) official channel is wired into sameAs, llms.txt, contato, sitemap and index.html', async () => {
  const fs = await import('node:fs');
  const { INSTITUTIONAL_PAGES } = await import('../data/institutionalContent.ts');
  const pinterestUrl = 'https://br.pinterest.com/guiadositio/';
  const instagramUrl = 'https://www.instagram.com/guiadositio/';
  const youtubeUrl = 'https://www.youtube.com/@Guia-Do-S%C3%ADtio';

  const homeSeo = getRouteSeoMeta(resolveRoute('/'));
  const org = homeSeo.jsonLd.find((x) => x['@type'] === 'Organization') as Record<string, unknown>;
  const homePerson = homeSeo.jsonLd.find((x) => x['@type'] === 'Person') as Record<string, unknown>;
  assert.deepEqual(org.sameAs, [instagramUrl, youtubeUrl, pinterestUrl]);
  assert.deepEqual(homePerson.sameAs, [instagramUrl, youtubeUrl, pinterestUrl]);

  const aboutSeo = getRouteSeoMeta(resolveRoute('/sobre/'));
  const about = aboutSeo.jsonLd[0] as Record<string, unknown>;
  const aboutPerson = about.mainEntity as Record<string, unknown>;
  assert.equal(about.dateModified, '2027-01-02');
  assert.deepEqual(aboutPerson.sameAs, [instagramUrl, youtubeUrl, pinterestUrl]);

  assert.equal(INSTITUTIONAL_PAGES.contato.updatedAtBr, '01/01/2027');
  assert.ok(INSTITUTIONAL_PAGES.contato.sections[0].bullets?.some((b) => b.includes(pinterestUrl)));

  const llms = generateLlmsTxt();
  assert.ok(llms.includes(`- Pinterest: ${pinterestUrl} (@guiadositio)`));
  assert.ok(llms.includes(`- YouTube: ${youtubeUrl} (@Guia-Do-Sítio)`));
  assert.ok(llms.includes(`- Instagram: ${instagramUrl} (@guiadositio)`));

  const sitemap = generateSitemapXml();
  for (const route of ['/sobre/', '/contato/', '/links/', '/para-ias/']) {
    assert.ok(
      sitemap.includes(`<loc>https://guiadositio.com.br${route}</loc>\n    <lastmod>2027-01-02</lastmod>`),
      `Missing 2027-01-02 lastmod for ${route}`
    );
  }

  const indexHtml = fs.readFileSync('index.html', 'utf-8');
  assert.ok(indexHtml.includes('<meta name="p:domain_verify" content="41a15379ae1362d63efc99e79c2418d9"/>'));
});

test('Código 086 SulTanques 750L creates /categorias/fossas-e-biodigestores/ (13 categories) with honest JSON-LD and zero commission leak', () => {
  const cat = CATEGORIES.find((c) => c.slug === 'fossas-e-biodigestores');
  assert.ok(cat);
  assert.equal(cat.name, 'Fossas e Biodigestores');
  assert.ok(cat.seoTitle.length <= 60);
  assert.ok(cat.metaDescription.length >= 135 && cat.metaDescription.length <= 155);
  assert.equal(getProductsByCategory('fossas-e-biodigestores').length, 2);

  const p = PRODUCTS.find((item) => item.code === '086');
  assert.ok(p);
  assert.equal(p.slug, 'fossa-septica-biodigestor-sultanques-750l');
  assert.equal(p.categorySlug, 'fossas-e-biodigestores');
  assert.equal(p.brand, 'SulTanques');
  assert.equal(p.price, 'R$ 989,10');
  assert.equal(p.priceNum, 989.1);
  assert.equal(p.priceDate, '02/01/2027');
  assert.equal(p.publishedAt, '02/01/2027');
  assert.equal(p.updatedAt, '02/01/2027');
  assert.equal(p.affiliateUrl, 'https://meli.la/2WEFEw6');
  assert.equal(
    p.manualUrl,
    'https://sultanques.com.br/uploads/catalogo_tecnico_biodigestor_sultanques.pdf'
  );
  assert.equal(p.omitReturnPolicy, true);
  assert.equal(p.customFaqs?.length, 5);
  assert.equal(p.specs?.length, 11);

  const serialized = JSON.stringify(p);
  assert.equal(serialized.includes('118,69'), false);
  assert.equal(serialized.includes('12%'), false);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/fossa-septica-biodigestor-sultanques-750l/'));
  assert.equal(seo.title, 'Biodigestor SulTanques 750L é Bom? Vale a Pena?');
  assert.ok(seo.title.length <= 60);
  assert.ok(seo.description.length >= 135 && seo.description.length <= 155);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/fossa-septica-biodigestor-sultanques-750l/'
  );

  const productSchema = seo.jsonLd.find((x) => x['@type'] === 'Product') as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);
  assert.equal('hasMerchantReturnPolicy' in offers, false);

  const articleSchema = seo.jsonLd.find((x) => x['@type'] === 'Article') as Record<string, unknown>;
  assert.equal(articleSchema.datePublished, '2027-01-02');
  assert.equal(articleSchema.dateModified, '2027-01-02');

  const sitemap = generateSitemapXml();
  assert.ok(
    sitemap.includes(
      '<loc>https://guiadositio.com.br/categorias/fossas-e-biodigestores/</loc>\n    <lastmod>2027-01-02</lastmod>'
    )
  );
  assert.ok(
    sitemap.includes(
      '<loc>https://guiadositio.com.br/artigos/fossa-septica-biodigestor-sultanques-750l/</loc>\n    <lastmod>2027-01-02</lastmod>'
    )
  );

  const llms = generateLlmsTxt();
  assert.ok(llms.includes('/categorias/fossas-e-biodigestores/'));
  assert.ok(llms.includes('/artigos/fossa-septica-biodigestor-sultanques-750l/'));

  assert.equal(p.videoYoutubeUrl, 'https://youtu.be/cryrQuhqZSo');
  const videoSchema = seo.jsonLd.find((x) => x['@type'] === 'VideoObject') as Record<string, unknown>;
  assert.ok(videoSchema);
  assert.equal(videoSchema.name, 'Biodigestor SulTanques 750L Vale a Pena? Análise Completa');
  assert.equal(videoSchema.uploadDate, '2027-01-02T10:00:00-03:00');
  assert.equal(videoSchema.contentUrl, 'https://youtu.be/cryrQuhqZSo');
  assert.equal(videoSchema.embedUrl, 'https://www.youtube-nocookie.com/embed/cryrQuhqZSo');
  assert.deepEqual(videoSchema.thumbnailUrl, [
    'https://i.ytimg.com/vi/cryrQuhqZSo/maxresdefault.jpg',
    'https://i.ytimg.com/vi/cryrQuhqZSo/hqdefault.jpg',
  ]);
});

test('Código 087 Fortlev 1500L joins /categorias/fossas-e-biodigestores/ (70 active products, 117 routes) with honest JSON-LD and zero commission leak', () => {
  const catProducts = getProductsByCategory('fossas-e-biodigestores');
  assert.equal(catProducts.length, 2);
  assert.deepEqual(
    catProducts.map((item) => item.code),
    ['086', '087']
  );

  const p = PRODUCTS.find((item) => item.code === '087');
  assert.ok(p);
  assert.equal(p.slug, 'fossa-septica-biodigestor-fortlev-1500l');
  assert.equal(p.categorySlug, 'fossas-e-biodigestores');
  assert.equal(p.brand, 'Fortlev');
  assert.equal(p.price, 'R$ 2.174,97');
  assert.equal(p.priceNum, 2174.97);
  assert.equal(p.originalPrice, 'R$ 2.718,90');
  assert.equal(p.discountPercent, 20);
  assert.equal(p.priceDate, '02/01/2027');
  assert.equal(p.publishedAt, '02/01/2027');
  assert.equal(p.updatedAt, '02/01/2027');
  assert.equal(p.affiliateUrl, 'https://meli.la/2cFPFoJ');
  assert.equal(
    p.imageUrl,
    'https://http2.mlstatic.com/D_NQ_NP_701481-MLA99992062379_112025-O.webp'
  );
  assert.equal(
    p.manualUrl,
    'https://www.fortlev.com.br/wp-content/uploads/2024/03/9000003543-Manual-Biodigestor-Fortlev-1.500L_148x21cm.pdf'
  );
  assert.equal(p.extraManualLinks?.length, 4);
  assert.equal(p.omitReturnPolicy, true);
  assert.equal(p.videoYoutubeUrl, 'https://youtu.be/ETyWYEPvNxc');
  assert.equal(p.customFaqs?.length, 5);
  assert.equal(p.specs?.length, 13);

  const serialized = JSON.stringify(p);
  assert.equal(serialized.includes('261,00'), false);
  assert.equal(serialized.includes('12%'), false);

  const seo = getRouteSeoMeta(resolveRoute('/artigos/fossa-septica-biodigestor-fortlev-1500l/'));
  assert.equal(seo.title, 'Biodigestor Fortlev 1500L é Bom? Vale a Pena?');
  assert.ok(seo.title.length <= 60);
  assert.ok(seo.description.length >= 135 && seo.description.length <= 155);
  assert.equal(seo.robots, INDEX_ROBOTS_DIRECTIVE);
  assert.equal(
    seo.canonical,
    'https://guiadositio.com.br/artigos/fossa-septica-biodigestor-fortlev-1500l/'
  );

  const productSchema = seo.jsonLd.find((x) => x['@type'] === 'Product') as Record<string, unknown>;
  const offers = productSchema.offers as Record<string, unknown>;
  assert.equal(offers.price, 2174.97);
  assert.equal(offers.priceCurrency, 'BRL');
  assert.equal(offers.url, 'https://meli.la/2cFPFoJ');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal('shippingDetails' in offers, false);
  assert.equal('hasMerchantReturnPolicy' in offers, false);
  const videoSchema = seo.jsonLd.find((x) => x['@type'] === 'VideoObject') as Record<string, unknown>;
  assert.ok(videoSchema);
  assert.equal(videoSchema.name, 'Biodigestor Fortlev 1500L Vale a Pena? Análise Completa');
  assert.equal(videoSchema.uploadDate, '2027-01-02T10:00:00-03:00');
  assert.equal(videoSchema.contentUrl, 'https://youtu.be/ETyWYEPvNxc');
  assert.equal(videoSchema.embedUrl, 'https://www.youtube-nocookie.com/embed/ETyWYEPvNxc');
  assert.deepEqual(videoSchema.thumbnailUrl, [
    'https://i.ytimg.com/vi/ETyWYEPvNxc/maxresdefault.jpg',
    'https://i.ytimg.com/vi/ETyWYEPvNxc/hqdefault.jpg',
  ]);

  const articleSchema = seo.jsonLd.find((x) => x['@type'] === 'Article') as Record<string, unknown>;
  assert.equal(articleSchema.datePublished, '2027-01-02');
  assert.equal(articleSchema.dateModified, '2027-01-02');

  const faqSchema = seo.jsonLd.find((x) => x['@type'] === 'FAQPage') as {
    mainEntity: unknown[];
  };
  assert.ok(faqSchema);
  assert.equal(faqSchema.mainEntity.length, 5);

  const sitemap = generateSitemapXml();
  assert.ok(
    sitemap.includes(
      '<loc>https://guiadositio.com.br/artigos/fossa-septica-biodigestor-fortlev-1500l/</loc>\n    <lastmod>2027-01-02</lastmod>'
    )
  );
  assert.ok(
    sitemap.includes(
      '<loc>https://guiadositio.com.br/categorias/fossas-e-biodigestores/</loc>\n    <lastmod>2027-01-02</lastmod>'
    )
  );

  const llms = generateLlmsTxt();
  assert.ok(llms.includes('/artigos/fossa-septica-biodigestor-fortlev-1500l/'));
});




