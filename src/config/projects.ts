import type { Locale } from './site';

export const projectIds = [
  'customer-churn-prediction',
  'network-intrusion-detection',
  'sportify',
  'distributed-multi-agent-system',
  'llm-requirement-verification',
  'credit-card-fraud-detection',
  'spacex-falcon-9',
  'inkscan',
  'ip-configuration-simulator',
] as const;

export type ProjectId = (typeof projectIds)[number];

export const projectCategoryIds = [
  'data-science-ml',
  'ai-llm-systems',
  'software-development',
  'computer-networks',
] as const;

export type ProjectCategoryId = (typeof projectCategoryIds)[number];

export const projectCategoryLabels = {
  en: {
    'data-science-ml': 'Data Science & ML',
    'ai-llm-systems': 'AI & LLM Systems',
    'software-development': 'Software Development',
    'computer-networks': 'Computer Networks',
  },
  tr: {
    'data-science-ml': 'Veri Bilimi ve ML',
    'ai-llm-systems': 'Yapay Zekâ ve LLM Sistemleri',
    'software-development': 'Yazılım Geliştirme',
    'computer-networks': 'Bilgisayar Ağları',
  },
} satisfies Record<Locale, Record<ProjectCategoryId, string>>;

export const projectStatuses = ['completed', 'ongoing'] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export const projectStatusLabels = {
  en: { completed: 'Completed', ongoing: 'Ongoing' },
  tr: { completed: 'Tamamlandı', ongoing: 'Devam ediyor' },
} satisfies Record<Locale, Record<ProjectStatus, string>>;

export const projectVisualKinds = ['analysis-output', 'screenshot', 'illustration'] as const;
type ProjectVisualKind = (typeof projectVisualKinds)[number];

export const projectVisualLabels = {
  en: { 'analysis-output': 'Analysis output', screenshot: 'Project screenshot', illustration: 'Illustrative cover' },
  tr: { 'analysis-output': 'Analiz çıktısı', screenshot: 'Proje ekran görüntüsü', illustration: 'Temsili kapak' },
} satisfies Record<Locale, Record<ProjectVisualKind, string>>;
