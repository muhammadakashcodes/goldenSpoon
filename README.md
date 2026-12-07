# The Golden Spoon (redesign)

Premium, accessible, mobile-first restaurant site. HTML5 + Tailwind CSS (compiled) + vanilla JavaScript.

## Structure
```
index.html          page (semantic, accessible)
src/input.css       Tailwind source + custom components
assets/css/styles.css  compiled, minified CSS (generated)
assets/js/main.js   nav, tabs, open-now badge, form, back to top
assets/img/         gallery photos (WebP)
assets/icons/       favicon
sitemap.xml, robots.txt
```

## Run
Open `index.html`. No build needed. To change styles or markup classes: `npm install`, then `npm run build`. It compiles Tailwind and inlines the CSS into `index.html` (no render-blocking stylesheet).

## Replace before publishing
- Address, map coordinates (30.1575, 71.5249) and the directions link
- Opening hours: the table in index.html, `HOURS` in main.js, and the JSON-LD block
- Gallery photos: confirm you have the right to use them (ideally the restaurant's own photos)
- Reviews: the three on the page are samples; use real reviews with permission
- About text, menu items and prices
- sitemap.xml domain (`example.com`); add a canonical link and a `Sitemap:` line in robots.txt once you have a domain

## Reservation form
There is no server. A valid form opens WhatsApp with the details prefilled for the restaurant to confirm.

## Test checklist
1. Lighthouse (Chrome DevTools): run Mobile and Desktop on the old and new sites; save the screenshots. Targets: Performance 90+, Accessibility, Best Practices, SEO 95+.
2. Keyboard only: Tab through the page; skip link appears first; focus ring always visible; menu tabs use arrow keys, Home and End; Escape closes the mobile menu.
3. Screen reader (NVDA on Windows or VoiceOver): headings, landmarks, menu tabs, form errors and the open/closed status are announced.
4. Resize from 320px to wide desktop: no sideways scrolling; at 200% zoom the content stays usable.
5. Click every link and button.
