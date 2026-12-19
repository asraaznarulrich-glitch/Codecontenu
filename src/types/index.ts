export type Locale = 'fr' | 'en';

export type ThemeMode = 'light' | 'dark';

export type RoutePath =
  | '/'
  | '/portfolio'
  | '/livres'
  | '/services'
  | '/reseaux'
  | '/contact';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  url: string;
  image: string;
  imageAlt: LocalizedText;
  categoryKey: 'saas' | 'studio' | 'architecture' | 'consulting';
  category: LocalizedText;
  summary: LocalizedText;
  details: {
    overview: LocalizedText;
    approach: LocalizedText;
    highlights: {
      fr: string[];
      en: string[];
    };
  };
  technologies: string[];
  year: string;
}

export interface BookFileItem {
  name: LocalizedText;
  pages: number;
}

export interface BookFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface BookItem {
  id: string;
  number: string;
  title: string;
  tagline?: LocalizedText;
  url: string;
  coverImage: string;
  coverAlt: LocalizedText;
  gallery: {
    src: string;
    alt: LocalizedText;
  }[];
  originalPriceUsd?: string;
  promoPriceUsd: string;
  format: LocalizedText;
  pageCount: number;
  fileCount: number;
  freePreview: boolean;
  description: LocalizedText;
  files?: BookFileItem[];
  method?: {
    label: string;
    summary: LocalizedText;
  };
  learnings?: {
    fr: string[];
    en: string[];
  };
  included?: {
    fr: string[];
    en: string[];
  };
  audience?: {
    fr: string[];
    en: string[];
  };
  faq?: BookFaqItem[];
}

export type ServiceStepScreenKey =
  | 'brief'
  | 'wireframe'
  | 'build'
  | 'launch'
  | 'database'
  | 'dashboard'
  | 'ai-flow'
  | 'maintenance'
  | 'funnel'
  | 'book'
  | 'video'
  | 'coaching';

export interface ServiceStepDetail {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
  deliverable: LocalizedText;
  urlPath: string;
  screenKey: ServiceStepScreenKey;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  included: {
    fr: string[];
    en: string[];
  };
  timeline: LocalizedText;
  priceEur: number;
  priceSuffix?: LocalizedText;
  priceFcfaLabel: string;
  steps: ServiceStepDetail[];
}

export interface ServiceComparisonRow {
  criterion: LocalizedText;
  diy: LocalizedText;
  codecontenu: LocalizedText;
  agency: LocalizedText;
}

export interface ServiceDeepDive {
  whyLead: LocalizedText;
  whyParagraph: LocalizedText;
  problemsSolved: {
    fr: string[];
    en: string[];
  };
  benefits: {
    fr: string[];
    en: string[];
  };
  idealFor: {
    fr: string[];
    en: string[];
  };
  prerequisites: {
    fr: string[];
    en: string[];
  };
  comparisonColumns: {
    diy: LocalizedText;
    codecontenu: LocalizedText;
    agency: LocalizedText;
  };
  comparisonRows: ServiceComparisonRow[];
  relatedIds: string[];
}

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ServiceFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export type SocialId = 'tiktok' | 'instagram' | 'youtube' | 'facebook';

export interface SocialChannel {
  id: SocialId;
  name: string;
  handle: string;
  url: string;
  description: LocalizedText;
  contentFocus: LocalizedText;
}
