import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function standaloneIndexPlugin() {
  return {
    name: 'standalone-root-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
    closeBundle() {
      const builtPath = path.resolve(__dirname, 'dist', 'app.html');
      const rootIndexPath = path.resolve(__dirname, 'index.html');
      if (fs.existsSync(builtPath)) {
        fs.copyFileSync(builtPath, rootIndexPath);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), standaloneIndexPlugin()],
  build: {
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      input: path.resolve(__dirname, 'app.html'),
    },
  },
});
