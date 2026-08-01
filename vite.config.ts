import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api/v2': {
        target: 'https://ad4tube.com',
        changeOrigin: true,
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            // Remove browser specific headers that might trigger Cloudflare WAF
            proxyReq.removeHeader('Origin');
            proxyReq.removeHeader('Referer');
            // Or spoof them
            // proxyReq.setHeader('Origin', 'https://ad4tube.com');
            // proxyReq.setHeader('Referer', 'https://ad4tube.com/');
          });
        }
      }
    }
  }
})
