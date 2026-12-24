import { Suspense, lazy } from 'react';
import { HomePage } from '../pages/HomePage';
import type { AppRoute } from '../utils/routing';

const loadPillarPage = () => import('../pages/PillarPage').then((m) => ({ default: m.PillarPage }));
const loadGuidePage = () => import('../pages/GuidePage').then((m) => ({ default: m.GuidePage }));
const loadArticlePage = () =>
  import('../pages/ArticlePage').then((m) => ({ default: m.ArticlePage }));
const loadLinksHubPage = () =>
  import('../pages/LinksHubPage').then((m) => ({ default: m.LinksHubPage }));
const loadAboutPage = () => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }));
const loadMethodologyPage = () =>
  import('../pages/MethodologyPage').then((m) => ({ default: m.MethodologyPage }));
const loadForAIsPage = () => import('../pages/ForAIsPage').then((m) => ({ default: m.ForAIsPage }));
const loadComparativeEquipmentPage = () =>
  import('../pages/ComparativeEquipmentPage').then((m) => ({ default: m.ComparativeEquipmentPage }));
const loadNakasaki78ccPage = () =>
  import('../pages/Nakasaki78ccPage').then((m) => ({ default: m.Nakasaki78ccPage }));
const loadMestriM402Page = () =>
  import('../pages/MestriM402Page').then((m) => ({ default: m.MestriM402Page }));
const loadFortgFG9130Page = () =>
  import('../pages/FortgFG9130Page').then((m) => ({ default: m.FortgFG9130Page }));
const loadTheBlackTools52ccPage = () =>
  import('../pages/TheBlackTools52ccPage').then((m) => ({ default: m.TheBlackTools52ccPage }));
const loadStihlMS162Page = () =>
  import('../pages/StihlMS162Page').then((m) => ({ default: m.StihlMS162Page }));
const loadInstitutionalPage = () =>
  import('../pages/InstitutionalPage').then((m) => ({ default: m.InstitutionalPage }));
const loadTechGuidePage = () =>
  import('../pages/TechGuidePage').then((m) => ({ default: m.TechGuidePage }));
const loadBrandGuidePage = () =>
  import('../pages/BrandGuidePage').then((m) => ({ default: m.BrandGuidePage }));
const loadNotFoundPage = () =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }));

const PillarPage = lazy(loadPillarPage);
const GuidePage = lazy(loadGuidePage);
const ArticlePage = lazy(loadArticlePage);
const LinksHubPage = lazy(loadLinksHubPage);
const AboutPage = lazy(loadAboutPage);
const MethodologyPage = lazy(loadMethodologyPage);
const ForAIsPage = lazy(loadForAIsPage);
const ComparativeEquipmentPage = lazy(loadComparativeEquipmentPage);
const Nakasaki78ccPage = lazy(loadNakasaki78ccPage);
const MestriM402Page = lazy(loadMestriM402Page);
const FortgFG9130Page = lazy(loadFortgFG9130Page);
const TheBlackTools52ccPage = lazy(loadTheBlackTools52ccPage);
const StihlMS162Page = lazy(loadStihlMS162Page);
const InstitutionalPage = lazy(loadInstitutionalPage);
const TechGuidePage = lazy(loadTechGuidePage);
const BrandGuidePage = lazy(loadBrandGuidePage);
const NotFoundPage = lazy(loadNotFoundPage);

export async function preloadRouteChunk(route: AppRoute): Promise<void> {
  switch (route.kind) {
    case 'pillar':
      await loadPillarPage();
      break;
    case 'guide':
      await loadGuidePage();
      break;
    case 'article':
      await loadArticlePage();
      break;
    case 'links':
      await loadLinksHubPage();
      break;
    case 'sobre':
      await loadAboutPage();
      break;
    case 'como-avaliamos':
      await loadMethodologyPage();
      break;
    case 'para-ias':
      await loadForAIsPage();
      break;
    case 'comparativo-equipamentos-rurais':
      await loadComparativeEquipmentPage();
      break;
    case 'nakasaki-78cc':
      await loadNakasaki78ccPage();
      break;
    case 'mestri-m402':
      await loadMestriM402Page();
      break;
    case 'fortg-fg9130':
      await loadFortgFG9130Page();
      break;
    case 'the-black-tools-52cc':
      await loadTheBlackTools52ccPage();
      break;
    case 'stihl-ms-162':
      await loadStihlMS162Page();
      break;
    case 'institutional':
      await loadInstitutionalPage();
      break;
    case 'tech-guide':
      await loadTechGuidePage();
      break;
    case 'brand-guide':
      await loadBrandGuidePage();
      break;
    case 'not-found':
      await loadNotFoundPage();
      break;
    case 'home':
    default:
      break;
  }
}

export function RouteViewClient({
  route,
  onNavigate,
}: {
  route: AppRoute;
  onNavigate: (path: string) => void;
}) {
  if (route.kind === 'home') {
    return <HomePage onNavigate={onNavigate} />;
  }

  return (
    <Suspense fallback={<div className="mx-auto max-w-[1120px] px-4 py-12 min-h-[60vh]" />}>
      {route.kind === 'pillar' && <PillarPage pillarId={route.pillar} onNavigate={onNavigate} />}
      {route.kind === 'guide' && <GuidePage category={route.category} onNavigate={onNavigate} />}
      {route.kind === 'article' && <ArticlePage slug={route.slug} onNavigate={onNavigate} />}
      {route.kind === 'links' && <LinksHubPage onNavigate={onNavigate} />}
      {route.kind === 'sobre' && <AboutPage onNavigate={onNavigate} />}
      {route.kind === 'como-avaliamos' && <MethodologyPage onNavigate={onNavigate} />}
      {route.kind === 'para-ias' && <ForAIsPage onNavigate={onNavigate} />}
      {route.kind === 'comparativo-equipamentos-rurais' && (
        <ComparativeEquipmentPage onNavigate={onNavigate} />
      )}
      {route.kind === 'nakasaki-78cc' && <Nakasaki78ccPage onNavigate={onNavigate} />}
      {route.kind === 'mestri-m402' && <MestriM402Page onNavigate={onNavigate} />}
      {route.kind === 'fortg-fg9130' && <FortgFG9130Page onNavigate={onNavigate} />}
      {route.kind === 'the-black-tools-52cc' && <TheBlackTools52ccPage onNavigate={onNavigate} />}
      {route.kind === 'stihl-ms-162' && <StihlMS162Page onNavigate={onNavigate} />}
      {route.kind === 'institutional' && (
        <InstitutionalPage slug={route.slug} onNavigate={onNavigate} />
      )}
      {route.kind === 'tech-guide' && <TechGuidePage slug={route.slug} onNavigate={onNavigate} />}
      {route.kind === 'brand-guide' && (
        <BrandGuidePage slug={route.slug} onNavigate={onNavigate} />
      )}
      {route.kind === 'not-found' && <NotFoundPage onNavigate={onNavigate} />}
    </Suspense>
  );
}
