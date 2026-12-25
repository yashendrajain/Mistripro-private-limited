const fs = require('fs')
process.chdir(__dirname + '/..')
const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M5 19 19 5M5 5h14v14',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M5 19 19 5',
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
}
const icon = (k) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[k] + '"/></svg>'
const link = (url, name, cls = 'btn', i = 'arrow') =>
  `<a class="${cls}" href="${url}.html">${name} ${icon(i)}</a>`
const ui = require('./navigation.cjs'),
  logo = ui.logo
const data = require('./content.cjs'),
  seo = require('./seo.cjs')
const play = `<a class="btn play" href="${ui.urls.play}" aria-label="Download now on Google Play"><svg viewBox="0 0 24 24" aria-hidden="true" style="stroke:none"><path fill="#43cbff" d="M2 1v22l11-11Z"/><path fill="#48ce75" d="M2 1l14 8-3 3Z"/><path fill="#ff434b" d="M2 23l14-8-3-3Z"/><path fill="#ffca36" d="M13 12l3-3 6 3-6 3Z"/></svg>Download now</a>`
const nav = {
  index: 'Home',
  mistripro: 'Mistripro app',
  projects: 'Projects',
  about: 'About',
  team: 'Team',
  blog: 'Blog',
}
const heading = (tag, h) => `<div class="eyebrow">${tag}</div><h2>${h}</h2>`
const list = (items) =>
  items
    .map(
      ([h, p], i) =>
        `<div class="line"><small>0${i + 1}</small><div><h3>${h}</h3><p>${p}</p></div></div>`,
    )
    .join('')
const trades = [
  'Mason (Raj Mistri)',
  'Mason helper (Beldar)',
  'Construction labour',
  'Shuttering carpenter',
  'Steel fixer / bar bender',
  'Concrete worker',
  'Tile & marble',
  'Plastering worker',
  'Bricklayer',
  'Waterproofing',
  'Electrician',
  'Plumber',
  'Furniture carpenter',
  'Welder',
  'Wall painter',
  'POP & false ceiling',
  'Metal fabricator',
  'AC technician',
  'Cleaning & housekeeping',
  'Loading labour',
  'Gardener (Mali)',
  'Demolition worker',
  'RCC worker',
  'Glass & aluminium',
  'CCTV & security',
  'Earth / soil worker',
]
const services = {
  bolt: 'Electricians',
  tool: 'Plumbers',
  hammer: 'Carpenters',
  paint: 'Painters',
  hat: 'Masons',
  ac: 'AC technicians',
  leaf: 'Gardeners',
}
const stories = require('./articles.cjs')
const flows = [
  [
    [
      'Find the right skill',
      'Search by trade or a familiar Hinglish term. Filter nearby workers by distance, skill and availability.',
    ],
    [
      'Book an inspection',
      'Add your site location and a photo. Pay the ₹99 connection fee via Razorpay or your MistriPro wallet. When a worker accepts, their details appear in My Bookings.',
    ],
    [
      'Agree on a quote',
      'Share the arrival code when the worker reaches the site. Discuss the scope, materials and labour price before approving any work.',
    ],
    [
      'Confirm the finish',
      'Check the work and pay the worker directly. Share the completion code to close the job, download a PDF invoice and leave a rating.',
    ],
  ],
  [
    [
      'Set up your profile',
      'Select your skills and submit your identity details for verification. The worker dashboard opens after approval.',
    ],
    [
      'Choose when to work',
      'Go online to appear in nearby searches. Review incoming job alerts and accept or decline within five minutes.',
    ],
    [
      'Inspect the site',
      'Check the address and site photo in My Jobs. Enter the customer’s arrival code on site and agree on the scope and price together.',
    ],
    [
      'Close the job',
      'Collect your agreed payment directly and enter the completion code. Track milestones in Earnings and use the Worker Academy for training.',
    ],
  ],
]
const faq = data.faq
const world = `<div class="world"><div class="model" tabindex="0" role="slider" aria-label="Rotate the 3D neighbourhood" aria-valuemin="0" aria-valuemax="47" aria-valuenow="0"><img draggable="false" src="assets/town00.webp" class="town" alt="Miniature neighbourhood of shops and homes"><img draggable="false" class="marker" alt="" src="assets/pin.svg"><svg class="routes" viewBox="0 0 600 600" aria-hidden="true"><path d="M110 166Q245 99 203 250M488 159Q583 199 449 296M478 458Q573 393 396 389"/></svg>${['tool', 'bolt', 'paint'].map((k, i) => '<div class="bubble b' + i + '">' + icon(k) + '</div>').join('')}</div><div class="rotate"><button aria-label="Rotate left" data-step="-1">${icon('arrow')}</button>${icon('spin')} Drag to rotate <button aria-label="Rotate right" data-step="1">${icon('arrow')}</button></div></div>`
const shot = (id, alt) => `<img loading="lazy" src="assets/${id}.webp" alt="${alt}">`
const device = (id, alt) => `<div class="device"><div class="glass">${shot(id, alt)}</div></div>`
const reveal = (q, a) => `<details><summary>${q}</summary><p>${a}</p></details>`
const questions = (items, title = 'Common questions') =>
  `<section class="wrap block split questions"><div>${heading('Questions & answers', title)}${link('contact', 'Ask the team', 'plain')}</div><div>${items.map((i) => reveal(...i)).join('')}</div></section>`
const intro = (tag, h, p, k, cta = '') =>
  `<section class="sky"><div class="wrap lead"><div class="copy">${heading(tag, h).replaceAll('h2', 'h1')}<p>${p}</p>${cta}</div><div class="sculpt" aria-hidden="true" data-kind="${k}"><div class="fallback">${icon({ privacy: 'tool', team: 'hat', blog: 'paint', mail: 'mail', about: 'pin' }[k] || 'home')}</div></div></div></section>`
const timeline = `<section id="journey" class="history"><div class="wrap block split"><div class="fix">${heading('The MistriPro timeline', 'How we got<br>started<span>.</span>')}<p>In Surat, finding a mistri often starts with a call to a neighbour. We wanted a way to check who had time for the job.</p><div class="mini">${shot('town39', 'Neighbourhood seen from the other side')}</div></div><div class="events">${[
  [
    'November 2026',
    'Work begins in Surat',
    'Jatin and Vipin began work on MistriPro in November. The idea was simple. Let a customer choose a trade and a worker decide whether to take the visit.',
  ],
  [
    'Surat, Gujarat',
    'Checking skills',
    'Before a worker appears on the platform, we review photographs of previous jobs, experience and references.',
  ],
  [
    'Today',
    'From repairs to contracts',
    'Find one person for a repair or plan a crew in Contractor Mode. For either kind of job, agree on timing and cost directly with the people doing the work.',
  ],
  [
    'Next',
    'Beyond Surat',
    'We plan to expand across India step by step, starting with local demand and worker availability in each area.',
  ],
]
  .map(([d, t, p]) => `<article><small>${d}</small><h3>${t}</h3><p>${p}</p></article>`)
  .join('')}${link('registration', 'View registration details', 'plain')}</div></div></section>`
const extra = require('./ui.cjs')({ icon, heading, trades })
const bento = `<section class="wrap block features" id="product"><div class="row"><div>${heading('Inside MistriPro', 'How to book<br>a mistri<span>.</span>')}</div><p>Choose a trade, check who’s nearby and request a visit. The worker can quote once they’ve seen the job.</p></div>
<div class="bento">
<a class="tile ocean" href="mistripro.html#trades"><small>01 / Find a trade</small><h3>Choose a trade.</h3><p>Try “mason” or “Raj Mistri”.</p>${device('discover', 'MistriPro service search and construction trades')}<b class="corner">${icon('up')}</b></a>
<article class="tile nearby"><div><small>02 / Nearby · Preview</small><h3><a href="mistripro.html#screen1">See who’s available ↗</a></h3><p>Try both views with sample results.</p><div class="switch"><button aria-pressed="true">Radar</button><button aria-pressed="false">List</button></div></div><div class="scope"><img src="assets/pin.svg" alt="Your site"><i></i><i></i><i></i></div><div class="sample" hidden>${[0, 10, 11].map((i) => `<a href="mistripro.html#trades"><img src="assets/trade${i}.webp" alt="">${trades[i]} ↗</a>`).join('')}</div></article>
<a class="tile yellow" href="mistripro.html#cost"><small>03 / Connection</small><strong>₹99</strong><p>Our only fee. Agree on work and materials directly.</p><b class="corner">${icon('up')}</b></a>
<article class="tile lilac"><small>04 / For workers</small><h3>Go online<br>when free.</h3><button type="button" class="toggle" role="switch" aria-checked="true" aria-label="Try the online switch">Online <i></i></button><br><a href="mistripro.html?role=worker#steps">How it works for workers ${icon('up')}</a></article>${extra.lang}${extra.track}</div></section>`
const panels = data.panels
const tour = `<section class="tour" id="tour"><div class="wrap block"><div>${heading('Product walkthrough', 'Inside the app<span>.</span>')}</div><div class="tourbody"><div class="stage"><div class="stack">${panels.map(([id, t], i) => `<div class="frame ${i === 0 ? 'active' : ''}">${device(id, t)}</div>`).join('')}</div><div class="pager">${panels.map(([, t], i) => `<button aria-label="Show ${t}" aria-pressed="${!i}" data-slide="${i}">0${i + 1}</button>`).join('')}</div></div><div class="captions">${panels.map(([id, t, p], i) => `<article id="screen${i}"><small>0${i + 1} / 05 · ${i === 4 ? 'Contractor' : 'Customer'}</small><h3>${t}</h3><p>${p}</p><div class="mobile-shot">${shot(id, t)}</div></article>`).join('')}</div></div></div></section>`
const { founders, hero, pathways, neighbourhood, projects, brand } = require('./sections.cjs')({
  icon,
  heading,
  world,
  shot,
  link,
  list,
  trades,
})
const postCards = `<div class="cards">${stories.map(([slug, tag, h, p, k], i) => `<a href="blog.html#${slug}" data-tag="${tag}"><div class="art articleArt">${shot(['customer', 'plans', 'brick', 'town09', 'worker', 'electric'][i], '')}<i>${icon(k)}</i></div><small>${tag}</small><h3>${h}</h3><p>${p}</p>Read article ${icon('up')}</a>`).join('')}</div>`
const news = `<section class="tint"><div class="wrap block"><div class="row"><div>${heading('From the blog', 'Hiring guides')}</div>${link('blog', 'All articles', 'plain')}</div>${postCards}</div></section>`
const band = (tag, t, p, url, name) =>
  `<section class="band"><canvas aria-hidden="true"></canvas><div class="wrap block">${heading(tag, t)}<p>${p}</p>${link(url, name, 'btn', 'up')}</div></section>`
const directory = `<section class="tint" id="trades"><div class="wrap block">${heading('Trade directory', 'Find the right skill<span>.</span>')}<p>Explore 26 trades across construction, technical services and home projects. Categories and availability vary by location and app version.</p><input id="search" type="search" placeholder="Search trades, e.g. plumber or mali" aria-label="Search trades"><div class="filters">${['All', 'Construction', 'Technical', 'Home & site'].map((k, i) => `<button data-group="${i}" aria-pressed="${!i}">${k}</button>`).join('')}</div><div class="trades">${trades.map((t, i) => `<div data-cat="${[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 2, 3, 1, 2, 2, 3, 3, 3, 1, 1, 2, 2, 1][i]}"><img loading="lazy" src="assets/trade${i}.webp" width="76" height="76" alt=""><a href="contact.html?topic=Project%20enquiry&skill=${encodeURIComponent(t)}#write">${t} ↗</a></div>`).join('')}</div><p id="empty" hidden>No matching trade. Try a shorter term or select All.</p></div></section>`
const cost = `<section class="wrap block split" id="cost"><div>${heading('Our only fee', '₹99 to connect<span>.</span>')}<p>For a quick repair or a contract, MistriPro charges only for the introduction. We take no commission on the work.</p>${play}</div><div>${list(
  [
    [
      'Choose a skill',
      'Check who is available in your area and review the connection before confirming in the app.',
    ],
    [
      'Agree directly',
      'Discuss labour, materials, timing and cleanup with the worker. Ask for a written scope for contract work.',
    ],
    [
      'Pay the worker',
      'Pay the agreed amount directly according to your agreement. Keep a record of completed work and payments.',
    ],
  ],
)}</div></section>`
const planner = `<section class="wrap block split planner" id="crew"><div><div class="sculpt" data-kind="tools" aria-hidden="true"><div class="fallback">${icon('hat')}</div></div></div><div>${heading('Plan a crew', 'Who’s on site?')}<p>Build a sample crew for your next shift. Choose the trades and number of people, then copy your plan to share with a contractor.</p>
<div id="crewList">${['Masons', 'Helpers', 'Carpenters', 'Steel fixers', 'Painters', 'Electricians', 'Plumbers'].map((t, i) => `<div class="counter" data-trade="${t}"><strong>${t}</strong><button aria-label="Decrease ${t}" data-change="-1" ${i > 1 ? 'disabled' : ''}>−</button><output>${[1, 2][i] || 0}</output><button aria-label="Increase ${t}" data-change="1">+</button></div>`).join('')}</div>
<label>Time needed<select id="shift"><option>One full day</option><option>Half day</option><option>Hourly</option><option>Multiple days</option></select></label>
<div class="row"><strong id="headcount" aria-live="polite">3 workers</strong><button class="btn" id="planCopy">Copy crew plan</button></div><output id="planStatus" aria-live="polite"></output></div></section>`
const local = require('./local.cjs')({ heading, list, questions, faq })
const pages = { customer: ui.access('customer'), worker: ui.access('worker'), links: ui.directory }
pages.projects = projects
pages.brand = brand
pages.index =
  hero.replace('<!--finder-->', extra.finder) +
  extra.marquee +
  pathways +
  neighbourhood +
  local.rail +
  bento +
  ui.pair +
  tour +
  `${band('Our approach', 'What does<br>₹99 cover?', 'It covers the introduction. Once the worker sees the job, you can agree on labour, materials and payment together.', 'mistripro', 'See how booking works')}${timeline}${founders}${extra.reviews}${news}${questions(faq)}`
pages.mistripro = `<section class="sky"><div class="wrap split block intro"><div><div class="eyebrow">MistriPro · Surat</div><h1>Mistri<span>Pro</span></h1><p>Connect with a skilled worker for ₹99, for a small job or a contract. Agree on the work price directly. Find jobs or hire through one Android app.</p><div class="actions">${play}<a href="#tour" class="plain">Tour the app ↓</a></div></div><div class="duo">${device('fee', 'Connection fee in MistriPro')}${device('discover', 'Trade picker')}</div></div></section>${tour}
<section class="wrap block split" id="steps"><div>${heading('How it works', 'From request<br>to site visit.')}<div class="tabs"><button aria-pressed="true">I’m hiring</button><button aria-pressed="false">I’m a worker</button></div></div><div id="flow" aria-live="polite"><div>${list(flows[0])}</div><div hidden>${list(flows[1])}</div></div></section>${directory}${local.rail}${planner}${cost}${band('Crew planning', 'Planning a crew?', 'Select the skills, headcount and shift length for a site. Plan by the hour, half day, full day or across multiple days.', 'blog', 'Read the guides')}${questions(faq)}`
pages.about =
  intro(
    'About MistriPro',
    'Why we started <span>MistriPro</span>',
    'Jatin Jain and Vipin Jain started work on MistriPro in Surat in November 2026. They wanted residents and contractors to be able to find a local worker without a personal referral.',
    'about',
    '<a class="btn" href="#journey">Our timeline ↓</a>',
  ) +
  `<section class="wrap split block"><div>${heading('Finding a plumber', 'Who’s free today?')}<p>A tap is leaking in one house. A plumber nearby has an open afternoon. Without a shared contact, the two might never meet.</p><p>With MistriPro, the resident can request a visit and the plumber can check the location before accepting. They decide on the repair and the price together.</p></div><div class="mapArt">${shot('town03', 'A miniature street with shops and homes')}<img src="assets/pin.svg" alt=""></div></section>${timeline}${band('Language & access', 'Mistri. Mason. राज मिस्त्री.', 'People use different words for the same skill. MistriPro supports English, Hindi, Gujarati and Marathi, along with familiar Hinglish search terms.', 'mistripro', 'See our product')}${founders}` +
  `<section class="tint"><div class="wrap split block"><div>${heading('In practice', 'One street, two jobs.')}<p>At a flat in Surat, a door scrapes against a new floor. At the building next door, a contractor needs formwork for a slab. Both ask for a carpenter. Each needs a different skill.</p></div><div>${list(
    [
      [
        'At home',
        'Choose furniture carpentry and describe where the door catches. Mention the floor material so the carpenter can plan the visit.',
      ],
      [
        'On site',
        'Choose shuttering carpentry. Share the site stage, crew size and planned pour date with the contractor.',
      ],
      [
        'For both',
        'The worker can ask questions before agreeing. The customer knows who will do the job and who will supply the materials.',
      ],
    ],
  )}</div></div></section>` +
  cost +
  questions(faq.slice(0, 6))
pages.team =
  intro(
    'Team MistriPro',
    'Meet <span>Jatin</span> and <span>Vipin</span>',
    'Jatin works with tradespeople joining MistriPro. Vipin studies how customers choose a worker and how contractors put a crew together.',
    'team',
    '<a class="btn" href="#founders">Meet the team ↓</a>',
  ) +
  founders +
  `<section class="tint"><div class="wrap split block"><div>${heading('Product principles', 'What guides our decisions')}</div><div>${list(
    [
      [
        'Finding a match',
        'A customer can start with a skill and a location. A worker can go online when there is time for another visit.',
      ],
      [
        'Quoting on site',
        'A photograph can describe a problem. The person on site should decide what it takes to fix it and what to charge.',
      ],
      [
        'Closing a booking',
        'An arrival check confirms the visit. A separate code confirms completion. A declined quote has its own closing step.',
      ],
    ],
  )}</div></div></section>` +
  `<section class="wrap block split"><div>${heading('Talk to the team', 'What’s happening on your site?')}<p>Good feedback describes one task and the point where it became difficult. A specific example helps the team decide what to change.</p></div><div>${list(
    [
      [
        'Worker onboarding · Jatin',
        'If your trade is missing or you need help setting up a profile, tell Jatin what you call your skill locally and which jobs you usually accept. <a class="plain" href="contact.html?to=Jatin#write">Contact Jatin ↗</a>',
      ],
      [
        'Product research · Vipin',
        'If you struggled to compare profiles or plan a crew, tell Vipin which screen you used, what you expected and what happened. Leave out codes and private addresses. <a class="plain" href="contact.html?to=Vipin#write">Contact Vipin ↗</a>',
      ],
      [
        'Partnerships',
        'For a training centre, contractor network or local association, describe your area, member trades and the kind of introduction you have in mind.',
      ],
    ],
  )}</div></section>` +
  pathways +
  band(
    'Work with us',
    'Know your local trades?',
    'If you organise a crew, run a training programme or hire skilled workers regularly, we’d like to hear what makes a good introduction.',
    'contact',
    'Start a conversation',
  )
pages.blog =
  intro(
    'MistriPro blog',
    'Hiring <span>guides</span>',
    'Practical guides for planning a repair, hiring a crew and understanding MistriPro.',
    'blog',
    '<a href="#guides" class="btn">Browse guides ↓</a>',
  ) +
  `<section id="guides" class="wrap block"><div class="filters">${['All', ...stories.map((s) => s[1])].map((t, i) => `<button data-filter="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div>${postCards}</section><div class="tint">${stories.map(([id, tag, t, p, k, parts], i) => `<article id="${id}" class="story wrap split block"><div class="fix"><small>${tag} / 0${i + 1}</small><h2>${t}</h2><p>${p}</p><a href="#guides" class="plain">↑ All guides</a></div><div>${parts.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')}<a class="plain" href="#${stories[(i + 1) % stories.length][0]}">Next guide ${icon('arrow')}</a></div></article>`).join('')}</div>`
const records = require('./policies.cjs')({
  pages,
  heading,
  icon,
  intro,
  link,
  list,
  questions,
  data,
  logo,
})
pages.contact =
  intro(
    'Contact MistriPro',
    'How can we <span>help?</span>',
    'Ask about a booking, registering as a worker or finding a crew. Choose a topic below so your message reaches the right person.',
    'mail',
    '<a href="#write" class="btn">Write to us ↓</a>',
  ) +
  `<section class="wrap block split" id="write"><div>${heading('Contact support', 'Send a message')}<p>For availability, mention your city and trade. For a partnership, tell us about your team and where you operate.</p><a class="plain" href="mailto:support@mistriproind.com">${icon('mail')} support@mistriproind.com</a><a class="plain" href="mailto:jatin@mistriproind.com">${icon('mail')} jatin@mistriproind.com</a><a class="plain" href="mailto:vipin@mistriproind.com">${icon('mail')} vipin@mistriproind.com</a><p>Keep booking codes, identity documents and financial details out of your message.</p></div><form method="post" action="/api/contact" id="help"><input hidden tabindex="-1" name="website" autocomplete="off"><label>Your name<input name="name" autocomplete="name" required maxlength="80"></label><label>Email address<input name="email" autocomplete="email" type="email" required maxlength="160"></label><label>Topic<select name="topic">${['MistriPro enquiry', 'App access', 'Booking support', 'Project enquiry', 'Contractor enquiry', 'Worker registration', 'Appointment', 'Partnership', 'Feedback', 'Jatin Jain', 'Vipin Jain', 'Privacy', 'Copyright', 'Registration', 'General enquiry'].map((t) => '<option>' + t + '</option>').join('')}</select></label><div id="requestFields"></div><label>Message<textarea name="message" rows="5" required maxlength="1200"></textarea></label><button class="btn">Send message ${icon('up')}</button><p>Your message goes directly to support. See our <a href="privacy.html">Privacy policy</a></p></form></section><section class="tint"><div class="wrap block split"><div>${heading('Support guide', 'What to include')}<p>Give us enough detail to understand the issue without sharing private account information. For current worker availability, check Find in the app.</p>${play}</div><div>${list(
    [
      [
        'Booking or payment',
        'Choose Booking support. Include your booking reference, the approximate time and the status you see. Leave out OTPs, bank details and card numbers.',
      ],
      [
        'Worker registration',
        'Tell us your trade, area and where you got stuck. Use the app for any identity checks. Never attach Aadhaar to an enquiry.',
      ],
      [
        'A crew for a contract',
        'Choose Contractor enquiry. Mention your locality, trades, crew size and preferred start date. You agree on the price directly with the workers.',
      ],
      [
        'Privacy and account requests',
        'Choose Privacy and use the email connected with your enquiry. Tell us which details you would like to access, correct or remove.',
      ],
    ],
  )}</div></div></section>${questions(faq, 'Before you write')}`
const names = {
  worker: 'Worker login',
  customer: 'Customer login',
  links: 'All links',
  brand: 'Brand guide',
  ...nav,
  ...records,
  contact: 'Contact us',
  mistripro: 'Mistripro app',
}
pages.blog += local.rail
Object.assign(pages, local.pages)
Object.assign(names, local.names)
for (const [page, body] of Object.entries(pages)) {
  const links = (items) =>
    Object.entries(items)
      .map(
        ([key, t]) => `<a href="${key}.html" ${page === key ? 'aria-current="page"' : ''}>${t}</a>`,
      )
      .join('')
  const html = `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">${seo(page, names[page], pages)}
<meta name="theme-color" content="#ffffff">
<link rel="preload" href="assets/PublicSans.woff2" as="font" type="font/woff2" crossorigin><link rel="icon" href="assets/favicon.png"><link rel="stylesheet" href="base.css"><link rel="stylesheet" href="layouts.css"><link rel="stylesheet" href="font.css"><link rel="stylesheet" href="brand.css"><link rel="stylesheet" href="motion.css"><link rel="apple-touch-icon" href="assets/apple.png"><link rel="stylesheet" href="components.css"><link rel="stylesheet" href="responsive.css"><link rel="stylesheet" href="ui.css"><noscript><style>.bend:before,.bend:after,.photo:before,.photo:after,.splash,#menu,.pager{display:none!important}footer .word{translate:none!important}.mobile-shot{display:grid}.stage{display:none}.tourbody{display:block}</style></noscript></head>
<body data-page="${page}" id="top"><a class="skip" href="#main">Skip to content</a>
${ui.splash.replace('<div><b', '<div><div class="kit">' + ['hat', 'tool', 'hammer', 'paint', 'bolt'].map(icon).join('') + '</div><b')}<header><div class="wrap bar">${logo}<nav id="nav">${links(nav)}</nav>${link('contact', 'Contact us', 'btn dark', 'up')}<button id="menu" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><i></i><i></i><i></i></button></div>${ui.drawer(links(nav))}<div id="progress"></div></header>
<div id="veil" hidden></div><main id="main">${body}</main>
<footer><div class="wrap"><div class="end"><div>${logo}<p>Local trades and construction crews in Surat.</p><p>MistriPro Pvt Ltd · Proposed company name<br>Incorporation pending · Surat, Gujarat</p></div>${page === 'contact' ? play : link('contact', 'Get in touch', 'btn', 'up')}</div>
<div class="footgrid"><div><small>Explore</small>${links({ ...nav, contact: 'Contact us' })}</div><div><small>Information</small>${links(records)}<a href="brand.html">Brand guide</a><button class="settings">Cookie settings</button></div><div><small>Get in touch</small><a href="customer.html">As a customer</a><a href="worker.html">As a worker</a><a href="links.html">All MistriPro links ↗</a><a href="${ui.urls.play}">Google Play ↗</a><a href="mailto:support@mistriproind.com">Email support ↗</a><a href="about.html#journey">Our timeline ↗</a></div></div>
<div class="footerType" aria-hidden="true">${ui.word}</div><div class="closing">© 2026 MistriPro <a href="#top">Back to top ↑</a></div></div></footer><aside class="cookies" aria-label="Cookie choices" hidden><strong>Cookie preferences</strong><p>We save your choice. Allow preferences to remember your trade filter. <a href="privacy.html">Privacy policy</a></p><button>Necessary only</button><button>Accept cookies</button></aside>
<script src="forms.js" defer></script><script src="site.js"></script><script src="motion.js"></script><script src="market.js"></script><script defer src="performance.js"></script><script defer src="ui.js"></script>${extra.dock}</body></html>`
  fs.writeFileSync(
    page + '.html',
    require('./images.cjs')(html).replace(
      /<(section|article|footer|aside|header|main|details)/g,
      '\n<$1',
    ),
  )
}
