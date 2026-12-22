const page = document.body.dataset.page
const $ = (s, ctx = document) => ctx.querySelector(s)
const all = (s, ctx = document) => [...ctx.querySelectorAll(s)]
const params = new URLSearchParams(location.search)
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches

const flows = [
  [
    ['Find the right skill', 'Search by trade or a familiar Hinglish term. Filter nearby workers by distance, skill and availability.'],
    ['Book an inspection', 'Add your site location and a photo. Pay the ₹99 inspection fee via Razorpay or your MistriPro wallet. When a worker accepts, their details appear in My Bookings.'],
    ['Agree on a quote', 'Share the arrival code when the worker reaches the site. Discuss the scope, materials and labour price before approving any work.'],
    ['Confirm the finish', 'Check the work and pay the worker directly. Share the completion code to close the job, download a PDF invoice and leave a rating.'],
  ],
  [
    ['Set up your profile', 'Select your skills and submit your identity details for verification. The worker dashboard opens after approval.'],
    ['Choose when to work', 'Go online to appear in nearby searches. Review incoming job alerts and accept or decline within five minutes.'],
    ['Inspect the site', 'Check the address and site photo in My Jobs. Enter the customer’s arrival code on site and agree on the scope and price together.'],
    ['Close the job', 'Collect your agreed payment directly and enter the completion code. Track milestones in Earnings and use the Worker Academy for training.'],
  ],
]

const ledgerData = {
  customer: [
    ['01', 'Trade Search & Filter', '26 categories + Hinglish keywords', 'Live', ''],
    ['02', 'Inspection Booking', '₹99 via Razorpay or MistriPro wallet', 'Verified', 'is-amber'],
    ['03', 'On-site Arrival Code', 'Agree scope & labour directly on site', 'Protected', ''],
    ['04', 'Completion & PDF Invoice', 'Direct settlement & worker rating', 'Ready', ''],
  ],
  worker: [
    ['01', 'Skill & ID Verification', 'Unlock worker dashboard after approval', 'Onboarded', ''],
    ['02', 'Availability Control', 'Toggle online & answer alerts in 5 min', 'Online', ''],
    ['03', 'Job Inspection Flow', 'View photo, site pin & arrival code', 'Active', 'is-amber'],
    ['04', 'Earnings & Academy', 'Track milestones & short skill lessons', 'Records', ''],
  ],
}

const renderLines = (items) =>
  items
    .map(
      ([h, p], i) =>
        `<div class="line-row"><small>0${i + 1}</small><div><h3>${h}</h3><p>${p}</p></div></div>`
    )
    .join('')

// Home page: 3D Neighbourhood rotation + interactive Sphere Ledger + Availability Toggle
if (page === 'index') {
  const m = $('.model')
  const town = $('.town')
  if (m && town) {
    const frames = [town.src]
    let angle = 0
    let base = 0
    let start = null
    let y = 0

    function turn(i, tilt = 0) {
      angle = i
      const pos = ((Math.round(i) % 48) + 48) % 48
      m.dataset.angle = (i * Math.PI) / 24
      m.dispatchEvent(new CustomEvent('rotate3d', { detail: tilt }))
      const src = frames[pos] || 'assets/town' + String(pos).padStart(2, '0') + '.webp'
      if ((!m.querySelector('canvas') || !pos) && town.getAttribute('src')!==src) town.src = src
      m.setAttribute('aria-valuenow', pos)
      m.setAttribute('aria-valuetext', pos * 7.5 + ' degrees')
      m.classList.toggle('turned', pos !== 0 || Math.abs(tilt) > 0.1)
    }

    m.onpointerdown = (e) => {
      start = e.clientX
      y = e.clientY
      base = angle
      m.setPointerCapture(e.pointerId)
    }
    m.onpointermove = (e) => {
      if (start !== null) {
        turn(base + ((e.clientX - start) * 36) / m.clientWidth, Math.max(-1, Math.min(1, (e.clientY - y) / 120)))
      }
    }
    m.onlostpointercapture = () => {
      start = null
      turn(Math.round(angle))
    }
    m.onkeydown = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
        e.preventDefault()
        turn(
          e.key === 'Home'
            ? Math.round(angle / 48) * 48
            : e.key === 'End'
              ? 47
              : angle + (e.key === 'ArrowLeft' ? -1 : 1)
        )
      }
    }
    all('[data-step]').forEach((el) => (el.onclick = () => turn(angle + Number(el.dataset.step) * 3)))
  }

  // Interactive Sphere Ledger Mode Switcher (Customer / Worker)
  const modeBtns = all('[data-ledger-mode]')
  const ledgerBody = $('#ledgerRows')
  if (modeBtns.length && ledgerBody) {
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.ledgerMode
        modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
        ledgerBody.innerHTML = ledgerData[mode]
          .map(
            ([n, title, sub, status, cls]) =>
              `<div class="ledger-row"><span class="ledger-step">${n}</span><div><span class="ledger-title">${title}</span><span class="ledger-sub">${sub}</span></div><span class="ledger-pill ${cls}">${status}</span></div>`
          )
          .join('')
        if (window.__anekvaMotion?.gsap && !reduced) {
          window.__anekvaMotion.gsap.fromTo(
            all('.ledger-row', ledgerBody),
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, stagger: 0.045, ease: 'power3.out' }
          )
        }
      })
    })
  }

  // Interactive Worker Availability Toggle inside Home Bento
  const availToggle = $('#availabilityToggle')
  if (availToggle) {
    availToggle.addEventListener('click', () => {
      const off = availToggle.classList.toggle('is-off')
      availToggle.setAttribute('aria-pressed', String(!off))
      const label = availToggle.querySelector('span:last-child')
      if (label) label.textContent = off ? 'Offline · paused' : 'Online · accepting alerts'
    })
  }
}

// MistriPro Solutions page interactivity
if (page === 'mistripro') {
  const tabs = all('.tabs button')
  const groups = all('[data-group]')
  const search = $('#search')

  tabs.forEach((b, i) => {
    b.onclick = () => {
      tabs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      const flow = $('#flow')
      flow.innerHTML = renderLines(flows[i])
      if (window.__anekvaMotion?.gsap && !reduced) {
        window.__anekvaMotion.gsap.fromTo(
          all('.line-row', flow),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.055, ease: 'power3.out' }
        )
      }
    }
  })
  if (params.get('role') === 'worker' && tabs[1]) tabs[1].click()

  let group = 0
  function filter() {
    let count = 0
    for (const d of all('.trades-grid > div')) {
      d.hidden =
        (group && Number(d.dataset.cat) !== group) ||
        !d.textContent.toLowerCase().includes(search.value.toLowerCase().trim())
      if (!d.hidden) count++
    }
    $('#empty').hidden = !!count
  }
  groups.forEach((b, i) => {
    b.onclick = () => {
      group = i
      groups.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      filter()
    }
  })
  search?.addEventListener('input', filter)

  const q = {
    bolt: 'electrician',
    tool: 'plumber',
    hammer: 'carpenter',
    paint: 'painter',
    hat: 'mason',
    ac: 'AC technician',
    leaf: 'gardener', steel:'steel fixer', tile:'tile', water:'waterproof',
  }
  if (search && Object.hasOwn(q, params.get('trade'))) {
    search.value = q[params.get('trade')]
    filter()
  }

  // Cost estimator
  const inputs = all('.receipt-card input')
  inputs.forEach((el) => {
    el.oninput = () => {
      $('#sum').textContent = inputs.some((e) => !e.validity.valid)
        ? 'Check amounts'
        : (99 + inputs.reduce((s, i) => s + Number(i.value), 0)).toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          })
    }
  })

  // Tour walkthrough scroll sync
  all('[data-slide]').forEach((b) => {
    b.onclick = () => $('#screen' + b.dataset.slide)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'center' })
  })
  const steps = all('.tour-captions article')
  const panels = all('.tour-frame')
  const pager = all('[data-slide]')
  let lastSlide = -1
  if (steps.length) {
    const updateTour = () => {
      const H = innerHeight
      let ix = 0
      steps.forEach((e, i) => {
        if (e.getBoundingClientRect().top < H * 0.55) ix = i
      })
      if (ix !== lastSlide) {
        lastSlide = ix
        steps.forEach((el, i) => el.classList.toggle('current', i === ix))
        panels.forEach((el, i) => el.classList.toggle('active', i === ix))
        pager.forEach((el, i) => el.setAttribute('aria-pressed', String(i === ix)))
      }
    }
    addEventListener('scroll', updateTour, { passive: true })
    addEventListener('load', updateTour)
    updateTour()
  }

  // Crew planner
  const rows = all('.counter')
  const copy = $('#planCopy')
  const status = $('#planStatus')
  const values = () => rows.map((row) => [row.dataset.trade, Number(row.querySelector('output').textContent)])
  for (const row of rows) {
    const count = row.querySelector('output')
    const buttons = row.querySelectorAll('button')
    buttons.forEach((b) => {
      b.onclick = () => {
        const amount = Math.max(0, Math.min(99, Number(count.textContent) + Number(b.dataset.change)))
        count.textContent = amount
        buttons[0].disabled = amount === 0
        buttons[1].disabled = amount === 99
        const total = values().reduce((n, t) => n + t[1], 0)
        $('#headcount').textContent = total + (total === 1 ? ' worker' : ' workers')
        copy.disabled = !total
        status.textContent = ''
      }
    })
  }
  $('#shift')?.addEventListener('change', () => (status.textContent = ''))
  copy?.addEventListener('click', async () => {
    const text = [
      'Crew plan · ' + $('#shift').value,
      ...values()
        .filter(([, n]) => n)
        .map(([t, n]) => t + ' × ' + n),
      $('#headcount').textContent,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      status.textContent = 'Crew plan copied to clipboard.'
    } catch {
      status.textContent = text
      getSelection().selectAllChildren(status)
    }
  })
}

// About page: Interactive 4-language preview chips
if (page === 'about') {
  const samples = {
    en: ['“Find a trusted mason nearby.”', 'English · Default interface & Hinglish search'],
    hi: ['“पास में भरोसेमंद राज मिस्त्री खोजें।”', 'हिन्दी · Hindi worker & customer interface'],
    gu: ['“નજીકમાં વિશ્વસનીય કડિયો શોધો.”', 'ગુજરાતી · Gujarati language support'],
    mr: ['“जवळचा विश्वासू गवंडी शोधा.”', 'मराठी · Marathi language support'],
  }
  const btns = all('[data-lang]')
  const out = $('#langPreview')
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      const [quote, sub] = samples[btn.dataset.lang] || samples.en
      out.innerHTML = `${quote}<small>${sub}</small>`
      if (window.__anekvaMotion?.gsap && !reduced) {
        window.__anekvaMotion.gsap.fromTo(out, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 })
      }
    })
  })
}

// Blog filtering
if (page === 'blog') {
  const btns = all('[data-filter]')
  btns.forEach((b, i) => {
    b.onclick = () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      all('[data-tag]').forEach((x) => {
        x.hidden = !!i && x.dataset.tag !== b.dataset.filter
      })
    }
  })
}

// Contact page routing + copy email
if (page === 'contact') {
  const form = $('form.contact-form')
  if (form) {
    const topic = form.elements.topic
    const value = params.has('to') ? params.get('to') + ' Jain' : params.get('topic')
    if ([...topic.options].some((o) => o.value === value)) topic.value = value
    form.onsubmit = (e) => {
      e.preventDefault()
      const f = new FormData(form)
      location.href =
        'mailto:hello@anekva.com?subject=' +
        encodeURIComponent(f.get('topic')) +
        '&body=' +
        encodeURIComponent(f.get('message') + '\n\n' + f.get('name') + '\n' + f.get('email'))
    }
  }
  const copyEmail = $('#copyEmail')
  if (copyEmail) {
    copyEmail.onclick = async () => {
      try {
        await navigator.clipboard.writeText('hello@anekva.com')
        $('#emailCopied').textContent = 'hello@anekva.com copied.'
      } catch {
        $('#emailCopied').textContent = 'Copy hello@anekva.com manually.'
      }
    }
  }
}

// Registration Udyam copy button
if (page === 'registration') {
  const btn = $('#copy')
  btn?.addEventListener('click', async () => {
    const number = $('#udyamNumber')?.innerText || 'UDYAM-RJ-23-0034341'
    try {
      await navigator.clipboard.writeText(number)
      $('#copied').textContent = 'Copied to clipboard: ' + number
    } catch {
      getSelection().selectAllChildren($('#udyamNumber'))
      $('#copied').textContent = 'Number selected. Press Copy on your device.'
    }
  })
}

// Legal scroll-spy highlighting
const legalSections = all('.legal-body section')
const legalLinks = all('.legal-aside a')
if (legalSections.length && legalLinks.length) {
  const spy = () => {
    let chosen = 0
    legalSections.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.36) chosen = i
    })
    legalLinks.forEach((el, i) => el.classList.toggle('active', i === chosen))
  }
  addEventListener('scroll', spy, { passive: true })
  addEventListener('load', spy)
  spy()
}

// Footer quick email launch bar
const footerForm = $('#footerQuickForm')
if (footerForm) {
  footerForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const email = new FormData(footerForm).get('email') || ''
    location.href =
      'mailto:hello@anekva.com?subject=' +
      encodeURIComponent('MistriPro Updates / Enquiry') +
      '&body=' +
      encodeURIComponent(`Hi Anekva team,\n\nPlease reach me at ${email} with updates about MistriPro.\n`)
  })
}

// Upgraded Pointer-Responsive Isometric Vector Field Canvas (Vermilion × Slate × Emerald)
for (const canvas of all('.band canvas')) {
  const ctx = canvas.getContext('2d')
  const host = canvas.parentElement
  let active = false
  let raf = 0
  let x = -500
  let y = -500
  let pulse = -5000
  let w = 0
  let h = 0

  function resize() {
    w = host.clientWidth
    h = host.clientHeight
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    draw(0)
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h)
    ctx.lineWidth = 1.4
    const step = 30
    for (let a = 18; a < w; a += step) {
      for (let b = 18; b < h; b += step) {
        const d = Math.hypot(a - x, b - y)
        const f = Math.max(0, 1 - d / 190)
        const wave = Math.exp(-Math.pow((d - (t - pulse) * 0.42) / 52, 2))
        let r = -0.65 + Math.sin((a + b) * 0.008 + t * 0.00075) * 0.48
        r += Math.atan2(Math.sin(Math.atan2(b - y, a - x) - r), Math.cos(Math.atan2(b - y, a - x) - r)) * f + wave * 1.1
        ctx.save()
        ctx.translate(a, b)
        ctx.rotate(r)
        const alpha = Math.min(0.95, 0.08 + 0.36 * Math.pow(a / Math.max(1, w), 2.2) + f * 0.55 + wave * 0.45)
        ctx.strokeStyle = f > 0.25 || wave > 0.2 ? '#ff4d1c' : '#8fa6ad'
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.moveTo(-5, 0)
        ctx.lineTo(5, 0)
        ctx.moveTo(1.5, -3.5)
        ctx.lineTo(5, 0)
        ctx.lineTo(1.5, 3.5)
        ctx.stroke()
        ctx.restore()
      }
    }
  }

  function tick(t) {
    if (!active || reduced || document.hidden) {
      raf = 0
      return
    }
    draw(t)
    raf = requestAnimationFrame(tick)
  }

  function wake() {
    if (!raf && !reduced && active) raf = requestAnimationFrame(tick)
  }

  new ResizeObserver(resize).observe(host)
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting
    wake()
  }).observe(host)
  document.addEventListener('visibilitychange', wake)
  host.onpointermove = (e) => {
    const b = host.getBoundingClientRect()
    x = e.clientX - b.left
    y = e.clientY - b.top
  }
  host.onpointerleave = () => {
    x = y = -500
  }
  host.onpointerdown = (e) => {
    host.onpointermove(e)
    pulse = performance.now()
  }
}
