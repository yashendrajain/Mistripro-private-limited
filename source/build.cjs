const fs = require('fs')
process.chdir(__dirname + '/..')

const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  left: 'M20 12H4m7-7-7 7 7 7',
  up: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v16m-7-7 7 7 7-7',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7Z',
  paint: 'M3 4h14v7H3zM17 7h4v7h-10v3M10 17h2v5h-2z',
  tool: 'M21 5a6 6 0 0 1-7.7 7.7l-8 8a2 2 0 0 1-3-3l8-8A6 6 0 0 1 18 2l-4 4 3 3Z',
  hat: 'M2 17v3h20v-3zM4 17v-2a8 8 0 0 1 6-8M20 17v-2a8 8 0 0 0-6-8M10 12V5h4v7',
  hammer: 'm3 20 10-11 2 2L5 22ZM8 6l4-4 5 2 5 5-4 4-5-5Z',
  home: 'M3 10 12 2l9 8v11h-6v-7H9v7H3Z',
  leaf: 'M4 20 15 9M6 18C-3 5 15 7 20 2c2 12-1 21-14 16Z',
  ac: 'M2 5h20v10H2ZM6 12h12M8 18l-1 3m5-3v3m4-3 1 3',
  spin: 'M6 8 2 11l4 3M2 11C2 5 22 5 22 12c0 4-7 6-13 5',
  pin: 'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z',
  mail: 'M2 5h20v14H2zM2 6l10 8L22 6',
  shield: 'M12 2 4 5v6c0 5.5 3.4 9.9 8 11 4.6-1.1 8-5.5 8-11V5l-8-3Z',
}
const icon = (k, cls = 'ico') => `<svg class="${cls}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const rollBtn = (href, label, cls = 'btn btn-magnetic', ico = 'up') =>
  `<a class="${cls}" href="${href}"><span class="btn-label"><span>${label}</span><span>${label}</span></span>${ico ? icon(ico) : ''}</a>`
const plainLink = (href, label) => `<a class="plain" href="${href}">${label} ${icon('arrow')}</a>`
const heading = (tag, h, extra = '') => `<div class="eyebrow ${extra}">${tag}</div><h2>${h}</h2>`
const list = (items) =>
  items.map(([h, p], i) => `<div class="line-row"><small>0${i + 1}</small><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')

const nav = { index: 'Home', mistripro: 'Solutions', about: 'About', team: 'Team', blog: 'Blog' }
const records = { terms: 'Terms & conditions', privacy: 'Privacy policy', copyright: 'Copyright & credits', registration: 'Certificates & licences' }
const navPreviews = {
  index: ['assets/town00.webp', 'Interactive 3D Story', 'Monument Hero · Monet 3D · MistriPro'],
  mistripro: ['assets/discover.webp', 'MistriPro Platform', '26 trades, crew planner & ₹99 visit'],
  about: ['assets/town39.webp', 'Our Story & Timeline', 'Built in India · Nov–Dec 2026'],
  team: ['assets/town15.webp', 'Leadership & Principles', 'Jatin Jain & Vipin Jain'],
  blog: ['assets/town27.webp', 'Field Notes', 'Practical guides for repairs & crews'],
  contact: ['assets/town09.webp', 'Start a Conversation', 'hello@anekva.com'],
}

const trades = [
  'Mason (Raj Mistri)', 'Mason helper (Beldar)', 'Construction labour', 'Shuttering carpenter',
  'Steel fixer / bar bender', 'Concrete worker', 'Tile & marble', 'Plastering worker',
  'Bricklayer', 'Waterproofing', 'Electrician', 'Plumber', 'Furniture carpenter',
  'Welder', 'Wall painter', 'POP & false ceiling', 'Metal fabricator', 'AC technician',
  'Cleaning & housekeeping', 'Loading labour', 'Gardener (Mali)', 'Demolition worker',
  'RCC worker', 'Glass & aluminium', 'CCTV & security', 'Earth / soil worker',
]

const services = { bolt: 'Electricians', tool: 'Plumbers', hammer: 'Carpenters', paint: 'Painters', hat: 'Masons', ac: 'AC technicians', leaf: 'Gardeners' }

const showcaseSlides = [
  ['hat', 'Construction', 'Masons & Raj Mistri', 'Brickwork, plastering, courtyard walls and renovation leads near your site.', 'assets/town03.webp'],
  ['bolt', 'Technical', 'Electricians', 'Fault finding, wiring, DB boards, switches and quick home inspections.', 'assets/town09.webp'],
  ['tool', 'Technical', 'Plumbers', 'Leak repairs, concealed fittings, bathroom work and tank connections.', 'assets/town15.webp'],
  ['hammer', 'Home & Site', 'Carpenters', 'Furniture repairs, doors, locks, modular tweaks and shuttering crews.', 'assets/town21.webp'],
  ['paint', 'Finishing', 'Wall Painters', 'Damp treatment, putty, interior refresh and exterior weather coats.', 'assets/town27.webp'],
  ['ac', 'Technical', 'AC Technicians', 'Servicing, gas checks, installations and seasonal maintenance visits.', 'assets/town32.webp'],
  ['leaf', 'Outdoor', 'Gardeners (Mali)', 'Balcony planters, lawn care, pruning and regular upkeep schedules.', 'assets/town39.webp'],
  ['hat', 'Crew', 'Steel & Concrete', 'Assemble bar benders, helpers and RCC workers for multi-day pours.', 'assets/town44.webp'],
]

const stories = [
  ['booking', 'MistriPro', 'What does the ₹99 booking fee cover?', 'A guide to the inspection fee, the on-site quote and the final payment.', 'tool', 'tone-lavender', 'assets/booking.webp', [
    ['Start with the visit', 'Imagine you find a damp patch under the kitchen sink. You can describe the leak, but the plumber needs to see the fittings before pricing the repair. The ₹99 payment in MistriPro books that inspection. Labour and replacement parts are separate.'],
    ['Ask for a breakdown', 'Once the plumber arrives, confirm the visit with the arrival code. Ask what caused the leak, which parts need replacing and what the labour will cost. Agree on who buys the parts before work starts.'],
    ['Close the booking', 'If you decline the quote, use the on-site cancellation code. If you go ahead, check the repair, settle the agreed amount directly with the worker and share the completion code. You can then download the booking invoice.'],
  ]],
  ['job-brief', 'Home projects', 'A better way to describe a repair', 'Three details that help a tradesperson understand the job before they arrive.', 'paint', 'tone-lime', 'assets/discover.webp', [
    ['Describe what you see', '“The paint is peeling below the bedroom window” tells a painter more than “paint problem”. Include when you first noticed it and whether it gets worse after rain. Leave the diagnosis to the person inspecting the wall.'],
    ['Show the scale', 'Take one wide photo of the wall and one close-up of the damaged area. Add rough measurements if you have them. Keep personal documents and people out of the frame.'],
    ['Mention access', 'A fourth-floor flat with no lift changes how materials get upstairs. Mention access restrictions, allowed work hours and whether furniture needs to be moved. Those details can change the quote.'],
  ]],
  ['crew', 'Construction', 'One worker or a whole crew?', 'How to plan the different skills and shifts a small building project needs.', 'hat', 'tone-vermilion', 'assets/radar.webp', [
    ['Break the project into tasks', 'For a courtyard wall, someone needs to move materials, lay bricks, finish the surface and paint it. Write each task separately before deciding how many people to call.'],
    ['Plan the sequence', 'Ask the lead mason which tasks can overlap and how long surfaces need to cure. A painter booked too early can lose a working day. Confirm when materials will arrive before fixing dates.'],
    ['Choose the booking', 'A single inspection makes sense when you still need a quote. If the scope is clear, MistriPro’s crew planner lets you select trades, headcounts and shifts. Confirm the work and rates with the crew before the first shift.'],
  ]],
]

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

const faq = [
  ['What if I cancel?', 'Cancel before arrival and the ₹99 fee is credited to your MistriPro wallet. If you decline a quote after inspection, give the worker the separate on-site cancellation code.'],
  ['Which code should I share?', 'Use the arrival code only when the worker is there, the completion code only after checking the work and the cancellation code only if you decline the job on site. Never share a sign-in or bank OTP.'],
  ['Can I book a crew?', 'Yes. Choose a mix of masons, helpers, carpenters, steel fixers, painters, electricians and plumbers. Plan by the hour, half day, full day or multiple days.'],
  ['Which languages are supported?', 'English, Hindi, Gujarati and Marathi. You can also switch between customer and worker modes within one app.'],
  ['Is MistriPro available in my area?', 'Contact Anekva with your city and locality to ask about access. Availability depends on the trade and workers online nearby.'],
]

const storyChapters = [
  ['01 / The Street', 'Two streets apart.<br><em class="serif">Still hard to meet.</em>', 'A leaking tap in one home, a skilled plumber two blocks away with a free afternoon. MistriPro bridges the last kilometre.', ''],
  ['02 / Discovery', '26 trades.<br><em class="serif">One clear search.</em>', 'Search in English, Hindi, Gujarati, Marathi or everyday Hinglish — from Raj Mistri and Beldar to AC tech and Mali.', 'mistripro.html#trades'],
  ['03 / Inspection', '₹99 books the visit.<br><em class="serif">Not the labour.</em>', 'Meet on site first. Inspect the real problem, ask questions and agree on materials and labour transparently in person.', 'mistripro.html#cost'],
  ['04 / Verification', 'Codes at every<br><em class="serif">single milestone.</em>', 'Separate arrival, completion and cancellation codes give both the homeowner and worker peace of mind before paying.', 'mistripro.html#steps'],
  ['05 / Full Crew', 'One repair or a<br><em class="serif">whole shift crew.</em>', 'Compose masons, helpers, carpenters and painters for hourly, half-day, full-day or multi-day construction projects.', 'mistripro.html#crew'],
]

const device = (id, alt) =>
  `<div class="device"><div class="glass"><div class="dtop"><b>9:41</b><i></i><span>● ●</span></div><div class="dname">Mistri<span>Pro</span></div><img loading="lazy" src="assets/${id}.webp" alt="${alt}"><div class="dock">${['home', 'pin', 'hat', 'tool'].map((k) => icon(k)).join('')}</div></div></div>`

const faqSection = (items, title = 'Common questions') =>
  `<section class="section section-border"><div class="wrap split-grid align-start"><div>${heading('Questions & answers', title)}${plainLink('contact.html', 'Ask the team')}</div><div class="faq-list">${items.map(([q, a]) => `<details class="faq-item"><summary>${q}<span class="faq-plus" aria-hidden="true"></span></summary><div class="faq-body"><p>${a}</p></div></details>`).join('')}</div></div></section>`

const innerHero = (tag, h, p, kind, cta = '') =>
  `<section class="inner-hero"><div class="wrap inner-hero-grid"><div><div class="eyebrow">${tag}</div><h1><span class="hero-line"><span>${h}</span></span></h1><p class="hero-fade">${p}</p><div class="hero-fade">${cta}</div></div><div class="sculpt hero-fade" aria-hidden="true" data-kind="${kind}"><div class="fallback">${icon({ privacy: 'shield', team: 'hat', blog: 'paint', mail: 'mail', about: 'pin' }[kind] || 'home')}</div></div></div></section>`

const timeline = `<section id="journey" class="section surface-soft section-border"><div class="wrap split-grid align-start"><div class="fix">${heading('The Anekva timeline', 'How we got<br><em class="serif">started.</em>')}<p style="margin-top:16px">Our starting point was a question. If the person who can do the job lives two streets away, why is finding them so hard?</p><div class="timeline-mini"><img loading="lazy" src="assets/town39.webp" alt="Neighbourhood seen from the other side"></div></div><div class="events">${[
  ['November 2026', 'A local problem', 'Work on MistriPro began in November. The first idea was simple: let someone describe a task, choose a trade and see who works nearby.'],
  ['Mid-November 2026', 'From an idea to a screen', 'Early designs explored the MistriPro identity and the first thing a customer would see. A trade picker made it possible to start without knowing a worker’s name.'],
  ['19 November 2026', 'Both sides of a job', 'By mid-November, the app had a customer view for finding a mason and following a visit. Workers had a separate view for alerts, jobs and training.'],
  ['1 December 2026', 'Enterprise registration', 'MISTRIPRO took its first formal step as an enterprise. The product was already taking shape, with separate experiences for customers and workers.'],
  ['December 2026', 'Documenting the booking', 'We documented the path from the inspection fee to the final invoice, including what happens if a customer declines the quote.'],
  ['18 December 2026', 'Udyam registration', 'MISTRIPRO was recorded as a micro enterprise in services under the Ministry of MSME’s Udyam registration system.'],
].map(([d, t, p]) => `<article data-reveal><small>${d}</small><h3>${t}</h3><p>${p}</p></article>`).join('')}${plainLink('registration.html', 'View registration details')}</div></div></section>`

const founders = `<section class="section" id="founders"><div class="wrap"><div class="section-head"><div>${heading('Leadership', 'Meet the <em class="serif">co-founders.</em>')}</div><p>Jatin Jain and Vipin Jain started Anekva to make local hiring simpler for both sides.</p></div><div class="founders">${['Jatin', 'Vipin'].map((name, i) => `<article class="founder-card ${i ? 'is-second' : ''}" data-reveal><div class="founder-visual"><div class="founder-monogram">${name[0]}J</div><img loading="lazy" src="assets/${i ? 'town15' : 'town32'}.webp" alt=""></div><div class="founder-info"><div><h3>${name} Jain</h3><small>Co-founder · Anekva</small></div><a href="contact.html?to=${name}" aria-label="Contact ${name} Jain" class="circle-icon-btn icon-btn-magnetic">${icon('mail')}</a></div></article>`).join('')}</div></div></section>`

const film = fs.readFileSync('source/film.html','utf8')
const story3dSection = `<section class="story3d" id="story3d" aria-label="Interactive 3D MistriPro story">
  <div class="story3d-sticky">
    <canvas id="story3dCanvas" aria-hidden="true"></canvas>
    <img class="story3d-fallback-img" src="assets/town00.webp" alt="MistriPro neighbourhood overview">
    <div class="story3d-vignette" aria-hidden="true"></div>
    <div class="story3d-content">
      <div class="story3d-chapters">
        ${storyChapters.map(([tag, title, copy, href], i) => `<article class="story3d-chapter ${i === 0 ? 'is-active' : ''}">
          <span class="story3d-step-tag">${tag}</span>
          <h2>${title}</h2>
          <p>${copy}</p>
          ${href ? rollBtn(href, 'Open chapter', 'btn btn-citron btn-magnetic', 'up') : ''}
        </article>`).join('')}
      </div>
      <div class="story3d-nav" role="group" aria-label="Jump to story chapter">
        ${storyChapters.map(([tag], i) => `<button type="button" data-story-dot="${i}" aria-pressed="${i === 0}">${tag.split(' / ')[1]}</button>`).join('')}
      </div>
    </div>
    <div class="story3d-bar"><div class="story3d-bar-fill"></div></div>
  </div>
</section>`

const wrapMarquee = `<div class="wrap-marquee" aria-label="Available trades">
  <div class="marquee-track">
    ${[0, 1].map(() => `<div class="marquee-group">${Object.values(services).map((v) => `<span class="marquee-item"><i class="marquee-dot"></i>${v}</span>`).join('')}<span class="marquee-item"><i class="marquee-dot"></i>Steel Fixers</span><span class="marquee-item"><i class="marquee-dot"></i>Tile &amp; Marble</span><span class="marquee-item"><i class="marquee-dot"></i>Waterproofing</span></div>`).join('')}
  </div>
</div>`

const fineShowcase = `<section class="section" id="product"><div class="wrap">
  <div class="section-head"><div>${heading('Inside MistriPro', 'One street.<br><em class="serif">Two perspectives.</em>')}</div><p>See how the same job looks to the person booking it and the person doing the work.</p></div>
  <div class="fine-grid">
    <div class="fine-card fine-dark" data-reveal>
      <span class="fine-tag"><i class="dot"></i> Booking preview</span>
      <h3 style="color:#fff;font-size:clamp(26px,2.4vw,38px);margin-bottom:8px">Clear from request to invoice</h3>
      <p>Choose a side to follow a booking.</p>
      <div class="ledger-ui">
        <div class="ledger-head"><span>Mistri Pro</span><div class="ledger-switcher"><button data-ledger-mode="customer" aria-pressed="true">Customer</button><button data-ledger-mode="worker" aria-pressed="false">Worker</button></div></div>
        <div class="ledger-rows" id="ledgerRows">
          <div class="ledger-row"><span class="ledger-step">01</span><div><span class="ledger-title">Trade Search &amp; Filter</span><span class="ledger-sub">26 categories + Hinglish keywords</span></div><span class="ledger-pill">Live</span></div>
          <div class="ledger-row"><span class="ledger-step">02</span><div><span class="ledger-title">Inspection Booking</span><span class="ledger-sub">₹99 via Razorpay or MistriPro wallet</span></div><span class="ledger-pill is-amber">Verified</span></div>
          <div class="ledger-row"><span class="ledger-step">03</span><div><span class="ledger-title">On-site Arrival Code</span><span class="ledger-sub">Agree scope &amp; labour directly on site</span></div><span class="ledger-pill">Protected</span></div>
          <div class="ledger-row"><span class="ledger-step">04</span><div><span class="ledger-title">Completion &amp; PDF Invoice</span><span class="ledger-sub">Direct settlement &amp; worker rating</span></div><span class="ledger-pill">Ready</span></div>
        </div>
      </div>
    </div>
    <div class="fine-right-stack">
      <div class="fine-card fine-emerald" data-reveal>
        <span class="fine-tag">Live Radar</span>
        <h3>See who’s online nearby</h3>
        <p>Toggle between list and real-time neighbourhood radar.</p>
        <div class="radar-visual" aria-hidden="true"><span class="radar-ring r1"></span><span class="radar-ring r2"></span><span class="radar-ring r3"></span><span class="radar-dot d1"></span><span class="radar-dot d2"></span><span class="radar-dot d3"></span></div>
      </div>
      <div class="fine-pair">
        <a href="mistripro.html#cost" class="fine-card fine-citron" data-reveal><span class="fine-tag">Inspection</span><div class="fee-monument">₹99</div><p style="margin-top:10px;font-size:14px">For the visit. Agree labour separately.</p></a>
        <div class="fine-card fine-lavender" data-reveal><span class="fine-tag">For Workers</span><h3>Your time, your call.</h3><button id="availabilityToggle" class="availability-toggle" aria-pressed="true" type="button"><span class="switch-track"><i></i></span><span>Online · accepting alerts</span></button></div>
      </div>
    </div>
  </div>
</div></section>`

const tradeSlider = `<section class="section smooothy-section surface-soft section-border" data-smooothy-root data-smooothy-auto tabindex="0" aria-label="Featured trades slider"><div class="wrap"><div class="section-head"><div>${heading('Craft Directory', 'Built for every <em class="serif">local skill.</em>')}</div><div class="smooothy-controls"><span class="slider-idx" data-smooothy-index>01 / 08</span><button class="round-nav-btn" data-smooothy-prev aria-label="Previous trade">${icon('left')}</button><button class="round-nav-btn" data-smooothy-next aria-label="Next trade">${icon('arrow')}</button></div></div><div class="smooothy-track-wrap" data-cursor-label="DRAG"><div class="smooothy-track" data-smooothy-track>${showcaseSlides.map(([ico, cat, title, desc, img], i) => `<div class="smooothy-slide" data-smooothy-slide><a href="mistripro.html?trade=${ico}#trades" class="slide-card trade-slide-card"><div class="trade-slide-media"><img class="slide-parallax" loading="lazy" src="${img}" alt="${title}"><span class="trade-slide-badge">${cat} · 0${i + 1}</span></div><div class="trade-slide-body"><div><h3>${title}</h3><p>${desc}</p></div><div class="trade-slide-foot"><span>Explore trade</span>${icon('up')}</div></div></a></div>`).join('')}</div></div><div class="smooothy-progress"><div class="smooothy-progress-fill" data-smooothy-bar></div></div></div></section>`

const storiesSlider = `<section class="section smooothy-section surface-white section-border" data-smooothy-root tabindex="0" aria-label="Field notes slider"><div class="wrap"><div class="section-head"><div>${heading('From the journal', 'Field <em class="serif">notes.</em>')}</div><div class="smooothy-controls"><span class="slider-idx" data-smooothy-index>01 / 04</span><button class="round-nav-btn" data-smooothy-prev aria-label="Previous article">${icon('left')}</button><button class="round-nav-btn" data-smooothy-next aria-label="Next article">${icon('arrow')}</button></div></div><div class="smooothy-track-wrap" data-cursor-label="SWIPE"><div class="smooothy-track" data-smooothy-track>${[...stories, ['crew', 'Architecture', 'How MistriPro verifies every booking step', 'Arrival, quote, cancellation and completion codes explained clearly.', 'shield', 'tone-citron', 'assets/academy.webp', []]].map(([slug, tag, title, desc, , tone, img]) => `<div class="smooothy-slide" data-smooothy-slide><a href="blog.html#${slug}" class="slide-card story-card"><div class="story-media ${tone}"><img class="slide-parallax" loading="lazy" src="${img}" alt="${title}"><span class="story-go">${icon('up')}</span></div><div class="story-pills"><span>${tag}</span><span>Guide</span></div><h3>${title}</h3><p>${desc}</p></a></div>`).join('')}</div></div><div class="smooothy-progress"><div class="smooothy-progress-fill" data-smooothy-bar></div></div><div style="margin-top:30px">${plainLink('blog.html', 'Read all field notes')}</div></div></section>`

const blueprintBand = (tag, title, copy, url, label) =>
  `<section class="section band"><canvas aria-hidden="true"></canvas><div class="wrap" data-reveal>${heading(tag, title)}<p>${copy}</p><div class="flow-chips"><span>01 · ₹99 Visit</span><span>02 · Arrival Code</span><span>03 · In-Person Quote</span><span>04 · Close &amp; Invoice</span></div>${rollBtn(url, label, 'btn btn-citron btn-magnetic', 'up')}</div></section>`

const panels = [
  ['discover', 'Choose a trade', 'Find the job by name or category. A customer looking for a carpenter can distinguish furniture repairs from shuttering work before making a request.'],
  ['radar', 'Look around the area', 'Filter the list by skill or use the radar view to check who is online. An empty result means no one matches the current search.'],
  ['booking', 'Follow the visit', 'My Bookings separates active, completed and cancelled jobs. After a request is accepted, confirm arrival in person, review the quote and confirm completion separately.'],
  ['academy', 'Manage a working day', 'The worker dashboard brings new alerts, ongoing jobs and wallet activity together. The Academy area offers lessons between jobs.'],
]
const tour = `<section class="section dark-band" id="tour"><div class="wrap"><div class="section-head"><div>${heading('Product walkthrough', 'Inside the <em class="serif">MistriPro app.</em>')}</div><p>Scroll through each screen excerpt to see both the customer and worker workflows.</p></div><div class="tour-grid"><div class="tour-stage"><div class="tour-stack">${panels.map(([id, t], i) => `<div class="tour-frame ${i === 0 ? 'active' : ''}">${device(id, t)}</div>`).join('')}</div><div class="tour-pager">${panels.map(([, t], i) => `<button aria-label="Show ${t}" aria-pressed="${!i}" data-slide="${i}">0${i + 1}</button>`).join('')}</div></div><div class="tour-captions">${panels.map(([id, t, p], i) => `<article id="screen${i}" class="${i === 0 ? 'current' : ''}"><small>0${i + 1} / 04 · ${i === 3 ? 'Worker' : 'Customer'}</small><h3>${t}</h3><p>${p}</p><div class="mobile-shot"><img loading="lazy" src="assets/${id}.webp" alt="${t}"></div></article>`).join('')}</div></div></div></section>`

const directory = `<section class="section surface-soft section-border" id="trades"><div class="wrap"><div class="section-head"><div>${heading('Trade directory', 'Find the right <em class="serif">skill.</em>')}</div><p>Explore 26 trades across construction, technical services and home projects.</p></div><div class="directory-controls"><input id="search" class="search-input" type="search" placeholder="Search trades, e.g. plumber or mali" aria-label="Search trades"><div class="filters">${['All', 'Construction', 'Technical', 'Home & site'].map((k, i) => `<button data-group="${i}" aria-pressed="${!i}">${k}</button>`).join('')}</div></div><div class="trades-grid">${trades.map((t, i) => `<div data-cat="${[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 2, 3, 1, 2, 2, 3, 3, 3, 1, 1, 2, 2, 1][i]}">${icon('hat hat hat hammer tool hat home paint hat tool bolt tool hammer tool paint home tool ac home hat leaf hat hat hammer bolt hat'.split(' ')[i])}${t}</div>`).join('')}</div><p id="empty" hidden style="margin-top:18px">No matching trade. Try a shorter term or select All.</p></div></section>`

const cost = `<section class="section section-border" id="cost"><div class="wrap split-grid"><div>${heading('Inspection & labour', 'What will <em class="serif">I pay?</em>')}<p style="margin-top:16px">The ₹99 inspection fee covers a visit. Once the worker has seen the site, you decide together what the work will cost.</p><p style="margin-top:12px">Try an example with your own figures. This calculator stays on your device and does not create a booking.</p></div><div class="receipt-card" data-reveal><div class="eyebrow">Example Estimate</div><label>Labour quote (₹)<input id="labour" type="number" value="750" min="0" max="10000000" step="0.01"></label><label>Materials (₹)<input id="materials" type="number" value="250" min="0" max="10000000" step="0.01"></label><div class="receipt-line"><span>Booking &amp; inspection</span><b class="mono">₹99</b></div><div class="receipt-line"><span>Estimated total</span><output id="sum" aria-live="polite">₹1,099</output></div></div></div></section>`

const planner = `<section class="section surface-soft section-border" id="crew"><div class="wrap split-grid align-start"><div><div class="sculpt" data-kind="tools" aria-hidden="true"><div class="fallback">${icon('hat')}</div></div></div><div class="planner-panel">${heading('Plan a crew', 'Who’s on <em class="serif">site?</em>')}<p style="margin-top:14px">Build a sample crew for your next shift. Choose trades and headcounts, then copy your plan to share with a contractor.</p><div id="crewList" style="margin-top:24px">${['Masons', 'Helpers', 'Carpenters', 'Steel fixers', 'Painters', 'Electricians', 'Plumbers'].map((t, i) => `<div class="counter" data-trade="${t}"><strong>${t}</strong><button aria-label="Decrease ${t}" data-change="-1" ${i > 1 ? 'disabled' : ''}>−</button><output>${[1, 2][i] || 0}</output><button aria-label="Increase ${t}" data-change="1">+</button></div>`).join('')}</div><label>Time needed<select id="shift"><option>One full day</option><option>Half day</option><option>Hourly</option><option>Multiple days</option></select></label><div class="row-between"><strong id="headcount" class="mono" aria-live="polite">3 workers</strong><button class="btn btn-magnetic" id="planCopy"><span class="btn-label"><span>Copy crew plan</span><span>Copy crew plan</span></span></button></div><output id="planStatus" class="copy-status" aria-live="polite"></output></div></div></section>`

const postCardsGrid = `<div class="blog-grid">${stories.map(([slug, tag, h, p, , tone, img]) => `<a href="blog.html#${slug}" data-tag="${tag}" class="story-card" data-reveal><div class="story-media ${tone}"><img loading="lazy" src="${img}" alt="${h}"><span class="story-go">${icon('up')}</span></div><div class="story-pills"><span>${tag}</span><span>Guide</span></div><h3>${h}</h3><p>${p}</p></a>`).join('')}</div>`

const pages = {}
pages.index = `${film}${story3dSection}${wrapMarquee}${wrapMarquee.replace('class="wrap-marquee"', 'class="wrap-ribbon" aria-hidden="true"')}${fineShowcase}${tradeSlider}${blueprintBand('Our approach', 'A price agreed <em class="serif">in person.</em>', 'Book a site inspection, meet the worker and decide on the work together. Move your pointer across the field or tap to send a wave.', 'mistripro.html', 'Follow a booking')}${timeline}${founders}${storiesSlider}${faqSection(faq.slice(2))}`

pages.mistripro = `<section class="inner-hero"><div class="wrap split-grid"><div><div class="eyebrow is-live">Our solutions</div><h1><span class="hero-line"><span>Mistri<em class="serif" style="color:var(--citron)">Pro</em></span></span></h1><p class="hero-fade">Book a local inspection, assemble a crew or find work near home. Customers and skilled workers share one transparent app.</p><div class="monument-actions hero-fade">${rollBtn('#tour', 'Tour the app', 'btn btn-citron btn-magnetic', 'down')}${plainLink('contact.html', 'Ask about access')}</div></div><div class="duo hero-fade">${device('booking', 'My Bookings and inspection fee')}${device('discover', 'Trade picker')}</div></div></section>${tour}<section class="section" id="steps"><div class="wrap split-grid align-start"><div>${heading('How it works', 'One booking,<br><em class="serif">two perspectives.</em>')}<div class="tabs"><button aria-pressed="true">I’m hiring</button><button aria-pressed="false">I’m a worker</button></div></div><div id="flow" aria-live="polite">${list(flows[0])}</div></div></section>${directory}${planner}${cost}${blueprintBand('Crew planning', 'More than one pair <em class="serif">of hands?</em>', 'Select the skills, headcount and shift length for a site. Plan by the hour, half day, full day or across multiple days.', 'blog.html', 'Read the guides')}${faqSection(faq)}`

pages.about = `${innerHero('About Anekva', 'The work next <em class="serif">door.</em>', 'We build digital products around how people in India find local work, agree on a price and get a job done.', 'about', rollBtn('#journey', 'Our timeline', 'btn btn-citron btn-magnetic', 'down'))}<section class="section"><div class="wrap split-grid"><div>${heading('Our starting point', 'Two streets <em class="serif">apart.</em>')}<p style="margin-top:16px">A tap is leaking in one house. A plumber nearby has an open afternoon. Without a shared contact, the two might never meet.</p><p style="margin-top:14px">Jatin Jain and Vipin Jain started Anekva to make that introduction easier. MistriPro gives the customer a way to ask for help and the worker a choice about taking the job.</p></div><div class="map-art" data-reveal><img loading="lazy" src="assets/town03.webp" alt="A miniature street with shops and homes"><img src="assets/pin.svg" alt=""></div></div></section>${timeline}<section class="section dark-band"><div class="wrap split-grid"><div>${heading('Language & access', 'Mistri. Mason.<br><em class="serif">राज मिस्त्री.</em>')}<p style="margin-top:16px">People use different words for the same skill. MistriPro supports English, Hindi, Gujarati and Marathi, along with familiar Hinglish search terms.</p>${rollBtn('mistripro.html', 'See our product', 'btn btn-citron btn-magnetic', 'up')}</div><div class="lang-card" data-reveal><div class="lang-pills"><button data-lang="en" aria-pressed="true">English</button><button data-lang="hi" aria-pressed="false">हिन्दी</button><button data-lang="gu" aria-pressed="false">ગુજરાતી</button><button data-lang="mr" aria-pressed="false">मराठी</button></div><div id="langPreview" class="lang-output">“Find a trusted mason nearby.”<small>English · Default interface &amp; Hinglish search</small></div></div></div></section>${founders}`

pages.team = `${innerHero('Team Anekva', 'Built <em class="serif">together.</em>', 'Our two co-founders share one goal: make it easier to hire locally while giving working people control over the jobs they accept.', 'team', rollBtn('#founders', 'Meet the team', 'btn btn-citron btn-magnetic', 'down'))}${founders}<section class="section surface-soft section-border"><div class="wrap split-grid align-start"><div>${heading('Product principles', 'What guides our <em class="serif">decisions.</em>')}</div><div>${list([
  ['Make the first step easy', 'A customer can start with a skill and a location. A worker can go online when there is time for another visit.'],
  ['Leave room for judgement', 'A photograph can describe a problem. The person on site should decide what it takes to fix it and what to charge.'],
  ['Give each step a clear ending', 'An arrival check confirms the visit. A separate code confirms completion. A declined quote has its own closing step.'],
])}</div></div></section>${blueprintBand('Work with us', 'Know your <em class="serif">local trades?</em>', 'If you organise a crew, run a training programme or hire skilled workers regularly, we’d like to hear what makes a good introduction.', 'contact.html', 'Start a conversation')}`

pages.blog = `${innerHero('Anekva journal', 'Field <em class="serif">notes.</em>', 'Practical guides for planning a repair, hiring a crew and understanding MistriPro.', 'blog', rollBtn('#guides', 'Browse guides', 'btn btn-citron btn-magnetic', 'down'))}<section id="guides" class="section"><div class="wrap"><div class="filters">${['All', ...stories.map((s) => s[1])].map((t, i) => `<button data-filter="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div>${postCardsGrid}</div></section><div class="surface-soft">${stories.map(([id, tag, t, p, , , , parts], i) => `<article id="${id}" class="story-article section"><div class="wrap split-grid align-start"><div class="fix"><div class="eyebrow">${tag} / 0${i + 1}</div><h2>${t}</h2><p style="margin-block:14px 20px">${p}</p>${plainLink('#guides', '↑ All guides')}</div><div>${parts.map(([q, a]) => `<h3 style="margin-top:24px">${q}</h3><p style="margin-top:8px">${a}</p>`).join('')}<div style="margin-top:28px">${plainLink('#' + stories[(i + 1) % 3][0], 'Next guide')}</div></div></div></article>`).join('')}</div>`

const legal = (id, headingText, subtitle, sections) =>
  `${innerHero('Anekva / ' + records[id], headingText, subtitle, id)}<section class="section"><div class="wrap legal-grid"><aside class="legal-aside fix"><div class="eyebrow">On this page</div>${sections.map(([t], i) => `<a href="#part${i}">${t}</a>`).join('')}</aside><div class="legal-body">${sections.map(([t, ...ps], i) => `<section id="part${i}"><small class="mono" style="color:var(--vermilion)">0${i + 1}</small><h3>${t}</h3>${ps.map((p) => `<p style="margin-top:12px">${p}</p>`).join('')}</section>`).join('')}</div></div></section>`

pages.terms = legal('terms', 'Terms &amp; <em class="serif">conditions.</em>', 'These terms cover the Anekva website, product previews, guides and interactive examples.', [
  ['Using this website', 'Use these pages to explore MistriPro, plan a project and contact the team. The website does not take payments, dispatch workers or create an app account.'],
  ['Using MistriPro', 'Review the current terms, privacy notice, quoted fee and service availability in the app before booking or accepting work.'],
  ['Fees and estimates', 'The examples use a ₹99 inspection fee. The worker’s labour quote and material costs are separate. The calculator adds the amounts you enter and cannot guarantee a final price.'],
  ['Cancellations', 'The documented app flow credits a cancellation before arrival to the customer wallet. Declining a quote after arrival uses a separate cancellation code.'],
  ['Guides and outside links', 'The articles are general planning guides. External services, including government portals and your email provider, have their own terms.'],
  ['Questions and corrections', 'For a question about these pages, use the <a href="contact.html">contact page</a>.'],
])

pages.privacy = legal('privacy', 'Your <em class="serif">privacy.</em>', 'What happens when you explore this website, contact Anekva or use the separate MistriPro app.', [
  ['Browsing Anekva', 'The site serves its scripts, 3D scenes, illustrations and screen previews directly from the same domain. Typography may be fetched from Google Fonts. This build contains no advertising trackers or analytics cookies.'],
  ['Interactive features', 'The 3D scenes, scroll story, trade searches, role switches and calculator run locally on your device without requesting GPS, camera or contacts.'],
  ['Contacting us', 'Forms create an email draft addressed to hello@anekva.com. Avoid including IDs, bank details, private site addresses or one-time codes.'],
  ['MistriPro app data', 'The app has its own permissions and privacy notice covering account details, trade preferences, location matching, site photos, verification and invoices.'],
  ['Requests and retention', 'For access, correction or deletion requests, contact us through <a href="contact.html?topic=Privacy">our contact page</a>.'],
])

pages.copyright = legal('copyright', 'Copyright &amp; <em class="serif">credits.</em>', 'A guide to sharing Anekva materials, requesting permission and reporting an ownership concern.', [
  ['Website materials', '© 2026 Anekva. Original website copy, brand graphics, 3D storytelling scenes and interface presentations are reserved by their respective owners.'],
  ['Sharing and reuse', 'You may share links to public pages. Contact us before reproducing illustrations, screenshots or brand logos.'],
  ['Product screenshots', 'MistriPro previews use redacted interface excerpts and do not represent live booking results.'],
  ['Technology and design', 'Built with <a href="THREE-LICENSE.txt">Three.js (MIT)</a>, GSAP, <a href="LENIS-LICENSE.txt">Lenis</a> and <a href="SMOOOTHY-LICENSE.txt">Smooothy</a>. Visual and motion direction draws inspiration from Monument.tv, FineActs.co, 100YearsMonet.com, Premotio.com and Osmo Supply.'],
  ['Report a concern', 'Use the <a href="contact.html?topic=Copyright">copyright enquiry option</a> with a link and details.'],
])

pages.registration = `${innerHero('Certificates & licences', 'Enterprise <em class="serif">records.</em>', 'The government registration below is issued in the name MISTRIPRO. Anekva is the brand used on this website.', 'registration', rollBtn('#record', 'View the record', 'btn btn-citron btn-magnetic', 'down'))}<section class="section" id="record"><div class="wrap split-grid"><div>${heading('Government of India', 'Udyam <em class="serif">registration.</em>')}<p style="margin-top:16px">The Ministry of Micro, Small and Medium Enterprises records MISTRIPRO as a micro enterprise in services for 2026–27.</p><p style="margin-top:12px">You can verify the record directly through the official portal below.</p></div><div class="record-card" data-reveal><small>● Registration Summary · MSME</small><h3 style="color:#fff;margin:10px 0 18px;font-size:32px">MISTRIPRO</h3><dl>${[['Udyam number', 'UDYAM-RJ-23-0034341', 'id="udyamNumber"'], ['Enterprise type', 'Micro', ''], ['Major activity', 'Services', ''], ['NIC code', '63122', ''], ['Enterprise registration', '1 December 2026', ''], ['Udyam registration', '18 December 2026', '']].map(([a, b, attr]) => `<div><dt>${a}</dt><dd ${attr}>${b}</dd></div>`).join('')}</dl><button class="btn btn-citron btn-magnetic" id="copy" style="margin-top:20px"><span class="btn-label"><span>Copy registration number</span><span>Copy registration number</span></span></button><output id="copied" aria-live="polite"></output></div></div></section><section class="section surface-soft section-border"><div class="wrap split-grid align-start"><div>${heading('Official verification', 'Check the <em class="serif">record.</em>')}<p style="margin-block:14px 24px">Use the Government of India portal to verify the current entry.</p>${rollBtn('https://udyamregistration.gov.in/', 'Open Udyam portal', 'btn btn-magnetic', 'up')}</div><div>${list([
  ['Open Print/Verify', 'On the official portal, choose Verify Udyam Registration.'],
  ['Enter the number', 'Use UDYAM-RJ-23-0034341 and complete the verification prompt on the government site.'],
  ['Compare the details', 'Check the enterprise name, activity and classification against the record above.'],
])}</div></div></section>${faqSection([
  ['Is this a trade licence?', 'This is an MSME registration. It does not certify a worker’s skill or grant permission for regulated work.'],
  ['Is Anekva registered under this number?', 'The certificate names MISTRIPRO. This page does not claim a separate Anekva registration.'],
])}`

pages.contact = `${innerHero('Contact Anekva', 'Let’s <em class="serif">talk.</em>', 'Tell us what you’re working on, where you need support or what would make MistriPro more useful.', 'mail', rollBtn('#write', 'Write to us', 'btn btn-citron btn-magnetic', 'down'))}<section class="section" id="write"><div class="wrap split-grid align-start"><div>${heading('Send an enquiry', 'How can we <em class="serif">help?</em>')}<p style="margin-top:16px">For availability, mention your city and trade. For a partnership, tell us about your team and where you operate.</p><div style="display:flex;flex-wrap:wrap;gap:12px;margin-block:24px">${rollBtn('mailto:hello@anekva.com', 'hello@anekva.com', 'btn btn-ghost btn-magnetic', 'mail')}<button class="btn btn-magnetic" id="copyEmail" type="button"><span class="btn-label"><span>Copy email</span><span>Copy email</span></span></button></div><output id="emailCopied" class="copy-status" aria-live="polite"></output></div><form class="form-card contact-form" method="post" action="mailto:hello@anekva.com" enctype="text/plain" data-reveal><label>Your name<input name="name" autocomplete="name" required maxlength="80" placeholder="Your full name"></label><label>Email address<input name="email" autocomplete="email" type="email" required maxlength="160" placeholder="you@example.com"></label><label>Topic<select name="topic">${['MistriPro enquiry', 'Partnership', 'Feedback', 'Jatin Jain', 'Vipin Jain', 'Privacy', 'Copyright', 'Registration', 'General enquiry'].map((t) => '<option>' + t + '</option>').join('')}</select></label><label>Message<textarea name="message" rows="5" required maxlength="1200" placeholder="Tell us about your project, city or question..."></textarea></label><button class="btn btn-vermilion btn-magnetic" style="width:100%"><span class="btn-label"><span>Open email draft</span><span>Open email draft</span></span>${icon('up')}</button></form></div></section>${faqSection([
  faq[4],
  ['How do I contact a founder?', 'Choose Jatin Jain or Vipin Jain in the topic list.'],
])}`

const names = { ...nav, ...records, contact: 'Contact us', mistripro: 'MistriPro | Solutions' }

for (const [page, body] of Object.entries(pages)) {
  const navLinks = Object.entries(nav).map(([key, t]) => `<a href="${key}.html" ${page === key ? 'aria-current="page"' : ''}>${t}</a>`).join('')
  const overlayLinks = Object.entries({ ...nav, contact: 'Contact' }).map(([key, t], i) => {
    const [img, title, sub] = navPreviews[key]
    return `<div class="overlay-link-mask"><a class="overlay-link" href="${key}.html" ${page === key ? 'aria-current="page"' : ''} data-preview-img="${img}" data-preview-title="${title}" data-preview-sub="${sub}"><span><span class="ol-idx">0${i + 1}</span> &nbsp;${t}</span><span class="ol-arrow">↗</span></a></div>`
  }).join('')
  const desc = page==='index' ? 'Find a mason, electrician or plumber nearby with Mistri Pro by Anekva.' : (body.match(/<p[^>]*>(.*?)<\/p>/)?.[1] || 'Local skills, closer to you.').replace(/<.*?>/g, '').replaceAll('"', '&quot;')
  const storyScript = page === 'index' ? '<script defer src="film.js"></script><script defer src="story3d.js"></script>' : ''

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${page === 'index' ? 'Local skills, closer to you' : names[page]} | Anekva</title>
  <meta name="theme-color" content="#140f0a">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${names[page]} | Anekva">
  <meta property="og:image" content="https://anekva.com/assets/film/room.webp">
  <meta name="description" content="${desc}">
  <link rel="icon" href="assets/mark.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="base.css">
  <link rel="stylesheet" href="studio.css">
  ${page==='index'?'<link rel="stylesheet" href="film.css">':''}
  <link rel="stylesheet" href="font.css">
  <link rel="stylesheet" href="exhibition.css">
</head>
<body data-page="${page}" id="top">
  <a class="skip" href="#main">Skip to content</a>
  ${page==='index'?'<div id="loader" role="status" aria-label="Loading">anekva<span><i></i></span><b>0%</b></div><noscript><style>#loader{display:none}</style></noscript>':''}
  
  <header class="site-header">
    <div class="header-bar">
      <a href="index.html" class="brand-pill" aria-label="Anekva home"><img src="assets/mark.svg" alt="">anekva<span class="brand-tag">MistriPro</span></a>
      <div class="nav-capsule">
        <nav class="pill-nav" aria-label="Primary"><span class="nav-indicator" aria-hidden="true"></span>${navLinks}</nav>
        ${rollBtn('contact.html', 'Contact', 'btn nav-cta btn-magnetic', '')}
        <button id="menuToggle" class="menu-dots-btn" aria-label="Open menu" aria-expanded="false" aria-controls="navOverlay" type="button"><span class="dots-grid" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>
        <div id="progress" aria-hidden="true"></div>
      </div>
    </div>
  </header>

  <div id="navOverlay" class="nav-overlay" aria-hidden="true" hidden role="dialog" aria-modal="true" aria-label="Site navigation">
    <div class="overlay-underlay"></div>
    <div class="overlay-panel">
      <div class="overlay-top"><a href="index.html" class="overlay-brand"><img src="assets/mark.svg" alt="">anekva</a><button id="menuClose" class="overlay-close" type="button">Close ✕</button></div>
      <div class="overlay-body">
        <div class="overlay-links">${overlayLinks}</div>
        <div class="overlay-preview"><div class="overlay-preview-frame"><img id="overlayPreviewImg" src="${navPreviews[page]?.[0] || 'assets/town00.webp'}" alt=""></div><div class="overlay-preview-caption"><small id="overlayPreviewSub">${navPreviews[page]?.[2] || ''}</small><strong id="overlayPreviewTitle">${navPreviews[page]?.[1] || ''}</strong></div></div>
      </div>
      <div class="overlay-bottom">
        <div class="overlay-meta-item"><small>Direct Contact</small><a href="mailto:hello@anekva.com">hello@anekva.com</a></div>
        <div class="overlay-meta-item"><small>Records</small><a href="registration.html">Udyam</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div>
        <div class="overlay-meta-item"><small>India · Live Time</small><span data-ist-clock class="mono">INDIA · IST</span></div>
      </div>
    </div>
  </div>

  <div class="page-shell"><main id="main">${body}</main></div>

  <div class="curtain-layers" aria-hidden="true"><div class="curtain-citron"></div><div class="curtain-vermilion"></div><div class="curtain-lavender"></div></div>

  <footer class="mega-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-cta-head"><h2>Let’s build<br><em class="serif">what’s next.</em></h2>${rollBtn('contact.html', 'Get in touch', 'btn btn-citron btn-magnetic', 'up')}</div>
        <form class="footer-newsletter" id="footerQuickForm"><small>Stay connected · MistriPro updates</small><div class="footer-input-row"><input name="email" type="email" required placeholder="Your email address" aria-label="Email address"><button type="submit">Connect</button></div><p>Opens an email draft to <a href="mailto:hello@anekva.com">hello@anekva.com</a>. We respect your <a href="privacy.html">privacy policy</a>.</p></form>
      </div>
      <div class="footer-grid">
        <div><small>Explore</small>${Object.entries(nav).map(([k, t]) => `<a href="${k}.html">${t}</a>`).join('')}<a href="contact.html">Contact us</a></div>
        <div><small>Information</small>${Object.entries(records).map(([k, t]) => `<a href="${k}.html">${t}</a>`).join('')}</div>
        <div><small>MistriPro</small><a href="mistripro.html#tour">App Walkthrough</a><a href="mistripro.html#trades">26 Trade Directory</a><a href="mistripro.html#crew">Crew Planner</a><a href="mistripro.html#cost">₹99 Estimator</a></div>
        <div><small>Enterprise</small><a href="mailto:hello@anekva.com">hello@anekva.com</a><a href="about.html#journey">Our timeline ↗</a><div class="footer-badge-udyam">UDYAM-RJ-23-0034341</div></div>
      </div>
      <div class="footer-word-wrap">
        <div class="footer-legal-left"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><span>© 2026 Anekva · All rights reserved</span><a href="#top">Back to top ↑</a></div>
        <div class="footer-mega-word" aria-hidden="true">ANEKVA<span>.</span></div>
      </div>
    </div>
  </footer>

  <script defer src="motion.js"></script>
  <script defer src="site.js"></script>
  ${storyScript}
  <script defer src="scene.js"></script>${page === 'index' ? '<script defer src="loader.js"></script>' : ''}
</body>
</html>`
  fs.writeFileSync(page + '.html', html)
}
console.log('Generated all', Object.keys(pages).length, 'unified pages successfully.')
