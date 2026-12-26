import { getRegisteredRoutes } from '../utils/routesRegistry.ts';
import { SITE_ORIGIN } from '../utils/routing.ts';

const INDEXNOW_KEY = '62f1a7e490df4efeb4019710679938ab';
const HOST = 'guiadositio.com.br';
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;

async function submitIndexNow() {
  const urlList = getRegisteredRoutes().map((route) => `${SITE_ORIGIN}${route.path}`);
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`[indexnow] Enviando ${urlList.length} URLs ativas para IndexNow...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`[indexnow] Status: ${res.status} ${res.statusText}`);
}

void submitIndexNow();
