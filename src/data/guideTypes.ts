import type { CategoryId, PillarId } from '../utils/links.ts';

export interface ProductGuideEntry {
  linkId: string;
  shortName: string;
  idealProfile: string;
  declaredSpecs: Record<string, string>;
  buyerNotes: string;
  attentionPoint: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface RuralScenario {
  propertyProfile: string;
  recommendedChoice: string;
  avoidIf: string;
}

export interface TechnicalGuide {
  category: CategoryId;
  pillar: PillarId;
  slug: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  directAnswer: string;
  idealFor: string[];
  scenarios: RuralScenario[];
  specChecklist: { label: string; detail: string }[];
  buyerPatterns: string[];
  tableColumns: { key: string; label: string }[];
  products: ProductGuideEntry[];
  faqs: GuideFaq[];
}
