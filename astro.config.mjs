// @ts-check
import { defineConfig } from 'astro/config';

// Root user site: https://tcampayne.github.io/ (requires repo tcampayne/tcampayne.github.io)
export default defineConfig({
  site: 'https://tcampayne.github.io',
  base: '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  vite: { build: { sourcemap: false } },
});
