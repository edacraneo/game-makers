import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://game-makers.fr',
  vite: {
    plugins: [tailwindcss()],
  },
});
