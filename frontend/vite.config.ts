import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Development lokal: Laravel di http://127.0.0.1:8000 (php artisan serve).
const backend = process.env.VITE_BACKEND_URL || 'http://127.0.0.1:8000'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Membuka akses jaringan lokal (Wi-Fi / LAN)
    port: 5173,
    proxy: {
      '/api': { target: backend, changeOrigin: true },
      '/storage': { target: backend, changeOrigin: true },
    },
  },
})
