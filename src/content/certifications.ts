import type { ImageMetadata } from 'astro';
import type { Locale } from '../config/site';

type Certification = {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  year: number;
  validUntil?: string;
  description: Record<Locale, string>;
  credential: {
    url: `https://${string}`;
    kind: 'verification' | 'certificate-image';
  };
  image?: { source: ImageMetadata; alt: Record<Locale, string> };
};

export const certifications: readonly Certification[] = [
  {
    id: 'ibm-data-science',
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM',
    platform: 'Coursera',
    year: 2025,
    description: {
      en: 'A 12-course professional certificate program covering Python, SQL, data analysis, data visualization and machine learning.',
      tr: 'Python, SQL, veri analizi, veri görselleştirme ve makine öğrenmesini kapsayan 12 derslik profesyonel sertifika programı.',
    },
    credential: {
      url: 'https://coursera.org/verify/professional-cert/D59OIULVFOOG',
      kind: 'verification',
    },
  },
  {
    id: 'talent-coders-data-science',
    title: 'AI-Powered Data Science Training Program',
    issuer: 'Talent Coders',
    year: 2026,
    description: {
      en: 'Practical training in Python, data analysis, data visualization and machine learning.',
      tr: 'Python, veri analizi, veri görselleştirme ve makine öğrenmesi alanlarında uygulamalı eğitim.',
    },
    credential: {
      url: 'https://globallycheck.com/CertificateRepo/TCA70A6AD94.jpg',
      kind: 'certificate-image',
    },
  },
  {
    id: 'fortinet-nse-1',
    title: 'Fortinet NSE 1 Certified in Cybersecurity',
    issuer: 'Fortinet Training Institute',
    year: 2026,
    validUntil: '2028-12-04',
    description: {
      en: 'Foundational knowledge of cybersecurity concepts and threats.',
      tr: 'Temel siber güvenlik kavramları ve tehditleri üzerine sertifikasyon.',
    },
    credential: {
      url: 'https://www.credly.com/badges/348ff9db-4788-435a-992a-b68410770bd5/public_url',
      kind: 'verification',
    },
  },
];
