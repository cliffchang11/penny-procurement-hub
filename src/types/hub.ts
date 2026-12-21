export type SectionId =
  | 'dashboard'
  | 'procurement-process'
  | 'electronic-components'
  | 'cost-analysis'
  | 'supplier-management'
  | 'supply-chain'
  | 'negotiation'
  | 'international-trade'
  | 'tools-systems'
  | 'business-english'
  | 'case-studies'
  | 'career-development';

export type LearningStatus = 'to_review' | 'in_progress' | 'mastered';

export interface Article {
  id: string;
  sectionId: Exclude<SectionId, 'dashboard'>;
  subTopic: string;
  title: string;
  content: string;
  tags: string[];
  isFavorite: boolean;
  learningStatus: LearningStatus;
  createdAt: string;
  updatedAt: string;
}

export interface GlossaryTerm {
  id: string;
  termEn: string;
  acronym?: string;
  termZh: string;
  category: string;
  definition: string;
  example?: string;
  isFavorite: boolean;
  updatedAt: string;
}

export interface StarCase {
  id: string;
  title: string;
  category: string;
  tags: string[];
  situation: string;
  task: string;
  action: string;
  result: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserSession {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  isDemoMode?: boolean;
}

export interface HubData {
  articles: Article[];
  glossary: GlossaryTerm[];
  starCases: StarCase[];
  seeded: boolean;
}

