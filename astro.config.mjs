// Astro configuration of the static site.
//
// Every address is written as a plain HTML file: /about becomes dist/about.html and
// /ressources/<slug> becomes dist/ressources/<slug>.html. The host serves these files without
// the .html ending (see vercel.json), so the addresses of the live site are kept exactly,
// including the capital R of /Ressources.
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

// No anonymous usage data is sent to Astro. Astro reads this variable after loading this file, when it
// records the start of a build or of the development server. Set here, it works on every system; written
// in front of the command in package.json, it would not work in the Windows command prompt.
process.env.ASTRO_TELEMETRY_DISABLED ||= '1';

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
      // Vite 8 writes the stylesheet for recent browsers only: breakpoints in the "width>=640px" form, which
      // Safari before 16.4 and Chrome before 104 ignore, showing the phone layout at every width. This target
      // keeps the "min-width" form of the live site. With Safari 14, "inset" is also written as its four
      // sides, as on the live site, so that Safari before 14.1 and Chrome before 87 place the home photo.
      cssTarget: ['chrome100', 'edge100', 'firefox100', 'safari14'],
      rollupOptions: {
        output: {
          // The stylesheet would otherwise be named after the route file ("[...path]").
          assetFileNames: (asset) => (asset.names?.some((name) => name.endsWith('.css')) ? '_astro/site.[hash][extname]' : '_astro/[name].[hash][extname]'),
        },
      },
    },
  },
});
