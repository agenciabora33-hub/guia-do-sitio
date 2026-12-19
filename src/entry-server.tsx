import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { RouteViewServer } from './components/RouteViewServer.tsx';

export function renderAppHtml(pathname: string): string {
  return renderToString(
    <App
      initialPath={pathname}
      renderRoute={(route, onNavigate) => <RouteViewServer route={route} onNavigate={onNavigate} />}
    />
  );
}
