// End-to-end tests. Run: npm install, npx playwright install chromium, npm test
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  reporter: [["list"]],
  use: { baseURL: "http://localhost:4173/" },
  // The project server (server.mjs: website + mock API) – no extra package needed.
  webServer: { command: "node server.mjs 4173", url: "http://localhost:4173/", reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    // Cross-browser run (requirement J1): ALL_BROWSERS=1 npx playwright test  (after: npx playwright install firefox webkit)
    ...(process.env.ALL_BROWSERS ? [
      { name: "firefox", use: { ...devices["Desktop Firefox"] } },
      { name: "webkit-safari", use: { ...devices["Desktop Safari"] } },
      { name: "edge", use: { ...devices["Desktop Edge"], channel: "msedge" } },
    ] : []),
  ],
});
