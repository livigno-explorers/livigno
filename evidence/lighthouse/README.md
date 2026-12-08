# Lighthouse results (lab data)

**These are lab results, not field data from real users.** Lighthouse 12.8.2, **mobile** preset with default (simulated slow 4G + 4× CPU slowdown) throttling, run on the production files served by `node server.mjs` on http://localhost:8080 (not `file://`).
Each page was measured **3 times**; the report of the median run is saved here as `<page>.html` (open it in a browser); all numbers are also in `summary.json`.

Targets: Performance ≥ 90 (G2), LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms (G1).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | All targets met |
|---|---|---|---|---|---|---|---|---|
| [404-de.html](404-de.html) | 100 | 100 | 100 | 100 | 1.18 s | 0.000 | 0 ms | ✔ |
| [404-it.html](404-it.html) | 100 | 100 | 100 | 100 | 1.28 s | 0.000 | 0 ms | ✔ |
| [404.html](404.html) | 100 | 100 | 100 | 100 | 1.02 s | 0.000 | 0 ms | ✔ |
| [accessibility-de.html](accessibility-de.html) | 100 | 100 | 100 | 100 | 1.21 s | 0.000 | 0 ms | ✔ |
| [accessibility-it.html](accessibility-it.html) | 100 | 100 | 100 | 100 | 1.26 s | 0.000 | 0 ms | ✔ |
| [accessibility.html](accessibility.html) | 100 | 100 | 100 | 100 | 1.05 s | 0.000 | 0 ms | ✔ |
| [food-de.html](food-de.html) | 100 | 100 | 100 | 100 | 1.73 s | 0.000 | 0 ms | ✔ |
| [food-it.html](food-it.html) | 100 | 100 | 100 | 100 | 1.73 s | 0.000 | 0 ms | ✔ |
| [food.html](food.html) | 100 | 100 | 100 | 100 | 1.88 s | 0.000 | 0 ms | ✔ |
| [index-de.html](index-de.html) | 97 | 100 | 100 | 100 | 2.48 s | 0.000 | 0 ms | ✔ |
| [index-it.html](index-it.html) | 97 | 100 | 100 | 100 | 2.48 s | 0.000 | 0 ms | ✔ |
| [index.html](index.html) | 97 | 100 | 100 | 100 | 2.48 s | 0.000 | 0 ms | ✔ |
| [plan-de.html](plan-de.html) | 100 | 100 | 100 | 100 | 1.65 s | 0.000 | 0 ms | ✔ |
| [plan-it.html](plan-it.html) | 100 | 100 | 100 | 100 | 1.65 s | 0.000 | 0 ms | ✔ |
| [plan.html](plan.html) | 99 | 100 | 100 | 100 | 1.80 s | 0.000 | 0 ms | ✔ |
| [sources-de.html](sources-de.html) | 100 | 100 | 100 | 100 | 1.13 s | 0.000 | 0 ms | ✔ |
| [sources-it.html](sources-it.html) | 100 | 100 | 100 | 100 | 1.25 s | 0.000 | 0 ms | ✔ |
| [sources.html](sources.html) | 100 | 100 | 100 | 100 | 1.27 s | 0.000 | 0 ms | ✔ |
| [summer-de.html](summer-de.html) | 98 | 100 | 100 | 100 | 2.40 s | 0.000 | 0 ms | ✔ |
| [summer-it.html](summer-it.html) | 98 | 100 | 100 | 100 | 2.33 s | 0.000 | 0 ms | ✔ |
| [summer.html](summer.html) | 99 | 100 | 100 | 100 | 2.18 s | 0.000 | 0 ms | ✔ |
| [winter-de.html](winter-de.html) | 100 | 100 | 96 | 100 | 1.64 s | 0.010 | 0 ms | ✔ |
| [winter-it.html](winter-it.html) | 100 | 100 | 96 | 100 | 1.62 s | 0.010 | 0 ms | ✔ |
| [winter.html](winter.html) | 100 | 100 | 96 | 100 | 1.65 s | 0.003 | 0 ms | ✔ |

Notes:
- The Home pages (`index*.html`) are the slowest (LCP ≈ 2.48 s) because of the large hero photo; they are just inside the 2.5 s limit. On another computer the numbers can differ a little.
- Winter pages: Best practices 96 because the test machine had no internet access, so the live weather request (Open-Meteo) failed and logged an error. With internet the weather loads.
- Lighthouse was run with `--chrome-flags="--headless=new"`; the script is `evidence/lighthouse/run-lighthouse.sh`.
