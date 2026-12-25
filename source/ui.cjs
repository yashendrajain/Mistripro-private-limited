// Interactive sections. Behaviour lives in ui.js, styling in ui.css.
module.exports = ({ icon, heading, trades }) => {
  const guides = require('./guides.cjs')
  const request = (g) =>
    `contact.html?topic=Project%20enquiry&skill=${encodeURIComponent(g.trade)}&crew=${encodeURIComponent(g.sample)}#write`
  const finder = `<div class="finder"><div class="finderTabs" role="group" aria-label="Example job requests">${guides
    .map(
      (g, i) =>
        `<button type="button" aria-pressed="${!i}" data-line="${g.sample}" data-href="${request(g)}">${g.name}</button>`,
    )
    .join('')}</div><div class="finderBody"><b aria-hidden="true">›</b><span class="finderLine">${guides[0].sample}</span></div><div class="finderFoot"><small>Example request</small><button type="button" class="finderCopy">Copy</button><a class="finderSend" href="${request(guides[0])}">Use this ${icon('arrow')}</a></div><output class="sr" aria-live="polite"></output></div>`

  const chip = (t, i, copy) =>
    `<a href="contact.html?topic=Project%20enquiry&skill=${encodeURIComponent(t)}#write"${copy ? ' tabindex="-1"' : ''}><img loading="lazy" src="assets/trade${i}.webp" width="44" height="44" alt="">${t}</a>`
  const row = (from, to, cls) => {
    const set = (copy) =>
      `<div class="set"${copy ? ' aria-hidden="true"' : ''}>${trades
        .slice(from, to)
        .map((t, i) => chip(t, i + from, copy))
        .join('')}</div>`
    return `<div class="lane ${cls}"><div class="track">${set()}${set(true)}</div></div>`
  }
  const marquee = `<section class="marquee" aria-label="All 26 trades">${row(0, 13, 'a')}${row(13, 26, 'b')}<button type="button" class="pause" aria-pressed="false">Pause motion</button></section>`

  const words = [
    ['Mason', 'English'],
    ['Raj Mistri', 'Hinglish'],
    ['राज मिस्त्री', 'हिन्दी'],
  ]
  const lang = `<article class="tile lang"><small>05 / Your words</small><h3 class="wordSwap" aria-live="off">${words[0][0]}</h3><div class="pills" role="group" aria-label="Search language">${words
    .map(
      ([w, l], i) =>
        `<button type="button" aria-pressed="${!i}" data-word="${w}">${l}</button>`,
    )
    .join('')}</div></article>`
  const steps = [
    ['Request', 'Choose a trade and pay the ₹99 connection fee in the app.'],
    ['Arrive', 'Share your arrival code when the worker reaches the site.'],
    ['Agree', 'Settle labour, materials and price before work starts.'],
    ['Finish', 'Check the work, pay the worker and share the completion code.'],
  ]
  const track = `<article class="tile track4"><small>06 / Your booking</small><div class="rail" role="group" aria-label="Booking steps">${steps
    .map(
      ([h, p], i) =>
        `<button type="button" aria-pressed="${!i}" data-text="${p}"><i>${i + 1}</i>${h}</button>`,
    )
    .join('')}</div><p class="railText">${steps[0][1]}</p></article>`

  const reviews = `<section class="wrap block reviews" id="reviews"><div class="reviewHead"><div>${heading('Google reviews', 'What Surat says<span>.</span>')}</div><div class="score" hidden><strong></strong><div><span class="stars"></span><small></small></div></div></div><div class="reviewGrid" hidden></div><div class="reviewEmpty"><div class="stars ghost" aria-hidden="true">★★★★★</div><h3>We’re new in Surat.</h3><p>Reviews customers post on Google will appear here. Booked through MistriPro? Tell us how it went.</p><div class="actions"><a class="btn writeReview" href="${require('./links.json').play}" hidden target="_blank" rel="noopener">Review us on Google ${icon('up')}</a><a class="plain" href="contact.html?topic=Feedback#write">Send feedback ${icon('up')}</a></div></div><p class="attrib" hidden><span translate="no">Google Maps</span> · Sorted by relevance · <a href="${require('./links.json').play}" target="_blank" rel="noopener">See all reviews</a></p></section>`

  const dock = `<nav class="qbar" aria-label="Quick actions"><a href="mistripro.html#trades">${icon('tool')}Trades</a><a href="mistripro.html#crew">${icon('hat')}Crew</a><a href="contact.html#write">${icon('mail')}Contact</a><a class="get" href="${require('./links.json').play}">${icon('arrow')}Get app</a></nav>`
  return { finder, marquee, lang, track, reviews, dock }
}
