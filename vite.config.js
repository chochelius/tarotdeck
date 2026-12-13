import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  // base relativo en build: el sitio funciona bajo cualquier subpath (GitHub Pages)
  base: command === 'build' ? './' : '/',
  server: {
    host: true,
    watch: { ignored: ['**/.qwen/**'] },
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
}));