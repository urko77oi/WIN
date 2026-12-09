// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL se define en Coolify (variable de entorno) cuando tengamos el dominio definitivo.
export default defineConfig({
  site: process.env.SITE_URL || 'https://webdewebs.es',
  trailingSlash: 'ignore',
  build: { format: 'file' }, // /panel -> panel.html (nginx sirve /panel con try_files $uri.html)
  integrations: [sitemap({ filter: (page) => !page.includes('/editor') && !page.includes('/panel') && !page.includes('/legal/') && !page.includes('/404') })],
});
