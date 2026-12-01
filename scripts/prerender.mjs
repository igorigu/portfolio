/**
 * Pré-renderiza a página no build para que o conteúdo apareça no HTML entregue pelo servidor
 * (importante para SEO, previews de links e mecanismos de busca por IA).
 *
 * Também gera robots.txt e sitemap.xml com a URL pública do site, definida por:
 *   1. variável SITE_URL (ex.: https://igorabreu.com.br), ou
 *   2. VERCEL_PROJECT_PRODUCTION_URL, preenchida automaticamente pela Vercel, ou
 *   3. http://localhost:4173 como padrão local.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = resolve(root, 'dist')
const serverDir = resolve(root, 'dist-server')

function getSiteUrl() {
  const fromEnv = process.env.SITE_URL?.trim()
  if (fromEnv) return fromEnv.replace(/\/+$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (vercel) return `https://${vercel.replace(/\/+$/, '')}`
  return 'http://localhost:4173'
}

const siteUrl = getSiteUrl()
const { render } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href)

const indexPath = resolve(distDir, 'index.html')
const template = await readFile(indexPath, 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('Marcador <!--app-html--> não encontrado em dist/index.html')

const html = template.replace('<!--app-html-->', render()).replaceAll('__SITE_URL__', siteUrl)
await writeFile(indexPath, html)

await writeFile(
  resolve(distDir, 'robots.txt'),
  `# Site pessoal: acesso liberado para buscadores e assistentes de IA.\nUser-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)

const today = new Date().toISOString().slice(0, 10)
await writeFile(
  resolve(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`,
)

await rm(serverDir, { recursive: true, force: true })
console.log(`✓ Página pré-renderizada (URL do site: ${siteUrl})`)
