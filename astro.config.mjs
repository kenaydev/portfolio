// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kydev.me',
  output: 'static',
  // Speeds up in-page navigation by prefetching links on hover.
  prefetch: true,
});
