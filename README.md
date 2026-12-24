# MistriPro website

Run from this folder using Python 3 and Node.js 20 or newer.

    node source/build.cjs
    node source/verify.cjs
    python3 serve.py --port 8191

Open http://127.0.0.1:8191/ in a browser. Static HTML also works from the folder for viewing. Cookies, direct email and project endpoints require a server.

## Editing

- Edit source/build.cjs, source/content.cjs, source/sections.cjs and source/navigation.cjs, then rebuild. Shared browser interactions are in site.js, motion.js, market.js and polish.js. The Three.js scene is bundled in scene.js with its editable entry in source/live.js.
- Check the public Android listing in source/links.json before launch. Replace example social URLs only with official profiles. Example URLs render as Coming soon. Both entry pages validate input locally, clear it and show a store button. Sign-in occurs inside the app.
- The old local projects database remains separate. The hosted project list starts empty. For approved public job briefs only, populate api/jobs.json with objects containing id, trade, area and description. Do not publish contact details. The preview server uses its legacy local board. Neither server saves new messages in SQLite.
- Confirm business status, coverage, verification, cancellation and privacy practices with the founders and legal adviser. The corporate name is marked proposed. The screenshots have redactions and the trade pictures are illustrative.

## Hosting and email

Use the MistriPro folder as the Vercel project root. The included vercel.json builds the static pages to public and uses Python endpoints under api. Connect www.mistriproind.com with HTTPS and redirect the bare domain to it. For another domain update source/seo.cjs, source/links.json and the allowed origins in api/contact.py. Keep domain and key configuration outside the public directory.

Verify mistriproind.com with Resend, enable its sending DNS records, check that the support inbox receives email, then add RESEND_API_KEY as a private server environment variable and redeploy. Apply a hosting rate limit to POST /api/contact. The form sends plain text only to support@mistriproind.com with the visitor as Reply-To. No keys ship in this package. A missing key returns 503. Confirm acceptance and inbox delivery with an authorised test after setup. Email support links open the visitor’s mail app.
