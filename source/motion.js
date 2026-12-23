import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import Lenis from 'lenis'
import Smooothy from 'smooothy'

gsap.registerPlugin(ScrollTrigger, CustomEase)
CustomEase.create('expoOut', '0.19, 1, 0.22, 1')
CustomEase.create('osmo', '0.625, 0.05, 0, 1')

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isTouch = window.matchMedia('(pointer: coarse)').matches
const $ = (s, ctx = document) => ctx.querySelector(s)
const all = (s, ctx = document) => [...ctx.querySelectorAll(s)]

// Smooth Inertial Scrolling (Lenis synced to GSAP ticker)
let lenis = null
if (!reduced) {
  lenis = new Lenis({
    // lerp follows the wheel continuously; a fixed duration restarts on every tick
    lerp: 0.09,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const id = a.getAttribute('href')
    if (id === '#top') {
      e.preventDefault()
      lenis.scrollTo(0, { duration: 1.0 })
      return
    }
    if (id.length > 1) {
      const target = document.getElementById(id.slice(1))
      if (target) {
        e.preventDefault()
        lenis.scrollTo(target, { offset: -86, duration: 1.05 })
      }
    }
  })
}

window.__anekvaMotion = { gsap, ScrollTrigger, lenis }

// Fast Non-Blocking Monument.tv Ridgeline Intro Wipe (~0.85s)
function initMonumentIntro() {
  const intro = $('#monumentIntro')
  if (!intro) return
  if (reduced || window.scrollY > 40) {
    intro.remove()
    return
  }
  const brand = $('.monument-intro-brand')
  const num = document.createElement('b')
  num.className = 'intro-count'
  intro.append(num)
  const load = { v: 0 }
  gsap.timeline({ onComplete: () => intro.remove() })
    .from(brand, { y: 30, opacity: 0, duration: 0.5, ease: 'expoOut' })
    .to(load, { v: 100, duration: 1.2, ease: 'power2.inOut', onUpdate: () => (num.textContent = Math.round(load.v) + '%') }, 0)
    .to(intro, { yPercent: -102, duration: 0.8, ease: 'osmo' }, '+=0.1')
    .from('.monument-title .hero-line > span', { yPercent: 115, duration: 1.1, stagger: 0.1, ease: 'expoOut' }, '-=0.4')
    .from('.monument-portal-wrap', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expoOut' }, '<0.1')
    .from('.monument-foot > *', { y: 20, opacity: 0, stagger: 0.08 }, '<0.3')
}

// Live IST Clock
function updateClocks() {
  const els = all('[data-ist-clock]')
  if (!els.length) return
  try {
    const now = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
    els.forEach((el) => (el.textContent = `${now} IST`))
  } catch {
    els.forEach((el) => (el.textContent = 'INDIA · IST'))
  }
}
updateClocks()
setInterval(updateClocks, 1000)

// Floating Pill Header + Magnetic Indicator + Osmo Fullscreen Overlay Menu
function initNavigation() {
  const header = $('header.site-header')
  const pillNav = $('.pill-nav')
  const indicator = $('.nav-indicator')
  const navLinks = all('.pill-nav a')
  const progress = $('#progress')

  if (indicator && pillNav && navLinks.length) {
    const moveIndicator = (target, instant = false) => {
      if (!target) {
        gsap.to(indicator, { opacity: 0, duration: 0.2 })
        return
      }
      const pRect = pillNav.getBoundingClientRect()
      const tRect = target.getBoundingClientRect()
      const x = tRect.left - pRect.left
      const w = tRect.width
      if (instant) gsap.set(indicator, { x, width: w, opacity: 1 })
      else gsap.to(indicator, { x, width: w, opacity: 1, duration: 0.4, ease: 'osmo', overwrite: 'auto' })
    }
    const activeLink = navLinks.find((a) => a.hasAttribute('aria-current'))
    requestAnimationFrame(() => moveIndicator(activeLink, true))
    window.addEventListener('resize', () => moveIndicator(activeLink, true), { passive: true })
    navLinks.forEach((a) => {
      a.addEventListener('mouseenter', () => moveIndicator(a))
      a.addEventListener('focus', () => moveIndicator(a))
    })
    pillNav.addEventListener('mouseleave', () => moveIndicator(activeLink))
  }

  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    header?.classList.toggle('is-scrolled', window.scrollY > 36)
    if (progress) progress.style.setProperty('--pct', Math.min(1, window.scrollY / max).toFixed(4))
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // Overlay Menu
  const toggleBtn = $('#menuToggle')
  const overlay = $('#navOverlay')
  const closeBtn = $('#menuClose')
  const underlay = $('.overlay-underlay')
  const panel = $('.overlay-panel')
  const overlayLinks = all('.overlay-link')
  const overlayMeta = all('.overlay-meta-item')
  const previewImg = $('#overlayPreviewImg')
  const previewTitle = $('#overlayPreviewTitle')
  const previewSub = $('#overlayPreviewSub')
  if (!toggleBtn || !overlay) return

  let isOpen = false
  let tl = null

  const openMenu = () => {
    if (isOpen) return
    isOpen = true
    overlay.hidden = false
    overlay.setAttribute('aria-hidden', 'false')
    toggleBtn.setAttribute('aria-expanded', 'true')
    document.body.classList.add('menu-open')
    lenis?.stop()
    tl?.kill()
    if (reduced) {
      closeBtn?.focus()
      return
    }
    tl = gsap.timeline({ onComplete: () => closeBtn?.focus() })
    tl.fromTo(underlay, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.65, ease: 'osmo' }, 0.04)
      .fromTo(overlayLinks, { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.045, ease: 'expoOut' }, 0.16)
      .fromTo(overlayMeta, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 }, 0.3)
  }

  const closeMenu = () => {
    if (!isOpen) return
    isOpen = false
    toggleBtn.setAttribute('aria-expanded', 'false')
    document.body.classList.remove('menu-open')
    lenis?.start()
    tl?.kill()
    if (reduced) {
      overlay.hidden = true
      overlay.setAttribute('aria-hidden', 'true')
      toggleBtn.focus()
      return
    }
    tl = gsap.timeline({
      onComplete: () => {
        overlay.hidden = true
        overlay.setAttribute('aria-hidden', 'true')
        toggleBtn.focus()
      },
    })
    tl.to(overlayLinks, { yPercent: -50, opacity: 0, duration: 0.22, stagger: 0.02 })
      .to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.46, ease: 'osmo' }, 0.06)
      .to(underlay, { opacity: 0, duration: 0.3 }, 0.12)
  }

  toggleBtn.addEventListener('click', () => (isOpen ? closeMenu() : openMenu()))
  closeBtn?.addEventListener('click', closeMenu)
  underlay?.addEventListener('click', closeMenu)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeMenu()
  })
  overlayLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      if (previewImg && link.dataset.previewImg) {
        previewImg.src = link.dataset.previewImg
        gsap.fromTo(previewImg, { scale: 1.07, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.4 })
      }
      if (previewTitle && link.dataset.previewTitle) previewTitle.textContent = link.dataset.previewTitle
      if (previewSub && link.dataset.previewSub) previewSub.textContent = link.dataset.previewSub
    })
  })
}

// Fast Smooth Page Transitions (only same-origin .html links)
function initPageTransitions() {
  if (reduced) return
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]')
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return
    let u
    try {
      u = new URL(a.href)
    } catch {
      return
    }
    if (u.origin !== location.origin || !u.pathname.endsWith('.html') || u.pathname === location.pathname) return
    e.preventDefault()
    const v = document.createElement('div')
    v.className = 'page-veil'
    v.setAttribute('aria-hidden', 'true')
    v.textContent = 'ANEKVA'
    document.body.append(v)
    gsap.fromTo(v, { yPercent: 100 }, { yPercent: 0, duration: 0.42, ease: 'osmo', onComplete: () => location.assign(u.href) })
  })
  window.addEventListener('pageshow', (e) => e.persisted && all('.page-veil').forEach((el) => el.remove()))
}

// Magnetic Buttons + Drag Cursor
function initPointerEffects() {
  if (reduced || isTouch) return
  all('.btn-magnetic, .icon-btn-magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.22,
        y: (e.clientY - r.top - r.height / 2) * 0.22,
        duration: 0.3,
        ease: 'power3.out',
      })
    })
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)' }))
  })

  const zones = all('[data-cursor-label]')
  if (!zones.length) return
  const pill = document.createElement('div')
  pill.className = 'drag-cursor'
  pill.setAttribute('aria-hidden', 'true')
  pill.innerHTML = '<span>DRAG</span>'
  document.body.appendChild(pill)
  const xTo = gsap.quickTo(pill, 'x', { duration: 0.2, ease: 'power3' })
  const yTo = gsap.quickTo(pill, 'y', { duration: 0.2, ease: 'power3' })
  let active = false
  zones.forEach((zone) => {
    zone.addEventListener('pointerenter', () => {
      active = true
      pill.firstElementChild.textContent = zone.dataset.cursorLabel || 'DRAG'
      gsap.to(pill, { scale: 1, opacity: 1, duration: 0.25, ease: 'osmo' })
    })
    zone.addEventListener('pointerleave', () => {
      active = false
      pill.classList.remove('is-down')
      gsap.to(pill, { scale: 0.35, opacity: 0, duration: 0.2 })
    })
    zone.addEventListener('pointerdown', () => pill.classList.add('is-down'))
    zone.addEventListener('pointerup', () => pill.classList.remove('is-down'))
  })
  window.addEventListener('pointermove', (e) => {
    if (active) {
      xTo(e.clientX)
      yTo(e.clientY)
    }
  }, { passive: true })
}

// Smooothy Physics Infinite-Loop Sliders (direct-child slides!)
function initSmooothySliders() {
  all('[data-smooothy-root]').forEach((root) => {
    const wrapper = $('[data-smooothy-track]', root)
    if (!wrapper || wrapper.children.length < 2) return
    const prevBtn = $('[data-smooothy-prev]', root)
    const nextBtn = $('[data-smooothy-next]', root)
    const barFill = $('[data-smooothy-bar]', root)
    const indexOut = $('[data-smooothy-index]', root)
    const total = wrapper.children.length
    let skewVal = 0
    let isHovered = false

    const syncUI = (idx) => {
      const safe = ((idx % total) + total) % total
      if (indexOut) indexOut.textContent = `${String(safe + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
    }
    syncUI(0)

    const slider = new Smooothy(wrapper, {
      infinite: true,
      snap: true,
      scrollInput: false,
      dragSensitivity: 0.0055,
      lerpFactor: 0.085,
      snapStrength: 0.085,
      speedDecay: 0.88,
      onSlideChange: (current) => syncUI(current),
      onUpdate: (inst) => {
        if (barFill) barFill.style.transform = `scaleX(${Math.max(0.08, ((inst.progress % 1) + 1) % 1)})`
        if (reduced) return
        const targetSkew = Math.max(-7, Math.min(7, inst.speed * 1.4))
        skewVal += (targetSkew - skewVal) * 0.16
        const pVals = inst.parallaxValues || []
        for (let i = 0; i < inst.items.length; i++) {
          const card = inst.items[i].querySelector('.slide-card')
          const img = inst.items[i].querySelector('.slide-parallax')
          if (card) card.style.transform = `skewX(${skewVal.toFixed(2)}deg)`
          if (img) img.style.transform = `translate3d(${((pVals[i] ?? 0) * 24).toFixed(2)}px, 0, 0) scale(1.06)`
        }
      },
    })

    gsap.ticker.add(() => slider.update())
    requestAnimationFrame(() => slider.resize())
    prevBtn?.addEventListener('click', () => slider.goToPrev())
    nextBtn?.addEventListener('click', () => slider.goToNext())
    root.addEventListener('pointerenter', () => (isHovered = true))
    root.addEventListener('pointerleave', () => (isHovered = false))
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); slider.goToNext() }
      if (e.key === 'ArrowLeft') { e.preventDefault(); slider.goToPrev() }
    })

    let startX = 0
    wrapper.addEventListener('pointerdown', (e) => {
      startX = e.clientX
      wrapper.closest('.smooothy-track-wrap')?.classList.add('is-dragging')
    })
    window.addEventListener('pointerup', () => wrapper.closest('.smooothy-track-wrap')?.classList.remove('is-dragging'))
    wrapper.addEventListener('click', (e) => {
      if (Math.abs(e.clientX - startX) > 10 && e.target.closest('a')) e.preventDefault()
    }, true)

    if (root.hasAttribute('data-smooothy-auto') && !reduced) {
      setInterval(() => {
        if (!isHovered && !slider.isDragging && !document.hidden && slider.isVisible) slider.goToNext()
      }, 5000)
    }
    window.addEventListener('load', () => slider.resize())
  })
}

// Curved Wrap Marquee (velocity-accelerated)
function initMarquee() {
  const track = $('.marquee-track')
  if (!track || reduced) return
  const anim = gsap.to(track, { xPercent: -50, duration: 24, ease: 'none', repeat: -1 })
  // One eased value per frame, instead of new competing tweens on every scroll event
  let hover = 1, speed = 1
  track.parentElement?.addEventListener('pointerenter', () => (hover = 0.25))
  track.parentElement?.addEventListener('pointerleave', () => (hover = 1))
  if (!lenis) return
  gsap.ticker.add((time, delta) => {
    const v = lenis.velocity
    const boost = 1 + Math.min(3, Math.abs(v) * 0.08)
    const target = v < -0.5 ? -boost : boost * hover
    speed += (target - speed) * (1 - Math.exp(-delta / 180))
    anim.timeScale(speed)
  })
}

// Premotio-Style Scroll Choreography (3D card tilt reveals, warps, counters, curtains)
function initScrollChoreography() {
  if (reduced) return

  // Inner page hero reveal (when no Monument intro exists)
  if (!$('#monumentIntro') && $('.inner-hero')) {
    gsap.from('.inner-hero .hero-line > span', { yPercent: 105, opacity: 0, duration: 0.85, stagger: 0.08, ease: 'expoOut' })
    gsap.from('.inner-hero .hero-fade', { y: 20, opacity: 0, duration: 0.72, stagger: 0.07, delay: 0.15 })
  }

  // Smooth perspective warp reveal on cards & sections
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y: 42, opacity: 0, rotationX: 8, transformPerspective: 900 },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.85, stagger: 0.065, ease: 'expoOut', clearProps: 'transform' }
      ),
  })

  // Metric Counters
  all('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count)
    const prefix = el.dataset.prefix || ''
    const suffix = el.dataset.suffix || ''
    const obj = { val: 0 }
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => gsap.to(obj, { val: end, duration: 1.0, ease: 'power3.out', onUpdate: () => (el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`) }),
    })
  })

  // Hero: headline parts and the 3D stage opens to full screen
  if ($('.monument-hero') && !reduced) {
    gsap.matchMedia().add('(min-width: 861px) and (min-height: 620px)', () => {
      gsap.timeline({ scrollTrigger: { trigger: '.monument-hero', start: 'top top', end: '+=90%', pin: true, scrub: 0.6 } })
        .to('.monument-title .hero-line:first-child', { xPercent: -60, opacity: 0, ease: 'none' }, 0)
        .to('.monument-title .hero-line:last-child', { xPercent: 60, opacity: 0, ease: 'none' }, 0)
        .to('.monument-foot', { y: 80, opacity: 0, duration: 0.3 }, 0)
        .to('.monument-portal', { y: () => -$('.monument-title').offsetHeight / 2, scale: () => Math.min(1.35, innerHeight / $('.monument-portal').offsetHeight * 0.86), ease: 'none' }, 0)
    })
  }

  // Curved Fine Acts marquee gentle angle warp on scroll
  const wrapMarq = $('.wrap-marquee')
  if (wrapMarq) {
    gsap.fromTo(
      wrapMarq,
      { rotate: -1.8 },
      { rotate: 1.2, ease: 'none', scrollTrigger: { trigger: wrapMarq, start: 'top bottom', end: 'bottom top', scrub: 0.5 } }
    )
  }

  // Timeline rail fill
  const events = $('.events')
  if (events) {
    ScrollTrigger.create({
      trigger: events,
      start: 'top 72%',
      end: 'bottom 68%',
      scrub: 0.3,
      onUpdate: (self) => events.style.setProperty('--played', self.progress.toFixed(4)),
    })
  }

  // Curtain wrap peel footer
  const curtain = $('.curtain-layers')
  if (curtain) {
    gsap.to('.curtain-citron', { y: -18, ease: 'none', scrollTrigger: { trigger: curtain, start: 'top bottom', end: 'bottom top', scrub: 0.5 } })
    gsap.to('.curtain-vermilion', { y: -10, ease: 'none', scrollTrigger: { trigger: curtain, start: 'top bottom', end: 'bottom top', scrub: 0.5 } })
  }

  // Giant Footer wordmark rise
  const word = $('.footer-mega-word')
  if (word) {
    gsap.fromTo(word, { yPercent: 24, opacity: 0.5 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: 'footer.mega-footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.4 } })
  }
}

// Smooth FAQ Accordions
function initAccordions() {
  all('details.faq-item').forEach((d) => {
    const summary = $('summary', d)
    const body = $('.faq-body', d)
    if (!summary || !body) return
    summary.addEventListener('click', (e) => {
      if (reduced) return
      e.preventDefault()
      if (d.open) {
        gsap.to(body, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut',
          onComplete: () => {
            d.open = false
            gsap.set(body, { clearProps: 'height,opacity' })
            ScrollTrigger.refresh()
          },
        })
      } else {
        d.open = true
        gsap.fromTo(body, { height: 0, opacity: 0 }, { height: body.scrollHeight, opacity: 1, duration: 0.4, ease: 'expoOut', onComplete: () => { gsap.set(body, { clearProps: 'height' }); ScrollTrigger.refresh() } })
      }
    })
  })
}

initMonumentIntro()
initNavigation()
initPageTransitions()
initPointerEffects()
initSmooothySliders()
initMarquee()
initScrollChoreography()
initAccordions()
window.addEventListener('load', () => ScrollTrigger.refresh())
if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh())
