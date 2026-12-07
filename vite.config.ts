import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer, defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * После сборки рендерит страницу в готовый HTML и вставляет его в dist/index.html.
 * Поисковики (особенно Яндекс) сразу видят весь текст, не дожидаясь JavaScript.
 * В браузере React затем перерисовывает страницу как обычно.
 */
function prerender(): Plugin {
  let root = process.cwd();
  let outDir = 'dist';
  return {
    name: 'bagrat-prerender',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const server = await createServer({
        root,
        configFile: false,
        logLevel: 'error',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false },
        optimizeDeps: { noDiscovery: true, include: [] },
        plugins: [react()],
      });
      try {
        const { render } = await server.ssrLoadModule('/entry-server.tsx');
        const appHtml: string = render();
        const file = path.join(outDir, 'index.html');
        const html = await fs.readFile(file, 'utf8');
        const placeholder = '<div id="root"></div>';
        if (!html.includes(placeholder)) throw new Error('prerender: <div id="root"></div> not found');
        await fs.writeFile(file, html.replace(placeholder, `<div id="root">${appHtml}</div>`));
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react(), prerender()],
  build: {
    // Шрифты отдаём отдельными файлами (браузер качает только нужные), а не встраиваем в CSS
    assetsInlineLimit: (file) => (/\.(woff2?|ttf)$/.test(file) ? false : undefined),
  },
});
