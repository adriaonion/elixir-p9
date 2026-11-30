// Mismo sitio en modo producción local, para comparar Lighthouse antes y después.
// La configuración normal de Netlify se conserva en astro.config.mjs.
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://proyectow2.netlify.app',
  integrations: [react()],
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  outDir: './dist-local',
});
