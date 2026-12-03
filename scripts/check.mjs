import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'

const read = path => readFile(path, 'utf8')
const html = await read('dist/index.html')
const deployment = JSON.parse(await read('deployment.json'))
const base = process.env.PAGES_BASE || deployment.base
assert.match(html, /name="robots" content="noindex, follow"/)
assert.match(html, /rel="canonical" href="https?:\/\/[^"#]+"/)
const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(match => match[1])
assert.equal(assets.length, 2)
for (const url of assets) {
  assert.ok(url.startsWith(base + 'assets/'), 'Unexpected asset URL ' + url)
  assert.ok((await stat('dist/' + url.slice(base.length))).isFile())
}
for (const name of ['hero','facial','massage','skincare','makeup','sauna']) {
  assert.ok((await stat('dist/images/' + name + '.webp')).size > 1000)
}
const catalogue = JSON.parse(await read('src/products.json'))
const handles = new Set()
for (const product of catalogue) {
  assert.ok(!handles.has(product.handle), 'Duplicate product ' + product.handle)
  handles.add(product.handle)
  assert.equal(product.url, 'https://store.kireinaspa.co.nz/products/' + product.handle)
  assert.ok(Number.isFinite(product.price) && product.price > 0)
  assert.ok((await stat('dist/images/products/' + product.handle + '.webp')).size > 1000)
}
for (const image of ['hero-mobile.webp','facial-care.webp','skin-therapy.webp','spa-ritual.webp','gift-ritual.webp','brow-care.webp','kireina-logo.avif']) {
  assert.ok((await stat('dist/images/' + image)).size > 1000, image)
}
assert.deepEqual(await readFile('dist/images/kireina-logo.avif'), await readFile('public/images/kireina-logo.avif'))
assert.match(await read('dist/404.html'), /#\/404/)
assert.match(await read('src/main.tsx'), /<HashRouter>/)
console.log('Checked GitHub Pages asset URLs, local imagery, canonical metadata, HashRouter and 404 fallback.')
