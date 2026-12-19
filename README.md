# Hiten Borkar — Portfolio

Developer portfolio featuring distributed systems, GIS routing, 6G network security research, and interactive UI engineering.

**Live:** [hitenborkar1406-ops.github.io/Portfolio](https://hitenborkar1406-ops.github.io/Portfolio/)

## Structure

```text
├── index.html                  # Main portfolio entry
├── 404.html                    # Custom 404 page
├── styles/
│   ├── tokens.css              # Design tokens (Obsidian, Warm Ivory, Marigold Gold, Cyan)
│   ├── base.css                # Typography, resets & layout foundations
│   └── style.css               # Section & component styles
├── scripts/
│   ├── main.js                 # Navigation, scroll spy, Share/QR sheet & activity heatmap
│   ├── build.mjs               # esbuild pipeline -> assets/bundles/
│   └── test.mjs                # JSDOM & static integrity test suite
├── src/
│   ├── shared/                 # TechSpecBadge & clipboard utility
│   └── features/               # 13 React feature modules (12 main + 404 sunset)
└── assets/
    ├── bundles/                # Built IIFE bundles + intro stylesheet
    ├── vendor/                 # Theme toggle, QR generator & ribbon cursor
    ├── downloads/              # HITEN_RESUME.pdf
    ├── fonts/ & fonts.css      # Self-hosted Playfair Display & Inter webfonts
    ├── images/                 # Project & achievement photography
    └── avatar.jpg              # Builder portrait
```

## Development

```bash
npm install      # Install dependencies
npm run build    # Bundle all 13 feature entrypoints into assets/bundles/
npm run dev      # Watch mode rebuilds
npm test         # Run asset, DOM & React interactive checks
```

Deploy anywhere static HTML is served (`GitHub Pages` or `Vercel` via `vercel.json`).

## Refreshing profile activity

Run `npm run refresh:activity` with internet access, then `npm test`. The refresh script reads the public GitHub contribution calendar and repository count, plus LeetCode's submission calendar and solved totals. It checks both sources before updating the `activityData` snapshot in `index.html`. Commit the updated HTML to publish a new snapshot. The normal build works offline.

The charts use the same Sunday-aligned weeks as GitHub. LeetCode cells count submissions, including retries. Its solved total counts distinct problems across all time. The caption shows the dates covered by each chart.
