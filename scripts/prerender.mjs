// Après le build : injecte le HTML rendu dans dist/index.html, renseigne l'URL du site,
// génère robots.txt et sitemap.xml, puis supprime le bundle serveur temporaire.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const SSR_DIR = 'dist-ssr'
/** Adresse du site en ligne ; la variable d'environnement SITE_URL la remplace si elle est définie. */
const PRODUCTION_URL = 'https://this-is-me-kjo.vercel.app'
const SITE_URL = (process.env.SITE_URL ?? PRODUCTION_URL).replace(/\/$/, '')

const { render } = await import(pathToFileURL(`${SSR_DIR}/entry-server.js`).href)
const template = readFileSync('dist/index.html', 'utf8')
const ROOT = '<div id="root"></div>'

if (!template.includes(ROOT)) throw new Error(`${ROOT} introuvable dans dist/index.html`)

const html = template
  .replace(ROOT, `<div id="root">${render()}</div>`)
  .replaceAll('__SITE_URL__', SITE_URL)

writeFileSync('dist/index.html', html)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc></url>
</urlset>
`,
)
rmSync(SSR_DIR, { recursive: true, force: true })
console.log(`Prérendu OK (${SITE_URL})`)
