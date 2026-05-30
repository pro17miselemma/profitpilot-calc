import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons.svg'],
      manifest: {
        name: 'ProfitPilot – Real Profit Calculator',
        short_name: 'ProfitPilot',
        description: 'Calculate true profit after eBay, Amazon, Etsy fees. Free multi-platform profit margin tool.',
        start_url: '/',
        display: 'standalone',
        theme_color: '#2563eb',
        background_color: '#f8fafc',
        icons: [
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          },
          {
            src: 'icons.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'maskable'
          }
        ]
      }
    })
  ],
});
