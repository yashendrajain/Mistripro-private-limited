# MistriPro India · Website release

## Where to start

The editable project root is MistriPro. The public folder contains the generated HTML, assets, robots.txt, sitemap.xml and 404 page. Do not upload the whole source tree to a public document root. Keep the previous release available for rollback.

Run with Node 20 or later and Python 3 from the MistriPro folder.

    npm run build
    npm test
    python3 source/preview.py

Open http://127.0.0.1:8192/ for a production layout preview. It deliberately disables outbound mail. For offline browsing use the root index.html. For development with the Python mail endpoint use python3 serve.py --port 8191 and open http://127.0.0.1:8191/ instead.

## Deployment

1. Set the hosting project root to MistriPro. Vercel configuration builds with node source/publish.cjs, serves public and includes server functions from api. On another host, serve public with extensionless routes, route index to /, preserve query parameters, use a real 404 status for missing routes and connect /api/contact and /api/jobs separately. A static upload alone cannot send mail.
2. Use https://www.mistriproind.com as the canonical host. Preserve HTTPS and redirect the bare domain to www. If changing hosts update source/seo.cjs, source/publish.cjs, source/links.json and the allowed origins in api/contact.py. Confirm the live contact backend before replacing an existing deployment.
3. Verify mistriproind.com and its sending DNS records with Resend. Set RESEND_API_KEY privately on the server and rate-limit POST /api/contact on the host. Confirm support@mistriproind.com accepts mail. The API sends plain text to that fixed address using the sender’s email as Reply-To. No keys are included. Missing credentials return HTTP 503. Test with an authorised enquiry and confirm actual receipt before going live.
4. Google Play links are enabled across all pages. The Android package is com.mistripro.app. Confirm public availability before launch. If the listing URL changes, update play in source/links.json and rebuild. Both entry pages clear the input locally and leave authentication to the app.
5. Confirm proposed incorporation status, enterprise details, consent and identity verification practices, refund terms, coverage and privacy statements before publishing. Have the terms reviewed against actual app operations. Screenshots are redacted. Trade images illustrate work and do not represent live workers. Project examples are labelled. Only add approved public job briefs to api/jobs.json using id, trade, area and description.
6. Follow SEO.md for the search launch plan. The live sitemap had 15 pages at review. This build has 19. No changes have been deployed externally.

## Editing and QA

Edit page assembly in source/build.cjs, company sections in source/sections.cjs and shared navigation in source/navigation.cjs. Trade descriptions are in source/briefs.json, guides in source/guides.cjs, blog posts in source/articles.cjs and source/content.cjs, and terms and privacy in source/policies.cjs. Search markup is in source/seo.cjs. responsive.css contains mobile and motion refinements. performance.js loads scene.js near a 3D element. The editable Three.js entry is source/live.js. Run node source/publish.cjs after editing. This checks local resources, anchors, heading and ID uniqueness, sitemap pages, structured data and canonical links.

To repeat the responsive checks locally, copy tests/qa.js and tests/qa.html to public temporarily. Run the production preview and visit /qa.html on port 8192. It exercises 19 pages across 16 widths, menu controls, both Google Play handoffs, trade search, contact binding and radar controls. A clean run ends in Testing DONE 304. The next production build removes the temporary test files. This is simulated viewport testing, not a physical device lab. Recheck on a real iPhone and Android device after deployment.

## Interaction layer and Google reviews

New sections are assembled in source/ui.cjs, behaviour is in ui.js and styling in ui.css.

To show live Google reviews:

1. Create and verify a Google Business Profile for MistriPro (check eligibility first).
2. Find its Place ID, enable Places API (New) in Google Cloud and create a server API key.
3. Set GOOGLE_PLACE_ID and GOOGLE_PLACES_API_KEY in the hosting environment and redeploy.
4. Add to the privacy policy (source/policies.cjs) that the site uses Google Maps Platform, with a link to Google's Privacy Policy, and make sure the terms refer to Google's terms.

Reviews are fetched when a visitor scrolls near the section and are not cached, so set a daily quota and budget alert on the API. Google returns at most five reviews.
