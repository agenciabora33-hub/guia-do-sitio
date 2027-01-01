import { lazy, Suspense } from 'react';
import { HomePage } from '../pages/HomePage';
import type { AppRoute } from '../utils/routing';

const CategoryPage = lazy(() =>
  import('../pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ProductReviewPage = lazy(() =>
  import('../pages/ProductReviewPage').then((m) => ({ default: m.ProductReviewPage }))
);
const GuidePage = lazy(() =>
  import('../pages/GuidePage').then((m) => ({ default: m.GuidePage }))
);
const GuidesIndexPage = lazy(() =>
  import('../pages/GuidesIndexPage').then((m) => ({ default: m.GuidesIndexPage }))
);
const LinksHubPage = lazy(() =>
  import('../pages/LinksHubPage').then((m) => ({ default: m.LinksHubPage }))
);
const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const MethodologyPage = lazy(() =>
  import('../pages/MethodologyPage').then((m) => ({ default: m.MethodologyPage }))
);
const InstitutionalPage = lazy(() =>
  import('../pages/InstitutionalPage').then((m) => ({ default: m.InstitutionalPage }))
);
const ForAIsPage = lazy(() =>
  import('../pages/ForAIsPage').then((m) => ({ default: m.ForAIsPage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export function preloadRouteChunk(route: AppRoute): Promise<unknown> {
  switch (route.kind) {
    case 'category':
      return import('../pages/CategoryPage');
    case 'product':
      return import('../pages/ProductReviewPage');
    case 'guide':
      return import('../pages/GuidePage');
    case 'guias-index':
      return import('../pages/GuidesIndexPage');
    case 'links':
      return import('../pages/LinksHubPage');
    case 'sobre':
      return import('../pages/AboutPage');
    case 'como-avaliamos':
      return import('../pages/MethodologyPage');
    case 'institutional':
      return import('../pages/InstitutionalPage');
    case 'para-ias':
      return import('../pages/ForAIsPage');
    case 'not-found':
      return import('../pages/NotFoundPage');
    case 'home':
    default:
      return Promise.resolve();
  }
}

interface RouteViewClientProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
}

export function RouteViewClient({ route, onNavigate }: RouteViewClientProps) {
  if (route.kind === 'home') {
    return <HomePage onNavigate={onNavigate} />;
  }

  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#4A4E47]">Carregando...</div>}>
      {route.kind === 'category' && <CategoryPage slug={route.slug} onNavigate={onNavigate} />}
      {route.kind === 'product' && <ProductReviewPage slug={route.slug} onNavigate={onNavigate} />}
      {route.kind === 'guide' && <GuidePage slug={route.slug} onNavigate={onNavigate} />}
      {route.kind === 'guias-index' && <GuidesIndexPage onNavigate={onNavigate} />}
      {route.kind === 'links' && <LinksHubPage onNavigate={onNavigate} />}
      {route.kind === 'sobre' && <AboutPage onNavigate={onNavigate} />}
      {route.kind === 'como-avaliamos' && <MethodologyPage onNavigate={onNavigate} />}
      {route.kind === 'institutional' && (
        <InstitutionalPage slug={route.slug} onNavigate={onNavigate} />
      )}
      {route.kind === 'para-ias' && <ForAIsPage onNavigate={onNavigate} />}
      {route.kind === 'not-found' && <NotFoundPage onNavigate={onNavigate} />}
    </Suspense>
  );
}
