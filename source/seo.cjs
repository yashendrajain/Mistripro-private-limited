const fs = require('fs')
const base = 'https://www.mistriproind.com/'
const url = (p) => base + (p === 'index' ? '' : p)
const guides = require('./guides.cjs')
const desc = {
  ...Object.fromEntries(guides.map((g) => [g.slug, g.description])),
  index:
    'Book plumbers, electricians, masons and carpenters in Surat. ₹99 connection fee on MistriPro.',
  mistripro:
    'Download MistriPro for Android. Explore 26 trades, check worker availability, plan a crew and see how the ₹99 connection fee works.',
  projects:
    'Plan construction and home repair work in Surat. Browse example projects by trade and share your crew requirements.',
  team: 'Meet MistriPro founder Jatin Jain and co-founder Vipin Jain and contact the team about worker registration, product feedback and partnerships.',
  about:
    'Discover why MistriPro started in Surat and how our local worker marketplace connects households, tradespeople and contractors.',
  contact:
    'Contact MistriPro for help with a booking, worker registration, crew planning, account privacy or a local partnership.',
  blog: 'Practical guides to hiring skilled workers, preparing a job brief, organising materials and checking completed work.',
  privacy:
    'Understand cookie controls, app permissions, identity verification and how to request changes to your MistriPro enquiry data.',
  terms:
    'Read the MistriPro terms for worker connections, fees, cancellations, project agreements and responsible account use.',
  copyright:
    'How to share MistriPro content, request permission for brand materials and report a copyright issue.',
  registration:
    'Review MistriPro enterprise records and find the official route for verifying Udyam registration details.',
  brand: 'Explore the MistriPro wordmark, colour palette, typography and visual identity.',
  links:
    'Quick access to the MistriPro app, worker and customer pages, trade directory and support.',
  customer:
    'Continue to MistriPro on Android to find nearby workers, request a visit and manage your bookings.',
  worker:
    'Continue to the Android app to create your MistriPro worker profile, set availability and review local jobs.',
}

const baseKeywords = [
  'MistriPro', 'mistriproind', 'MistriPro app', 'skilled workers Surat', 'local workers near me',
  'construction workers India', 'home repair services', '₹99 connection fee', 'blue collar workforce marketplace',
  'raj mistri', 'mason in Surat', 'plumber in Surat', 'electrician in Surat', 'carpenter in Surat',
  'shuttering carpenter', 'tile marble worker', 'painter', 'welder', 'bar bender', 'fabricator', 'helper beldar',
  'daily wage workers', 'hire construction crew', 'site inspection booking', 'local tradespeople India',
  'MistriPro Android app', 'contractor labour booking', 'Gujarat construction marketplace',
  'home renovation professionals', 'on-demand skilled labour', 'verified tradespeople platform',
  'Hindi Gujarati Marathi worker app', 'Hinglish trade search', 'future construction tech India',
  'pan-India skilled worker network', 'smart crew planning', 'digital labour chowk', 'Mistri Academy',
]

const pageKeywords = {
  index: ['MistriPro Surat', 'find mistri near me', 'hire skilled workers'],
  mistripro: ['download MistriPro Android', 'Google Play MistriPro', '26 construction trades'],
  projects: ['construction projects Surat', 'crew requirement planner', 'home renovation quote'],
  about: ['about MistriPro', 'Surat startup', 'local workforce mission'],
  team: ['Jatin Jain MistriPro', 'Vipin Jain MistriPro', 'MistriPro founder and co-founder'],
  contact: ['contact MistriPro', 'support@mistriproind.com', 'worker registration help'],
  blog: ['hiring mason guide', 'construction tips India', 'home repair checklist'],
  customer: ['customer booking app', 'book plumber electrician Surat'],
  worker: ['worker registration app', 'find masonry jobs Surat', 'daily wage jobs India'],
  links: ['MistriPro official links', 'MistriPro Google Play'],
  brand: ['MistriPro brand guide', 'MistriPro logo'],
  registration: ['MistriPro Udyam registration', 'enterprise details'],
  privacy: ['MistriPro privacy policy'],
  terms: ['MistriPro terms and conditions'],
  copyright: ['MistriPro copyright'],
}

const aiBots = [
  'Googlebot', 'Google-Extended', 'GoogleOther', 'Google-InspectionTool',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-Web', 'anthropic-ai',
  'DeepSeekBot',
  'Grok', 'xAI-Bot',
  'PerplexityBot', 'Perplexity-User',
  'Bingbot',
]

const priorityMap = {
  index: '1.0', mistripro: '0.9', projects: '0.8', customer: '0.8', worker: '0.8',
  'mason-in-surat': '0.8', 'plumber-in-surat': '0.8', 'electrician-in-surat': '0.8', 'carpenter-in-surat': '0.8',
  'painter-in-surat': '0.8', 'welder-in-surat': '0.8',
  about: '0.7', team: '0.7', blog: '0.7', contact: '0.7', links: '0.6',
  brand: '0.5', registration: '0.5', privacy: '0.4', terms: '0.4', copyright: '0.4',
}

const freqMap = {
  index: 'weekly', mistripro: 'weekly', projects: 'weekly', blog: 'weekly',
  customer: 'monthly', worker: 'monthly', about: 'monthly', team: 'monthly', contact: 'monthly', links: 'monthly',
  'mason-in-surat': 'monthly', 'plumber-in-surat': 'monthly', 'electrician-in-surat': 'monthly', 'carpenter-in-surat': 'monthly',
  'painter-in-surat': 'monthly', 'welder-in-surat': 'monthly',
  brand: 'yearly', registration: 'yearly', privacy: 'yearly', terms: 'yearly', copyright: 'yearly',
}

module.exports = (page, label, pages) => {
  if (page === 'index') {
    const today = new Date().toISOString().slice(0, 10)
    const keys = Object.keys(pages)
    const sitemapXml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...keys.map((k) => '  <url>\n    <loc>' + url(k) + '</loc>\n    <lastmod>' + today + '</lastmod>\n    <changefreq>' + (freqMap[k] || 'monthly') + '</changefreq>\n    <priority>' + (priorityMap[k] || '0.6') + '</priority>\n  </url>'),
      '</urlset>',
    ].join('\n') + '\n'
    fs.writeFileSync('sitemap.xml', sitemapXml)

    const robotsLines = [
      '# MistriPro (https://www.mistriproind.com/)',
      '# Allow search engines and AI assistants (Google, Gemini, Claude, ChatGPT, DeepSeek, Grok, Perplexity, Bing)',
      '',
      ...aiBots.map((bot) => 'User-agent: ' + bot + '\nAllow: /\n'),
      'User-agent: *',
      'Allow: /',
      ...keys.filter((k) => k !== 'index').map((k) => 'Allow: /' + k),
      '',
      '# Sitemap',
      'Sitemap: ' + base + 'sitemap.xml',
      '',
      '# Website URLs',
      ...keys.map((k) => '# ' + url(k)),
    ].join('\n') + '\n'
    fs.writeFileSync('robots.txt', robotsLines)
  }
  const title =
    ({
      index: 'Find Skilled Workers in Surat',
      mistripro: 'Download the MistriPro app for Android',
      projects: 'Construction and repair projects in Surat',
      blog: 'Hiring and construction guides',
    }[page] || label) + ' | MistriPro'
  const guide = guides.find((g) => g.slug === page)
  const image = base + (guide ? 'assets/' + guide.pic + '.webp' : 'assets/share.jpg')
  const alt = guide?.alt || 'Homeowner, site supervisor and skilled worker at MistriPro'
  const kw = [...(pageKeywords[page] || []), ...(guide ? [guide.name, guide.title] : []), ...baseKeywords].join(', ')
  const org = {
    '@type': 'Organization',
    '@id': base + '#org',
    name: 'MistriPro',
    url: base,
    email: 'support@mistriproind.com',
    logo: base + 'assets/favicon.webp',
    areaServed: ['Surat, Gujarat', 'India'],
  }
  const graph = [
    org,
    {
      '@type':
        page === 'about'
          ? 'AboutPage'
          : page === 'contact'
            ? 'ContactPage'
            : page === 'blog'
              ? 'Blog'
              : 'WebPage',
      url: url(page),
      name: title,
      description: desc[page],
      keywords: kw,
      publisher: { '@id': org['@id'] },
    },
  ]
  if (page === 'mistripro')
    graph.push({
      '@type': 'MobileApplication',
      name: 'MistriPro',
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      downloadUrl: require('./links.json').play,
    })
  graph.push({
    '@type': 'WebSite',
    '@id': base + '#site',
    url: base,
    name: 'MistriPro',
    inLanguage: 'en-IN',
    publisher: { '@id': org['@id'] },
  })
  graph[1].isPartOf = { '@id': base + '#site' }
  graph[1].inLanguage = 'en-IN'
  if (page === 'index') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How much does MistriPro charge to connect with a worker in Surat?',
          acceptedAnswer: { '@type': 'Answer', text: 'MistriPro charges a flat ₹99 connection fee to connect you with a skilled worker in Surat. You agree on labour and material costs directly with the worker.' },
        },
        {
          '@type': 'Question',
          name: 'Which skilled trades are available on MistriPro in Surat?',
          acceptedAnswer: { '@type': 'Answer', text: 'MistriPro covers 26 trades including masons (raj mistri), plumbers, electricians, furniture and shuttering carpenters, painters, welders, tile workers, plastering workers and helpers across Adajan, Vesu, Varachha, Katargam, Pal, City Light, Udhna and Piplod.' },
        },
        {
          '@type': 'Question',
          name: 'Can I search in Hindi, Gujarati or Hinglish (like Surat me plumber)?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. MistriPro supports English, Hindi, Gujarati, Marathi and common Hinglish terms such as raj mistri, Surat me plumber, electrician near me and carpenter.' },
        },
      ],
    })
  }
  if (guide) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        ['Home', base],
        ['Trades', url('mistripro')],
        [guide.name, url(page)],
      ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    })
    graph.push({
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      keywords: kw,
      mainEntityOfPage: url(page),
      image,
      author: { '@id': org['@id'] },
      publisher: { '@id': org['@id'] },
    })
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `How do I hire a ${guide.name.toLowerCase()} in Surat with MistriPro?`,
          acceptedAnswer: { '@type': 'Answer', text: `Download MistriPro on Android, choose ${guide.trade}, pick your Surat locality (Adajan, Vesu, Varachha, Katargam, Pal, City Light, Udhna or Piplod) and pay the ₹99 connection fee to discuss scope and price directly.` },
        },
        {
          '@type': 'Question',
          name: `Are labour and material charges decided directly with the ${guide.name.toLowerCase()}?`,
          acceptedAnswer: { '@type': 'Answer', text: `Yes. After connecting on MistriPro for ₹99, you agree on the job scope, labour charges and material supply directly with the ${guide.name.toLowerCase()}.` },
        },
      ],
    })
  }
  return `<meta name="robots" content="index,follow,max-image-preview:large"><meta name="keywords" content="${kw}"><meta property="og:locale" content="en_IN"><meta property="og:site_name" content="MistriPro"><meta property="og:image:alt" content="${alt}"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc[page]}"><meta name="twitter:image" content="${image}"><title>${title}</title><meta name="description" content="${desc[page]}"><link rel="canonical" href="${url(page)}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc[page]}"><meta property="og:url" content="${url(page)}"><meta property="og:type" content="${guide ? 'article' : 'website'}" ><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`
}
