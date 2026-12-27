import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { isIndexedCity } from './src/data/cities.ts';
import { resolveLaunchState } from './src/site.config.ts';

const cityPagePattern = /\/pediatrician\/([^/]+)\/$/;
const excludedSitemapPaths = new Set(['/heb/', '/book/']);

const syncSocialImageAliases = {
  name: 'sync-social-image-aliases',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const { socialImage } = resolveLaunchState();
      const activePath = fileURLToPath(new URL(socialImage.replace(/^\//, ''), dir));
      for (const alias of ['og-default.png', 'og-luma-pediatrics-2026-09.png', 'og-luma-pediatrics-2026-09-15.png']) {
        copyFileSync(activePath, fileURLToPath(new URL(alias, dir)));
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://www.lumapediatrics.com',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (excludedSitemapPaths.has(pathname)) return false;
        const city = pathname.match(cityPagePattern)?.[1];
        return !city || isIndexedCity(city);
      },
    }),
    syncSocialImageAliases,
    icon({
      include: {
        lucide: [
          'stethoscope',
          'baby',
          'heart',
          'calendar',
          'calendar-check',
          'clipboard-list',
          'syringe',
          'droplet',
          'phone',
          'mail',
          'map-pin',
          'clock',
          'shield-check',
          'users',
          'sparkles',
          'menu',
          'search',
          'x',
          'arrow-right',
          'pill',
          'alert-triangle',
          'check',
          'check-circle',
          'star',
          'thermometer',
          'sun',
          'help-circle',
          'info',
          'chevron-down',
          'graduation-cap',
          'activity',
          'award',
          'download',
          'image',
          'wind',
          'flower-2',
          'cloud-off',
          'home',
          'file-text',
          'video',
          'send',
          'hospital',
          'handshake',
          'arrow-up-right',
          'message-circle',
          'siren',
          'activity',
          'pill',
          'book-open',
        ],
        'simple-icons': ['instagram', 'facebook', 'linkedin', 'tiktok'],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
