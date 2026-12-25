const urls = require('./links.json')
const word = '<b class="word">mistri<span>pro</span></b>'
const logo = '<a href="index.html" class="logo" aria-label="MistriPro home">' + word + '</a>'
const roleCards = ['customer', 'worker']
  .map(
    (r) =>
      `<a class="choice" href="${r}.html"><img src="assets/${r}.webp" alt=""><strong>As a ${r} ↗</strong></a>`,
  )
  .join('')
const drawer = (links) =>
  `<div id="drawer" inert aria-hidden="true"><div class="wrap drop"><div class="jumpLinks">${links}<a href="contact.html">Contact us</a><a href="links.html">All links ↗</a><a class="menuDownload" href="${urls.play}">Get it on Google Play ↗</a></div>${roleCards}</div></div>`
const splash = `<div class="splash" aria-hidden="true"><div>${word}<svg viewBox="0 0 240 36"><path pathLength="1" d="M7 24Q78 2 227 8L54 28Q103 18 190 22"/></svg><svg class="mallet" viewBox="0 0 60 60"><path d="M12 53 7 48 34 21l6 6ZM28 15l9-9 10 2 9 9-5 5-6-3-9 9z"/></svg></div></div>`
const access = (role) => {
  const worker = role === 'worker',
    other = worker ? 'customer' : 'worker'
  return `<section class="wrap entry"><div class="bend"><img src="assets/${role}.webp" alt="${worker ? 'Carpenter measuring a door frame' : 'Homeowner inspecting a new tap with a plumber'}"></div><div><div class="eyebrow">${role} login</div><h1>${worker ? 'Find work' : 'Find skilled help'}<span>.</span></h1><p>${worker ? 'Show your skills and choose jobs around Surat.' : 'Compare nearby workers and arrange a site visit.'}</p><form class="handoff" action="${urls.play}" method="get" autocomplete="off"><input type="hidden" name="id" value="${new URL(urls.play).searchParams.get('id')}"><label for="identity">Email or mobile number</label><input id="identity" type="text" inputmode="text" maxlength="128" required pattern=".*\\S.*" placeholder="Email or +91 mobile number" aria-describedby="notice"><button class="btn" type="submit">Next →</button><p id="notice">You’ll sign in through the app. This page clears your entry when you tap Next. Never enter an Aadhaar number, password or OTP here.</p></form><a href="${other}.html" class="plain">Continue as a ${other} →</a></div></section>`
}
const directory = `<section class="wrap block projecthead"><div class="eyebrow">Quick access</div><h1>MistriPro <span>links.</span></h1><p>Choose how you use MistriPro, explore the app or reach the Surat team.</p><div class="quick">${roleCards}</div><div class="linkgrid">${Object.entries(
  {
    'Google Play': urls.play,
    'App website': 'mistripro.html',
    'App policies': 'privacy.html',
    'Tour the app': 'mistripro.html#tour',
    'All trades': 'mistripro.html#trades',
    'Plan a crew': 'mistripro.html#crew',
    'Connection fee': 'mistripro.html#cost',
    Projects: 'projects.html',
    'Request a meeting': 'contact.html?topic=Appointment#write',
    Partnerships: 'contact.html?topic=Partnership#write',
    'Email us': 'mailto:support@mistriproind.com',
    'Brand assets': 'brand.html',
    ...urls.social,
  },
)
  .map(([name, url]) => `<a href="${url}">${name} ↗</a>`)
  .join('')}</div></section>`
const pair = `<section class="wrap block craft"><div>${roleCards}</div><div><div class="eyebrow">MistriPro for Android</div><h2>Hiring or <span>looking for work?</span></h2><p>Use the same app to arrange a visit or take jobs near home.</p><a class="plain" href="links.html">Explore all links ↗</a></div></section>`
module.exports = { word, logo, drawer, splash, access, directory, pair, urls }
