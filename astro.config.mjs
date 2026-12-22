import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://glamxet.cat',
  integrations: [react(), tailwind()],
  output: 'static',
  adapter: undefined,
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    optimizeDeps: {
      include: ['decap-cms-app'],
    },
  },
});