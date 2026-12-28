import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
if (!fs.existsSync(distDir)) {
  console.error('[validate-seo] Pasta dist/ não encontrada.');
  process.exit(1);
}

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const errors = [];
const htmlFiles = walkHtml(distDir);
const forbiddenDirectivesRe = /\b(noarchive|nocache|nosnippet|data-nosnippet)\b/i;
let brokenLinks = 0;
let missingAlts = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    errors.push(`${rel}: <title> ausente.`);
  } else if (title.length > 65) {
    errors.push(`${rel}: <title> com ${title.length} chars (limite: 65): "${title}"`);
  }

  if (rel !== '404.html') {
    if (/noindex/i.test(html)) {
      errors.push(`${rel}: contém "noindex" indevido em rota pública.`);
    }
    if (forbiddenDirectivesRe.test(html)) {
      errors.push(`${rel}: contém diretiva proibida (NOARCHIVE/NOCACHE/NOSNIPPET/DATA-NOSNIPPET).`);
    }
    if (!/<meta\s+name="robots"\s+content="index,\s*follow/i.test(html)) {
      errors.push(`${rel}: robots index, follow ausente.`);
    }
    if (!/<meta\s+name="googlebot"\s+content="index,\s*follow"/i.test(html)) {
      errors.push(`${rel}: googlebot index, follow ausente.`);
    }
    if (!/<meta\s+name="bingbot"\s+content="index,\s*follow"/i.test(html)) {
      errors.push(`${rel}: bingbot index, follow ausente.`);
    }
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      errors.push(`${rel}: esperado exatamente 1 <h1>, encontrado ${h1Count}.`);
    }

    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
    for (const im of imgs) {
      if (im[0].includes('icon-64.png')) continue;
      const altM = im[0].match(/\balt="([^"]*)"/i);
      if (!altM || !altM[1].trim()) {
        missingAlts++;
        errors.push(`${rel}: <img> sem alt descritivo: ${im[0].slice(0, 80)}`);
      }
    }

    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/gi)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href === '/') continue;
      const clean = href.replace(/^\/|\/$/g, '');
      const asIndex = path.join(distDir, clean, 'index.html');
      const asFile = path.join(distDir, clean);
      if (!fs.existsSync(asIndex) && !(fs.existsSync(asFile) && fs.statSync(asFile).isFile())) {
        brokenLinks++;
        errors.push(`${rel}: link interno quebrado -> ${href}`);
      }
    }
  }

  if (rel === 'index.html') {
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainText = (mainMatch ? mainMatch[1] : '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const words = mainText.split(/\s+/).filter(Boolean).length;
    if (words < 450) {
      errors.push(`index.html: <main> tem apenas ${words} palavras estáticas (mínimo: 450).`);
    }
  }
}

for (const requiredFile of ['sitemap.xml', 'robots.txt', 'llms.txt']) {
  const full = path.join(distDir, requiredFile);
  if (!fs.existsSync(full)) {
    errors.push(`dist/${requiredFile} ausente.`);
  }
}

const robotsDist = fs.existsSync(path.join(distDir, 'robots.txt'))
  ? fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8')
  : '';
if (!/User-agent:\s*Bingbot/i.test(robotsDist) || !/Allow:\s*\//i.test(robotsDist)) {
  errors.push('dist/robots.txt sem liberação explícita para Bingbot.');
}

if (errors.length > 0) {
  console.error(`[validate-seo] Falhou com ${errors.length} erro(s):\n- ${errors.slice(0, 25).join('\n- ')}`);
  process.exit(1);
}

console.log(
  `[validate-seo] OK — ${htmlFiles.length} HTML verificados | 0 noindex/NOARCHIVE/NOCACHE/NOSNIPPET/DATA-NOSNIPPET | 0 H1 duplicado | ${missingAlts} alt ausente | ${brokenLinks} links internos quebrados | sitemap.xml, robots.txt e llms.txt confirmados.`
);
