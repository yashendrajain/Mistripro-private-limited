(() => {
  const { gsap, ScrollTrigger, lenis } = window.__anekvaMotion || {}
  if (!gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const veil = () => {
    const v = document.createElement('div')
    v.className = 'cine-veil'; v.setAttribute('aria-hidden', 'true'); document.body.append(v)
    return v
  }

  // Curtain between pages
  addEventListener('click', e => {
    const a = e.target.closest('a[href]')
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return
    const u = new URL(a.href)
    if (u.protocol !== location.protocol || u.host !== location.host || !u.pathname.endsWith('.html') || u.pathname === location.pathname) return
    e.preventDefault()
    gsap.fromTo(veil(), { yPercent: 100 }, { yPercent: 0, duration: .65, ease: 'expo.inOut', onComplete: () => location.assign(u.href) })
  })
  addEventListener('pageshow', e => e.persisted && document.querySelectorAll('.cine-veil').forEach(v => v.remove()))

  const hero = document.querySelector('.hero-section')
  if (!hero) return
  const story = [
    ['Local skills. Closer to you.', 'Anekva builds MistriPro, an app to find skilled workers nearby. Scroll to follow a job.', 'mistripro.html', 'Explore MistriPro'],
    ['Search your street.', 'Choose from 26 trades, or search with a familiar name like Raj Mistri or Mali.'],
    ['Book a visit.', 'Meet on site. The ₹99 inspection covers the visit; agree labour separately.'],
    ['Confirm the work.', 'Check arrival and completion with a code.'],
    ['One repair or a whole crew.', 'Find a specialist for two hours, or plan an entire shift.', 'about.html', 'Read our story']
  ]
  hero.insertAdjacentHTML('beforebegin', `<section class="cine" aria-label="How a job happens"><div class="cine-stage">
    <div class="cine-big" aria-hidden="true">mistripro</div><canvas width="800" height="800" role="img" aria-label="3D neighbourhood that turns as you scroll"></canvas>
    ${story.map(([t, p, url, cta], i) => `<div class="cine-ch"><h${i ? 2 : 1}>${t}</h${i ? 2 : 1}><p>${p}</p>${url ? `<a href="${url}">${cta}</a>` : ''}</div>`).join('')}
    <div class="cine-bar"></div></div></section>`)
  const root = hero.previousElementSibling
  const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d')
  const spin = { f: 0 }
  let loaded = 0
  const draw = () => {
    const img = frames[Math.round(spin.f) % frames.length]
    if (!img.complete || !img.naturalWidth) return
    ctx.clearRect(0, 0, 800, 800); ctx.drawImage(img, 0, 0, 800, 800)
  }

  // Intro: count up while the frames load, then lift the curtain
  const intro = scrollY < 10 ? veil() : null
  const shown = { n: 0 }
  let opened = false
  if (intro) { intro.textContent = '0'; lenis?.stop() }
  const open = () => {
    if (opened || !intro) return
    opened = true
    gsap.timeline({ onComplete: () => { intro.remove(); lenis?.start() } })
      .to(shown, { n: 100, duration: .5, onUpdate: () => intro.textContent = Math.round(shown.n) })
      .to(intro, { yPercent: -100, duration: 1, ease: 'expo.inOut' })
      .from(canvas, { scale: .6, rotation: -8, autoAlpha: 0, duration: 1.4, ease: 'expo.out' }, '-=.5')
      .from(root.querySelector('.cine-ch').children, { y: 70, autoAlpha: 0, stagger: .09, duration: 1, ease: 'expo.out' }, '<.1')
  }
  const frames = Array.from({ length: 47 }, (_, i) => {
    const img = new Image()
    img.onload = img.onerror = () => {
      loaded++
      if (i === 0) draw()
      if (intro && !opened) intro.textContent = shown.n = Math.round(loaded / 47 * 90)
      if (loaded === 47) open()
    }
    img.src = `assets/town${String(i + 1).padStart(2, '0')}.webp`
    return img
  })
  setTimeout(open, 5000)

  // Scroll story
  const ch = [...root.querySelectorAll('.cine-ch')]
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: .8 } })
  tl.to(spin, { f: 93, duration: 4.6, ease: 'none', onUpdate: draw }, 0)
    .to(root.querySelector('.cine-big'), { xPercent: -18, duration: 4.6, ease: 'none' }, 0)
    .to(root.querySelector('.cine-bar'), { scaleX: 1, duration: 4.6, ease: 'none' }, 0)
  ch.slice(1).forEach((el, i) => {
    tl.to(ch[i], { autoAlpha: 0, y: -80, rotationX: 35, transformPerspective: 800, duration: .35 }, i + .65)
      .fromTo(el, { autoAlpha: 0, y: 90, rotationX: -35, transformPerspective: 800 }, { autoAlpha: 1, y: 0, rotationX: 0, duration: .4, immediateRender: false }, i + .95)
      .to(canvas, { scale: i % 2 ? 1 : 1.12, duration: .7 }, i + .65)
  })
  ScrollTrigger.refresh()
})()
