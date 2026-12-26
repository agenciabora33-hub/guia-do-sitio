import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {build as esbuildBuild} from 'esbuild';
import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'url';
import {defineConfig} from 'vite';

function getLcpPreloadTag(routePath: string): string {
  if (routePath === '/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/hero_sitio_rural-640w.avif 640w, /images/opt/hero_sitio_rural-1040w.avif 1040w" imagesizes="(max-width: 1023px) calc(100vw - 32px), 518px" fetchpriority="high" />';
  }
  const pillarMatch = routePath.match(
    /^\/(manutencao|pulverizacao|agua-irrigacao|cerca-energia)\/$/
  );
  if (pillarMatch) {
    const key = pillarMatch[1];
    return `    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/pillar-${key}-540w.avif 540w, /images/opt/pillar-${key}-800w.avif 800w" imagesizes="(max-width: 767px) calc(100vw - 32px), 526px" fetchpriority="high" />`;
  }
  if (routePath === '/artigos/rocadeira-2t-aparador-motopoda/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/yosaka-63cc-320w.avif 320w, /images/opt/yosaka-63cc-600w.avif 600w" imagesizes="(max-width: 1023px) 280px, 420px" fetchpriority="high" />';
  }
  if (routePath === '/manutencao/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/nakasaki-78cc-320w.avif 320w, /images/opt/nakasaki-78cc-600w.avif 600w" imagesizes="(max-width: 1023px) 280px, 420px" fetchpriority="high" />';
  }
  if (routePath === '/manutencao/rocadeira-gasolina-52cc-4-em-1-mestri-m-402/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/mestri-m402-320w.avif 320w, /images/opt/mestri-m402-600w.avif 600w" imagesizes="(max-width: 1023px) 280px, 420px" fetchpriority="high" />';
  }
  if (routePath === '/manutencao/rocadeira-fortg-fg9130-43cc-semi-profissional-2t/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/fortg-fg9130-320w.avif 320w, /images/opt/fortg-fg9130-600w.avif 600w" imagesizes="(max-width: 1023px) 280px, 420px" fetchpriority="high" />';
  }
  if (routePath === '/manutencao/rocadeira-lateral-4-em-1-52cc-the-black-tools/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/the-black-tools-52cc-320w.avif 320w, /images/opt/the-black-tools-52cc-600w.avif 600w" imagesizes="(max-width: 1023px) 280px, 420px" fetchpriority="high" />';
  }
  if (routePath === '/manutencao/motosserra-a-gasolina-stihl-ms-162/') {
    return '    <link rel="preload" as="image" type="image/avif" imagesrcset="/images/opt/stihl-ms-162-320w.avif 320w, /images/opt/stihl-ms-162-600w.avif 600w" imagesizes="(max-width: 1023px) 280px, 420px" fetchpriority="high" />';
  }
  return '';
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'clean-unreferenced-public-artifacts',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');

          // Remove internal prompt attachments copied from public/assets/aistudio
          const distAiStudioAssets = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(distAiStudioAssets)) {
            fs.rmSync(distAiStudioAssets, {force: true, recursive: true});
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

          let templateHtml = fs.readFileSync(rootHtmlPath, 'utf-8');

          // Inline compiled CSS directly into <head> and drop the render-blocking <link rel="stylesheet">
          const stylesheetMatch = templateHtml.match(
            /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/
          );
          if (stylesheetMatch) {
            const cssDiskPath = path.join(distDir, stylesheetMatch[1].replace(/^\//, ''));
            if (fs.existsSync(cssDiskPath)) {
              const cssText = fs.readFileSync(cssDiskPath, 'utf-8').trim();
              templateHtml = templateHtml.replace(
                stylesheetMatch[0],
                `<style>${cssText}</style>`
              );
            }
          }

          // Remove eager modulepreload for lazy catalog-data chunk if emitted
          templateHtml = templateHtml.replace(
            /\s*<link\s+rel="modulepreload"[^>]*href="\/assets\/catalog-data-[^"]+\.js"[^>]*>\s*/g,
            '\n'
          );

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
            // Strip React 19 auto-hoisted non-LCP image preloads so ONLY the route's LCP image is preloaded in <head>.
            const appHtml = renderAppHtml(routePath).replace(
              /<link\s+rel="preload"\s+as="image"[^>]*\/?>/g,
              ''
            );
            const lcpPreload = getLcpPreloadTag(routePath);
            const jsonLdBlock = seo.jsonLd
              .map(
                (schema) =>
                  `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`
              )
              .join('\n');
            const headInject = [lcpPreload, jsonLdBlock].filter(Boolean).join('\n');

            const botDirective = seo.robots.startsWith('noindex')
              ? 'noindex, nofollow'
              : 'index, follow';
            const robotsTag = `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`;
            const googlebotTag = `<meta name="googlebot" content="${botDirective}" />`;
            const bingbotTag = `<meta name="bingbot" content="${botDirective}" />`;
            const withRobots = /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/.test(templateHtml)
              ? templateHtml.replace(
                  /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
                  robotsTag
                )
              : templateHtml.replace(
                  /(<meta\s+name="description"\s+content="[^"]*"\s*\/?>)/,
                  `$1\n    ${robotsTag}`
                );
            const withGooglebot = /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/.test(withRobots)
              ? withRobots.replace(
                  /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/,
                  googlebotTag
                )
              : withRobots.replace(robotsTag, `${robotsTag}\n    ${googlebotTag}`);
            const withAllBots = /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/.test(withGooglebot)
              ? withGooglebot.replace(
                  /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/,
                  bingbotTag
                )
              : withGooglebot.replace(googlebotTag, `${googlebotTag}\n    ${bingbotTag}`);

            return withAllBots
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
              .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
              .replace('</head>', `${headInject}\n  </head>`);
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
      target: ['es2022', 'chrome111', 'edge111', 'firefox115', 'safari16.4'],
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {name: 'vendor', test: /node_modules/},
              {name: 'catalog-data', test: /\/src\/data\/(articles|catalog|guides|guidesPart1|guidesPart2|yosaka63ccArticle)/},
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
