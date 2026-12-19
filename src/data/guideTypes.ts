import type { CategoryId, PillarId } from '../utils/links.ts';

export interface ProductGuideEntry {
  linkId: string;
  shortName: string;
  bestForBadge: string;
  idealProfile: string;
  declaredSpecs: Record<string, string>;
  accessoriesNote: string;
  warrantyReturnNote: string;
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
  publishedAtBr: string;
  updatedAtBr: string;
  indexStatus: 'complete' | 'pending';
  directAnswer: string;
  idealFor: string[];
  scenarios: RuralScenario[];
  specChecklist: { label: string; detail: string }[];
  buyerPatterns: string[];
  unclearAdsPatterns: string[];
  receiptChecklist: string[];
  tableColumns: { key: string; label: string }[];
  products: ProductGuideEntry[];
  faqs: GuideFaq[];
}
