# Evaluation – PRD, DoD and course requirements

Livigno group project – Internet Technologies (Client Side), CZU Prague. Evaluated on **8 December 2026** on the final
files in this ZIP. Status: **Met** / **Partly met** / **Not met**. "Met" is only used when the evidence column points to
something you can open or run. All Lighthouse numbers are **lab results** (simulated mobile, local server), **not field data
from real users**.

Evidence key: `T:` = test in `tests/e2e.spec.js` (output in `evidence/tests.txt`, 196 of 196 passed) ·
`LH` = `evidence/lighthouse/` · `W3C` = `evidence/w3c/` · `SS` = `evidence/screenshots/`.

## Summary

| Area | Met | Partly met | Not met |
|---|---|---|---|
| Course requirements A–K (44 items) | 38 | 6 | 0 |
| PRD acceptance criteria (P1–P10, P12–P14; 41 criteria) | 40 | 1 | 0 |
| DoD items (10) | 8 | 2 | 0 |

Open points (all "partly met"): free licences for 16 photos from livigno.eu / Wikipedia (C4, P6, DoD 7), screen reader and manual browser tests (E3, J1, DoD 10),
final visual design not drawn in Figma (C1), validator screenshot for JSON-LD (I4), and every author being able to explain
the project (A6).

## 1. Course requirements

### A. Process: PRD, DoD and AI usage

| ID | Status | Evidence |
|---|---|---|
| A1 PRD and DoD before development, in the root | Met | `PRD.md`, `DoD.md` (first versions 8–12 Nov 2026, see the decision log) |
| A2 Increments with user story and "When …, then …" criteria | Met | `PRD.md` §5: 12 increments (P1–P12) |
| A3 PRD and DoD updated after increments | Met | `PRD.md` statuses + decision log (16 → 22 decisions); DoD grew from 3 to 10 items (see reflection) |
| A4 Every DoD item yes/no with how it is verified | Met | `DoD.md` column "How we check it" |
| A5 AI usage documented | Met | `AI-LOG.md`: tools, prompt pattern, key prompt per increment, AI mistakes we caught |
| A6 Every author can explain any part | Partly met | Prepared with `README.md`, `AI-LOG.md` and this file; shown only at the defence |

### B. Scope and technologies

| ID | Status | Evidence |
|---|---|---|
| B1 ≥ 8 subpages, shared navigation, form, list from data, interactive component | Met | 8 pages × 3 languages (`README.md` → Pages); form `plan.html`; trails/events from `data/*.json`; tabs, filter chips, segmented buttons. T: "Navigation…", "Hiking chip…", "right arrow on a tab…" |
| B2 Free technology choice | Met | Plain HTML/CSS/JS, `PRD.md` §3 |
| B3 Stack stated and justified in the PRD | Met | `PRD.md` §3 table "Choice / Why" |
| B4 Third-party UI components accessible | Met | No UI libraries used; OSM map iframe has a `title` and the same information as text; axe 0 violations |

### C. Design and graphic assets

| ID | Status | Evidence |
|---|---|---|
| C1 Follows the team's Figma design (wireframes + final visual design) | Partly met | Layout, pages and components follow the Figma wireframes (mobile/tablet/desktop) – compare `SS` with the Figma link in `README.md`. The final colours and photos were designed in code, not drawn in Figma first |
| C2 `design/DESIGN.md` with tokens, colour pairs + contrast, buttons, forms, focus, tone | Met | `design/DESIGN.md` |
| C3 Logo + favicon SVG; photos WebP/AVIF in several widths; sources in `design/source/` | Met | `img/logo.svg` (header + favicon); `img/photos/*-480/560/680/760/….webp` + `widths.json`; `design/source/` |
| C4 `design/ASSETS.md` with origin and licence of every asset | Partly met | `design/ASSETS.md` lists every asset with its origin; 16 photos come from livigno.eu / Wikipedia (found with Google Images) without a confirmed free licence – stated openly there and on `sources.html` |

### D. Responsive design

| ID | Status | Evidence |
|---|---|---|
| D1 Mobile-first, mobile / tablet / desktop | Met | Breakpoints 600, 840, 1200 px (Material Design 3 window classes), `design/DESIGN.md`; `SS` at 320, 768, 1280 px |
| D2 No horizontal scroll from 320 px | Met | T: "when the window is 320 px wide, then no page in any language scrolls sideways" (+ 4 other widths), "Text spacing…"; `SS/*-320.jpg` |
| D3 Flexbox and/or Grid | Met | `css/style.css`: Grid for sections and card grids, Flexbox for bars, chips, buttons |

### E. Accessibility

| ID | Status | Evidence |
|---|---|---|
| E1 WCAG 2.2 AA | Met (automated + keyboard tests) | T: axe WCAG 2.2 A/AA + best practices on all 24 pages, desktop + mobile: 0 violations; text contrast even meets AAA (1.4.6); LH accessibility 100 on all 24 pages; manual screen reader check still to be recorded (E3) |
| E2 Semantic HTML first, ARIA per APG | Met | Landmarks, one `h1`, native `button`/`label`; ARIA only for tabs (APG tabs pattern with arrow keys), `aria-pressed`, `aria-live`, `aria-invalid` |
| E3 Automated tool + manual keyboard + screen reader test | Partly met | Automated: axe + Lighthouse, 0 errors. Keyboard: automated tests (T: "Keyboard" group, "Skip to main content"). Manual keyboard and NVDA/VoiceOver checklist prepared in `evidence/accessibility-manual.md` – **to be filled in by the team** |
| E4 Contrast ≥ 4.5:1; reduced motion | Met (contrast at AAA level, ≥ 7:1) | `design/DESIGN.md` contrast table (all pairs ≥ 7:1); T: axe `color-contrast-enhanced` (AAA) 0 violations on 24 pages; white text on photos ≥ 7.46:1 measured on screenshots (`evidence/photo-contrast-aaa.txt`); `@media (prefers-reduced-motion: reduce)` in `css/style.css` |

### F. Code validity and quality

| ID | Status | Evidence |
|---|---|---|
| F1 W3C HTML and CSS 0 errors | Met | `W3C/html-results.json` and `css-results.json`: 0 messages (vnu 26.11.28, all 24 pages) |
| F2 Clear structure, README with run instructions | Met | `README.md` → "Run it locally", "Project structure" |
| F3 No API keys, passwords, personal data | Met | Searched all files for e-mail addresses, keys and passwords: only the example `anna@example.com`; APIs used need no key |

### G. Performance (lab data)

| ID | Status | Evidence |
|---|---|---|
| G1 LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms (mobile, local server) | Met | `LH/README.md`: worst LCP 2.41 s (Home), worst CLS 0.008, worst TBT 10 ms on all 24 pages |
| G2 Performance ≥ 90 on every page | Met | 98–100 on all 24 pages (median of 3 runs) |
| G3 Optimized images and fonts | Met | WebP + `srcset`/`sizes`, `width`/`height`, `loading="lazy"`, `fetchpriority="high"` on the hero; no web fonts (system fonts) |
| G4 JavaScript size; large libraries justified | Met | No libraries; all JS ≈ 30 KB (12 KB gzipped); `PRD.md` §3 |
| G5 Lighthouse report for every page; lab-data note | Met | 24 HTML reports in `evidence/lighthouse/`; lab-data note there and at the top of this file |

### H. Backend and third-party API readiness

| ID | Status | Evidence |
|---|---|---|
| H1 Data in JSON, loaded with Fetch through one data module | Met | `data/*.json`; `js/api.js` (`getJSON`, `postJSON`) is the only module that calls `fetch` |
| H2 Loading, error and empty states | Met | `js/trails.js`, `js/events.js`, `js/weather.js`, `js/contact.js`; T: "no events in the data → empty-state message", "server answers with an error…", "no trail matches…" |
| H3 All endpoints in one configuration file | Met | `js/config.js` (`API_BASE`, `ENDPOINTS`, `THIRD_PARTY`) |
| H4 Forms send JSON to a mock endpoint and handle success and error | Met | `server.mjs` `POST /api/contact` (201 / 422); T: "data goes to the mock endpoint as JSON", "server answers with an error…"; `evidence/mock-endpoint-request.txt`, `SS/contact-form-sent.jpg` |

### I. Technical SEO

| ID | Status | Evidence |
|---|---|---|
| I1 Unique title + description, one h1, correct headings | Met | T: "one h1"; W3C 0 errors (heading outline); LH SEO 100 on all pages |
| I2 `lang`, canonical (production domain), Open Graph | Met | Every page: `<html lang>`, `rel="canonical"` to `https://livigno-explorers.github.io/livigno/…`, `og:` tags, `hreflang` |
| I3 `sitemap.xml`, `robots.txt` | Met | Both files in the root (generated by `src/build.mjs`) |
| I4 JSON-LD validated | Partly met | `TouristDestination` on Home (3 languages), valid JSON, schema.org properties only – `evidence/structured-data.md`. Screenshot from validator.schema.org still to be added |

### J. Project identity and versioning

| ID | Status | Evidence |
|---|---|---|
| J1 Tested in Chrome, Firefox, Safari, Edge | Partly met | 148 tests in Chromium (Chrome/Edge engine). Firefox/Safari/Edge runs set up (`ALL_BROWSERS=1`), manual table in `evidence/browsers.md` – **to be filled in by the team** |
| J2 Authors on the first page | Met | Footer of `index.html`; T: "Home: when it opens, then all four authors are named" |
| J3 Header says students / teaching purposes | Met | First line of the header on every page; T: "…one h1 and the student notice" |
| J4 Repository link in the README | Met | `README.md` → https://github.com/livigno-explorers/livigno |

### K. PRD and DoD evaluation

| ID | Status | Evidence |
|---|---|---|
| K1 Every criterion and DoD item marked | Met | Sections 2 and 3 of this file |
| K2 Evidence for every row | Met | Evidence columns; "Met" only with a file, test or report |
| K3 Reflection | Met | Section 4 |

### Submission

| Check | Status |
|---|---|
| Runs locally by following only the README (`node server.mjs`, no install) | Met – checked by unzipping the ZIP into an empty folder and opening every page |
| PRD, DoD, AI-LOG, EVALUATION final | Met |
| `design/DESIGN.md`, `design/ASSETS.md`, `design/source/` | Met |
| Lighthouse reports and validator results in `evidence/` | Met |
| Authors on the first page, teaching-purpose note in the header | Met |
| No `node_modules`, API keys or personal data | Met |

## 2. PRD acceptance criteria

| Increment / criterion | Status | Evidence |
|---|---|---|
| **P1** < 600 px bottom bar; 600–839 px rail; ≥ 840 px top tabs | Met | `SS/*-320.jpg`, `*-768.jpg`, `*-1280.jpg` |
| P1 current page has `aria-current="page"` | Met | Every page's menu (W3C-valid); T: "Navigation…" |
| **P2** Hiking chip shows only hiking trails | Met | T: "when I choose the Hiking chip…" |
| P2 No match → "Clear filters" | Met | T: "when no trail matches the search…" |
| P2 Saved trail stays after reload | Met | T: "when I save a trail…" |
| **P3** Weather values + "Updated" time | Met | T: "Winter: when the weather API answers…" |
| P3 API fails → clear message | Met | `js/weather.js` catch branch; seen in `LH/winter.html` (the test machine had no internet) |
| **P4** `plan.html#tab-events` selects Events, 6 events | Met | T: "when I open plan.html#tab-events…" |
| P4 Events are `h-event`, office is `h-card` | Met | Markup in `plan.html` / footer; parsed with a microformats parser (Nov 2026) |
| **P5** Empty form → errors + focus to first field | Met | T: "when I send the empty contact form…" |
| P5 Correct form → JSON to endpoint + thank-you | Met | T: "…thank-you message appears", "…mock endpoint as JSON" |
| P5 Endpoint error → message, text kept | Met | T: "when the server answers with an error…" |
| **P6** Every photo has a free licence and a credit | Partly met | All 17 credited on `sources.html`; only 1 has a confirmed free licence (`design/ASSETS.md`) |
| P6 Missing photo → labelled placeholder | Met | `src/illustrations.mjs`; placeholders used until a photo was added |
| **P7** No JS: all tab sections visible with headings | Met | T: "when JavaScript is off…" |
| P7 No JS: 6 trails and 6 events listed | Met | Same test |
| P7 No JS: controls hidden + note | Met | `.js-only` + `<noscript>` notes; same test |
| **P8** Blue, light green, grey colour scheme | Met | `SS`, `design/DESIGN.md` (background made plain in P13) |
| P8 axe colour contrast 0 violations | Met | T: axe on every page |
| **P9** English is the default | Met | T: "when I open the English home page…" |
| P9 IT/DE switch opens the same page | Met | T: "when I choose IT in the language switch…" |
| P9 JS messages in the page language | Met | T: "Italian trails…", "errors are in German" |
| P9 Build stops on missing translation | Met | `node src/build.mjs` lists missing texts and exits (it did so on 8 Dec after a text change) |
| **P10** Tab: focus visible, not under the menu | Met | T: "Keyboard" group (4 pages × 2 sizes) |
| P10 320 px: no sideways scroll | Met | T: "Layout" group |
| P10 Text spacing: nothing cut off | Met | T: "Text spacing…" |
| P10 Text on photos ≥ 4.5:1 | Met | `evidence/photo-contrast-aaa.txt`: lowest 7.46:1 |
| P10 axe 0 violations | Met | T: axe on every page |
| P10 Accessibility statement with target, tests, limits | Met | `accessibility.html` (target WCAG 2.2 AA) |
| **P12** Runs from the ZIP with `node server.mjs` | Met | Checked from a fresh unzip (Submission table) |
| P12 Lighthouse ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms | Met | `LH/README.md` |
| P12 Photos WebP + srcset + size + lazy | Met | Any page source; LH "Properly size images" and "Modern image formats" pass |
| P12 Loading / empty / error messages | Met | H2 evidence |
| P12 Form JSON to mock endpoint, success + error | Met | H4 evidence |
| **P13** Plain light background, white panels | Met | `SS/*.jpg`, `css/style.css` (`body::before`) |
| P13 axe enhanced contrast 0 violations | Met | T: "…enhanced contrast (WCAG 1.4.6 AAA)…" on 24 pages × 2 sizes |
| P13 White text on photos ≥ 7:1 | Met | `evidence/photo-contrast-aaa.txt` (71 texts, 9 pages, 3 widths) |
| **P14** Header weather icon + temperature when the API answers | Met | T: "Weather › …header shows an icon and the temperature" |
| P14 Summer weather box with sky, temperature, wind, Updated | Met | T: "Weather › when the Summer page opens…" |
| P14 API fails → icon hidden, message shown | Met | T: "Weather › when the weather API fails…"; `js/weather.js` |
| P14 Every photo names its source | Met | `sources.html` credits table (generated from `data/photos.json`) |
| **P11** Back end | – | Planned for next semester (not evaluated) |

## 3. Definition of Done (final state of the project)

| # | DoD item | Status | Evidence |
|---|---|---|---|
| 1 | Checked by hand at desktop and phone; no sideways scroll; keyboard only | Met | `SS`; T: "Layout", "Keyboard"; manual checks by Magadeline and Monika during every increment |
| 2 | `npm test` passes (incl. AAA contrast) | Met | `evidence/tests.txt`: 196 passed |
| 3 | W3C 0 errors (HTML + CSS) | Met | `W3C/` |
| 4 | Readable without JavaScript | Met | T: "Without JavaScript" |
| 5 | Lighthouse mobile ≥ 90, LCP/CLS/TBT limits | Met | `LH/README.md` |
| 6 | Packages exist, pinned, in the PRD | Met | `package.json` (2 pinned test packages), `npm view` OK, `PRD.md` §3 |
| 7 | Every photo free licence + credit | Partly met | Credits: all 17. Free licence: 1 of 17 (`design/ASSETS.md`) |
| 8 | Team can explain every line; PRD + AI-LOG updated | Met | `PRD.md` decision log and `AI-LOG.md` updated on 8 Dec |
| 9 | Images WebP/SVG with srcset, size, lazy | Met | `img/`; LH image audits pass |
| 10 | Screen reader check noted | Partly met | Checklist in `evidence/accessibility-manual.md`, not yet filled in |

## 4. Reflection

**Which criteria and DoD items caught real problems.** Almost every bug was found by a check we had written down first,
not by looking at the page:

| Caught by | Bug | Fix |
|---|---|---|
| P5 criterion (automated test) | The click on *Send* missed: errors shown on blur moved the button down just before the click | Fields are checked while typing, nothing moves under the mouse |
| DoD 3 – W3C | The Plan page skipped a heading level (h1 → h3) | Added an h2 for the tab section |
| DoD 4 – no JavaScript | 5 tab sections, all trails and all events were invisible with JavaScript off | Content is in the HTML; JavaScript only adds features |
| DoD 5 – Lighthouse | Big photos: Home mobile score 82; after WebP the Home LCP was still 3.1 s | Compressed photos, then WebP in several widths with a correct `sizes` value: LCP 2.48 s, score 97 |
| DoD 5 – Lighthouse (after adding the header weather) | Italian and German Home LCP 2.55 s, just over the 2.5 s limit | Weather script loaded after the page; 560 px photo width for phones: LCP 2.3–2.4 s |
| DoD 7 – free licence | One photo was a watermarked iStock image, another showed the wrong dish | Both removed |
| DoD 2 – axe (German pages) | "Merken" button's accessible name did not contain the visible word | Visible word now starts the accessible name in every language |
| Layout test | Header overflowed at 840–1024 px; long words overflowed on small phones | Search becomes an icon; long words break |
| P10 – photo contrast test | axe said "OK", but white text on bright snow was 2.97:1 | Dark gradient behind the hero text |
| P10 – keyboard test | Invisible "Search" button got focus; privacy checkbox had no focus ring | Both fixed |
| P13 – AAA screenshot contrast check | The photo tile labels ("Snowboard & snow park") were only 3.1:1 – fine for AA large text, not for AAA | Stronger dark gradient under the labels: now at least 7.46:1 |
| P12 – mock endpoint test | Before the final increment the form never sent anything (`ENDPOINTS.contact` was empty) | `server.mjs` mock endpoint + success / error states |

**What we added to the DoD during the semester and why.** We started with "works, no console errors, valid HTML/CSS".
We added *no JavaScript* (DoD 4) after the lecture and the hidden-content bug; *Lighthouse* (DoD 5) after the slow Home page,
raised from 85 to 90 with LCP/CLS/TBT limits for the final requirements; *real, pinned packages* (DoD 6) because AI tools
can invent package names; *photo licence* (DoD 7) after the iStock photo; *we can explain every line* (DoD 8) because the
AI wrote most of the code; *WebP/srcset* (DoD 9) and *screen reader check* (DoD 10) for the final requirements, and an AAA contrast test inside DoD 2 when we made the design calmer. DoD 1 got
"no sideways scrolling" and "keyboard only" after the layout and keyboard bugs.

**What we would specify differently next time.** (1) Put *photo source and licence* into the DoD from day one – collecting
credits afterwards is our biggest open point. (2) Write Lighthouse limits as LCP/CLS/TBT numbers from the start instead
of only a score; the score was 94 while LCP was already too slow. (3) Plan manual screen reader and cross-browser tests as
their own increment with a named tester and a date, because automated tests cannot replace them. (4) Ask the AI for small,
testable steps and never accept "everything works" – every bug in the table above was found by running a check ourselves.
