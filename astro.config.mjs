// Astro configuration of the static site.
//
// Every address is written as a plain HTML file: /about becomes dist/about.html and
// /ressources/<slug> becomes dist/ressources/<slug>.html. The host serves these files without
// the .html ending (see vercel.json), so the addresses of the live site are kept exactly,
// including the capital R of /Ressources.
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

export default defineConfig({
  site: site.origin,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    // One stylesheet shared by every page, cached by the browser after the first visit.
    inlineStylesheets: 'never',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  image: {
    // Pictures are resized and converted at build time from the originals in src/assets/images.
    responsiveStyles: false,
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          // The stylesheet would otherwise be named after the route file ("[...path]").
          assetFileNames: (asset) => (asset.names?.some((name) => name.endsWith('.css')) ? '_astro/site.[hash][extname]' : '_astro/[name].[hash][extname]'),
        },
      },
    },
  },
});
