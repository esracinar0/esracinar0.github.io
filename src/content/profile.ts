import type { Locale } from '../config/site';

type Localized = Record<Locale, string>;

type ExperienceEntry = {
  role: Localized;
  organization?: string;
  period: { start: string; end: string };
  summary: Localized;
  details: readonly Localized[];
};

export const experience: readonly ExperienceEntry[] = [
  {
    role: {
      en: 'Business Development and Digital Transformation Assistant — Part-Time',
      tr: 'İş Geliştirme ve Dijital Dönüşüm Asistanı — Yarı Zamanlı',
    },
    organization: 'Analiz Gümrük Müşavirliği',
    period: { start: '2025-11', end: '2026-06' },
    summary: {
      en: 'Eight months across Human Resources (first two months) and Business Development (following six months).',
      tr: 'Sekiz aylık deneyimin ilk iki ayı İnsan Kaynakları, sonraki altı ayı İş Geliştirme ekibinde geçti.',
    },
    details: [
      {
        en: 'Used Excel and SQL to analyze operational data, track KPIs and prepare performance reports.',
        tr: 'Excel ve SQL ile operasyonel verileri analiz ettim, KPI takibi yaptım ve performans raporları hazırladım.',
      },
      {
        en: 'Contributed to requirements analysis, process improvement and coordination between technical and operational teams on digital transformation initiatives, including a customer portal and document tracking system.',
        tr: 'Müşteri portalı ve evrak takip sistemi dahil dijital dönüşüm çalışmalarında ihtiyaç analizine, süreç iyileştirmeye ve teknik ekiplerle operasyon ekipleri arasındaki koordinasyona katkı sağladım.',
      },
      {
        en: 'Supported recruitment, interview scheduling, personnel records and Excel reporting in Human Resources.',
        tr: 'İnsan Kaynakları ekibinde işe alım, mülakat planlama, personel takibi, özlük işlemleri ve Excel raporlamasına destek oldum.',
      },
    ],
  },
  {
    role: {
      en: 'Freelance Interpreter and Event Assistant',
      tr: 'Serbest Tercüman ve Etkinlik Asistanı',
    },
    period: { start: '2022', end: '2025' },
    summary: {
      en: 'Provided Turkish–English consecutive interpreting, communicated with international participants and supported coordination at business events, including events held at TÜYAP, İFM and CNR Expo.',
      tr: 'TÜYAP, İFM ve CNR Expo’da düzenlenen iş etkinlikleri dahil olmak üzere Türkçe–İngilizce ardıl tercüme yaptım, uluslararası katılımcılarla iletişim kurdum ve etkinlik koordinasyonuna destek oldum.',
    },
    details: [],
  },
];

export const education = {
  institution: { en: 'Beykoz University', tr: 'Beykoz Üniversitesi' },
  program: { en: 'Computer Engineering', tr: 'Bilgisayar Mühendisliği' },
  period: { start: '2022', end: '2027-05' },
  study: { en: 'English-medium program · Full scholarship', tr: 'İngilizce eğitim · Tam burs' },
  expectedGraduation: { en: 'Expected graduation', tr: 'Beklenen mezuniyet' },
  preparation: {
    en: 'Completed the one-year English preparatory program.',
    tr: 'Bir yıllık İngilizce hazırlık eğitimini tamamladım.',
  },
  languageHeading: { en: 'Languages', tr: 'Diller' },
  languages: [
    { name: { en: 'Turkish', tr: 'Türkçe' }, level: { en: 'Native', tr: 'Ana dil' } },
    { name: { en: 'English', tr: 'İngilizce' }, level: { en: 'B2 Certified', tr: 'B2 sertifikalı' } },
  ],
} satisfies {
  institution: Localized;
  program: Localized;
  period: ExperienceEntry['period'];
  study: Localized;
  expectedGraduation: Localized;
  preparation: Localized;
  languageHeading: Localized;
  languages: readonly { name: Localized; level: Localized }[];
};

type SkillCategory = {
  title: Localized;
  items: readonly (string | Localized)[];
};

export const skills: readonly SkillCategory[] = [
  {
    title: { en: 'Programming & Query Languages', tr: 'Programlama ve Sorgu Dilleri' },
    items: ['Python', { en: 'SQL (Basic–Intermediate)', tr: 'SQL (Temel–Orta)' }, 'C', 'C++', 'Dart'],
  },
  {
    title: { en: 'Data Science & Machine Learning', tr: 'Veri Bilimi ve Makine Öğrenmesi' },
    items: [
      'Pandas', 'NumPy', 'Scikit-learn',
      { en: 'Exploratory Data Analysis', tr: 'Keşifsel Veri Analizi' },
      { en: 'Feature Engineering', tr: 'Özellik Mühendisliği' },
    ],
  },
  {
    title: { en: 'Data Visualization & Analytics', tr: 'Veri Görselleştirme ve Analitik' },
    items: ['Matplotlib', 'Seaborn', 'Microsoft Excel'],
  },
  { title: { en: 'Databases', tr: 'Veritabanları' }, items: ['SQLite'] },
  { title: { en: 'AI & LLM Tools', tr: 'Yapay Zekâ ve LLM Araçları' }, items: ['Ollama'] },
  { title: { en: 'Development Tools', tr: 'Geliştirme Araçları' }, items: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code'] },
  { title: { en: 'Application Development', tr: 'Uygulama Geliştirme' }, items: ['Flask', 'Flutter'] },
  {
    title: { en: 'Additional Exposure', tr: 'Ek Deneyim' },
    items: [{ en: 'Power BI — Foundational Experience', tr: 'Power BI — Temel Düzey Deneyim' }],
  },
];
