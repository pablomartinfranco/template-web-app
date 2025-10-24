import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite'; // Uncomment if using Tailwind

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()], // Add tailwindcss() if needed
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@app/shared': path.resolve(__dirname, '../shared/src'),
    },
  },
  server: {
    proxy: {
      '/trpc': {
        target: 'http://localhost:4000', // Backend server port
        changeOrigin: true,
        secure: false,
      },
      '/api': {
        target: 'http://localhost:4000', // Backend server port
        changeOrigin: true,
        secure: false,
      },
    },
    port: 3000, // Frontend client port
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
