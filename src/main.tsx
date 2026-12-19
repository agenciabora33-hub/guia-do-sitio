import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { preloadRouteChunk } from './components/RouteViewClient.tsx';
import './index.css';
import { resolveRoute } from './utils/routing.ts';

async function mountApp() {
  const rootElement = document.getElementById('root')!;
  const initialRoute = resolveRoute(window.location.pathname);

  if (initialRoute.kind !== 'home') {
    await preloadRouteChunk(initialRoute);
  }

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, <App />);
  } else {
    createRoot(rootElement).render(<App />);
  }
}

void mountApp();
