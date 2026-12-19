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

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) {
      return normalizePath(initialPath);
    }
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    if (typeof window === 'undefined') return;
    const [cleanPath, hashFragment] = targetPath.split('#');
    const normalized = normalizePath(cleanPath || '/');
    const currentNormalized = normalizePath(window.location.pathname);
    const fullTarget = hashFragment ? `${normalized}#${hashFragment}` : normalized;

    if (normalized !== currentNormalized || window.location.hash !== (hashFragment ? `#${hashFragment}` : '')) {
      window.history.pushState(null, '', fullTarget);
      setPathname(normalized);
    }

    if (hashFragment) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashFragment);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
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
