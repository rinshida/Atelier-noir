// Runs after `vite build`. Because the site is a single-page app, every URL would otherwise ship the SAME <title> and meta tags.
// This script writes one HTML file per page (dist/about/index.html, dist/projects/<slug>/index.html ...) with that page's own
// title, description, canonical link and social-preview tags, and also writes sitemap.xml and robots.txt.
// The page content itself is still drawn by React in the browser. (Full content snapshots need a headless browser; see README.)
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { seo, siteName } from '../src/data/seo.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const dist = path.resolve(here, '../dist')
const SITE = (process.env.VITE_SITE_URL || process.env.SITE_URL || 'https://example.com').replace(/\/$/, '')
if (SITE === 'https://example.com') console.warn('! VITE_SITE_URL is not set: using https://example.com. Set it to your real domain before deploying.')

// Project pages: slugs come from the backend seed file when it is available (it is not, if only /frontend is deployed)
let projects = []
try {
  projects = (await import(pathToFileURL(path.resolve(here, '../../backend/seed/projects.js')).href)).projects
} catch {
  console.warn('! backend/seed/projects.js not found: project pages are left out of the sitemap and prerendered files.')
}

const full = (t) => (t ? `${t} | ${siteName}` : `${siteName} | Architecture Studio`)
const pages = [
  { url: '/', title: full(seo.home.title), description: seo.home.description },
  { url: '/about', title: full(seo.about.title), description: seo.about.description },
  { url: '/projects', title: full(seo.projects.title), description: seo.projects.description },
  { url: '/contact', title: full(seo.contact.title), description: seo.contact.description },
  ...projects.map((p) => ({ url: `/projects/${p.slug}`, title: full(p.title), description: p.description })),
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const render = (p) => {
  const url = `${SITE}${p.url === '/' ? '/' : p.url}`
  return template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(p.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(p.description)}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${SITE}/og-image.jpg" />`)
}

for (const p of pages) {
  const file = p.url === '/' ? path.join(dist, 'index.html') : path.join(dist, p.url, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, render(p))
}

const urls = pages.map((p) => `  <url><loc>${SITE}${p.url === '/' ? '/' : p.url}</loc></url>`).join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`SEO: wrote ${pages.length} pages, sitemap.xml and robots.txt for ${SITE}`)
