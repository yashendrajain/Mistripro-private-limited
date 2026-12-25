;(() => {
  const q = (s, el = document) => el.querySelector(s)
  const qa = (s, el = document) => [...el.querySelectorAll(s)]
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches
  const press = (buttons, chosen) =>
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === chosen)))
  const whileVisible = (el, start, stop) => {
    if (!el || !('IntersectionObserver' in window)) return
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(el)
  }

  // Cursor spotlight
  if (matchMedia('(hover:hover)').matches)
    qa('.tile,.rolegrid article,.localGuides a').forEach((card) => {
      card.classList.add('glow')
      card.addEventListener('pointermove', (e) => {
        const b = card.getBoundingClientRect()
        card.style.setProperty('--mx', e.clientX - b.left + 'px')
        card.style.setProperty('--my', e.clientY - b.top + 'px')
      })
    })

  // Example request finder
  const finder = q('.finder')
  if (finder) {
    const tabs = qa('.finderTabs button', finder),
      line = q('.finderLine', finder),
      body = q('.finderBody', finder),
      status = q('output', finder),
      copy = q('.finderCopy', finder)
    let timer
    const show = (tab) => {
      press(tabs, tab)
      q('.finderSend', finder).href = tab.dataset.href
      clearInterval(timer)
      const text = tab.dataset.line
      if (still) return (line.textContent = text)
      let n = 0
      body.classList.add('typing')
      timer = setInterval(() => {
        line.textContent = text.slice(0, (n += 3))
        if (n >= text.length) {
          clearInterval(timer)
          body.classList.remove('typing')
        }
      }, 24)
    }
    tabs.forEach((t) => t.addEventListener('click', () => show(t)))
    copy.addEventListener('click', async () => {
      const text = tabs.find((t) => t.getAttribute('aria-pressed') === 'true').dataset.line
      try {
        await navigator.clipboard.writeText(text)
        copy.textContent = status.textContent = 'Copied'
      } catch {
        getSelection().selectAllChildren(line)
        copy.textContent = status.textContent = 'Selected'
      }
      setTimeout(() => (copy.textContent = 'Copy'), 1600)
    })
  }

  // Marquee pause
  const pause = q('.pause')
  if (pause)
    pause.addEventListener('click', () => {
      const on = q('.marquee').classList.toggle('paused')
      pause.setAttribute('aria-pressed', String(on))
      pause.textContent = on ? 'Play motion' : 'Pause motion'
    })

  // Rotating trade word and booking steps: auto-play until the visitor takes over
  const cycle = (root, buttons, apply, delay) => {
    let i = 0,
      timer,
      manual = false
    const set = (n) => apply(buttons[(i = n)], n)
    buttons.forEach((b, n) =>
      b.addEventListener('click', () => {
        manual = true
        clearInterval(timer)
        set(n)
      }),
    )
    if (!still)
      whileVisible(
        root,
        () => {
          clearInterval(timer)
          if (!manual) timer = setInterval(() => set((i + 1) % buttons.length), delay)
        },
        () => clearInterval(timer),
      )
  }
  const lang = q('.lang')
  if (lang) {
    const word = q('.wordSwap', lang),
      pills = qa('.pills button', lang)
    cycle(
      lang,
      pills,
      (b) => {
        press(pills, b)
        word.textContent = b.dataset.word
        word.classList.remove('swap')
        void word.offsetWidth
        word.classList.add('swap')
      },
      2400,
    )
  }
  const track = q('.track4')
  if (track) {
    const steps = qa('.rail button', track)
    cycle(
      track,
      steps,
      (b, n) => {
        press(steps, b)
        steps.forEach((s, k) => s.classList.toggle('done', k < n))
        q('.rail', track).style.setProperty('--step', n / (steps.length - 1))
        q('.railText', track).textContent = b.dataset.text
      },
      3200,
    )
  }
  const online = q('.lilac .toggle')
  if (online)
    online.addEventListener('click', () => {
      const on = online.getAttribute('aria-checked') !== 'true'
      online.setAttribute('aria-checked', String(on))
      online.firstChild.textContent = on ? 'Online ' : 'Offline '
    })

  // Mobile dock: appears after the first screen, steps aside at the footer
  const dock = q('.qbar')
  if (dock) {
    let atFooter = false
    const update = () => dock.classList.toggle('show', scrollY > 420 && !atFooter)
    addEventListener('scroll', update, { passive: true })
    whileVisible(
      q('footer'),
      () => ((atFooter = true), update()),
      () => ((atFooter = false), update()),
    )
    update()
  }

  // Google reviews: requested only when the section is close, never stored
  const section = q('#reviews')
  if (!section || location.protocol === 'file:' || !('IntersectionObserver' in window)) return
  const node = (tag, text, cls) => {
    const el = document.createElement(tag)
    if (text) el.textContent = text
    if (cls) el.className = cls
    return el
  }
  const link = (text, url, cls) => {
    const el = node(url ? 'a' : 'span', text, cls)
    if (url && url.startsWith('https://')) Object.assign(el, { href: url, target: '_blank', rel: 'noopener' })
    return el
  }
  const stars = (n) => {
    const el = node('span', '★★★★★', 'stars fill')
    el.style.setProperty('--fill', Math.max(0, Math.min(5, n)) * 20 + '%')
    el.setAttribute('role', 'img')
    el.setAttribute('aria-label', n + ' out of 5')
    return el
  }
  async function load() {
    let data
    try {
      const res = await fetch('api/reviews')
      if (!res.ok) return
      data = await res.json()
    } catch {
      return
    }
    if (data.writeUrl) {
      const write = q('.writeReview', section)
      write.href = data.writeUrl
      write.hidden = false
    }
    if (!data.reviews?.length) return
    const score = q('.score', section),
      grid = q('.reviewGrid', section),
      attrib = q('.attrib', section)
    q('strong', score).textContent = Number(data.rating).toFixed(1)
    q('.stars', score).replaceWith(stars(data.rating))
    q('small', score).textContent = data.count + ' Google reviews'
    for (const r of data.reviews) {
      const card = node('article', '', 'reviewCard'),
        head = node('header'),
        who = node('div')
      if (r.photo) {
        const img = node('img')
        Object.assign(img, { src: r.photo, alt: '', loading: 'lazy', referrerPolicy: 'no-referrer' })
        head.append(img)
      }
      who.append(link(r.author, r.authorUrl), node('small', r.when))
      head.append(who)
      card.append(head, node('p', r.text), stars(r.rating))
      if (r.reportUrl) card.append(document.createElement('br'), link('Report review', r.reportUrl, 'report'))
      grid.append(card)
    }
    if (data.mapsUrl) q('a', attrib).href = data.mapsUrl
    score.hidden = grid.hidden = attrib.hidden = false
    q('.reviewEmpty', section).hidden = true
  }
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        io.disconnect()
        load()
      }
    },
    { rootMargin: '500px' },
  )
  io.observe(section)
})()
