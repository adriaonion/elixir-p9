// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';

// Colores de diseño de Elixir.
const colorMarca = '#6b1d2a';
const colorFondo = '#ffffff';

export default defineConfig({
  site: 'https://elixir-p9.vercel.app',

  integrations: [
    react(),

    AstroPWA({
      registerType: 'autoUpdate',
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

      generateSW: {
        manifestTransforms: [],
        // Archivos básicos guardados durante la instalación.
        globPatterns: [
          'index.html',
          'offline.html',
          '_astro/**/*.{js,css}',
          'icons/*.png',
          'favicon.svg',
        ],

        // Activación de la nueva versión del Service Worker.
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,

        navigateFallback: null,

        runtimeCaching: [
          {
            // Catálogo, categorías y productos:
            // primero la red; si falla, la copia guardada.
            urlPattern: ({ request, url, sameOrigin }) =>
              sameOrigin &&
              request.mode === 'navigate' &&
              /^\/(tienda|categoria|producto)(\/|$)/.test(
                url.pathname,
              ),

            handler: 'NetworkFirst',

            options: {
              cacheName: 'elixir-paginas-v1',
              networkTimeoutSeconds: 5,

              cacheableResponse: {
                statuses: [200],
              },

              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 7 * 24 * 60 * 60,
              },

              precacheFallback: {
                fallbackURL: '/offline.html',
              },
            },
          },

          {
            // Recursos del propio sitio:
            // primero el caché; si faltan, descargarlos.
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin &&
              ['image', 'style', 'script', 'font'].includes(
                request.destination,
              ),

            handler: 'CacheFirst',

            options: {
              cacheName: 'elixir-recursos-v1',

              cacheableResponse: {
                statuses: [200],
              },

              expiration: {
                maxEntries: 150,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
            },
          },

          {
            // Las demás páginas necesitan conexión.
            // No guardamos páginas de cuentas, pedidos o pagos.
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin && request.mode === 'navigate',

            handler: 'NetworkOnly',

            options: {
              precacheFallback: {
                fallbackURL: '/offline.html',
              },
            },
          },
        ],
      },
    }),
  ],

  output: 'server',
  adapter: vercel(),
});
