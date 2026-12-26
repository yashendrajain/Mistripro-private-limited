module.exports = ({ icon, heading, world, shot, link, list, trades }) => {
  const button = (type, title, cls = 'btn') =>
    `<a class="${cls}" href="contact.html?topic=${encodeURIComponent(type)}#write">${title} ${icon('up')}</a>`
  const hero = `<section class="sky"><div class="wrap hero"><div class="copy"><div class="eyebrow">MistriPro · Gujarat</div><h1>Find skilled workers<br><span>in Surat.</span></h1><p>Need a plumber for a leak or a mason for a new wall? Pay ₹99 to connect. You and the worker agree on the price of the job.</p><div class="actions"><a class="btn" href="customer.html">As a customer ${icon('arrow')}</a><a class="plain" href="worker.html">As a worker ${icon('up')}</a></div><!--finder--></div><div class="campaign"><img src="assets/people.webp" alt="A homeowner, site supervisor and mason" fetchpriority="high"><a href="projects.html#business">${icon('home')} Business ↗</a><a href="worker.html">${icon('hat')} Workers ↗</a><a href="projects.html#contractor">${icon('hammer')} Contractors ↗</a></div></div></section>`
  const roles = [
    [
      'business',
      'plans',
      'Businesses',
      'Staff a project',
      'Describe the work, site and timeline. Connect with available workers, then discuss the scope and quote directly.',
      'Project enquiry',
      'Find workers',
    ],
    [
      'contractor',
      'brick',
      'Contractors',
      'Put a crew together',
      'Choose the mix of trades and shifts you need. Build a crew plan, then share it with our Surat team to check availability.',
      'Contractor enquiry',
      'Talk to our team',
    ],
    [
      'worker',
      'electric',
      'Skilled workers',
      'Find your next job',
      'Tell us your trade, area and experience. We review past work photos, experience and references before listing workers. You decide which jobs to take.',
      'Worker registration',
      'Join as a worker',
    ],
  ]
  const pathways = `<section class="wrap block paths">${heading('Customers and workers', 'What brings you here<span>?</span>')}<div class="rolegrid">${roles.map(([id, pic, t, h, p, type, name]) => `<article id="${id}"><div class="photo">${shot(pic, h)}</div><div><small>${t}</small><h3>${h}</h3><p>${p}</p>${button(type, name, 'plain')}</div></article>`).join('')}</div></section>`
  const neighbourhood = `<section class="tint"><div class="wrap split block district"><div>${heading('Interactive neighbourhood', 'Search near <span>your site.</span>')}<p>Choose the area where the work needs to happen. If you’re arranging a repair for a parent across town, use their locality.</p><p>Browse 26 categories, check nearby availability and book directly in the app.</p>${link('mistripro', 'Explore the app')}</div>${world}</div></section>`
  const founders = `<section class="wrap block" id="founders">${heading('Leadership', 'Meet the team<span>.</span>')}<div class="founders">${['Jatin', 'Vipin'].map((name, i) => `<article><div class="art portrait ${i ? 'vipin' : 'jatin'}">${i ? shot('vipin', 'Vipin Jain in a dark suit and tie') : shot('jatin', 'Jatin Jain')}</div><div class="row"><div><h2>${name} Jain</h2><small>${i ? 'Co-founder' : 'Founder'} · MistriPro</small></div><a href="mailto:${name.toLowerCase()}@mistriproind.com" aria-label="Email ${name} Jain" class="circle">${icon('mail')}</a></div><p>${i ? 'Vipin is a final-year B.Tech Civil Engineering student at Rajasthan Technical University, Kota. He leads internal research and helps shape how MistriPro serves customers and workers.' : 'Jatin is a first-year B.Tech Civil Engineering student at SVNIT Surat. He brings skilled workers onto the platform, manages funding discussions and oversees app administration.'}</p><p><a href="mailto:${name.toLowerCase()}@mistriproind.com">${name.toLowerCase()}@mistriproind.com</a></p></article>`).join('')}</div><div class="sponsor-wrap" id="sponsor"><div class="eyebrow">Funding sponsor</div><article class="sponsor-card"><div class="art portrait sponsor">${shot('sponsor', 'Representative of Control Panel Systems Pvt Ltd, Alwar')}</div><div class="sponsor-body"><small>Funding Sponsor · MistriPro</small><h3>Control Panel Systems Pvt Ltd</h3><p class="sponsor-loc">Alwar, Rajasthan</p><p>Backing MistriPro’s mission to connect skilled local workers with households, businesses and contractors across India.</p><div class="sponsor-foot"><a class="plain" href="contact.html?topic=Partnership#write">Partner with MistriPro ${icon('up')}</a></div></div></article></div></section>`
  const briefs = require('./briefs.json')
  if (briefs.length !== trades.length) throw Error('Missing trade brief')
  const projects = `<section class="wrap block projecthead"><div class="eyebrow">Projects · Surat</div><h1>Find a crew <span>in Surat</span></h1><p>For a home repair, installation or construction project, send us your requirements. We help you connect with workers. Agree on scope and price directly.</p><div class="actions">${button('Project enquiry', 'Post a job')}<a class="plain" href="mistripro.html#crew">Plan a crew →</a></div></section>${pathways}<section class="tint"><div class="wrap block split"><div>${heading('Job examples', 'Browse by trade<span>.</span>')}<p>These examples show what to include in a job request. For current openings, check the project board.</p><label>Filter by skill<select id="skill"><option value="">All trades</option>${trades.map((t) => '<option>' + t + '</option>').join('')}</select></label></div><div id="examples" aria-live="polite">${trades.map((t, i) => `<article data-skill="${t}" ${i > 2 ? 'hidden' : ''}><small>Example · Surat</small><h3>${t}</h3><p>${briefs[i]}</p><a class="plain" href="contact.html?topic=Worker%20registration&skill=${encodeURIComponent(t)}#write">Ask about similar jobs ↗</a></article>`).join('')}<button class="plain" id="more">Show all 26 trades ↓</button></div></div></section><section class="wrap block"><h2>Work with MistriPro</h2><div class="actions">${button('Appointment', 'Request a meeting')}${button('Partnership', 'Discuss a partnership', 'plain')}</div></section>`
  const brand = `<section class="wrap block projecthead"><div class="eyebrow">MistriPro · Brand guide</div><h1>Our visual <span>identity.</span></h1><p>Bringing trusted home services closer.</p><div class="brandmark">${require('./navigation.cjs').word}</div><a class="plain" href="assets/logo.webp" download>Download the original logo ↓</a><h2>Colour palette</h2><div class="rolegrid">${[
    ['Pro red', '#DB0001'],
    ['Black', '#000000'],
    ['Warm cream', '#F9E7CB'],
  ]
    .map(
      ([name, c]) =>
        `<button class="swatch" data-color="${c}"><i style="background:${c}"></i>${name} · ${c} ⧉</button>`,
    )
    .join(
      '',
    )}</div><output id="copied" aria-live="polite">Select a swatch to copy its hex value.</output><p>For print, compare Pro red with <a href="https://www.pantone.com/color-finder/485-c">Pantone 485 C ↗</a> on a physical swatch. This is a suggested starting point, not a certified match.</p><h2>Public Sans</h2><p>Our website uses a locally embedded variable font. The live wordmark uses bold lowercase text. The original artwork is available above.</p>${[400, 550, 750].map((w) => `<div class="specimen" style="font-weight:${w}"><small>${w}</small> Skilled hands in Surat.</div>`).join('')}<a class="plain" href="assets/PublicSans.woff2" download>Download website font ↓</a> · <a href="OFL.txt">Font licence</a></section>`
  return { hero, pathways, neighbourhood, founders, projects, brand }
}
