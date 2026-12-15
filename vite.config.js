import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { buildHeadTags } from './src/config/seo.js';

/** Injects SEO meta + Google structured data (from src/config/shop.js) into index.html. */
const seoTags = () => ({
  name: 'seo-tags',
  transformIndexHtml: () => buildHeadTags(),
});

export default defineConfig({
  plugins: [react(), seoTags()],
  // Relative paths so the build works on GitHub Pages at any repo name.
  base: './',
  build: {
    // three.js (~550 kB) is lazy-loaded by the hero, so a large chunk there is expected.
    chunkSizeWarningLimit: 600,
  },
});
