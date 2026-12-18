/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeadManager } from './components/HeadManager';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import { LinksHubPage } from './pages/LinksHubPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PillarPage } from './pages/PillarPage';
import { normalizePath, resolveRoute } from './utils/routing';

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState(null, '', normalized);
      setPathname(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const route = resolveRoute(pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1C1B18]">
      <HeadManager route={route} />
      <Header currentPath={route.path} onNavigate={navigate} />

      <main className="flex-1">
        {route.kind === 'home' && <HomePage onNavigate={navigate} />}
        {route.kind === 'pillar' && (
          <PillarPage pillarId={route.pillar} onNavigate={navigate} />
        )}
        {route.kind === 'guide' && (
          <GuidePage category={route.category} onNavigate={navigate} />
        )}
        {route.kind === 'article' && (
          <ArticlePage slug={route.slug} onNavigate={navigate} />
        )}
        {route.kind === 'links' && <LinksHubPage onNavigate={navigate} />}
        {route.kind === 'sobre' && <AboutPage onNavigate={navigate} />}
        {route.kind === 'como-avaliamos' && <MethodologyPage onNavigate={navigate} />}
        {route.kind === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
