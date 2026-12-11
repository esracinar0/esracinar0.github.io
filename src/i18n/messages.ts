import type { Locale } from '../config/site';

const sections = ['about', 'projects', 'experience', 'education', 'contact'] as const;
export { sections };
type Section = (typeof sections)[number];

type Messages = {
  languageNavigation: string;
  languageNames: Record<Locale, string>;
  navigation: string;
  menu: string;
  footerNavigation: string;
  backToTop: string;
  location: string;
  skip: string;
  darkMode: string;
  sections: Record<Section, { id: string; label: string }>;
  role: string;
  introduction: readonly [string, string];
  explore: string;
  cv: string;
  portraitAlt: string;
  selectedWork: string;
  projectListing: {
    title: string;
    introduction: string;
    link: string;
    filterLabel: string;
    all: string;
    oneResult: string;
    results: string;
    empty: string;
  };
  caseStudy: string;
  projectDetail: {
    back: string;
    viewOnGitHub: string;
    status: string;
    type: string;
    technologies: string;
    objective: string;
    contributions: string;
    implementation: string;
    results: string;
    limitations: string;
    planned: string;
    gallery: string;
  };
  contact: { heading: string; description: string; emailLabel: string };
  certificatesHeading: string;
  verifyCertificate: string;
  certificateValidUntil: string;
  skillsHeading: string;
};

export const messages: Record<Locale, Messages> = {
  en: {
    languageNavigation: 'Language selection',
    languageNames: { en: 'English', tr: 'Turkish' },
    navigation: 'Main navigation',
    menu: 'Sections',
    footerNavigation: 'Footer navigation',
    backToTop: 'Back to top',
    location: 'Istanbul, Türkiye',
    skip: 'Skip to content',
    darkMode: 'Dark theme',
    sections: {
      about: { id: 'about', label: 'About' },
      projects: { id: 'projects', label: 'Projects' },
      experience: { id: 'experience', label: 'Experience' },
      education: { id: 'education', label: 'Education' },
      contact: { id: 'contact', label: 'Contact' },
    },
    role: 'Computer Engineering Student',
    introduction: [
      "I'm a final-year Computer Engineering student at Beykoz University, studying on a full scholarship and focusing on data science, machine learning and artificial intelligence.",
      "My background combines hands-on technical projects with professional experience in data analysis, performance reporting and digital transformation. I'm interested in using data and intelligent systems to solve real-world problems.",
    ],
    explore: 'Explore My Work',
    cv: 'Download CV',
    portraitAlt: 'Portrait of Esra Çınar',
    selectedWork: 'Selected Work',
    projectListing: {
      title: 'All Projects',
      introduction: 'A collection of my academic and individual projects across data science, machine learning, artificial intelligence and software engineering.',
      link: 'View all projects',
      filterLabel: 'Filter by category',
      all: 'All',
      oneResult: '1 project',
      results: '{count} projects',
      empty: 'No projects in this category.',
    },
    caseStudy: 'Read case study',
    projectDetail: {
      back: 'Back to all projects',
      viewOnGitHub: 'View on GitHub',
      status: 'Status',
      type: 'Project type',
      technologies: 'Technologies',
      objective: 'Objective',
      contributions: 'My contributions',
      implementation: 'Implementation',
      results: 'Results',
      limitations: 'Limitations',
      planned: 'Next steps',
      gallery: 'Project images',
    },
    contact: {
      heading: "Let's Connect",
      description: "I'm open to opportunities in data science, machine learning and artificial intelligence, as well as technical collaborations.",
      emailLabel: 'Email',
    },
    certificatesHeading: 'Certifications',
    verifyCertificate: 'Verify certificate',
    certificateValidUntil: 'Valid until',
    skillsHeading: 'Technical Skills',
  },
  tr: {
    languageNavigation: 'Dil seçimi',
    languageNames: { en: 'İngilizce', tr: 'Türkçe' },
    navigation: 'Ana gezinme',
    menu: 'Bölümler',
    footerNavigation: 'Altbilgi gezinme',
    backToTop: 'Başa dön',
    location: 'İstanbul, Türkiye',
    skip: 'İçeriğe geç',
    darkMode: 'Koyu tema',
    sections: {
      about: { id: 'hakkimda', label: 'Hakkımda' },
      projects: { id: 'projeler', label: 'Projeler' },
      experience: { id: 'deneyim', label: 'Deneyim' },
      education: { id: 'egitim', label: 'Eğitim' },
      contact: { id: 'iletisim', label: 'İletişim' },
    },
    role: 'Bilgisayar Mühendisliği Öğrencisi',
    introduction: [
      'Beykoz Üniversitesi Bilgisayar Mühendisliği bölümünde tam burslu son sınıf öğrencisiyim. Veri bilimi, makine öğrenmesi ve yapay zekâ alanlarında çalışmalar yürütüyorum.',
      'Teknik projelerimi veri analizi, performans raporlama ve dijital dönüşüm alanlarındaki iş deneyimimle birleştiriyorum. Gerçek problemlere veri odaklı çözümler üretmeye ve akıllı sistemler geliştirmeye ilgi duyuyorum.',
    ],
    explore: 'Projelerimi İncele',
    cv: 'CV İndir',
    portraitAlt: 'Esra Çınar’ın portresi',
    selectedWork: 'Seçili Projeler',
    projectListing: {
      title: 'Tüm Projeler',
      introduction: 'Veri bilimi, makine öğrenmesi, yapay zekâ ve yazılım mühendisliği alanlarındaki akademik ve bireysel projelerimden oluşan bir seçki.',
      link: 'Tüm projeleri görüntüle',
      filterLabel: 'Kategoriye göre filtrele',
      all: 'Tümü',
      oneResult: '1 proje',
      results: '{count} proje',
      empty: 'Bu kategoride proje yok.',
    },
    caseStudy: 'Vaka incelemesini oku',
    projectDetail: {
      back: 'Tüm projelere dön',
      viewOnGitHub: "GitHub'da Görüntüle",
      status: 'Durum',
      type: 'Proje türü',
      technologies: 'Teknolojiler',
      objective: 'Amaç',
      contributions: 'Katkılarım',
      implementation: 'Uygulama',
      results: 'Sonuçlar',
      limitations: 'Sınırlamalar',
      planned: 'Sonraki adımlar',
      gallery: 'Proje görselleri',
    },
    contact: {
      heading: 'İletişime Geçelim',
      description: 'Veri bilimi, makine öğrenmesi ve yapay zekâ alanlarındaki kariyer fırsatlarına ve teknik iş birliklerine açığım.',
      emailLabel: 'E-posta',
    },
    certificatesHeading: 'Sertifikalar',
    verifyCertificate: 'Sertifikayı doğrula',
    certificateValidUntil: 'Son geçerlilik tarihi',
    skillsHeading: 'Teknik Beceriler',
  },
};
