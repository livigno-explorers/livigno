# Definition of Done (global – applies to every increment)

10 items, each a strict Yes/No. An increment is done only when all 10 are "Yes".

| # | Item | How we check it |
|---|---|---|
| 1 | Every acceptance criterion of the increment was checked by hand at desktop and phone width; no page scrolls sideways (also at 320 px); everything works with the keyboard only and the focus is always visible. | Browser at 1280 px and 360 px + the "Layout" and "Keyboard" tests |
| 2 | `npm test` passes (all end-to-end tests, including 0 axe WCAG 2.2 AA and best-practice violations, 0 enhanced-contrast (AAA, 7:1) violations and 0 console errors). | `npm test` |
| 3 | The W3C Nu HTML Checker shows 0 errors for every changed page and the W3C CSS Validator shows 0 errors for `css/style.css`. | validator.w3.org/nu (or local `vnu.jar`), jigsaw.w3.org/css-validator |
| 4 | All page content can be read with JavaScript turned off. | Browser with JavaScript disabled + the "Without JavaScript" test |
| 5 | Lighthouse (mobile, default throttling, served by `node server.mjs`) gives Performance ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.1 and TBT ≤ 200 ms for every changed page. | Lighthouse, report saved in `evidence/lighthouse/` |
| 6 | Every package in `package.json` exists on npmjs.com, has a pinned version and is in the PRD technical scope. | `npm view <package> version` |
| 7 | Every new photo has a free licence (Unsplash, Pexels, Pixabay, Wikimedia Commons) and a credit in `data/photos.json` and `design/ASSETS.md`. | Licence page of the photo |
| 8 | A team member can explain every changed line (also AI-written code); `PRD.md` and `AI-LOG.md` are updated before the commit. | Code review in the team |
| 9 | Every new image is WebP or SVG; photos have `srcset`, `width` and `height`, and `loading="lazy"` below the fold. | Code review + Lighthouse "Properly size images" passes |
| 10 | Every new interactive component was tried with a screen reader (NVDA or VoiceOver) and its result noted in `evidence/accessibility-manual.md`. | NVDA / VoiceOver |
