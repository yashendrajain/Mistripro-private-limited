module.exports = ({ pages, heading, icon, intro, link, list, questions, data, logo }) => {
  const records = {
    terms: 'Terms & conditions',
    privacy: 'Privacy policy',
    copyright: 'Copyright & credits',
    registration: 'Certificates & licences',
  }
  const legal = (id, headingText, subtitle, sections) =>
    intro('MistriPro / ' + records[id], headingText, subtitle, id) +
    `<section class="wrap block legal"><aside class="fix"><small>On this page</small>${sections.map(([t], i) => `<a href="#part${i}">${t}</a>`).join('')}</aside><div>${sections.map(([t, ...paragraphs], i) => `<section id="part${i}"><small>${String(i + 1).padStart(2, '0')}</small><h3>${t}</h3>${paragraphs.map((p) => `<p>${p}</p>`).join('')}</section>`).join('')}</div></section>`
  pages.terms = legal(
    'terms',
    'Terms & <span>conditions.</span>',
    'These terms cover the MistriPro website, product previews, guides and interactive examples.',
    [
      [
        'Using this website',
        'Use these pages to explore MistriPro, plan a project and contact the team. The website does not take payments, dispatch workers or create an app account. Please do not interfere with its operation, impersonate another person or use enquiries to send spam.',
      ],
      [
        'Using MistriPro',
        'Review the current terms, privacy notice, quoted fee and service availability in the app before booking or accepting work. The website describes a product workflow. Screen examples do not guarantee a particular worker, response time or rate.',
      ],
      [
        'Optional Aadhaar verification',
        'Where permitted, we may offer Aadhaar verification in the app to confirm identity and reduce impersonation. We will explain the information requested, the purpose and the alternatives before asking for separate, explicit consent. Accepting these terms does not give that consent. You can decline and use another viable ID method without losing access once verified. Ask our <a href="contact.html?topic=Privacy#write">privacy team</a> about alternatives.',
      ],
      [
        'Connection fee',
        'MistriPro charges the customer ₹99 for a connection with a skilled worker for small jobs and contracts alike. We charge no additional platform fee. The worker’s labour and materials are separate and agreed directly.',
      ],
      ...data.terms,
      [
        'Cancellations',
        'Check the booking status and the cancellation options displayed before confirming. Where a wallet credit is offered, check the destination and amount shown. Payments made directly to a worker must be discussed with that worker.',
      ],
      [
        'Guides and outside links',
        'The articles are general planning guides. Check the qualifications and permissions required for your project with the appropriate local authority. External services, including government portals and your email provider, have their own terms.',
      ],
      [
        'Questions and corrections',
        'For a question about these pages, use the <a href="contact.html">contact page</a>. Include the page name and what needs attention. These terms do not limit rights that cannot be excluded under applicable law.',
      ],
    ],
  )
  pages.privacy = legal(
    'privacy',
    'Your <span>privacy.</span>',
    'What happens when you explore this website, contact MistriPro or use the separate MistriPro app.',
    [
      [
        'Browsing MistriPro',
        'The site loads its scripts, illustrations and screen previews from the same website. We do not use advertising trackers or analytics cookies. When the website is hosted, the hosting service may process technical request records such as IP address, browser information, page and time.',
      ],
      [
        'Interactive features',
        'The 3D scene responds to pointer position and scrolling in your browser. Trade searches, role switches and crew plans run on your device. This website does not request GPS, camera, microphone or contact access. The radar preview is an illustration.',
      ],
      [
        'Aadhaar and account security',
        'This website does not request Aadhaar. Do not send numbers, scans, QR codes or OTPs by form or email. If optional offline verification is offered in the app, we will use the result only for identity and fraud checks. We will not retain a full Aadhaar number or card copy, publish details on profiles, sell them or share them with customers or workers.',
        'Only authorised personnel may access verification records. We will limit records to the outcome and necessary consent evidence, retain them only as required and disclose them only as permitted by law. For an alternative or a privacy concern, <a href="contact.html?topic=Privacy#write">contact us</a> without including ID details.',
      ],
      [
        'App sign-in',
        'The customer and worker pages open Google Play. The email or phone entry is not saved by this website or included in that link. Account sign-in takes place in the app.',
      ],
      [
        'Contacting us',
        'When you press Send message, your name, reply email, topic, message and any project fields are sent to our server for delivery to support. We use them to route and answer your request. Email support opens your own mail application.',
      ],
      ...data.privacy,
      [
        'MistriPro app data',
        'The app has its own permissions and privacy notice. The app uses account details, trade preferences, availability and location to match people. Site photos can help describe a job. Worker verification can require identity documents. Bookings can generate status, payment and invoice records.',
        'The app uses external services for functions such as authentication, storage, payments and mapping. Check its in-app privacy notice before providing information. Manage device permissions in your phone settings. Disabling a permission may affect related features.',
      ],
      [
        'Requests and retention',
        'To ask about access, correction or deletion, contact us from the email associated with your enquiry. Tell us whether your request concerns this website or MistriPro. Please do not email identity documents. We may need to confirm your identity through an appropriate channel.',
        'Email records may be needed to resolve an enquiry or meet applicable recordkeeping obligations. For app-specific retention and account deletion options, consult the current in-app policy or request help through <a href="contact.html?topic=Privacy">our contact page</a>.',
      ],
    ],
  )
  pages.copyright = legal(
    'copyright',
    'Copyright & <span>credits.</span>',
    'A guide to sharing MistriPro materials, requesting permission and reporting an ownership concern.',
    [
      [
        'Website materials',
        '© 2026 MistriPro. Original website copy, brand graphics, model artwork and interface presentations are reserved by their respective owners. Third-party materials remain subject to their own terms.',
      ],
      [
        'Sharing and reuse',
        'You may share links to public pages. If you want to reproduce our illustrations, publish screenshots or use a logo in a campaign, contact us with the asset, intended use and publication details. This does not restrict uses permitted by applicable law.',
      ],
      [
        'Product screenshots',
        'MistriPro previews use selected portions of app screens. Booking codes, personal greetings and precise map positions have been excluded. The previews show an example interface and do not represent live results.',
      ],
      [
        'Technology and design',
        'The interactive model uses <a href="THREE-LICENSE.txt">Three.js under the MIT licence</a>. The motion design draws on the Onward Summit template by Kedhareswer Naidu. The scrolling layouts take inspiration from <a href="https://www.details.so/inspo">Details.so</a> and <a href="https://threeui.com/browse?sort=recent">ThreeUI</a>.',
      ],
      [
        'Trade images',
        'The category illustrations are examples of work. They are not worker profiles or endorsements. Do not represent them as photographs of a completed customer project.',
      ],
      [
        'Permission requests',
        'Include the intended channel, the exact image or excerpt and how long you plan to display it. Do not publish private booking information or suggest a partnership without permission.',
      ],
      [
        'Report a concern',
        'Send a link to the page, identify the material, explain your relationship to the work and provide a way to reply. Use the <a href="contact.html?topic=Copyright">copyright enquiry option</a>.',
      ],
    ],
  )
  pages.registration =
    intro(
      'Certificates & licences',
      'Enterprise <span>records.</span>',
      'The government registration below is issued in the name MISTRIPRO. MistriPro Private Limited is a proposed name. Company incorporation is pending.',
      'registration',
      '<a href="#record" class="btn">View the record ↓</a>',
    ) +
    `<section class="wrap block split" id="record"><div>${heading('Government of India', 'Udyam registration')}<p>The Ministry of Micro, Small and Medium Enterprises records MISTRIPRO as a micro enterprise in services for 2026–27.</p><p>This summary shows the public details from the Udyam certificate printed on 25 December 2026. Sensitive tax, bank and personal contact fields are intentionally omitted. You can verify the record directly on the official portal below.</p></div><div class="record"><small>Registration summary · MSME</small><h3>MISTRIPRO</h3><dl>${[
      ['Udyam number', 'UDYAM-RJ-23-0034341'],
      ['Organisation type', 'Private Limited Company'],
      ['Enterprise type', 'Micro (2026–27)'],
      ['Major activity', 'Services'],
      ['Owner / Representative', 'Jatin Jain'],
      ['NIC code (5-digit)', '63122 — Operation of other websites that act as portals to the Internet'],
      ['NIC 2-digit / 4-digit', '63 - Information service activities · 6312 - Web portals'],
      ['Date of incorporation', '1 December 2026'],
      ['Udyam registration date', '18 December 2026'],
      ['Official address', 'Sankar Aata Chakki Ke Paas, Behind Manju Palace, Hindaun City, Karauli, Rajasthan – 322230'],
      ['District Industries Centre', 'Karauli (Rajasthan)'],
      ['MSME-DFO', 'Jaipur (Rajasthan)'],
    ]
      .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`)
      .join(
        '',
      )}</dl><button class="btn" id="copy">Copy registration number</button><output id="copied" aria-live="polite"></output></div></section>
<section class="tint"><div class="wrap split block"><div>${heading('Official verification', 'Check the record')}<p>Use the Government of India portal to check the current registration entry.</p><a href="https://udyamregistration.gov.in/" class="btn">Open Udyam portal ${icon('up')}</a></div><div>${list(
      [
        ['Open Print/Verify', 'On the official portal, choose Verify Udyam Registration.'],
        [
          'Enter the number',
          'Use UDYAM-RJ-23-0034341 and complete the verification prompt on the government site.',
        ],
        [
          'Compare the details',
          'Check the enterprise name, activity and classification against the record above.',
        ],
      ],
    )}</div></div></section>${questions([
      [
        'Is this a trade licence?',
        'This is an MSME registration. It does not certify a worker’s skill or grant permission for regulated work. Check any trade-specific permissions separately.',
      ],
      [
        'Does this confirm incorporation?',
        'No. This record names MISTRIPRO only. The proposed private limited company has not yet been registered.',
      ],
      [
        'Where are other licences listed?',
        'This page lists the documented Udyam registration only. Contact us if your project requires a specific credential.',
      ],
    ])}` +
    questions([
      [
        'What does the record identify?',
        'Match the enterprise name and registration details against the official portal. A record for MISTRIPRO should be read under the name printed on it.',
      ],
      [
        'Does it certify individual workers?',
        'No. Ask the worker for any qualifications relevant to your project. The enterprise record describes the business.',
      ],
      [
        'How can I report a discrepancy?',
        'Choose Registration on the contact form and identify the field you want checked. Please leave private identity documents out of your message.',
      ],
    ])
  return records
}
