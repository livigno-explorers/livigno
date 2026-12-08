# Design rules – Livigno website

How the design tokens in `css/style.css` are used. The tokens follow **Material Design 3** (colour roles, shape scale,
8 px spacing grid, window size classes). Wireframes: [Figma file](https://www.figma.com/design/FVTh9Mvo3UoZkHb24DM8IF)
(low-fidelity, mobile / tablet / desktop, Part 1).

## Visual tone

**Simple, calm and outdoorsy.** A plain light page background (`#f6f8fa`) with white content panels, so the real photos
of the valley are the only strong visual. Accents: **deep mountain blue** (links, buttons), **light green** (meadows:
tonal buttons, the student notice) and **slate grey** (rock: footer). Big photo banners with white text on a dark gradient.
Rounded shapes (8–28 px), thin borders, soft shadows, no decorative fonts – the system font stack keeps pages fast.
Until 8 December the page had a mountain photo behind frosted panels; we replaced it because it looked busy behind text
and made the highest (AAA) contrast hard to guarantee.

## Colour tokens

| Token | Value | Used for |
|---|---|---|
| `--md-primary` | `#174a6e` | Links, filled buttons, focus ring, active menu item |
| `--md-on-primary` | `#ffffff` | Text on filled buttons |
| `--md-primary-container` | `#cfe9fb` | Baby-blue highlights, selected chips |
| `--md-on-primary-container` | `#0b2f47` | Text on baby blue |
| `--md-secondary` | `#22502a` | Green text accents |
| `--md-secondary-container` | `#d6f0d1` | Light-green tonal buttons, student-project notice |
| `--md-on-secondary-container` | `#173d1c` | Text on light green |
| `--md-surface` | `#f6f8fa` | Page background (plain) |
| `--md-on-surface` | `#1e2428` | Body text |
| `--md-on-surface-variant` | `#3d474e` | Secondary text (captions, meta) |
| `--md-outline` | `#77828a` | Borders of outlined buttons and text fields |
| `--md-error` | `#8f1212` | Form error messages |
| `--brand-dark` | `#33424c` | Footer, dark overlays |

## Allowed text / background pairs

Only these pairs may be used for text. Target: **WCAG 1.4.6 level AAA – at least 7:1 for normal text and 4.5:1 for large
text** (stricter than the AA minimum of 4.5:1). Ratios calculated with the WCAG formula; also checked on every page by the
axe rule `color-contrast-enhanced` in `npm test`.

| Text | Background | Contrast | AA (4.5:1) | AAA (7:1) |
|---|---|---|---|---|
| on-surface `#1e2428` | surface `#f6f8fa` (page) | 14.7:1 | ✔ | ✔ |
| on-surface `#1e2428` | white `#ffffff` (panels, cards) | 15.7:1 | ✔ | ✔ |
| on-surface-variant `#3d474e` | white `#ffffff` | 9.5:1 | ✔ | ✔ |
| on-surface-variant `#3d474e` | surface `#f6f8fa` | 8.9:1 | ✔ | ✔ |
| on-surface-variant `#3d474e` | surface-container-high `#dde8f0` | 7.6:1 | ✔ | ✔ |
| primary `#174a6e` (links) | white `#ffffff` | 9.4:1 | ✔ | ✔ |
| primary `#174a6e` (links) | surface `#f6f8fa` | 8.8:1 | ✔ | ✔ |
| white `#ffffff` | primary `#174a6e` (filled button) | 9.4:1 | ✔ | ✔ |
| on-primary-container `#0b2f47` | primary-container `#cfe9fb` | 11.0:1 | ✔ | ✔ |
| secondary `#22502a` | white `#ffffff` | 9.3:1 | ✔ | ✔ |
| on-secondary-container `#173d1c` | secondary-container `#d6f0d1` | 10.0:1 | ✔ | ✔ |
| white `#ffffff` | brand-dark `#33424c` (footer) | 10.4:1 | ✔ | ✔ |
| on-dark-link `#cfe9fb` | brand-dark `#33424c` (footer links) | 8.3:1 | ✔ | ✔ |
| white `#ffffff` | travel band `#174a6e` at 92 % | 9.4:1 | ✔ | ✔ |
| error `#8f1212` | white `#ffffff` | 9.3:1 | ✔ | ✔ |
| white `#ffffff` | photo + dark gradient (banners, tiles) | ≥ 7.46:1, measured on screenshots at 3 sizes (`evidence/photo-contrast-aaa.txt`) | ✔ | ✔ |

Non-text: `--md-outline` `#77828a` on white is 3.9:1 (≥ 3:1 required for borders of controls, WCAG 1.4.11).
**Not allowed:** primary-container or secondary-container as text colour, grey text lighter than `#3d474e`,
white text directly on a photo without the gradient, any new pair below 7:1.

## Buttons

| Type | Look | Use |
|---|---|---|
| Filled | primary background, white text, fully rounded (`--r-full`), min. height 40 px | Main action (Send, Plan your trip) |
| Tonal | light-green container, dark-green text | Secondary action (Save trail) |
| Outlined | transparent, primary text, outline border | Alternative action (Things to do) |
| Text | no border, primary text | Small actions (Clear filters, Remove) |

Hover: an 8 % primary overlay or a darker primary (`#123a57`). Disabled while a form is sending.
Touch targets are at least 24 × 24 px (WCAG 2.5.8); main buttons and menu items are 40–48 px high.

## Forms

- Outlined text fields with **floating labels** (the label never disappears).
- Every field has a visible `<label>`; required fields are checked when the form is sent and again while typing.
- Errors are shown **under the field** in `--md-error`, linked with `aria-describedby`, and the field gets `aria-invalid="true"`;
  focus moves to the first wrong field.
- Status messages (sending, thank you, error) appear in a `role="status"` area so screen readers announce them.

## Focus states

- Every focusable element: `outline: 3px solid var(--md-primary); outline-offset: 2px` (`:focus-visible`).
- On dark backgrounds (photo banners, footer, travel section) the outline is white.
- `scroll-padding-top` keeps the focused element from hiding under the sticky menu (WCAG 2.4.11).

## Layout and spacing

- 8 px grid: spacing tokens `--margin` 16 px, `--gap` 16 px; content max width 1200 px.
- Shape scale: `--r-xs` 4, `--r-s` 8, `--r-m` 12, `--r-l` 16, `--r-xl` 28 px, `--r-full` for pills.
- Mobile-first breakpoints from the Material Design 3 window size classes:
  **< 600 px** compact (bottom navigation bar, 1 column) · **600–839 px** medium (navigation rail, 2 columns) ·
  **≥ 840 px** expanded (top tabs, 3 columns) · **≥ 1200 px** full search box in the header.
  The pages were checked at 320, 360, 768, 1280 and 1440 px.
- Grid for page sections and card grids; Flexbox for the app bar, navigation, chips, buttons and lists.

## Weather chip (header)

Small chip in the header of every page: weather icon (SVG, primary colour) + temperature in on-surface text (15.7:1).
Full chip from 1400 px and below 840 px; icon only between 1024 and 1399 px; hidden between 840 and 1023 px, where the
top tabs need the room. Below 420 px the logo stands alone (the name "Livigno" stays for screen readers) so the chip fits.
The chip's accessible name is the full sentence, e.g. "Weather in Livigno now: −3 °C, Snow". It links to the Winter weather box.

## Motion

Small transitions only (tile photo zoom on hover, 0.4 s). All of them are switched off with
`@media (prefers-reduced-motion: reduce)`.

## Images

Photos are WebP in up to five widths with `srcset` + `sizes`, `width` and `height` set, `loading="lazy"` below the fold
and `fetchpriority="high"` on the main photo. Source JPGs are kept in `design/source/`; `design/make-images.py`
creates the WebP files. Logo, favicon, icons and placeholder drawings are SVG.
