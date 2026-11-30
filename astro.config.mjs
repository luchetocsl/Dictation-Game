// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Served from GitHub Pages under /Dictation-Game/
  site: "https://luchetocsl.github.io",
  base: "/Dictation-Game/",
  integrations: [tailwind(), react()]
});
