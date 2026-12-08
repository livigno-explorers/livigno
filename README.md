# Livigno – mountain adventure all year round

Regional tourism website for Livigno (Italian Alps). **Student project – for teaching purposes only.**
Course: Internet Technologies – Client Side, Czech University of Life Sciences Prague (CZU), 2026.

**Authors:** Magadeline Ndlovu, Sobin Karakkunnummel, Gayathri Devi Shalini Dileep, Monika Tasheva

| Link | |
|---|---|
| Git repository | https://github.com/livigno-explorers/livigno |
| Live demo (GitHub Pages) | https://livigno-explorers.github.io/livigno/ |
| Figma (wireframes, mobile / tablet / desktop) | https://www.figma.com/design/FVTh9Mvo3UoZkHb24DM8IF |
| Miro (card sorting, sitemap, storyboard, use cases) | https://miro.com/app/board/uXjVEUYR1Fc=/ |

## Run it locally

You only need **Node.js 18 or newer** – nothing to install, no build step.

```sh
node server.mjs          # or: npm start
```

Open **http://localhost:8080/** in the browser. The server (`server.mjs`, Node standard library only) serves the website
and answers the mock API endpoint `POST /api/contact` used by the contact form.
Do not open the HTML files by double-clicking (`file://`): `fetch()` and the form need the server.

Port 8080 busy? Use `node server.mjs 3000`.

## Stack

Static HTML5, CSS3 (Grid + Flexbox) and plain JavaScript ES modules – **no framework and no runtime library**
(all JavaScript ≈ 30 KB, 12 KB gzipped). Why: see `PRD.md` → Technical scope.

- `src/build.mjs` (Node) writes the 24 pages (8 pages × English, Italian, German) from shared header/footer and
  `src/i18n/*.json`. The finished pages are already in the ZIP; run `node src/build.mjs` only after changing the source.
- `design/make-images.py` (Python + Pillow) makes the WebP photos from `design/source/`.
- Data: `data/*.json` (mock data) loaded with `fetch()` through `js/api.js`; every address is in `js/config.js`.
- Third-party APIs: Open-Meteo (live weather, no key) and OpenStreetMap (map).

## Pages

| Page | File (EN) | IT / DE |
|---|---|---|
| Home | `index.html` | `index-it.html`, `index-de.html` |
| Summer (live weather, trails, filters, "Plan my day") | `summer.html` | `-it`, `-de` |
| Winter (live weather and snow, tabs) | `winter.html` | `-it`, `-de` |
| Food & local | `food.html` | `-it`, `-de` |
| Plan your visit (tabs, events, FAQ, contact form) | `plan.html` | `-it`, `-de` |
| Sources & image credits | `sources.html` | `-it`, `-de` |
| Accessibility statement | `accessibility.html` | `-it`, `-de` |
| Page not found | `404.html` | `-it`, `-de` |

Required components (B1): **form with validation** – contact form (`plan.html`); **list loaded from data** – trails and events
(`data/*.json`); **interactive components** – tabs (`plan.html`, `winter.html`), filter chips, segmented buttons.

## Project documents

| File | Content |
|---|---|
| `PRD.md` | Goal, users, technical scope (stack + why), 12 increments with user stories and "When …, then …" criteria, decision log |
| `DoD.md` | Definition of Done: 10 Yes/No items, each with how it is checked |
| `AI-LOG.md` | AI tools and key prompts per increment, and what the AI got wrong |
| `EVALUATION.md` | Every requirement, acceptance criterion and DoD item marked met / partly met / not met, with evidence; reflection |
| `design/DESIGN.md` | Design tokens, allowed colour pairs with contrast ratios, buttons, forms, focus, breakpoints |
| `design/ASSETS.md` | Origin and licence of every asset |
| `evidence/` | Lighthouse report for every page, W3C validator results, test output, accessibility notes |

## Tests

```sh
npm install                      # @playwright/test + @axe-core/playwright (pinned versions)
npx playwright install chromium  # once
npm test                         # 196 end-to-end tests (desktop + mobile, all 3 languages)
```

The tests start `node server.mjs 4173` themselves. They check every acceptance criterion in `PRD.md`: no console errors,
one `h1`, the student notice, 0 axe violations (WCAG 2.2 AA + best practices, and AAA text contrast 7:1) on every page, keyboard and focus,
no sideways scrolling from 320 px, filters, "Plan my day", weather API, tabs, form validation, JSON sent to the mock
endpoint, error and empty states, and the site with JavaScript turned off. Last run: `evidence/tests.txt`.

## Works without JavaScript

All content is in the HTML; JavaScript only adds features (filters, tabs, live weather, sending the form).

## Project structure

```text
README.md  PRD.md  DoD.md  AI-LOG.md  EVALUATION.md
server.mjs                local server + mock API (POST /api/contact)
index.html … 404.html     8 pages in English; *-it.html, *-de.html  Italian and German
css/style.css             design tokens (Material Design 3) and responsive layout
js/config.js              ALL API addresses (data, contact endpoint, weather API)
js/api.js                 getJSON / postJSON (fetch with timeout and error handling)
js/main.js                tabs, segmented buttons      js/trails.js   trails, filters, Plan my day
js/weather.js             weather icon in the header + weather boxes (Open-Meteo)          js/events.js   events (h-event)
js/contact.js             form validation + sending    js/i18n.js     texts written by JavaScript (IT/DE)
data/                     trails, events (EN/IT/DE mock data), photos.json (credits)
img/logo.svg              logo and favicon (SVG)
img/photos/*.webp         photos in up to 5 widths
design/                   DESIGN.md, ASSETS.md, make-images.py, source/ (original JPGs, logo SVG)
evidence/                 lighthouse/, w3c/, tests.txt, photo contrast, accessibility notes
src/                      build.mjs, illustrations.mjs, i18n/ (IT/DE dictionaries)
tests/e2e.spec.js         end-to-end tests             sitemap.xml, robots.txt
```

## Notes

- Trails and events are **sample data** and are marked as such on the pages.
- The contact form sends its JSON to a **test endpoint** that stores nothing. The GitHub Pages demo has no server,
  so there the form only validates and shows a demo message (`js/config.js` sets no contact address on `github.io`).
- No API keys, passwords or personal data are in the project.
- If the site is published somewhere other than `https://livigno-explorers.github.io/livigno/`, change `SITE` in
  `src/build.mjs` and rebuild (canonical links, Open Graph and sitemap use it).
