import type { Locale } from '../config/site';

export const routes = {
  home: { en: '/', tr: '/tr/' },
  about: { en: '/about/', tr: '/tr/hakkimda/' },
  projects: { en: '/projects/', tr: '/tr/projeler/' },
  experience: { en: '/experience/', tr: '/tr/deneyim/' },
  education: { en: '/education/', tr: '/tr/egitim/' },
  contact: { en: '/contact/', tr: '/tr/iletisim/' },
  notFound: { en: '/404.html#english', tr: '/404.html#turkce' },
} satisfies Record<string, Record<Locale, `/${string}`>>;

// A project translation key can resolve to one pair of localized slugs.
export type PageRoute =
  | { key: keyof typeof routes }
  | { key: 'project'; slugs: Record<Locale, string> };

export function localizedHref(
  route: PageRoute,
  locale: Locale,
  base = import.meta.env.BASE_URL,
): string {
  const path = route.key === 'project'
    ? `${routes.projects[locale]}${encodeURIComponent(route.slugs[locale])}/`
    : routes[route.key][locale];

  return `${base.replace(/\/+$/, '')}${path}`;
}
