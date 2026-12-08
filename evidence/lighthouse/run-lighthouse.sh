#!/bin/bash
# Lighthouse for every page: mobile preset, default throttling, 3 runs, median report kept.
# Start the server first:  node server.mjs   (http://localhost:8080)
# Needs: npm install -g lighthouse   and Chrome.
OUT=evidence/lighthouse; TMP=$(mktemp -d)
for f in *.html; do
  p=${f%.html}
  for r in 1 2 3; do
    lighthouse "http://localhost:8080/$f" --quiet --chrome-flags="--headless=new" \
      --output=json --output=html --output-path="$TMP/$p-$r" >/dev/null 2>&1
  done
  # keep the run with the median performance score
  med=$(for r in 1 2 3; do node -e "console.log(require('$TMP/$p-$r.report.json').categories.performance.score, $r)"; done | sort -n | sed -n 2p | cut -d' ' -f2)
  cp "$TMP/$p-$med.report.html" "$OUT/$p.html"
  echo "$p done"
done
