import { existsSync, renameSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

/** Serve app.html at / in dev while compiling app.html -> dist/index.html. */
function entryHtmlPlugin() {
  return {
    name: 'tarotdeck-entry-html',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url?.startsWith('/?')) {
          req.url = req.url.replace('/', '/app.html');
        }
        next();
      });
    },
    closeBundle() {
      const builtApp = path.resolve('dist/app.html');
      if (existsSync(builtApp)) {
        renameSync(builtApp, path.resolve('dist/index.html'));
      }
    },
  };
}

export default defineConfig(({ command }) => ({
  // base relativo en build: el sitio funciona bajo cualquier subpath (GitHub Pages)
  base: command === 'build' ? './' : '/',
  plugins: [entryHtmlPlugin()],
  server: {
    host: true,
    watch: { ignored: ['**/.qwen/**'] },
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: 'app.html',
    },
  },
}));
