import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {build as esbuildBuild} from 'esbuild';
import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'url';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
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

          // Remove internal prompt attachments copied from public/assets/aistudio
          const distAiStudioAssets = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(distAiStudioAssets)) {
            for (const entry of fs.readdirSync(distAiStudioAssets)) {
              if (entry.startsWith('Paste_')) {
                fs.rmSync(path.join(distAiStudioAssets, entry), {force: true, recursive: true});
              }
            }
          }
        },
      },
      {
        name: 'generate-static-route-html-and-sitemaps',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const rootHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(rootHtmlPath)) {
            return;
          }

          const templateHtml = fs.readFileSync(rootHtmlPath, 'utf-8');
          const tmpSsrDir = path.resolve(rootDir, '.tmp-ssr');
          const ssrBundlePath = path.join(tmpSsrDir, 'entry-server.mjs');
          fs.mkdirSync(tmpSsrDir, {recursive: true});

          await esbuildBuild({
            entryPoints: [path.resolve(rootDir, 'src/entry-server.tsx')],
            bundle: true,
            packages: 'external',
            platform: 'node',
            format: 'esm',
            jsx: 'automatic',
            outfile: ssrBundlePath,
            logLevel: 'silent',
          });

          const {renderAppHtml} = await import(
            `${pathToFileURL(ssrBundlePath).href}?t=${Date.now()}`
          );
          const {resolveRoute} = await import('./src/utils/routing.ts');
          const {getRouteSeoMeta} = await import('./src/utils/seo.ts');
          const {
            generateLlmsTxt,
            generateSitemapXml,
            getRegisteredRoutes,
          } = await import('./src/utils/routesRegistry.ts');

          const registeredRoutes = getRegisteredRoutes();
          const routesToEmit = [...registeredRoutes.map((r) => r.path), '/404/'];

          const escapeHtmlAttr = (val: string) =>
            val
              .replace(/&/g, '&amp;')
              .replace(/"/g, '&quot;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');

          const renderRouteHtml = (routePath: string) => {
            const route = resolveRoute(routePath);
            const seo = getRouteSeoMeta(route);
            const appHtml = renderAppHtml(routePath);
            const jsonLdBlock = seo.jsonLd
              .map(
                (schema) =>
                  `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`
              )
              .join('\n');

            return templateHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(seo.title)}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
                `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
              )
              .replace(
                /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
                `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`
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
              .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
              .replace('</head>', `${jsonLdBlock}\n  </head>`);
          };

          for (const routePath of routesToEmit) {
            const html = renderRouteHtml(routePath);
            if (routePath === '/') {
              fs.writeFileSync(rootHtmlPath, html, 'utf-8');
            } else if (routePath === '/404/') {
              fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
            } else {
              const targetDir = path.join(distDir, routePath.replace(/^\/|\/$/g, ''));
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
            }
          }

          // Write sitemap.xml & llms.txt cleanly into dist/ and keep public/ synced
          const sitemapXml = generateSitemapXml();
          const llmsTxt = generateLlmsTxt();
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8');
          fs.writeFileSync(path.join(rootDir, 'public/sitemap.xml'), sitemapXml, 'utf-8');
          fs.writeFileSync(path.join(rootDir, 'public/llms.txt'), llmsTxt, 'utf-8');

          fs.rmSync(tmpSsrDir, {recursive: true, force: true});
        },
      },
    ],
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {name: 'vendor', test: /node_modules/},
              {name: 'catalog-data', test: /\/src\/data\//},
            ],
          },
        },
      },
    },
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
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
