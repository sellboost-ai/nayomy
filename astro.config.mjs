// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { remarkRepoImages } from './src/lib/remark-repo-images.mjs';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  site: 'https://nayomy.com',
  markdown: { remarkPlugins: [remarkRepoImages] },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/api') && !page.endsWith('/search/') })],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
