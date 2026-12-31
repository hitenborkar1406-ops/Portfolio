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
│   ├── enhancements.css       # Dialogs, loading states and interactive controls
│   └── style.css               # Section & component styles
├── scripts/
│   ├── features.js             # Intro preferences, lazy feature loading and PDF preview
│   ├── main.js                 # Navigation, scroll spy, Share/QR sheet & activity heatmap
│   ├── build.mjs               # esbuild pipeline -> assets/bundles/
│   └── test.mjs                # JSDOM & static integrity test suite
├── src/
│   ├── shared/                 # Shared activity data, clipboard and animation helpers
│   └── features/               # React components for the portfolio and 404 page
└── assets/
    ├── bundles/                # Built IIFE bundles + intro stylesheet
    ├── vendor/                 # Theme toggle, QR generator & ribbon cursor
    ├── downloads/              # Resume and public event certificates
    ├── fonts/ & fonts.css      # Self-hosted Playfair Display, IBM Plex Sans and JetBrains Mono
    ├── images/                 # Project & achievement photography
    └── avatar.jpg              # Builder portrait
```

## Development

See the [portfolio review](PORTFOLIO-AUDIT.md) for recent fixes, browser checks and remaining verification limits.

Use the latest Node.js 24 release (24.15.0 or newer in that series). When switching between Linux and Windows, run `npm ci` in the project directory to replace copied `node_modules` with native dependencies for the new platform. On Windows PowerShell, use `npm.cmd` if script execution is disabled.

```bash
npm ci           # Install locked dependencies for the current operating system
npm run build    # Build the shared runtime and feature bundles in assets/bundles/
npm run dev      # Watch mode rebuilds
npm test         # Run asset, DOM & React interactive checks
```

Serve the repository root with `python3 -m http.server 8173 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8173/). Dynamic imports require an HTTP server. GitHub Pages serves the root of `main`, so commit the generated bundles with their sources. When updating bundles, change the version on the script tags in `index.html`. The section imports use the query string from `scripts/features.js`. For the car scene, update `data-module` on `#portfolioIntroMount` so its preload and import use exactly the same URL.

The small project previews and the car loading screen use local WebP files. Keep the original PNG screenshots in the case study dialogs. After replacing any originals, regenerate the previews with ImageMagick from the repository root.

```bash
magick assets/images/traffic-demo.png -thumbnail '400x>' -strip -quality 84 assets/images/traffic-thumb.webp
magick assets/images/iv-demo.png -thumbnail '400x>' -strip -quality 84 assets/images/iv-thumb.webp
magick assets/images/intro-wide.jpg -strip -quality 77 assets/images/intro-wide.webp
magick assets/images/intro-portrait.jpg -strip -quality 77 assets/images/intro-portrait.webp
```

## Refreshing profile activity

The [refresh workflow](.github/workflows/refresh-activity.yml) targets 05:47 and 17:47 UTC daily (11:17 and 23:17 IST) and supports manual runs on `main`. GitHub can delay scheduled runs. It tests changes before committing the snapshot in `index.html` and requests a Pages build after a bot push. No account credentials are needed for the profile data.

Keep the LeetCode activity calendar public. Each run rereads the full year so late submissions and missed days are backfilled. Temporary calendar errors get two retries. If the calendar stays unavailable, GitHub Actions displays a warning and the site keeps the last verified calendar. After restoring visibility, run **Actions → Refresh portfolio activity → Run workflow** or wait for the next scheduled check.

To refresh manually, run `npm run refresh:activity` with internet access and then `npm test`. The normal build works offline. The script checks GitHub contributions, selected public repositories, LeetCode solved totals and the LeetCode calendar separately. When a source is unavailable, it logs a warning and retains that source’s last verified data. Check the calendar’s end date separately from the solved count. If the account restricts LeetCode calendar access, the calendar will remain on its last verified date.

The charts use the same Sunday-aligned weeks as GitHub. LeetCode cells count submissions, including retries. Its solved total counts distinct problems across all time. The caption shows the dates covered by each chart.

## Interactive components

The live background in `scripts/background.js` draws gold and blue strands on a single 2D canvas. It fades behind the project sections and stops when the tab is hidden or the portfolio is offscreen. Visible scenes continue moving without playback controls. Reduced motion slows the strands, stack and network. Static map contours appear when canvas is unavailable. The optional `traffic-wave` bundle is built separately and is no longer loaded by the page.

The About section uses Originkit Plexus Network Spin and a CSS adaptation of Hover Image Reveal with original course diagrams. The full-width research panel places the network beside its questions on wide screens and below them on phones.

The glass shortcut opens the command menu with a click, Ctrl+K or ⌘K. The profile dashboard uses panel styling and keyboard tabs adapted from [Tallyfold by Illos](THIRD_PARTY/Tallyfold.md). Its seven bars show daily counts for the final week of the current snapshot, from oldest to newest.

The homepage plays the car intro even after a previous skip or completion. Section links, reduced motion and data saving go straight to the portfolio. Open [the intro](https://hitenborkar1406-ops.github.io/Portfolio/#intro) directly or choose Replay intro from the hero or command menu. Devices reporting four or fewer cores or at most 4 GB of memory use lighter rendering. A still of the same scene links to the portfolio if the bundle or WebGL is unavailable.

The terminal accepts `about`, `projects`, `skills` and `resume`. Drag the stack horizontally, tap or hover a card, or focus the canvas and use arrows, Home, End and Escape. Project dialogs include screenshots of the public demos and interactive explanations. The screenshots show demo data. Award dialogs offer the original Hacksagon and Ideathon PDFs alongside the photos. The four course illustrations are separate from the event certificates.

## Contact form

The contact form uses [FormSubmit](https://formsubmit.co/documentation) over HTTPS. Its recipient must activate the form from the inbox before delivery. Validation runs locally, and the form retains the draft if delivery is uncertain. Visitors can also copy the draft or open it in their own mail app. The automated tests use simulated responses and send no email.
