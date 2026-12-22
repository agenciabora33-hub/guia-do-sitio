/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeadManager } from './components/HeadManager';
import { Header } from './components/Header';
import { RouteViewClient } from './components/RouteViewClient';
import { TopTransparencyBar } from './components/TopTransparencyBar';
import { type AppRoute, normalizePath, resolveRoute } from './utils/routing';

interface AppProps {
  initialPath?: string;
  renderRoute?: (route: AppRoute, onNavigate: (path: string) => void) => ReactNode;
}

export default function App({ initialPath, renderRoute }: AppProps) {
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

    if (
      normalized !== currentNormalized ||
      window.location.hash !== (hashFragment ? `#${hashFragment}` : '')
    ) {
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
      <TopTransparencyBar />
      <Header currentPath={route.path} onNavigate={navigate} />

      <main className="flex-1">
        {renderRoute ? renderRoute(route, navigate) : <RouteViewClient route={route} onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
