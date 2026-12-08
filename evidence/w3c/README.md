# W3C validation results

Checked with the **W3C Nu HTML Checker** (the engine behind validator.w3.org/nu) run locally as `vnu.jar`,
version in `vnu-version.txt`, on the final files (requirement F1 allows a local validator).

| What | Command | Result |
|---|---|---|
| HTML – all 24 pages (`*.html`) | `java -jar vnu.jar --format json *.html` | **0 errors, 0 warnings** (`html-results.json`: `"messages":[]`) |
| CSS – `css/style.css` | `java -jar vnu.jar --css --format json css/style.css` | **0 errors, 0 warnings** (`css-results.json`: `"messages":[]`) |

The CSS was also checked earlier in the online W3C CSS Validator (jigsaw.w3.org, CSS level 3 + SVG profile):
"Congratulations! No Error Found." Only info notes about CSS custom properties, which the validator cannot check statically.
To repeat online: upload any HTML file at https://validator.w3.org/nu/#file and `css/style.css` at
https://jigsaw.w3.org/css-validator/#validate_by_upload
