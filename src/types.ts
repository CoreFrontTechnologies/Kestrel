export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  problem: string;
  workInvolved: string[];
  scopeDeliverables: string[];
  outsideScope: string[];
  howJudged: string;
  relatedServiceSlugs: string[];
}

export interface UseCaseItem {
  id: string;
  title: string;
  targetAudience: string;
  challenge: string;
  workflowDesign: string;
  boundaryRule: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  coreMessage: string;
  readTime: string;
  abstract: string;
  paragraphs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}
