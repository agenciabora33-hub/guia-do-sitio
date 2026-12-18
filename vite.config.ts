import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'generate-static-route-html',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const rootHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(rootHtmlPath)) {
            return;
          }
          const templateHtml = fs.readFileSync(rootHtmlPath, 'utf-8');
          const {resolveRoute} = await import('./src/utils/routing.ts');
          const {getRouteSeoMeta} = await import('./src/utils/seo.ts');
          const {ALL_ARTICLES} = await import('./src/data/articles.ts');
          const {ALL_GUIDES} = await import('./src/data/guides.ts');
          const {PILLARS} = await import('./src/utils/links.ts');

          const routesToEmit = [
            '/',
            ...PILLARS.map((p) => p.path),
            ...ALL_GUIDES.map((g) => `/guias/${g.slug}/`),
            ...ALL_ARTICLES.map((a) => `/artigos/${a.slug}/`),
            '/links/',
            '/sobre/',
            '/como-avaliamos/',
          ];

          const escapeHtmlAttr = (val: string) =>
            val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

          const renderRouteHtml = (routePath: string) => {
            const route = resolveRoute(routePath);
            const seo = getRouteSeoMeta(route);
            const jsonLdBlock = seo.jsonLd
              .map((schema) => `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`)
              .join('\n');

            return templateHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(seo.title)}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
                `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
                `<link rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`
              )
              .replace(
                /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
                `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
                `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
                `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
                `<meta property="og:url" content="${escapeHtmlAttr(seo.canonical)}" />`
              )
              .replace(
                /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
                `<meta property="og:image" content="${escapeHtmlAttr(seo.image)}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
                `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
                `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
              )
              .replace(
                /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
                `<meta name="twitter:image" content="${escapeHtmlAttr(seo.image)}" />`
              )
              .replace('</head>', `${jsonLdBlock}\n  </head>`);
          };

          for (const routePath of routesToEmit) {
            const html = renderRouteHtml(routePath);
            if (routePath === '/') {
              fs.writeFileSync(rootHtmlPath, html, 'utf-8');
            } else {
              const targetDir = path.join(distDir, routePath.replace(/^\/|\/$/g, ''));
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
            }
          }

          fs.writeFileSync(path.join(distDir, '404.html'), renderRouteHtml('/404/'), 'utf-8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
