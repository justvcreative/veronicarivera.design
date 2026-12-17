// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Static output for GitHub Pages at the custom domain (served from the root, so no `base`).
export default defineConfig({
  site: 'https://veronicarivera.design',
  output: 'static',
  trailingSlash: 'ignore',
  // Styles go inside each page, so a page can't show before its CSS arrives (layout shift seen in Cloudflare).
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
