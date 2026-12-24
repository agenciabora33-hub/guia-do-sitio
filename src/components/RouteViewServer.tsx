import { AboutPage } from '../pages/AboutPage';
import { ArticlePage } from '../pages/ArticlePage';
import { BrandGuidePage } from '../pages/BrandGuidePage';
import { ComparativeEquipmentPage } from '../pages/ComparativeEquipmentPage';
import { ForAIsPage } from '../pages/ForAIsPage';
import { FortgFG9130Page } from '../pages/FortgFG9130Page';
import { GuidePage } from '../pages/GuidePage';
import { HomePage } from '../pages/HomePage';
import { InstitutionalPage } from '../pages/InstitutionalPage';
import { LinksHubPage } from '../pages/LinksHubPage';
import { MestriM402Page } from '../pages/MestriM402Page';
import { MethodologyPage } from '../pages/MethodologyPage';
import { Nakasaki78ccPage } from '../pages/Nakasaki78ccPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PillarPage } from '../pages/PillarPage';
import { StihlMS162Page } from '../pages/StihlMS162Page';
import { TechGuidePage } from '../pages/TechGuidePage';
import { TheBlackTools52ccPage } from '../pages/TheBlackTools52ccPage';
import type { AppRoute } from '../utils/routing';

export function RouteViewServer({
  route,
  onNavigate,
}: {
  route: AppRoute;
  onNavigate: (path: string) => void;
}) {
  switch (route.kind) {
    case 'home':
      return <HomePage onNavigate={onNavigate} />;
    case 'pillar':
      return <PillarPage pillarId={route.pillar} onNavigate={onNavigate} />;
    case 'guide':
      return <GuidePage category={route.category} onNavigate={onNavigate} />;
    case 'article':
      return <ArticlePage slug={route.slug} onNavigate={onNavigate} />;
    case 'links':
      return <LinksHubPage onNavigate={onNavigate} />;
    case 'sobre':
      return <AboutPage onNavigate={onNavigate} />;
    case 'como-avaliamos':
      return <MethodologyPage onNavigate={onNavigate} />;
    case 'para-ias':
      return <ForAIsPage onNavigate={onNavigate} />;
    case 'comparativo-equipamentos-rurais':
      return <ComparativeEquipmentPage onNavigate={onNavigate} />;
    case 'nakasaki-78cc':
      return <Nakasaki78ccPage onNavigate={onNavigate} />;
    case 'mestri-m402':
      return <MestriM402Page onNavigate={onNavigate} />;
    case 'fortg-fg9130':
      return <FortgFG9130Page onNavigate={onNavigate} />;
    case 'the-black-tools-52cc':
      return <TheBlackTools52ccPage onNavigate={onNavigate} />;
    case 'stihl-ms-162':
      return <StihlMS162Page onNavigate={onNavigate} />;
    case 'institutional':
      return <InstitutionalPage slug={route.slug} onNavigate={onNavigate} />;
    case 'tech-guide':
      return <TechGuidePage slug={route.slug} onNavigate={onNavigate} />;
    case 'brand-guide':
      return <BrandGuidePage slug={route.slug} onNavigate={onNavigate} />;
    case 'not-found':
    default:
      return <NotFoundPage onNavigate={onNavigate} />;
  }
}
