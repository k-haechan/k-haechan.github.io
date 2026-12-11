import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  appType: 'mpa',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        'index.html',
        'profile.html',
        'projects/bulkuk.html',
        'projects/cotree.html',
        'projects/hakku.html',
        'projects/sns.html',
        'projects/ssafy.html',
      ].map((page) => resolve(import.meta.dirname, page)),
    },
  },
});
