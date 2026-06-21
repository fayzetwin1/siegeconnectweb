import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'esbuild',
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react']
        }
      }
    }
  },
  esbuild: {
    drop: ['console', 'debugger'],
  },
  server: {
    host: true, // Listen on all local IPs (fixes ngrok IPv6/IPv4 resolution mismatch)
    allowedHosts: ['sterling-trivially-robin.ngrok-free.app'], // Allow ngrok tunnel
  }
})
