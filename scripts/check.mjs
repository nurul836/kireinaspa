import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { deploymentForMode } from './deployment.mjs'

const read = path => readFile(path, 'utf8')
const html = await read('dist/index.html')
const deployment = deploymentForMode()
const base = deployment.base
for (const [name, image] of Object.entries(JSON.parse(await read('src/photographs.json')))) {
  assert.ok(image.alt && image.widths.every(width => width <= image.width))
  for (const width of image.widths) {
    const bytes = await readFile(`dist/images/authentic/${name}-${width}.webp`)
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
}
for (const [name, image] of Object.entries(JSON.parse(await read('src/concept-photographs.json')))) {
  for (const width of image.widths) assert.ok((await stat(`dist/images/responsive/${name}-${width}.webp`)).size > 0)
}
assert.match(html, /name="robots" content="(?:noindex|index), follow"/)
assert.match(html, /rel="canonical" href="https?:\/\/[^"#]+"/)
assert.ok(html.includes('href="' + deployment.canonical + '"'), 'Canonical URL does not match the deployment')
assert.ok(html.includes('href="' + base + 'images/authentic/kireina-relaxation-lounge-1920.webp"'), 'Hero preload has the wrong base')
const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(match => match[1])
assert.ok(assets.length >= 2)
for (const url of assets) {
  assert.ok(url.startsWith(base + 'assets/'), 'Unexpected asset URL ' + url)
  assert.ok((await stat('dist/' + url.slice(base.length))).isFile())
}
for (const name of ['hero','facial','massage','skincare','makeup','sauna']) {
  assert.ok((await stat('dist/images/' + name + '.webp')).size > 1000)
}
const catalogue = JSON.parse(await read('src/products.json'))
const collections = JSON.parse(await read('src/collections.json'))
const collectionHandles = new Set(collections.map(item => item.handle))
assert.equal(collectionHandles.size, collections.length)
for (const collection of collections) assert.equal(collection.url, 'https://store.kireinaspa.co.nz/collections/' + collection.handle)
const handles = new Set()
for (const product of catalogue) {
  assert.ok(!handles.has(product.handle), 'Duplicate product ' + product.handle)
  handles.add(product.handle)
  assert.equal(product.url, 'https://store.kireinaspa.co.nz/products/' + product.handle)
  assert.ok(product.collectionHandles.every(handle => collectionHandles.has(handle)))
  if (product.image) {
    const bytes = await readFile('dist/images/products/' + product.handle + '.webp')
    assert.equal(bytes.toString('ascii',8,12), 'WEBP', product.handle)
  }
}
for (const image of ['hero-mobile.webp','facial-care.webp','skin-therapy.webp','spa-ritual.webp','gift-ritual.webp','brow-care.webp','kireina-logo.avif']) {
  assert.ok((await stat('dist/images/' + image)).size > 1000, image)
}
assert.deepEqual(await readFile('dist/images/kireina-logo.avif'), await readFile('public/images/kireina-logo.avif'))
if (deployment.router === 'browser') {
  const redirects = JSON.parse(await read('scripts/legacy-routes.json'))
  const rules = await read('dist/.htaccess')
  for (const [from,to] of Object.entries(redirects)) {
    assert.ok(rules.includes('RewriteRule ^' + from + '/?$ /' + to + '/ [R=301,L]'))
    assert.match(await read('dist/' + to + '/index.html'), /rel="canonical"/)
  }
  assert.ok(rules.includes('RewriteCond %{REQUEST_FILENAME} -f [OR]'))
  assert.ok(rules.includes('RewriteRule ^(?:assets|images|api)/ - [L]'))
  assert.ok(rules.includes('RewriteRule ^ index.html [L]'))
} else {
  assert.match(await read('dist/404.html'), /#\/404/)
  assert.match(html, /name="robots" content="noindex, follow"/)
}
assert.match(await read('src/main.tsx'), /BrowserRouter : HashRouter/)
const sourceFiles = ['config.ts','catalog.ts','content.tsx','HomeHero.tsx','Shop.tsx','ui.tsx','TreatmentMenu.tsx']
for (const file of sourceFiles) assert.doesNotMatch(await read('src/' + file), /wixstatic\.com|wixsite\.com|item\.source/)
console.log('Validated ' + handles.size + ' products and ' + collectionHandles.size + ' Shopify collections.')
console.log('Checked ' + deployment.target + ' asset URLs, local imagery, canonical metadata, routing and 404 fallback.')
