// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL se define en Coolify (variable de entorno) cuando tengamos el dominio definitivo.
export default defineConfig({
  site: process.env.SITE_URL || 'https://webdewebs.es',
  trailingSlash: 'ignore',
  build: { format: process.env.PREVIEW ? 'file' : 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/editor') && !page.includes('/panel') })],
});
