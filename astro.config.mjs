import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://capita10.fyi',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
});
