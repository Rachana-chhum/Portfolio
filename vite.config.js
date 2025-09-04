import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'auto',
      includeAssets: ['/icons/icon.png'],
      manifest: {
        name: 'My Fun PWA',
        short_name: 'FunPWA',
        description: 'My awesome Vue PWA app!',
        theme_color: '#ffffff',
        background_color: '#f0f0f0',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/icons/icon.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
