# Manual accessibility checks (requirement E3)

Automated checks are in `evidence/` (axe inside `npm test`, Lighthouse, W3C). This file records the **manual** checks.
Tester: ______________________ · Date: ____________ · Browser: ______________________

## 1. Keyboard only (no mouse) – Chrome or Firefox, desktop

Press **Tab / Shift+Tab / Enter / Space / arrow keys** only. Mark ✔ or ✘ and write what went wrong.

| Page | Check | Result |
|---|---|---|
| any page | First Tab shows "Skip to main content"; Enter jumps to the content | |
| any page | Every link and button shows a visible focus ring; focus never hides under the sticky menu | |
| index.html | Summer / Winter switch works with Enter or Space | |
| summer.html | Filter chips toggle with Space; "Save" adds a trail to "Plan my day"; "Clear filters" works | |
| plan.html | Tabs: arrow keys move between the tabs; Tab goes into the panel | |
| plan.html | Contact form: send empty → focus goes to the first error; fill in → "Thank you" message | |
| winter.html | Ski / Snowboard / Cross-country buttons work with the keyboard | |
| any page | EN / IT / DE switch reachable and works | |

The same keyboard rules are also tested automatically on every page (`tests/e2e.spec.js`, "Keyboard" tests) –
see `evidence/tests.txt`.

## 2. Screen reader – NVDA (Windows, with Firefox or Chrome) or VoiceOver (Mac / iPhone)

NVDA basics: **Insert+Down** read all · **H** next heading · **D** next landmark · **Tab** next control ·
**Insert+Space** switch browse/focus mode. VoiceOver: **Cmd+F5** on/off · **VO (Ctrl+Option)+A** read all · rotor **VO+U**.

| Component | What the screen reader must say | Result (✔ / ✘ + what it said) |
|---|---|---|
| Page title and language | Page title; IT/DE pages read with Italian/German voice | |
| Landmarks | banner, navigation, main, contentinfo | |
| Menu | Current page announced as "current page" | |
| Summer / Winter switch (index) | "Summer, toggle button, pressed" and the description text below | |
| Trail filter chips (summer) | "Hiking, toggle button, not pressed" → "pressed"; result count announced ("… of 6 trails shown") | |
| Save trail button | "Save – <trail name>, toggle button" | |
| Tabs (plan) | "…, tab, selected, 1 of N"; panel content read after it | |
| Contact form errors | Each field reads its label; errors read as "invalid entry" + message | |
| Contact form status | "Sending…" then "Thank you, …" announced without moving focus | |
| Live weather (winter) | Temperature, snow and "Updated …" time read as a list | |
| Photos | Content photos read their alt text; decorative photos are skipped | |

## 3. Result

Problems found and fixed: ______________________________________________

Problems still open (also add them to `accessibility.html` → Known limitations): ____________________
