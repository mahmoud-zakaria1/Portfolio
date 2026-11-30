import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// 1️⃣ Tailwind v4 runs as a Vite plugin
//    Why? v4 no longer needs tailwind.config.js or PostCSS, and the plugin makes builds faster
export default defineConfig({
  plugins: [react(), tailwindcss()],
})