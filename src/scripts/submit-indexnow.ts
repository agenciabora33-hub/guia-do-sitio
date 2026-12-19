import { getIndexableRoutes } from '../utils/routesRegistry.ts';
import { buildCanonicalUrl } from '../utils/routing.ts';

const INDEXNOW_HOST = 'guiadositio.com.br';
const INDEXNOW_KEY = '62f1a7e490df4efeb4019710679938ab';
const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

async function submitIndexNow() {
  const indexableRoutes = getIndexableRoutes();
  const urlList = indexableRoutes.map((route) => buildCanonicalUrl(route.path));

  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  };

  if (process.argv.includes('--dry-run')) {
    console.log('[indexnow] Dry run — payload que seria enviado para', INDEXNOW_ENDPOINT);
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => '');
    throw new Error(
      `[indexnow] Falha HTTP ${response.status} ${response.statusText}${details ? `: ${details}` : ''}`
    );
  }

  console.log(
    `[indexnow] OK (HTTP ${response.status}) — ${urlList.length} URL(s) enviadas para ${INDEXNOW_ENDPOINT}.`
  );
}

submitIndexNow().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
