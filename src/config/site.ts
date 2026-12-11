export const locales = ['en', 'tr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const site: {
  owner: string;
  title: Record<Locale, string>;
  email: string;
  profiles?: Partial<Record<'GitHub' | 'LinkedIn', string>>;
} = {
  owner: 'Esra Çınar',
  title: { en: 'Portfolio', tr: 'Portföy' },
  email: 'esracinar0111@gmail.com',
  profiles: {
    GitHub: 'https://github.com/esracinar0',
    LinkedIn: 'https://www.linkedin.com/in/esra-çınar-b32b68281',
  },
};
