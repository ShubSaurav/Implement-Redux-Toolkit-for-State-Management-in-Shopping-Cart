import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    allowedHosts: ["bqatirttnjihytna-5173.bytexl.net"],
    proxy: {
      '/api': 'http://localhost:5000',
    }
  },
})
