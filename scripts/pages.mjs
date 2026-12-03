import { readFile, writeFile } from 'node:fs/promises'

const read = path => readFile(path, 'utf8')
const [, description] = JSON.parse(await read('src/pages.json'))['']
const deployment = JSON.parse(await read('deployment.json'))
const canonical = new URL(process.env.SITE_URL || deployment.url)
canonical.pathname = canonical.pathname.replace(/\/$/, '') + '/'
const base = process.env.PAGES_BASE || deployment.base
if (!/^\/(?:[\w.-]+\/)*$/.test(base)) throw new Error('PAGES_BASE must start and end with /')
const escape = value => value.replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]))
const hours = [
  {dayOfWeek:['Monday','Tuesday','Saturday','Sunday'],opens:'10:00',closes:'17:00'},
  {dayOfWeek:['Wednesday','Thursday'],opens:'10:00',closes:'20:00'},
  {dayOfWeek:['Friday'],opens:'09:00',closes:'20:00'},
].map(hours => ({'@type':'OpeningHoursSpecification',...hours}))
const jsonld = {'@context':'https://schema.org','@type':'BeautySalon',name:'Kireina Beauty & Spa',url:canonical.href,telephone:'+64 4 210 0667',email:'info@kireinaspa.co.nz',address:{'@type':'PostalAddress',streetAddress:'37A Victoria Street',addressLocality:'Petone, Lower Hutt',postalCode:'5012',addressCountry:'NZ'},openingHoursSpecification:hours}
const metadata = [
  '<link rel="canonical" href="' + escape(canonical.href) + '">',
  '<meta name="description" content="' + escape(description) + '">',
  '<meta property="og:title" content="Kireina Beauty &amp; Spa | Petone">',
  '<meta property="og:description" content="' + escape(description) + '">',
  '<meta property="og:url" content="' + escape(canonical.href) + '">',
  '<meta property="og:type" content="website">',
  '<meta property="og:locale" content="en_NZ">',
  '<meta property="og:image" content="' + escape(new URL('images/hero.webp',canonical).href) + '">',
  '<script type="application/ld+json">' + JSON.stringify(jsonld).replace(/</g,'\\u003c') + '</script>',
].join('\n')
const html = await read('dist/index.html')
await writeFile('dist/index.html', html.replace('</head>', () => metadata + '\n</head>'))
const fallback = base + '#/404'
await writeFile('dist/404.html', '<!doctype html><html lang="en-NZ"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><title>Page not found | Kireina Beauty &amp; Spa</title><script>location.replace(' + JSON.stringify(fallback) + ')</script></head><body><a href="' + escape(fallback) + '">Return to Kireina Beauty &amp; Spa</a></body></html>')
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + escape(canonical.href) + '</loc></url></urlset>')
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + new URL('sitemap.xml',canonical).href + '\n')
