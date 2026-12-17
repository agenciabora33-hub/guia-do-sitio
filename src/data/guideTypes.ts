import type { CategoryId, PillarId } from '../utils/links';

export interface ProductGuideEntry {
  linkId: string;
  shortName: string;
  idealProfile: string;
  declaredSpecs: Record<string, string>;
  buyerNotes: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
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
  specChecklist: { label: string; detail: string }[];
  buyerPatterns: string[];
  tableColumns: { key: string; label: string }[];
  products: ProductGuideEntry[];
  faqs: GuideFaq[];
}
