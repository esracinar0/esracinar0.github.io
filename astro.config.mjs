import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { defaultLocale, locales } from './src/config/site.ts';

const configuredSite = process.env.SITE_URL?.trim() ?? 'https://esracinar0.github.io/';
const site = configuredSite ? new URL(configuredSite) : undefined;
if (site && (site.href !== `${site.origin}/` || site.protocol !== 'https:')) {
  throw new Error('SITE_URL must be an HTTPS origin. Set the repository path separately with SITE_BASE.');
}

export default defineConfig({
  output: 'static',
  site: site?.origin,
  base: process.env.SITE_BASE?.trim() || '/',
  integrations: site ? [sitemap({ filter: (page) => !new URL(page).pathname.endsWith('/404.html') })] : [],
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
