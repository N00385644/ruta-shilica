import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // MapLibre crea su Web Worker con `new URL(..., import.meta.url)`.
  // Si Vite lo pre-empaqueta, esa URL deja de resolverse en dev y el mapa
  // se queda sin teselas ("Worker failed to load"). Excluirlo del prebundle
  // mantiene el worker apuntando al archivo real del paquete.
  optimizeDeps: {
    exclude: ['maplibre-gl'],
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Ruta Shilica',
        short_name: 'Ruta Shilica',
        description:
          'El cielo azul del Edén. Turismo, cultura, comercio y comunidad en Celendín, Cajamarca.',
        lang: 'es-PE',
        dir: 'ltr',
        theme_color: '#174A80',
        background_color: '#F7F3E9',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: '/',
        start_url: '/',
        categories: ['travel', 'lifestyle', 'food'],
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          { name: 'Explorar destinos', url: '/explorar' },
          { name: 'Mapa', url: '/mapa' },
          { name: 'Guía Shilica', url: '/guia' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: '/index.html',
        // Rutas privadas: nunca se sirven desde la cache del shell.
        navigateFallbackDenylist: [/^\/pedidos/, /^\/perfil/, /^\/admin/],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url, request }) =>
              request.method === 'GET' && url.pathname.startsWith('/api/'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'ruta-shilica-api',
              networkTimeoutSeconds: 5,
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 7 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Timelapse de portada: se guarda tras la primera reproducción.
            urlPattern: ({ url, request }) =>
              request.method === 'GET' && url.pathname.startsWith('/videos/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'ruta-shilica-videos',
              expiration: { maxEntries: 4, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200, 206] },
            },
          },
          {
            // Fotografía documental servida desde public/images.
            urlPattern: ({ url, request }) =>
              request.method === 'GET' && url.pathname.startsWith('/images/'),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'ruta-shilica-images',
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/assets/media/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'ruta-shilica-media',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
})
