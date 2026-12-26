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
│   ├── shared/                 # Shared activity data, clipboard and animation helpers
│   └── features/               # React components for the portfolio and 404 page
└── assets/
    ├── bundles/                # Built IIFE bundles + intro stylesheet
    ├── vendor/                 # Theme toggle, QR generator & ribbon cursor
    ├── downloads/              # HITEN_RESUME.pdf
    ├── fonts/ & fonts.css      # Self-hosted Playfair Display, IBM Plex Sans and JetBrains Mono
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

## Interactive components

The live background in `scripts/background.js` draws gold and blue strands on a single 2D canvas. It fades behind the project sections and stops when the tab is hidden or the portfolio is offscreen. The pause button sits beside the theme switch. Reduced motion starts with a still frame, and static map contours appear when canvas is unavailable. The optional `traffic-wave` bundle is built separately and is no longer loaded by the page.

The About section uses Originkit Plexus Network Spin and a CSS adaptation of Hover Image Reveal with original course diagrams. The network animation pauses offscreen and starts paused when visitors request reduced motion.

The glass shortcut opens the command menu with a click, Ctrl+K or ⌘K. The profile dashboard uses panel styling and keyboard tabs adapted from [Tallyfold by Illos](THIRD_PARTY/Tallyfold.md). Its seven bars show daily counts for the final week of the current snapshot, from oldest to newest.
