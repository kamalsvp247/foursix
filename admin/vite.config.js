import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  server: { host: "0.0.0.0", port: 5174, allowedHosts: [process.env.RAILWAY_PUBLIC_DOMAIN].filter(Boolean) },
  plugins: [
    react(),
     tailwindcss(),
  ],
})
