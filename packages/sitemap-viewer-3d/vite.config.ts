import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  define: {
    global: 'globalThis',
  },
  ssr: {
    noExternal: ['three', '@threlte/core', '@threlte/extras']
  },
  optimizeDeps: {
    include: ['three', 'd3-force-3d']
  }
});