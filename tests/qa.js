const out = document.querySelector('pre')
function frame(x, w, h, k) {
  let f = document.createElement('iframe')
  f.width = w
  f.height = h
  f.style.cssText = 'left:' + x + 'px;transform:scale(' + k + ')'
  document.body.append(f)
  return f
}
async function test() {
  let f = frame(0, 320, 820, 0.001),
    count = 0
  for (let page of [
    'mason-in-surat',
    'plumber-in-surat',
    'carpenter-in-surat',
    'electrician-in-surat',
    'index',
    'mistripro',
    'projects',
    'team',
    'about',
    'brand',
    'blog',
    'contact',
    'registration',
    'copyright',
    'privacy',
    'terms',
    'worker',
    'customer',
    'links',
  ]) {
    await new Promise((r) => {
      f.onload = r
      f.src = page === 'index' ? '/' : '/' + page
    })
    let d = f.contentDocument
    await d.fonts.ready
    // The intro plays once per visit, so only the first page has to show it
    if (page === 'mason-in-surat' && !d.querySelector('.splash')) out.textContent += ' loader ' + page

    const find = (s) => d.querySelector(s)
    if (find('.handoff')) {
      find('#identity').value = 'test@example.com'
      find('.handoff button').click()
      if (find('.nextStep a')?.href !== find('.handoff').action || find('#identity').value)
        out.textContent += ' handoff failed'
      find('.nextStep button')?.click()
    }
    if (page === 'index') {
      find('.switch button:last-child').click()
      if (find('.sample').hidden) out.textContent += ' list failed'
      find('.switch button').click()
      if (find('.scope').hidden) out.textContent += ' radar failed'
    }
    if (page === 'mistripro') {
      find('#search').value = 'shuttering'
      find('#search').oninput()
      if (d.querySelectorAll('[data-cat]:not([hidden])').length !== 1)
        out.textContent += ' trade error'
    }
    if (page === 'contact' && !find('#help').onsubmit) out.textContent += ' support error'

    for (let width of [
      320, 360, 375, 390, 412, 430, 600, 700, 768, 900, 901, 981, 1024, 1280, 1440, 1920,
    ]) {
      f.width = width
      let delta = d.documentElement.scrollWidth - width
      if (delta > 1) out.textContent += '\n' + page + ' ' + width + ' ' + delta
      for (const el of d.querySelectorAll(
        'h1,h2,h3,.bar, .jumpLinks, .actions, .btn, form, .counter, .tabs, .filters, .footgrid,.word, .tile.nearby',
      )) {
        if (
          el.clientWidth &&
          el.scrollWidth > el.clientWidth + 5 &&
          !el.closest('.footerType,.splash') &&
          !el.matches('.nearby')
        )
          out.textContent +=
            ' ' +
            page +
            width +
            ':' +
            (el.className || el.tagName) +
            '+' +
            (el.scrollWidth - el.clientWidth)
      }
      let menu = d.querySelector('#menu'),
        drawer = d.querySelector('#drawer')
      menu.click()
      if (
        drawer.inert ||
        drawer.scrollWidth > width + 1 ||
        menu.getAttribute('aria-expanded') != 'true'
      )
        out.textContent += ' menu error ' + page + width
      menu.click()
      if (!drawer.inert) out.textContent += ' close error'
      count++
    }
  }
  out.textContent += ' DONE ' + count
}
test()
