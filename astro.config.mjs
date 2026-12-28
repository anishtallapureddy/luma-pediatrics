import { copyFileSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { isIndexedCity } from './src/data/cities.ts';
import { resolveLaunchState } from './src/site.config.ts';

const cityPagePattern = /\/pediatrician\/([^/]+)\/$/;
const excludedSitemapPaths = new Set(['/heb/', '/book/']);

// Only articles carry a real edit date, so only they publish <lastmod>.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const articleDates = new Map(readdirSync(blogDir).filter((file) => file.endsWith('.md')).flatMap((file) => {
  const source = readFileSync(new URL(file, blogDir), 'utf8');
  const date = (source.match(/^updatedDate:\s*(\S+)/m) ?? source.match(/^publishDate:\s*(\S+)/m))?.[1];
  return date ? [[`/blog/${file.replace(/\.md$/, '')}/`, new Date(date).toISOString()]] : [];
}));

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
      serialize: (item) => {
        const lastmod = articleDates.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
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
