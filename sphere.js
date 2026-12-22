(() => {
  const { gsap, lenis } = window.__anekvaMotion || {}
  const all = (s, r = document) => [...r.querySelectorAll(s)]
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = matchMedia('(pointer: fine)').matches

  // Infinite trades marquee, under the home hero
  const hero = document.querySelector('.hero-section')
  let track
  if (hero) {
    const words = ['Plumber','Electrician','Raj Mistri','Mali','Site visits','Construction crews']
    const set = words.map(w => `<span>${w}</span>`).join('')
    hero.insertAdjacentHTML('afterend', `<div class="sx-marquee" aria-hidden="true"><div class="sx-track">${set.repeat(still ? 1 : 4)}</div></div>`)
    track = hero.nextElementSibling.firstElementChild
  }

  // Spotlight that follows the pointer on cards
  all('.slide-card, .founder-card').forEach(el => el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', e.clientX - r.left + 'px')
    el.style.setProperty('--my', e.clientY - r.top + 'px')
  }))
  if (!gsap || still) return

  // Marquee speeds up and reverses with scroll
  let x = 0, dir = -1
  const sliders = all('.smooothy-track').map(t => ({
    probe: t.querySelector('.smooothy-slide'), cards: all('.slide-card', t), last: null, skew: 0
  })).filter(s => s.probe)
  gsap.ticker.add((_, dt) => {
    const v = lenis ? lenis.velocity : 0
    if (v) dir = v > 0 ? -1 : 1
    if (track) {
      const loop = track.scrollWidth / 4
      x = gsap.utils.wrap(-loop, 0, x + dir * (1 + Math.min(Math.abs(v) * .25, 8)) * dt * .05)
      gsap.set(track, { x })
    }
    // Cards lean while a slider moves; large jumps are loop wraps
    sliders.forEach(s => {
      const now = s.probe.getBoundingClientRect().left
      let d = s.last === null ? 0 : now - s.last
      s.last = now
      if (Math.abs(d) > 150) d = 0
      const next = s.skew + (gsap.utils.clamp(-6, 6, d * .2) - s.skew) * .1
      if (Math.abs(next - s.skew) > .001) gsap.set(s.cards, { skewX: next })
      s.skew = next
    })
  })

  // Dark panels widen into place; footer wordmark drifts
  all('.dark-band').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0% 5% round 44px)' }, {
    clipPath: 'inset(0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: .6 }
  }))
  all('.footer-mega-word').forEach(el => gsap.fromTo(el, { xPercent: -6 }, {
    xPercent: 0, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 1 }
  }))

  // "Drag" cursor over sliders
  if (fine) {
    const c = Object.assign(document.createElement('div'), { className: 'sx-cursor', textContent: 'Drag' })
    c.setAttribute('aria-hidden', 'true')
    document.body.append(c)
    const cx = gsap.quickTo(c, 'x', { duration: .4, ease: 'power3' })
    const cy = gsap.quickTo(c, 'y', { duration: .4, ease: 'power3' })
    addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY) }, { passive: true })
    all('.smooothy-track-wrap').forEach(w => {
      w.addEventListener('pointerenter', () => c.classList.add('on'))
      w.addEventListener('pointerleave', () => c.classList.remove('on'))
    })
  }
})()
