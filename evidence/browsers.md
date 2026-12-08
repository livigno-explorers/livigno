# Browser test – requirement J1

Automated: all 148 end-to-end tests pass in **Chromium** (the engine of Chrome and Edge), desktop 1280 × 800 and
Pixel 7 mobile – see `tests.txt`. Firefox and Safari (WebKit) can be run with the same tests:

```sh
npx playwright install firefox webkit
ALL_BROWSERS=1 npx playwright test          # adds Firefox, Safari (WebKit) and Edge projects
```

Manual check in the current versions – open http://localhost:8080 (`node server.mjs`) and go through Home → Summer
(filter + save a trail) → Winter (weather, tabs) → Plan (tabs, send the form) → switch to IT and DE.

| Browser | Version | Device | Tester | Date | Result |
|---|---|---|---|---|---|
| Chrome | | Windows | | | |
| Edge | | Windows | | | |
| Firefox | | Windows | | | |
| Safari | | iPhone or Mac | | | |
