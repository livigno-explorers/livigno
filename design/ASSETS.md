# Assets – origin and licence

Every file that is not code: where it comes from and under which licence it is used.
Source files are in `design/source/`; the optimized files used by the website are made from them with
`python design/make-images.py` (WebP, up to 4 widths) or written by `node src/build.mjs` (SVG).

## Logo, favicon, icons and drawings (SVG)

| Asset | File | Origin | Licence |
|---|---|---|---|
| Logo + favicon | `img/logo.svg` (source: `design/source/logo.svg`, code in `src/illustrations.mjs`) | **AI-generated** with Claude (Anthropic) as SVG code, colours chosen by the team | Own work of the team, made for this project |
| Interface icons (menu, search, car, bus, external link …) | inline SVG in `src/build.mjs` | **AI-generated** with Claude (Anthropic) as simple SVG paths | Own work of the team, made for this project |
| Earlier logo (cut from the background photo, no longer used) | `design/source/logo-from-photo.jpg` | Cut from the background photo below | Same as that photo |

## Photos (WebP in `img/photos/`)

| Shows | Source file | Files on the website | Origin | Licence | Status |
|---|---|---|---|---|---|
| Livigno valley in summer (big photo on the Home page) | `design/source/photos/hero-summer.jpg` | `hero-summer-480.webp`, `hero-summer-680.webp`, `hero-summer-760.webp`, `hero-summer-960.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Livigno in winter with snow (Winter page) | `design/source/photos/hero-winter.jpg` | `hero-winter-480.webp`, `hero-winter-680.webp`, `hero-winter-760.webp`, `hero-winter-960.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Lago di Livigno – the lake (Summer page) | `design/source/photos/lake.jpg` | `lake-480.webp`, `lake-680.webp`, `lake-760.webp`, `lake-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Hiking path or hikers in the mountains | `design/source/photos/hiking.jpg` | `hiking-480.webp`, `hiking-680.webp`, `hiking-760.webp`, `hiking-800.webp` | Licensed stock (free): Dmitrii Filatov, [Unsplash](https://unsplash.com/photos/q9AyBmCo1rU) | [Unsplash License](https://unsplash.com/license) | ✔ confirmed |
| Road to a mountain pass (cycling) | `design/source/photos/road-cycling.jpg` | `road-cycling-480.webp`, `road-cycling-680.webp`, `road-cycling-760.webp`, `road-cycling-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Mountain biking | `design/source/photos/mtb.jpg` | `mtb-480.webp`, `mtb-680.webp`, `mtb-760.webp`, `mtb-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Ski slope or skier | `design/source/photos/ski.jpg` | `ski-480.webp`, `ski-680.webp`, `ski-760.webp`, `ski-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Snowboard or snow park | `design/source/photos/snowpark.jpg` | `snowpark-480.webp`, `snowpark-680.webp`, `snowpark-760.webp`, `snowpark-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Ski lesson or beginner slope | `design/source/photos/ski-school.jpg` | `ski-school-480.webp`, `ski-school-550.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Pizzoccheri (buckwheat pasta dish) | `design/source/photos/pizzoccheri.jpg` | `pizzoccheri-480.webp`, `pizzoccheri-680.webp`, `pizzoccheri-760.webp`, `pizzoccheri-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Sciatt (cheese fritters) | `design/source/photos/sciatt.jpg` | `sciatt-480.webp`, `sciatt-680.webp`, `sciatt-730.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Bresaola (cured beef) | `design/source/photos/bresaola.jpg` | `bresaola-390.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Mountain cheese | `design/source/photos/cheese.jpg` | `cheese-480.webp`, `cheese-680.webp`, `cheese-760.webp`, `cheese-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Livigno village / houses | `design/source/photos/village.jpg` | `village-480.webp`, `village-680.webp`, `village-760.webp`, `village-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Mountain hut (rifugio) | `design/source/photos/hut.jpg` | `hut-480.webp`, `hut-680.webp`, `hut-760.webp`, `hut-800.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Buckwheat bread (Food page, Bakery) | `design/source/photos/bakery.jpg` | `bakery-480.webp`, `bakery-680.webp`, `bakery-737.webp` | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |
| Page background: Livigno valley and ski slopes in winter (faint) – **no longer used on the website since 8 Dec 2026** | `design/source/bg-mountains.jpg` | – | Downloaded from the web by the team – **source not yet confirmed** | **unknown** | ✘ open |

**Open point (honest status):** only 1 of 17 photos has a confirmed photographer, source link and licence.
The other 16 were collected by the team during the build and their sources are still being traced
(the Sources page on the website shows "Credit to be added" for them). Before the site is used outside the course,
every photo without a confirmed free licence must be replaced (for example with Unsplash, Pexels or Wikimedia Commons photos)
and its credit added to `data/photos.json` – the credits table on `sources.html` is generated from that file.
A watermarked iStock photo and a photo of the wrong dish were found in review and removed (see `PRD.md`, decision log).

## Data and third-party content

| Asset | Origin | Licence |
|---|---|---|
| Trails and events (`data/*.json`) | Sample data written by the team (AI-assisted drafts, checked by the team); marked as sample data on the pages | Own work |
| Texts of the pages | Written by the team with AI-assisted drafts (Claude); facts from the sources on `sources.html` | Own work |
| Italian and German texts (`src/i18n/*.json`, `js/i18n.js`) | **AI-translated** with Claude, not yet checked by a native speaker | Own work |
| Live weather | Open-Meteo API, loaded in the browser | [CC BY 4.0](https://open-meteo.com/en/license) – credited on the Winter page |
| Map | OpenStreetMap embed | [ODbL](https://www.openstreetmap.org/copyright) – © OpenStreetMap contributors, credited under the map |

No web fonts are used (system font stack), so there are no font licences.
