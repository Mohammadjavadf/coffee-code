import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // چون سایت روی دامنه اصلی (coffee-code.ir) است، base باید '/' باشد
  base: '/',
  
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost', // آدرس لوکال XAMPP
        changeOrigin: true,
      },
    },
  },
  
  build: {
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|react-router-dom)[\\/]/,
            },
            {
              name: 'vendor-editor',
              test: /[\\/]node_modules[\\/](@tiptap|prosemirror)[\\/]/,
            },
            {
              name: 'vendor-ui',
              test: /[\\/]node_modules[\\/](framer-motion|swiper|lucide-react)[\\/]/,
            },
          ],
        },
      },
    },
  },
})