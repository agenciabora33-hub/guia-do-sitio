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
    if (!/<meta\s+name="googlebot"\s+content="index,\s*follow"/i.test(html)) {
      errors.push(`${rel}: googlebot index, follow ausente.`);
    }
    if (!/<meta\s+name="bingbot"\s+content="index,\s*follow"/i.test(html)) {
      errors.push(`${rel}: bingbot index, follow ausente.`);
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

if (errors.length > 0) {
  console.error(`[validate-seo] Falhou com ${errors.length} erro(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(`[validate-seo] OK — ${htmlFiles.length} arquivos HTML verificados (zero noindex público, titles <= 65 chars).`);
