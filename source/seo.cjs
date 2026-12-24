const fs=require('fs')
const base='https://www.mistriproind.com/'
const url=p=>base+(p==='index'?'':p)
const desc={
 index:'Find local masons, plumbers, electricians and more in Surat. MistriPro connects you with skilled workers for ₹99 for repairs and contract work.',
 mistripro:'Download MistriPro for Android. Explore 26 trades, check worker availability, plan a crew and see how the ₹99 connection fee works.',
 projects:'Plan construction and home repair work in Surat. Browse example projects by trade and share your crew requirements.',
 team:'Meet MistriPro co-founders Jatin Jain and Vipin Jain and contact the team about worker registration, product feedback and partnerships.',
 about:'Discover why MistriPro started in Surat and how our local worker marketplace connects households, tradespeople and contractors.',
 contact:'Contact MistriPro for help with a booking, worker registration, crew planning, account privacy or a local partnership.',
 blog:'Practical guides to hiring skilled workers, preparing a job brief, organising materials and checking completed work.',
 privacy:'Understand cookie controls, app permissions, identity verification and how to request changes to your MistriPro enquiry data.',
 terms:'Read the MistriPro terms for worker connections, fees, cancellations, project agreements and responsible account use.',
 copyright:'How to share MistriPro content, request permission for brand materials and report a copyright issue.',
 registration:'Review MistriPro enterprise records and find the official route for verifying Udyam registration details.',
 brand:'Explore the MistriPro wordmark, colour palette, typography and visual identity.',
 links:'Quick access to the MistriPro app, worker and customer pages, trade directory and support.',
 customer:'Continue to MistriPro on Android to find nearby workers, request a visit and manage your bookings.',
 worker:'Continue to the Android app to create your MistriPro worker profile, set availability and review local jobs.'}
module.exports=(page,label,pages)=>{
 if(page==='index'){
 fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
 fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).map(k=>'<url><loc>'+url(k)+'</loc></url>').join('')+'</urlset>')
 }
 const title=({index:'Find skilled workers in Surat',mistripro:'Download the MistriPro app for Android',projects:'Construction and repair projects in Surat',blog:'Hiring and construction guides'}[page]||label)+' | MistriPro'
 const image=base+'assets/share.jpg'
 const org={'@type':'Organization','@id':base+'#org',name:'MistriPro',url:base,logo:base+'assets/favicon.webp',areaServed:'Surat, Gujarat'}
 const graph=[org,{'@type':page==='about'?'AboutPage':page==='contact'?'ContactPage':page==='blog'?'Blog':'WebPage',url:url(page),name:title,description:desc[page],publisher:{'@id':org['@id']}}]
 if(page==='mistripro')graph.push({'@type':'MobileApplication',name:'MistriPro',operatingSystem:'Android',applicationCategory:'BusinessApplication',downloadUrl:require('./links.json').play})
 return `<title>${title}</title><meta name="description" content="${desc[page]}"><link rel="canonical" href="${url(page)}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc[page]}"><meta property="og:url" content="${url(page)}"><meta property="og:type" content="website"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`
}
