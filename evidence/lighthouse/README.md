# Lighthouse results (lab data)

**These are lab results, not field data from real users.** Lighthouse 12.8.2, **mobile** preset with default (simulated slow 4G + 4× CPU slowdown) throttling, run on the production files served by `node server.mjs` on http://localhost:8080 (not `file://`).
Each page was measured **3 times**; the report of the median run is saved here as `<page>.html` (open it in a browser); all numbers are also in `summary.json`.

Targets: Performance ≥ 90 (G2), LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms (G1).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | All targets met |
|---|---|---|---|---|---|---|---|---|
| [404-de.html](404-de.html) | 100 | 100 | 96 | 100 | 1.20 s | 0.000 | 0 ms | ✔ |
| [404-it.html](404-it.html) | 100 | 100 | 96 | 100 | 1.19 s | 0.000 | 0 ms | ✔ |
| [404.html](404.html) | 100 | 100 | 96 | 100 | 1.22 s | 0.000 | 0 ms | ✔ |
| [accessibility-de.html](accessibility-de.html) | 100 | 100 | 96 | 100 | 1.35 s | 0.000 | 8 ms | ✔ |
| [accessibility-it.html](accessibility-it.html) | 100 | 100 | 96 | 100 | 1.73 s | 0.000 | 4 ms | ✔ |
| [accessibility.html](accessibility.html) | 100 | 100 | 96 | 100 | 1.71 s | 0.000 | 0 ms | ✔ |
| [food-de.html](food-de.html) | 100 | 100 | 96 | 100 | 1.58 s | 0.000 | 3 ms | ✔ |
| [food-it.html](food-it.html) | 99 | 100 | 96 | 100 | 1.93 s | 0.000 | 0 ms | ✔ |
| [food.html](food.html) | 99 | 100 | 96 | 100 | 1.86 s | 0.000 | 4 ms | ✔ |
| [index-de.html](index-de.html) | 98 | 100 | 96 | 100 | 2.41 s | 0.000 | 0 ms | ✔ |
| [index-it.html](index-it.html) | 98 | 100 | 96 | 100 | 2.40 s | 0.000 | 0 ms | ✔ |
| [index.html](index.html) | 98 | 100 | 96 | 100 | 2.38 s | 0.000 | 0 ms | ✔ |
| [plan-de.html](plan-de.html) | 99 | 100 | 96 | 100 | 1.80 s | 0.000 | 0 ms | ✔ |
| [plan-it.html](plan-it.html) | 99 | 100 | 96 | 100 | 1.80 s | 0.000 | 0 ms | ✔ |
| [plan.html](plan.html) | 99 | 100 | 96 | 100 | 1.80 s | 0.000 | 0 ms | ✔ |
| [sources-de.html](sources-de.html) | 100 | 100 | 96 | 100 | 1.64 s | 0.000 | 0 ms | ✔ |
| [sources-it.html](sources-it.html) | 100 | 100 | 96 | 100 | 1.43 s | 0.000 | 0 ms | ✔ |
| [sources.html](sources.html) | 100 | 100 | 96 | 100 | 1.32 s | 0.000 | 0 ms | ✔ |
| [summer-de.html](summer-de.html) | 98 | 100 | 96 | 100 | 2.18 s | 0.007 | 0 ms | ✔ |
| [summer-it.html](summer-it.html) | 98 | 100 | 96 | 100 | 2.33 s | 0.007 | 0 ms | ✔ |
| [summer.html](summer.html) | 98 | 100 | 96 | 100 | 2.25 s | 0.005 | 0 ms | ✔ |
| [winter-de.html](winter-de.html) | 100 | 100 | 96 | 100 | 1.72 s | 0.008 | 10 ms | ✔ |
| [winter-it.html](winter-it.html) | 100 | 100 | 96 | 100 | 1.73 s | 0.008 | 5 ms | ✔ |
| [winter.html](winter.html) | 100 | 100 | 96 | 100 | 1.72 s | 0.004 | 10 ms | ✔ |

Notes:
- The Home and Summer pages are the slowest because of the large photos; all stay under the 2.5 s LCP limit. On another computer the numbers can differ a little.
- Best practices 96 on pages that load the live weather: the test machine had no internet access, so the Open-Meteo request failed and the browser logged an error. With internet the weather loads.
- Lighthouse was run with `--chrome-flags="--headless=new"`; the script is `evidence/lighthouse/run-lighthouse.sh`.
