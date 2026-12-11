// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Served from the domain root locally; the GitHub Pages build sets SITE_BASE=/repurpose-v2-test
  // (see .github/workflows/deploy.yml and scripts/rebase-dist.mjs).
  base: process.env.SITE_BASE || '/',
  vite: {
    plugins: [tailwindcss()]
  }
});