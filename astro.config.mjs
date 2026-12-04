// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';

const isDev =
  process.env.NODE_ENV === 'development' || process.argv.includes('dev');
const site =
  process.env.SITE_URL ||
  (isDev ? 'http://localhost:4321' : 'https://azharmomin.dev');

/** @returns {NonNullable<NonNullable<import('astro').AstroUserConfig['vite']>['plugins']>[number]} */
function giscusCorsDevPlugin() {
  return {
    name: 'giscus-cors-dev',
    configureServer(server) {
      server.middlewares.use('/giscus', (_req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        next();
      });
    },
  };
}

export default defineConfig({
  site,
  output: 'static',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMermaid],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark',
      },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [giscusCorsDevPlugin()],
  },
});
