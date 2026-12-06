import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: { copyPublicDir: !isSsrBuild },
  // The HTML is published under a subpath on GitHub Pages as well as the main domain.
  define: isSsrBuild ? { 'import.meta.env.BASE_URL': JSON.stringify('./') } : undefined,
}));
