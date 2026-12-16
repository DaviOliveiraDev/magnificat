// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

const base = process.env.ASTRO_BASE ?? '/';

// https://astro.build/config
export default defineConfig({
  site: 'https://davioliveiradev.github.io',
  base,
  integrations: [react()],
});