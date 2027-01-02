import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES, PRODUCTS } from '../data/catalog.ts';
import { getRegisteredRoutes, AUDIT_LASTMOD } from '../utils/routesRegistry.ts';
import { resolveRoute } from '../utils/routing.ts';
import { getRouteSeoMeta } from '../utils/seo.ts';

const isDist = process.argv.includes('--dist');
const errors: string[] = [];

// 1. Validate catalog dataset
if (CATEGORIES.length !== 13) {
  errors.push(`Esperadas 13 categorias ativas, encontradas ${CATEGORIES.length}.`);
}
if (PRODUCTS.length !== 70) {
  errors.push(`Esperados 70 produtos ativos, encontrados ${PRODUCTS.length}.`);
}

const inactiveCodes = new Set(['004', '024', '034', '035', '042']);
const seenCodes = new Set<string>();
const seenSlugs = new Set<string>();
const categorySlugs = new Set(CATEGORIES.map((c) => c.slug));

for (const c of CATEGORIES) {
  if (c.seoTitle.length > 60) {
    errors.push(`Categoria ${c.slug}: seoTitle > 60 chars (${c.seoTitle.length}).`);
  }
  if (!c.fallbackUrl.startsWith('https://meli.la/')) {
    errors.push(`Categoria ${c.slug}: fallbackUrl inválido (${c.fallbackUrl}).`);
  }
}

const forbiddenPhrases = [
  /foto oficial do an[uú]ncio pendente/i,
  /pre[cç]o pendente/i,
  /nosso laborat[oó]rio/i,
  /medimos na pr[aá]tica/i,
  /\btestamos\b/i,
];

for (const p of PRODUCTS) {
  if (inactiveCodes.has(p.code)) {
    errors.push(`Código inativo ${p.code} presente no catálogo ativo.`);
  }
  if (seenCodes.has(p.code)) {
    errors.push(`Código duplicado: ${p.code}`);
  }
  seenCodes.add(p.code);

  if (seenSlugs.has(p.slug)) {
    errors.push(`Slug duplicado: ${p.slug}`);
  }
  seenSlugs.add(p.slug);

  if (!categorySlugs.has(p.categorySlug)) {
    errors.push(`Produto ${p.code} aponta para categoria inexistente: ${p.categorySlug}`);
  }
  if (p.seoTitle.length > 60) {
    errors.push(`Produto ${p.code} (${p.slug}): seoTitle > 60 chars (${p.seoTitle.length}).`);
  }
  if (!p.imageUrl.startsWith('https://http2.mlstatic.com/') || !p.imageUrl.includes('.webp')) {
    errors.push(`Produto ${p.code}: imageUrl inválido ou não-.webp (${p.imageUrl}).`);
  }
  if (!p.price.startsWith('R$ ') || !/^\d{2}\/\d{2}\/202[6-9]$/.test(p.priceDate)) {
    errors.push(`Produto ${p.code}: preço/data inválido (${p.price} / ${p.priceDate}).`);
  }
  if (!p.affiliateUrl.startsWith('https://meli.la/')) {
    errors.push(`Produto ${p.code}: affiliateUrl inválido (${p.affiliateUrl}).`);
  }

  const combined = `${p.summaryAnswer} ${p.manualNote} ${p.thermometer} ${p.pros.join(' ')} ${p.cons.join(' ')}`;
  for (const re of forbiddenPhrases) {
    if (re.test(combined)) {
      errors.push(`Produto ${p.code}: frase proibida detectada (${re}).`);
    }
  }
}

// 2. Validate routes & SEO metadata
const routes = getRegisteredRoutes();
for (const r of routes) {
  const resolved = resolveRoute(r.path);
  if (resolved.kind === 'not-found') {
    errors.push(`Rota registrada resolve para not-found: ${r.path}`);
    continue;
  }
  const seo = getRouteSeoMeta(resolved);
  if (seo.robots.includes('noindex')) {
    errors.push(`Rota pública ${r.path} possui noindex em seo.ts.`);
  }
  if (seo.title.length > 60) {
    errors.push(`Rota ${r.path}: title > 60 chars (${seo.title.length}): "${seo.title}"`);
  }
}

// 3. Validate _redirects & _headers & robots.txt
const redirectsText = fs.readFileSync(path.resolve(process.cwd(), 'public/_redirects'), 'utf-8');
const requiredRedirects = [
  '/sitemap/IndexNow /sitemap.xml 301',
  '/artigos/gerador-toyama-tg3100cxr-3-1kw/ /artigos/gerador-toyama-tg3100cxr-bivolt/ 301',
  '/artigos/gerador-inteligente-24v-1800w-caminhao-motorhome/ /categorias/geradores-e-estacoes-de-energia/ 301',
  '/artigos/central-cerca-eletrica-ecr-18-plus-jfl/ /categorias/cerca-eletrica-rural/ 301',
  '/manutencao/ /categorias/rocadeiras-a-gasolina/ 301',
  '/pulverizacao/ /categorias/pulverizadores-rurais/ 301',
  '/agua-irrigacao/ /categorias/bombas-pressurizadoras/ 301',
  '/agua-e-pressurizacao/ /categorias/bombas-pressurizadoras/ 301',
  '/cerca-energia/ /categorias/cerca-eletrica-rural/ 301',
  '/cerca-e-energia/ /categorias/cerca-eletrica-rural/ 301',
  '/comparativo-equipamentos-rurais/ /guias/ 301',
  '/guias/rocadeiras-a-gasolina/ /categorias/rocadeiras-a-gasolina/ 301',
  '/guias/motosserras-a-gasolina/ /categorias/motosserras-a-gasolina/ 301',
  '/guias/cerca-eletrica-rural/ /categorias/cerca-eletrica-rural/ 301',
  '/guias/pulverizadores-rurais/ /categorias/pulverizadores-rurais/ 301',
  '/guias/bombas-submersas/ /categorias/bombas-submersas/ 301',
  '/guias/cortadores-e-tratores-de-grama/ /categorias/cortadores-e-tratores-de-grama/ 301',
  '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/ /artigos/rocadeira-mestri-m402-52cc-4em1/ 301',
  '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/ /artigos/rocadeira-the-black-tools-bro520-52cc/ 301',
  '/manutencao/* /categorias/rocadeiras-a-gasolina/ 301',
  '/pilares/* /categorias/rocadeiras-a-gasolina/ 301',
];
for (const rule of requiredRedirects) {
  if (!redirectsText.includes(rule)) {
    errors.push(`public/_redirects sem regra obrigatória: ${rule}`);
  }
}

const headersText = fs.readFileSync(path.resolve(process.cwd(), 'public/_headers'), 'utf-8');
if (/X-Robots-Tag:\s*noindex/i.test(headersText)) {
  errors.push('public/_headers contém X-Robots-Tag: noindex.');
}
if (/\b(noarchive|nocache|nosnippet|data-nosnippet)\b/i.test(headersText)) {
  errors.push('public/_headers contém diretiva proibida para Bing/Copilot.');
}

const robotsText = fs.readFileSync(path.resolve(process.cwd(), 'public/robots.txt'), 'utf-8');
if (!/User-agent:\s*Bingbot/i.test(robotsText) || !/Sitemap:\s*https:\/\/guiadositio\.com\.br\/sitemap\.xml/i.test(robotsText)) {
  errors.push('public/robots.txt sem liberação explícita de Bingbot ou Sitemap.');
}

// 4. Post-build dist/ checks
if (isDist) {
  const distDir = path.resolve(process.cwd(), 'dist');
  const walkHtml = (dir: string): string[] => {
    const out: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walkHtml(full));
      else if (entry.name.endsWith('.html')) out.push(full);
    }
    return out;
  };

  const htmlFiles = walkHtml(distDir);
  for (const file of htmlFiles) {
    const rel = path.relative(distDir, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf-8');
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title || title.length > 65) {
      errors.push(`dist/${rel}: <title> inválido ou > 65 chars (${title.length}).`);
    }
    if (rel !== '404.html') {
      if (/noindex/i.test(html)) {
        errors.push(`dist/${rel}: contém "noindex" indevido em rota pública.`);
      }
      if (/\b(noarchive|nocache|nosnippet|data-nosnippet)\b/i.test(html)) {
        errors.push(`dist/${rel}: contém diretiva proibida (NOARCHIVE/NOCACHE/NOSNIPPET/DATA-NOSNIPPET).`);
      }
      if (!/<meta\s+name="googlebot"\s+content="index,\s*follow"/i.test(html)) {
        errors.push(`dist/${rel}: falta googlebot index, follow.`);
      }
      if (!/<meta\s+name="bingbot"\s+content="index,\s*follow"/i.test(html)) {
        errors.push(`dist/${rel}: falta bingbot index, follow.`);
      }
      const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
      if (h1Count !== 1) {
        errors.push(`dist/${rel}: esperado 1 <h1>, encontrado ${h1Count}.`);
      }
      for (const im of html.matchAll(/<img\b[^>]*>/gi)) {
        if (im[0].includes('icon-64.png')) continue;
        const altM = im[0].match(/\balt="([^"]*)"/i);
        if (!altM || !altM[1].trim()) {
          errors.push(`dist/${rel}: <img> sem alt descritivo.`);
          break;
        }
      }
      for (const m of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/gi)) {
        const href = m[1];
        if (href === '/') continue;
        const clean = href.replace(/^\/|\/$/g, '');
        const asIndex = path.join(distDir, clean, 'index.html');
        const asFile = path.join(distDir, clean);
        if (!fs.existsSync(asIndex) && !(fs.existsSync(asFile) && fs.statSync(asFile).isFile())) {
          errors.push(`dist/${rel}: link interno quebrado -> ${href}`);
        }
      }
    }
    if (rel === 'sobre/index.html') {
      if (!html.includes('AboutPage') || !html.includes('Person') || !html.includes('BreadcrumbList')) {
        errors.push('dist/sobre/index.html: JSON-LD AboutPage/Person/BreadcrumbList incompleto.');
      }
      if (html.includes('[nao verificado]')) {
        errors.push('dist/sobre/index.html: contém token cru [nao verificado].');
      }
    }
    if (rel === 'index.html') {
      const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
      const text = (mainMatch ? mainMatch[1] : '')
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const words = text.split(/\s+/).filter(Boolean).length;
      if (words < 450) {
        errors.push(`dist/index.html: <main> tem apenas ${words} palavras (mínimo: 450).`);
      }
    }
    if (rel.startsWith('artigos/') && rel.endsWith('/index.html')) {
      const ctaCount = (html.match(/Valor Atual no Mercado Livre/g) || []).length;
      if (ctaCount < 2) {
        errors.push(`dist/${rel}: esperado >= 2 CTAs "Valor Atual no Mercado Livre", encontrado ${ctaCount}.`);
      }
      if (!html.includes('Manual vs Anúncio')) {
        errors.push(`dist/${rel}: bloco "Manual vs Anúncio" ausente.`);
      }
      if (!html.includes('Termômetro do anúncio no Mercado Livre')) {
        errors.push(`dist/${rel}: bloco "Termômetro do anúncio no Mercado Livre" ausente.`);
      }
      if (
        !html.includes('Outros modelos já analisados') &&
        !html.includes('Continue navegando em')
      ) {
        errors.push(`dist/${rel}: bloco de modelos relacionados / navegação interna ausente.`);
      }
      if (
        !html.includes('https://schema.org/InStock') &&
        !html.includes('https://schema.org/LimitedAvailability')
      ) {
        errors.push(`dist/${rel}: offers.availability ausente no JSON-LD.`);
      }
      const articleSlug = rel.replace(/^artigos\//, '').replace(/\/index\.html$/, '');
      const matchedProduct = PRODUCTS.find((item) => item.slug === articleSlug);
      if (!matchedProduct?.omitReturnPolicy && !html.includes('hasMerchantReturnPolicy')) {
        errors.push(`dist/${rel}: offers.hasMerchantReturnPolicy ausente no JSON-LD.`);
      }
      if (html.includes('shippingDetails')) {
        errors.push(`dist/${rel}: shippingDetails não deve ser fabricado para links de afiliado.`);
      }
    }
  }

  for (const requiredFile of ['sitemap.xml', 'robots.txt', 'llms.txt']) {
    if (!fs.existsSync(path.join(distDir, requiredFile))) {
      errors.push(`dist/${requiredFile} ausente.`);
    }
  }

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  if (locCount !== routes.length) {
    errors.push(`dist/sitemap.xml tem ${locCount} URLs, esperado ${routes.length}.`);
  }
  if (!sitemap.includes(`<lastmod>${AUDIT_LASTMOD}</lastmod>`)) {
    errors.push(`dist/sitemap.xml sem lastmod ${AUDIT_LASTMOD}.`);
  }
  if (
    sitemap.includes('gerador-inteligente-24v-1800w-caminhao-motorhome') ||
    sitemap.includes('central-cerca-eletrica-ecr-18-plus-jfl')
  ) {
    errors.push('dist/sitemap.xml contém URL de produto inativo (035/042).');
  }
}

if (errors.length > 0) {
  console.error(`[validate-site] FALHOU (${errors.length} erros):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

if (isDist) {
  console.log(
    `[validate-site] Relatório dist/: ${CATEGORIES.length} categorias · ${PRODUCTS.length} produtos ativos · ${routes.length} URLs indexáveis | 0 noindex/NOARCHIVE/NOCACHE/NOSNIPPET/DATA-NOSNIPPET | 0 links internos quebrados | 100% alt em fotos de produto | 1 H1 por página | sitemap.xml, robots.txt e llms.txt confirmados.`
  );
} else {
  console.log(
    `[validate-site] OK (pré-build) — ${CATEGORIES.length} categorias · ${PRODUCTS.length} produtos ativos · ${routes.length} URLs indexáveis.`
  );
}
