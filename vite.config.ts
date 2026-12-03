import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [tailwindcss()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    chunkSizeWarningLimit: 750,
    cssCodeSplit: true,
    minify: 'esbuild',
    rollupOptions: {
      // Split vendor code for the browser build only; the prerender (SSR) build keeps it external.
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              'react-vendor': ['react', 'react-dom'],
              'icons': ['lucide-react'],
            },
          },
    },
  },
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
}))
