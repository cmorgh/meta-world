import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  define: {
    global: 'globalThis',
  },
  ssr: {
    noExternal: ['three', '@threlte/core', '@threlte/extras', '@sitemap/viewer-3d']
  },
  optimizeDeps: {
    include: ['three', 'd3-force-3d', '@sitemap/crawler', '@prisma/client']
  },
  server: {
    port: 5174,
    host: true
  }
});