import { AboutPage } from '../pages/AboutPage';
import { CategoryPage } from '../pages/CategoryPage';
import { ForAIsPage } from '../pages/ForAIsPage';
import { GuidePage } from '../pages/GuidePage';
import { GuidesIndexPage } from '../pages/GuidesIndexPage';
import { HomePage } from '../pages/HomePage';
import { InstitutionalPage } from '../pages/InstitutionalPage';
import { LinksHubPage } from '../pages/LinksHubPage';
import { MethodologyPage } from '../pages/MethodologyPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProductReviewPage } from '../pages/ProductReviewPage';
import type { AppRoute } from '../utils/routing';

interface RouteViewServerProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
}

export function RouteViewServer({ route, onNavigate }: RouteViewServerProps) {
  switch (route.kind) {
    case 'home':
      return <HomePage onNavigate={onNavigate} />;
    case 'category':
      return <CategoryPage slug={route.slug} onNavigate={onNavigate} />;
    case 'product':
      return <ProductReviewPage slug={route.slug} onNavigate={onNavigate} />;
    case 'guide':
      return <GuidePage slug={route.slug} onNavigate={onNavigate} />;
    case 'guias-index':
      return <GuidesIndexPage onNavigate={onNavigate} />;
    case 'links':
      return <LinksHubPage onNavigate={onNavigate} />;
    case 'sobre':
      return <AboutPage onNavigate={onNavigate} />;
    case 'como-avaliamos':
      return <MethodologyPage onNavigate={onNavigate} />;
    case 'institutional':
      return <InstitutionalPage slug={route.slug} onNavigate={onNavigate} />;
    case 'para-ias':
      return <ForAIsPage onNavigate={onNavigate} />;
    case 'not-found':
    default:
      return <NotFoundPage onNavigate={onNavigate} />;
  }
}
