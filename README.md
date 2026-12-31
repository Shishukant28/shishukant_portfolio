# Shishukant Nirala — Interactive Portfolio

Modular static web portfolio featuring a 9-gaze cursor-tracking hero portrait, 4-mode hero switcher (`Engineer`, `Portfolio`, `Cloud`, `AI & ML`), stacked project case-study deck, interactive Experience timeline, 16-tool radial Skills dial, world-map Credentials showcase, animated Gmail mailbox CTA, and real-time IST footer clock.

## Folder Structure

```text
shishukant-portfolio/
├── index.html                    # Main HTML entry point
├── css/
│   ├── fonts.css                 # Embedded WOFF2 font-face declarations
│   └── styles.css                # Layout, components, and responsive styles
├── src/
│   ├── data/
│   │   ├── map-dots.js           # World map dot coordinates
│   │   └── projects.js           # Project data, mockups, and case-study modal
│   └── js/
│       ├── utils.js              # DOM helpers, scroll progress, toast, clipboard
│       ├── hero.js               # 9-gaze portrait, nav, and 4-mode hero switcher
│       ├── work.js               # Desktop sticky project deck choreography
│       ├── experience-skills.js  # Experience timeline and 16-tool radial dial
│       ├── credentials-map.js    # World map and certificate photo cards
│       ├── contact-footer.js     # Contact reveal, live IST clock, and Gmail mailbox CTA
│       ├── mobile.js             # Mobile-specific views and navigation
│       └── main.js               # Main requestAnimationFrame loop and custom cursor
└── assets/
    ├── portraits/                # 9 high-res gaze cutouts + profile avatar
    ├── logos/                    # LNCT, Samatrix.io, MIT-WPU, Hack MIT-WPU logos
    └── credentials/              # 6 verified hackathon, cloud & GitHub credential images
```

## Running Locally

- **Direct open:** Double-click `index.html` in any modern browser (no build step required).
- **Local dev server:** Run `python3 -m http.server 8000` (or `npx serve .`) inside this folder and open `http://localhost:8000`.
- **Deploy:** Push this folder to GitHub Pages, Netlify, or Vercel as a static site.
