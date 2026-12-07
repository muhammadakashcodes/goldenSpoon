# The Golden Spoon

A premium, fully accessible, mobile-first redesign of a local restaurant website in Multan, Pakistan. Built with HTML5, Tailwind CSS and vanilla JavaScript.

**Live site:** https://muhammadakashcodes.github.io/goldenSpoon/

This project is a before-and-after redesign case study. The original site was dated, desktop-only and hard to use on a phone. The redesign focuses on a modern look, accessibility, speed and a smooth experience on every screen size.

## Results

Lighthouse results, tested in the same browser for the old and new versions.

| Category | Old (mobile) | New (mobile) | Old (desktop) | New (desktop) |
|---|---|---|---|---|
| Performance | 61 | 94 | 85 | 100 |
| Accessibility | 54 | 100 | 54 | 100 |
| Best Practices | 88 | 100 | 88 | 100 |
| SEO | 73 | 100 | 73 | 100 |
| Largest Contentful Paint | 18.4 s | 1.6 s | 2.2 s | 0.6 s |

The new site loads about 14 KiB before scrolling. Gallery photos load as you scroll.

## Features

- Responsive, mobile-first layout from 320px up to wide desktop screens
- Premium dark espresso and gold design with hover and click effects
- Menu with five categories, built as accessible tabs
- Live "Open now / Closed" badge based on Multan time
- Gallery with responsive WebP images and lazy loading
- Hours, address, map, and Call, WhatsApp and Get directions buttons
- Reservation form with validation. A valid request opens WhatsApp with the details prefilled
- Sticky Call and WhatsApp bar on phones, and a back-to-top button
- SEO: meta description, Open Graph tags and Restaurant structured data (JSON-LD)

## Accessibility

- Skip link, visible focus styles and full keyboard support
- Arrow, Home and End keys in the menu tabs, and Escape closes the mobile menu
- Semantic landmarks, a logical heading order and descriptive link text
- Labelled form fields with errors announced to screen readers
- Text contrast of at least 4.5:1 and touch targets of at least 44px
- Respects `prefers-reduced-motion`

## Tech stack

- HTML5
- Tailwind CSS 3 (compiled and inlined, no CDN)
- Vanilla JavaScript, no libraries
- GitHub Pages for hosting

## Project structure

```
golden-spoon/
├─ index.html              page markup, with the compiled CSS inlined
├─ package.json            build scripts
├─ tailwind.config.js      design tokens (colors, fonts)
├─ LICENSE
├─ README.md
├─ robots.txt
├─ sitemap.xml
├─ scripts/
│  └─ inline-css.js        inlines compiled CSS into index.html
├─ src/
│  └─ input.css            Tailwind source and custom components
└─ assets/
   ├─ css/styles.css       compiled, minified CSS
   ├─ js/main.js           navigation, menu tabs, open-now badge, form
   ├─ img/                 gallery photos (WebP)
   └─ icons/favicon.svg
```

## Getting started

To view the site, open `index.html` in a browser. No build step is needed.

To edit styles or markup classes:

```bash
npm install
npm run build    # compiles Tailwind and inlines the CSS into index.html
npm run watch    # recompiles styles.css while you work
```

Run `npm run build` again before publishing, so the inlined CSS matches your changes.

## Deployment

The site is static. Push the project to a GitHub repository and enable GitHub Pages from the repository settings. Any static host works.

## Notes

- The reservation form has no server. It sends the request through WhatsApp.
- Customer reviews and gallery photos are sample content for this portfolio case study.
- Opening hours and map location are set in `index.html`. The hours are also set in `assets/js/main.js` and in the JSON-LD block.

## License

The source code is released under the [MIT License](LICENSE). Photos and brand content belong to their respective owners and are not covered by this license.

## Author

Muhammad Akash, frontend developer, Multan, Pakistan.
GitHub: [muhammadakashcodes](https://github.com/muhammadakashcodes)
