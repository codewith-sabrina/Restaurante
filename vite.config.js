import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Gera o service worker automaticamente
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
      },
      // Manifest do PWA — aparece na tela de instalação do celular
      manifest: {
        name: 'Culinária Caseira',
        short_name: 'Culinária',
        description: 'Cardápio e delivery do restaurante Culinária Caseira',
        theme_color: '#c0392b',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
})
