import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /editor\nDisallow: /panel\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);
