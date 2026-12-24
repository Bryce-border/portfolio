import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  publicDir: false,
  build: {
    outDir: '.build/release',
    emptyOutDir: true,
    rollupOptions: { input: 'site.html' },
    assetsDir: 'app',
  },
});
