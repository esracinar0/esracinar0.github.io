import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const rules = site
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL(`${base}/sitemap-index.xml`, site)}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(rules, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
