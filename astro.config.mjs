// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages address: https://kenaydev.github.io/portfolio/
  site: 'https://kenaydev.github.io',
  base: '/portfolio',
  output: 'static',
  // Speeds up in-page navigation by prefetching links on hover.
  prefetch: true,
});
