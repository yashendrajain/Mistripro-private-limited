const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const { play } = require('../source/links.json')
const read = (file) => fs.readFileSync(file, 'utf8')
const pages = fs.readdirSync('public').filter((name) => name.endsWith('.html'))
for (const name of pages) {
  const html = read('public/' + name)
  assert(html.includes('href="' + play + '"'), name)
  assert(!html.includes('example.com'), name)
  for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#)/.test(url)) continue
    const target = url.split(/[?#]/)[0]
    const path =
      target === '/'
        ? 'index.html'
        : target.startsWith('/')
          ? target.slice(1) + (target.includes('.') ? '' : '.html')
          : target
    assert(fs.existsSync('public/' + path), name + ' missing ' + path)
  }
}
const projects = read('projects.html')
const briefs = require('../source/briefs.json')
assert.equal(new Set(briefs).size, 26)
for (const text of briefs) assert(projects.includes(text))
for (const role of ['customer', 'worker']) {
  const html = read('public/' + role + '.html')
  const input = { value: role === 'worker' ? '9876543210' : 'test@example.com' }
  const link = { focus() {} }
  const form = { action: html.match(/class="handoff" action="([^"]+)"/)[1], after() {} }
  const document = {
    createElement: () => ({ querySelector: () => link }),
    cookie: 'mp_consent=essential',
  }
  const $ = (selector) =>
    ({ '.handoff': form, '#identity': input, '.cookies': {}, '.settings': {} })[selector]
  vm.runInNewContext(read('forms.js'), { page: role, document, $, all: () => [], reduced: true })
  form.onsubmit({ preventDefault() {} })
  assert.equal(link.href, play)
  assert.equal(input.value, '')
}
console.log('Verified trade briefs, published links and both Play Store handoffs.')
