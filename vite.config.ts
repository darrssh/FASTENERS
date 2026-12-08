import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Project-site hosting: https://darrssh.github.io/FASTENERS/
  // All absolute asset URLs + router basename derive from this.
  base: '/FASTENERS/',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api': {
        // Proxy to backend — change port if your backend runs on a different port.
        // Start it with: cd backend && .venv/Scripts/python.exe -m uvicorn app.main:app --port 8000
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
  preview: { port: 4173 },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          // Keep the WebGL stack in its own long-lived chunk. Everything else
          // (React, router, motion helpers, small utilities) shares one vendor
          // chunk so Rollup never has to create circular chunk references.
          if (/[\\/]node_modules[\\/](three|three-[^\\/]+|@react-three|@monogrid|@use-gpu|troika-[^\\/]+|camera-controls|maath|meshline)[\\/]/.test(id)) {
            return 'three';
          }
          return 'vendor';
        },
      },
    },
  },
});
