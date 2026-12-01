import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { renderMarkdown } from './scripts/markdown.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/** Seite -> Markdown-Quelle. Der Text wird beim Bauen fest ins HTML geschrieben, die Seiten brauchen dafür kein JavaScript. */
const LEGAL: Record<string, string> = {
  'impressum/index.html': 'content/impressum.md',
  'datenschutz/index.html': 'content/datenschutz.md',
};

function legalPages(): Plugin {
  return {
    name: 'freshby-legal-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = ctx.filename.replace(/\\/g, '/').replace(root.replace(/\\/g, '/'), '');
        const source = LEGAL[page];
        if (!source) return html;
        return html.replace('<!-- inhalt -->', renderMarkdown(readFileSync(at(source), 'utf8')));
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.replace(/\\/g, '/').includes('/content/')) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  plugins: [react(), legalPages()],
  build: {
    // React, Motion und GSAP zusammen. Gezippt rund 190 kB, für eine Startseite in Ordnung.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: {
        main: at('index.html'),
        impressum: at('impressum/index.html'),
        datenschutz: at('datenschutz/index.html'),
      },
    },
  },
});
