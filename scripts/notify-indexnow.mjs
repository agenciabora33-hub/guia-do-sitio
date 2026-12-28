import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://guiadositio.com.br';
const HOST = 'guiadositio.com.br';
const DEFAULT_KEY = '62f1a7e490df4efeb4019710679938ab';
const INDEXNOW_KEY = (process.env.INDEXNOW_KEY || DEFAULT_KEY).trim();
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');
const MANIFEST_PATH = path.join(ROOT_DIR, '.indexnow-manifest.json');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const explicitUrls = args
  .filter((arg) => !arg.startsWith('--'))
  .map((arg) => (arg.startsWith('http') ? arg : `${SITE_ORIGIN}${arg.startsWith('/') ? arg : `/${arg}`}`));

function ensureKeyFile() {
  const keyFile = path.join(ROOT_DIR, 'public', `${INDEXNOW_KEY}.txt`);
  if (!/^[a-f0-9]{32}$/i.test(INDEXNOW_KEY)) {
    throw new Error(`INDEXNOW_KEY inválida (esperado 32 caracteres hex): "${INDEXNOW_KEY}"`);
  }
  if (!fs.existsSync(keyFile)) {
    throw new Error(`Arquivo de verificação IndexNow ausente: public/${INDEXNOW_KEY}.txt`);
  }
  const content = fs.readFileSync(keyFile, 'utf-8').trim();
  if (content !== INDEXNOW_KEY) {
    throw new Error(`Conteúdo de public/${INDEXNOW_KEY}.txt não coincide com INDEXNOW_KEY.`);
  }
}

function buildCurrentManifest() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error('dist/sitemap.xml não encontrado. Rode "npm run build" antes de notificar o IndexNow.');
  }
  const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const manifest = {};

  for (const match of locMatches) {
    const url = match[1].trim();
    const pathname = new URL(url).pathname;
    const htmlFile =
      pathname === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, pathname.replace(/^\/|\/$/g, ''), 'index.html');
    const hash = fs.existsSync(htmlFile)
      ? crypto.createHash('sha256').update(fs.readFileSync(htmlFile)).digest('hex')
      : 'missing';
    manifest[url] = hash;
  }

  return manifest;
}

function computeChangedUrls(prev, current) {
  const changed = new Set();
  for (const [url, hash] of Object.entries(current)) {
    if (!(url in prev) || prev[url] !== hash) {
      changed.add(url);
    }
  }
  for (const url of Object.keys(prev)) {
    if (!(url in current)) {
      changed.add(url);
    }
  }
  return [...changed].sort();
}

async function main() {
  ensureKeyFile();

  let currentManifest = null;
  let urlList = explicitUrls;

  if (urlList.length === 0) {
    currentManifest = buildCurrentManifest();
    const prevManifest = fs.existsSync(MANIFEST_PATH)
      ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'))
      : {};
    urlList = computeChangedUrls(prevManifest, currentManifest);
  }

  if (urlList.length === 0) {
    console.log('[indexnow] Nenhuma URL nova, alterada ou removida desde o último envio.');
    return;
  }

  if (urlList.length > 10000) {
    urlList = urlList.slice(0, 10000);
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  if (dryRun) {
    console.log(`[indexnow] Dry-run: ${urlList.length} URL(s) seriam enviadas:`);
    for (const u of urlList) console.log(`  - ${u}`);
    return;
  }

  console.log(`[indexnow] Enviando ${urlList.length} URL(s) alterada(s)/nova(s)/removida(s) para api.indexnow.org...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`[indexnow] Status: ${res.status} ${res.statusText}`);

  if (res.ok && currentManifest) {
    fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(currentManifest, null, 2)}\n`, 'utf-8');
    console.log('[indexnow] Manifesto local (.indexnow-manifest.json) atualizado.');
  } else if (!res.ok) {
    const body = await res.text().catch(() => '');
    console.error(`[indexnow] Falha ao notificar (${res.status}): ${body.slice(0, 300)}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`[indexnow] Erro: ${err.message}`);
  process.exit(1);
});
