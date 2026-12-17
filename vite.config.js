import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderStaticPage } from './src/content/staticPage.js';
import { renderProjectPage } from './src/content/projectPage.js';
import { escapeHtml } from './src/content/render.js';

const contentFile = resolve(import.meta.dirname, 'src/data/content.js');

/**
 * Fills HTML pages from src/data/content.js at build time:
 * - {{site.title}}, {{site.tagline}}, ... tokens in any page
 * - the <!--static-content--> marker in static.html (the "Quit" page)
 * - <!--project:some-id--> markers: a project's own page (e.g. uiotw.html)
 * so names, descriptions and the static page are real, crawlable HTML.
 */
function staticContentPlugin() {
  return {
    name: 'static-content',
    transformIndexHtml: {
      // 'pre' so Vite still bundles the images (/src/assets/...) in the HTML we insert.
      order: 'pre',
      async handler(html) {
        // Cache-busting query so edits to content.js show up without restarting the dev server.
        const content = await import(`${pathToFileURL(contentFile).href}?t=${Date.now()}`);
        return html
          .replace(/\{\{site\.(\w+)\}\}/g, (_, key) => escapeHtml(content.site[key] ?? ''))
          .replace('<!--static-content-->', () => renderStaticPage(content))
          .replace(/<!--project:([\w-]+)-->/, (_, id) => renderProjectPage(content, id));
      },
    },
    handleHotUpdate({ file, server }) {
      if (resolve(file) === contentFile) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  plugins: [staticContentPlugin()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        static: resolve(import.meta.dirname, 'static.html'),
        uiotw: resolve(import.meta.dirname, 'uiotw.html'),
        hiddenTeas: resolve(import.meta.dirname, 'hidden-teas.html'),
        artace: resolve(import.meta.dirname, 'artace.html'),
        campusxp: resolve(import.meta.dirname, 'campusxp.html'),
        operationMoo: resolve(import.meta.dirname, 'operation-moo.html'),
      },
    },
  },
});
