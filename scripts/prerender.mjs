// Après le build : écrit une page HTML par langue à partir de dist/index.html,
// génère robots.txt et sitemap.xml, puis supprime le bundle serveur temporaire.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const SSR_DIR = 'dist-ssr'
/** Adresse du site en ligne ; la variable d'environnement SITE_URL la remplace si elle est définie. */
const PRODUCTION_URL = 'https://this-is-me-kjo.vercel.app'
const SITE_URL = (process.env.SITE_URL ?? PRODUCTION_URL).replace(/\/$/, '')

const { locales, renderPage } = await import(pathToFileURL(`${SSR_DIR}/entry-server.js`).href)
const template = readFileSync('dist/index.html', 'utf8')

for (const [locale, { path }] of Object.entries(locales)) {
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, renderPage(template, locale, SITE_URL))
}

const alternates = [...Object.entries(locales), ['x-default', locales.fr]]
  .map(
    ([lang, { path }]) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${path}"/>`,
  )
  .join('\n')
const urls = Object.values(locales)
  .map(({ path }) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n${alternates}\n  </url>`)
  .join('\n')

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
)
rmSync(SSR_DIR, { recursive: true, force: true })
console.log(`Prérendu OK (${SITE_URL})`)
