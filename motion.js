;(() => {
  const btn = $('#menu'),
    drawer = $('#drawer'),
    veil = $('#veil')
  const opened = () => btn.getAttribute('aria-expanded') === 'true'
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open))
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    drawer.inert = !open
    drawer.setAttribute('aria-hidden', String(!open))
    veil.hidden = !open
    if (open) drawer.scrollTop = 0
  }
  btn.addEventListener('click', () => setMenu(!opened()))
  document.addEventListener('click', (e) => {
    if (
      opened() &&
      !e.composedPath().includes(btn) &&
      (!drawer.contains(e.target) || e.target.closest('a'))
    )
      setMenu(false)
  })
  document.addEventListener('keydown', (e) => {
    if (opened() && e.key === 'Escape') {
      setMenu(false)
      btn.focus()
    }
  })
  document.addEventListener('focusin', (e) => {
    if (opened() && !drawer.contains(e.target) && !btn.contains(e.target)) setMenu(false)
  })
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) setMenu(false)
  })
  const splash = $('.splash')
  if (splash) {
    const finish = () => splash.remove()
    let seen = false
    try {
      seen = !!sessionStorage.getItem('mp_intro')
      sessionStorage.setItem('mp_intro', '1')
    } catch {}
    if (seen || reduced || matchMedia('print').matches) finish()
    else {
      splash.addEventListener('animationend', (e) => {
        if (e.target === splash) finish()
      })
      setTimeout(finish, 1600)
      window.addEventListener('pageshow', (e) => {
        if (!e.persisted) return
        const replay = splash.cloneNode(true)
        document.body.prepend(replay)
        setTimeout(() => replay.remove(), 950)
      })
    }
  }
  if (reduced || !('IntersectionObserver' in window)) {
    all('footer,.bend,.rolegrid article').forEach((el) => el.classList.add('seen', 'in'))
    return
  }
  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('seen')
          watch.unobserve(target)
        }
      }),
    { rootMargin: '0px 0px -5% 0px' },
  )
  all('.bend,footer').forEach((el) => watch.observe(el))
})()
