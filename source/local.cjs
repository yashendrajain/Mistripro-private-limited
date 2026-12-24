module.exports=({pages,names,heading,list,questions,faq})=>{
 const guides=require('./guides.cjs')
 const rail=`<section class="wrap block localGuides">${heading('Hiring in Surat','Who do you need?')}<div>${guides.map(g=>`<a href="${g.slug}.html"><img loading="lazy" src="assets/${g.pic}.webp" alt=""><strong>${g.name} in Surat ↗</strong></a>`).join('')}</div></section>`
 pages.index=pages.index.replace('<section class="wrap block features"',rail+'<section class="wrap block features"')
 pages.mistripro=pages.mistripro.replace('<section class="wrap block split planner"',rail+'<section class="wrap block split planner"')
 pages.blog+=rail
 for(const g of guides){
  names[g.slug]=g.title
  pages[g.slug]=`<section class="wrap serviceHero"><div><nav aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="mistripro.html#trades">Trades</a> / ${g.name}</nav><h1>${g.title}</h1><p>${g.intro}</p><a class="btn" href="customer.html">Find a ${g.name.toLowerCase()} ↗</a></div><img src="assets/${g.pic}.webp" alt="${g.alt}" fetchpriority="high"></section>
  <section class="tint"><div class="wrap block split"><div>${heading('Hiring guide','Before the visit')}<p>Open Find in MistriPro and search for <strong>${g.trade}</strong>. Set your work location to check who is available.</p><a class="plain" href="mistripro.html#screen1">Explore the app →</a></div><div>${list(g.steps)}</div></div></section>
  <section class="wrap block split"><div>${heading('Example request','What to tell the worker')}<p>“${g.sample}”</p><a class="plain" href="blog.html#${g.guide}">${g.related} →</a></div><div class="feeBox"><small>Repairs and contracts</small><h2>₹99 to connect</h2><p>MistriPro charges only for the connection. Agree on the work price and materials directly with the worker.</p><a class="btn" href="contact.html?topic=Project%20enquiry&skill=${encodeURIComponent(g.trade)}#write">Ask about this trade ↗</a></div></section>${questions([faq[3],faq[4],faq[6]])}${rail}`
 }
}
