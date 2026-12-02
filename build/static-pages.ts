import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { site } from '../src/content/site.ts'
import { getRouteMeta, notFoundMeta, type RouteMeta } from '../src/seo/routes.ts'

const HEAD_PATTERN = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
const BODY_PATTERN = /<!--fallback:start-->[\s\S]*?<!--fallback:end-->/

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function renderHead(route: RouteMeta, { noindex = false } = {}) {
  const url = `${site.url}${route.path}`
  const image = `${site.url}/og-image.png`
  const title = escapeHtml(route.title)
  const description = escapeHtml(route.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route.ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...route.jsonLd.map(
      (data) => `<script type="application/ld+json" id="structured-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
  return tags.join('\n    ')
}

function renderFallback(route: RouteMeta) {
  return `<main style="max-width:40rem;margin:20vh auto;padding:0 1.5rem;font-family:system-ui,sans-serif;color:#ece7df"><h1>${escapeHtml(
    route.title,
  )}</h1><p>${escapeHtml(route.description)}</p></main>`
}

/**
 * Writes a real HTML file for every route (e.g. dist/services/index.html) so
 * GitHub Pages serves each URL directly with its own title, description,
 * canonical URL and structured data. Also writes 404.html, sitemap.xml and robots.txt.
 */
export function staticPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const routes = getRouteMeta()

      const render = (route: RouteMeta, options?: { noindex?: boolean }) =>
        template.replace(HEAD_PATTERN, renderHead(route, options)).replace(BODY_PATTERN, renderFallback(route))

      for (const route of routes) {
        const directory = path.join(outDir, route.path)
        mkdirSync(directory, { recursive: true })
        writeFileSync(path.join(directory, 'index.html'), render(route))
      }

      writeFileSync(path.join(outDir, '404.html'), render(notFoundMeta, { noindex: true }))

      const today = new Date().toISOString().slice(0, 10)
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map(
          (route) =>
            `  <url><loc>${site.url}${route.path}</loc><lastmod>${today}</lastmod><priority>${route.priority.toFixed(1)}</priority></url>`,
        ),
        '</urlset>',
        '',
      ].join('\n')
      writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
      writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
    },
  }
}
