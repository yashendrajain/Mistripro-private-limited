# MistriPro website

Open index.html directly for the offline edition. Its forms create email drafts addressed to support@mistriproind.com. No message is sent automatically.

## Local inbox edition

From this directory run python3 serve.py and visit http://127.0.0.1:8190/ on this computer. This version stores enquiries locally in ../MistriPro-private/requests.sqlite3 and does not send email. Keep that folder private and outside any shared web directory. The server listens on loopback only. Use fictional details for testing.

Review saved requests from this folder with python3 serve.py --inbox
After obtaining permission to list a project, publish a separate anonymous summary. Replace 1 with an existing project quotation or contractor request number.

    python3 serve.py --open-job 1 "Mason" "Surat" "Repair an internal brick wall"
    python3 serve.py --close-job 1

Only the supplied trade, general locality, summary and job number appear on the local board. Do not publish names, phone numbers, private addresses or contact details. Worker registrations, appointment requests, collaboration enquiries and expressions of interest require manual follow-up.

## Editing

Change content in source/build.cjs and source/sections.cjs then run node source/build.cjs to regenerate all 15 pages. Edit market.js and site.js for interactions. The visual system is in brand.css, base.css and studio.css. Public Sans is bundled locally with OFL.txt. The brand guide includes the original logo and downloadable font. Photos of the workers are AI illustrations. Vipin's portrait and the app screens were supplied. Jatin is represented by initials.

For changes to the Three.js model, install three@0.170.0 and esbuild@0.28.1 as development dependencies. Run npx esbuild source/live.js --bundle --minify --outfile=scene.js. The compiled file is already included.

## Before launch

The proposed company name is pending incorporation. Confirm enterprise records, app fees, refund policies, legal copy and availability with the team. The 25-category list retains the first 25 entries from the supplied Studio site. Verify against the current app. The website does not connect to app accounts, payments or real-time worker availability.

Static hosting needs the HTML, stylesheets, scripts, assets, OFL.txt and THREE-LICENSE.txt. Keep source, serve.py and the private database off the public web root. For production inbox access, integrate a hosted API with authentication, privacy controls, rate limits, HTTPS, retention and backups. The local preview server is for development.

## Navigation, access and motion

Edit source/links.json to replace the preview Google Play URL, app website, legal URL and four example social addresses. Set preview to false only after confirming the Play listing. Run node source/build.cjs and node source/verify.cjs. Links using example.com appear as Coming soon. The app ID from the manual returned a missing listing in the browser test. The two entry pages redirect to Google Play without storing or forwarding the typed value. They do not authenticate anyone.

The header and footer wordmarks use text. Keep assets/logo.webp for the original artwork download only. motion.css and motion.js handle the menu, transitions, photo effects and once-per-session home introduction. Reduced motion is supported.

The optional Aadhaar wording is draft policy text. This site does not implement identity verification. Confirm legal requirements and the actual app consent, access controls, retention and alternative verification process before publishing. Never put identity documents in this local inbox.
