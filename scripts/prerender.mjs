import { execSync } from 'node:child_process'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = resolve(import.meta.dirname, '..')
const distDir = resolve(rootDir, 'dist')
const ssrOutDir = resolve(rootDir, 'dist-ssr')

execSync('npx vite build --ssr src/entry-server.ts --outDir dist-ssr', {
  cwd: rootDir,
  stdio: 'inherit',
})

try {
  const ssrEntryUrl = pathToFileURL(resolve(ssrOutDir, 'entry-server.js')).href
  const { renderPage, PRERENDER_ROUTES } = await import(ssrEntryUrl)

  for (const route of PRERENDER_ROUTES) {
    const htmlFilePath = resolve(distDir, route.htmlPath)
    const template = readFileSync(htmlFilePath, 'utf8')
    const appHtml = await renderPage(route.key, route.locale)
    const finalHtml = template.replace('<!--ssr-outlet-->', appHtml)
    writeFileSync(htmlFilePath, finalHtml, 'utf8')
    console.log(`Pre-rendered ${route.htmlPath}`)
  }
} finally {
  rmSync(ssrOutDir, { recursive: true, force: true })
}
