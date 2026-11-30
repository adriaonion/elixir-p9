// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';

// Colores existentes en src/index.css:
// --c-marca: #6b1d2a
// --c-fondo: #ffffff
const colorMarca = '#6b1d2a';
const colorFondo = '#ffffff';

export default defineConfig({
  site:
    process.env.PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:4321'),

  integrations: [
    react(),

    AstroPWA({
      registerType: 'prompt',
      injectRegister: false,

      manifest: {
        id: '/',
        name: 'Elixir — Tienda de licores',
        short_name: 'Elixir',
        description: 'Consulta el catálogo de Elixir.',
        lang: 'es',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: colorMarca,
        background_color: colorFondo,

        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },

      // Esta práctica se centra en la instalación.
      // No guardamos páginas, cuentas ni respuestas de la API.
     generateSW: {
        globPatterns: ['icons/*.png'],
        navigateFallback: null,
        runtimeCaching: [],
      },
    }),
  ],

  output: 'server',
  adapter: vercel(),
});
