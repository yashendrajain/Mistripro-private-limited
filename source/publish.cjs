// Generate a production-only tree while keeping the offline HTML edition.
const fs = require('node:fs'),
  assert = require('node:assert/strict')
process.chdir(__dirname + '/..')
require('./build.cjs')
require('./verify.cjs')
const dest = 'public/'
fs.mkdirSync(dest, { recursive: true })
for (const item of ['qa.html', 'qa.js']) if (fs.existsSync(dest + item)) fs.unlinkSync(dest + item)
const sitemap = fs.readFileSync('sitemap.xml', 'utf8')
const root = 'https://www.mistriproind.com/'
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])
const titles = new Set(),
  descriptions = new Set()
for (const url of routes) {
  assert(url.startsWith(root))
  const slug = url.slice(root.length) || 'index'
  const file = slug + '.html'
  const html = fs.readFileSync(file, 'utf8')
  const title = html.match(/<title>([^<]+)<\/title>/)[1]
  const description = html.match(/name="description" content="([^"]+)"/)[1]
  assert(!titles.has(title) && !descriptions.has(description), file)
  titles.add(title)
  descriptions.add(description)
  assert(html.includes('rel="canonical" href="' + url + '"'))
  assert(html.includes('property="og:url" content="' + url + '"'))
  assert(html.includes('class="splash"'))
  assert(!/₹(?!99)|Preview link|example\.com|Open email draft|lorem ipsum/i.test(html))
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  assert(data['@graph'][1].url === url)
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert(tag.includes('alt='), tag)
  const built = html
    .replaceAll('action="contact.html', 'action="/contact')
    .replace(/href="([a-z-]+)\.html(?=["?#])/g, (_, p) => {
      const path = p === 'index' ? '' : p
      assert(routes.includes(root + path), p)
      return 'href="/' + path
    })
  fs.writeFileSync(dest + file, built)
}
assert.equal(routes.length, titles.size)
for (const name of [
  'base.css',
  'brand.css',
  'font.css',
  'layouts.css',
  'motion.css',
  'components.css',
  'responsive.css',
  'scene.js',
  'site.js',
  'market.js',
  'motion.js',
  'forms.js',
  'performance.js',
  'ui.css',
  'ui.js',
  'robots.txt',
  'sitemap.xml',
  'OFL.txt',
  'THREE-LICENSE.txt',
]) {
  if (name === 'market.js')
    fs.writeFileSync(
      dest + name,
      fs.readFileSync(name, 'utf8').replaceAll('contact.html?', '/contact?'),
    )
  else fs.copyFileSync(name, dest + name)
}
fs.cpSync('assets', dest + 'assets', { recursive: true, filter: (name) => !name.includes('/.') })
const config = require('./links.json')
const store = '<a class="plain" href="' + config.play + '">Google Play ↗</a>'
fs.writeFileSync(
  dest + '404.html',
  fs.readFileSync('source/not-found.htm', 'utf8').replace('{{STORE}}', store),
)
{
  for (const file of fs.readdirSync(dest).filter((f) => f.endsWith('.html'))) {
    const source = fs.readFileSync(dest + file, 'utf8')
    assert(
      source.split('href="' + config.play + '"').length - 1 >= (file === '404.html' ? 1 : 2),
      file + ' missing Play links',
    )
    if (['customer.html', 'worker.html'].includes(file))
      assert(source.includes('class="handoff" action="' + config.play + '"'), file)
  }
}
console.log('Verified metadata, structured data, images and clean URLs on', titles.size, 'pages.')
