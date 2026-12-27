import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { ROUTES, routeFor, headTags, sitemapXml, robotsTxt, webManifest } from './seo.config.js'

const START = '<!-- seo:start -->'
const END = '<!-- seo:end -->'
const block = (route) => `${START}\n    ${headTags(route)}\n    ${END}`

// Puts each page's title, description, canonical URL and structured data into the HTML,
// so search engines and link previews see them without running JavaScript.
function seoPages() {
  let outDir = 'dist'
  return {
    name: 'seo-pages',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace('<!--seo-->', block(routeFor('/')))
    },
    closeBundle() {
      const indexFile = path.join(outDir, 'index.html')
      if (!fs.existsSync(indexFile)) return
      const html = fs.readFileSync(indexFile, 'utf8')
      const pattern = new RegExp(`${START}[\\s\\S]*?${END}`)
      for (const route of ROUTES) {
        if (route.path === '/') continue
        // /about -> about.html (nginx serves it for /about)
        fs.writeFileSync(path.join(outDir, `${route.path.slice(1)}.html`), html.replace(pattern, block(route)))
      }
      const today = new Date().toISOString().slice(0, 10)
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml(today))
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt())
      fs.writeFileSync(path.join(outDir, 'site.webmanifest'), webManifest())
    },
  }
}

export default defineConfig({
  plugins: [react(), seoPages()],
  server: {
    port: 5180,
    allowedHosts: ['azmobilecafe.com', 'www.azmobilecafe.com'],
  },
  preview: {
    port: 5180,
  },
})
