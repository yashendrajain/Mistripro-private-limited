# Anekva and MistriPro

Open index.html directly in a modern browser. The ten generated pages, model frames, app previews, styles and JavaScript bundles work locally. Keep assets and the root files together. For deployment, serve the HTML, CSS, JS, licence files, assets and .nojekyll from the same directory on a static host. Hosted same-origin navigation enables native page transitions in supporting browsers.

## Editing in Antigravity

- Edit source/build.cjs for site copy, URLs, metadata and shared page templates. Run `node source/build.cjs` from the project root after edits. This rewrites the ten HTML pages.
- base.css and studio.css contain the component styles. film.css sets the visual theme, responsive layout and motion preferences. site.js contains the form, filters, calculator, role switch, crew controls and model input.
- Edit source/motion.js for the GSAP, ScrollTrigger, Smooothy and Lenis interactions, or source/live.js for the Three.js models. Use Node.js 20+ and run `npm install` then `npm run build` to regenerate all pages and bundles.
- Run `npm test` for page, fragment and asset checks. Review the animated menu, sliders, tour and contact flow on physical devices before release.

## Launch review

The forms open a draft addressed to hello@anekva.com. Confirm the mailbox and test delivery before launch. There is no automatic mailing list, server submission, app login or real booking on this marketing site. The map, pricing example and availability controls are demonstrations.

Confirm the product terms, fees, privacy text and MISTRIPRO registration details before publishing. No independent verification of the Udyam record is implied. Use only approved, redacted app screenshots when replacing assets.

Bundled libraries include Three.js, Lenis and Smooothy (see corresponding licence files) and GSAP (https://gsap.com/standard-license/). All scripts and media needed by the pages are served locally.

## Cinematic homepage

The static site is ready to serve. Use python3 -m http.server 8177 --bind 127.0.0.1 in the website directory for a local preview.
Edit source/film.html for the hero and app tour markup, film.css for layout and film.js for frame loading and timing.
The first 252 frames from the 24 fps source drive the approach. At 65–82% scroll a wipe reveals assets/film/home.webp. The original clip subsequently moves back, so the website ends with the completed house still.
The two WebP directories contain 1600 and 864 pixel wide variants. The 4K MP4 is an independent master and is unnecessary for deployment. Keep the whole assets folder with the site.

## V4 gallery

The framed entrance uses an original gallery illustration with the architectural film projected inside the gilded opening. The gallery and film share their optical centre through the zoom. The next section keeps the live Three.js neighbourhood. Audio comes from the supplied movie and only starts when requested. Reduced motion skips the dive and keeps the app tour accessible.

Edit exhibition.css for the gallery, typography and site-wide colour treatment. Keep font.css with OFL.txt. A design dependency is recorded in skills-lock.json and is unnecessary to serve the site.
