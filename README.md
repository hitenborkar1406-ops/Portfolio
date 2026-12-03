# Hiten Borkar — Portfolio

Personal developer portfolio showcasing distributed backend systems, GIS & ML routing, 6G network security research, and interactive WebGL/UI engineering.

**Live:** [hitenborkar1406-ops.github.io/Portfolio](https://hitenborkar1406-ops.github.io/Portfolio/)

---

## Theme & Design System

| Token | Value | Usage |
|-------|-------|-------|
| Obsidian | `#060910` | Primary canvas ground, cards, and glass overlays |
| Warm Ivory | `#F8F5EF` | Primary headings, display typography, and high-contrast body text |
| Marigold Gold | `#F5C36C` | Primary accent, highlights, active states, and interactive glints |
| Electric Cyan | `#38BDF8` | Telemetry, research accents, and kinetic grid highlights |

---

## Project Structure

```text
├── index.html                    # Single-page portfolio entry
├── 404.html                      # Custom 404 page
├── style.css                     # Design system & component styles
├── base.css                      # Resets, typography, and layout foundations
├── tokens.css                    # Color, spacing, and typography tokens
├── main.js                       # Core DOM interactions, dock, theme, and activity matrix
├── package.json                  # Dependencies & esbuild build pipeline
├── vercel.json                   # Vercel edge deployment config
├── assets/
│   ├── avatar.jpg                # Builder portrait
│   ├── fonts.css                 # Self-hosted webfont declarations
│   ├── fonts/                    # WOFF2 subsets
│   ├── images/                   # Project & achievement visuals
│   ├── downloads/
│   │   └── HITEN_RESUME.pdf      # Downloadable resume
│   └── *.bundle.js               # Minified esbuild IIFE bundles
└── src/features/
    ├── portfolio-intro/          # 3D procedural sedan start-up intro (Three.js + GSAP)
    ├── traffic-wave/             # Interactive neon highway WebGL backdrop
    ├── hero-showcase/            # SmokyText name, ScrambleText roles, LinkPreview proof & PixelReveal card
    ├── projects-bookshelf/       # 3D bookshelf project switcher with spread details
    ├── stack-spiral/             # Canvas2D Archimedean SpiralImages tech stack showcase
    ├── profiles-grid/            # 3-column GSAP spotlight profile cards (GitHub, LinkedIn, LeetCode)
    ├── activity-reveal/          # TapReveal switcher for GitHub & LeetCode activity heatmaps
    ├── formula-stream/           # Interactive casual tech-stream canvas backdrop for Profiles
    ├── about-interactive/        # KineticGrid backdrop + SwipeStack card deck for Research & Certs
    └── spring-text/              # Spring-physics section heading reveal
```

---

## Sections (`index.html`)

| Section | ID | Features |
|---------|-----|----------|
| **Hero** | `#hero` | `SmokyText` (`HITEN BORKAR`), `ScrambleText` roles, `LinkPreview` proof strip, and `PixelReveal` + `hiten@arch ~` interactive builder card |
| **Projects** | `#projects` | 3D `BookshelfCoverFlip` showcasing **Smart City Traffic Management** and **Smart IV Drip Monitoring** |
| **Achievements** | `#achievements` | Event photos and competition results for Hacksagon 2026 (2nd place) and the RCOEM TBI Ideathon (2nd runner-up) |
| **My Stack** | `#my-stack` | Interactive `SpiralImages` vortex + categorized stack pills |
| **Profiles & Activity** | `#profiles` | 3-column spotlight cards + `TapReveal` GitHub/LeetCode heatmaps over `FormulaStream` tech backdrop |
| **About** | `#about` | `KineticGrid` reactive backdrop, Education timeline (`8.53 CGPA`), and draggable `SwipeStack` for 6G Research & Certifications |
| **Contact** | `#contact` | `C-O-N-T-A-C-T` 3D social flip bar, 1-click Copy Email, Resume PDF, and Share QR dialog |

---

## Build & Development

```bash
# Install dependencies
npm install

# Build the production bundles into assets/
npm run build
```

**Compiled Bundles (`assets/`):**
- `portfolio-intro.bundle.js` — 3D sedan start-up sequence
- `traffic-wave.bundle.js` — Interactive neon highway backdrop
- `hero-showcase.bundle.js` — `SmokyText`, `ScrambleText`, `LinkPreview`, and `PixelReveal` builder card
- `projects-bookshelf.bundle.js` — 3D bookshelf project showcase
- `stack-spiral.bundle.js` — `SpiralImages` tech stack vortex
- `profiles-grid.bundle.js` — 3-column spotlight profile cards
- `activity-reveal.bundle.js` — `TapReveal` GitHub/LeetCode switcher
- `formula-stream.bundle.js` — Casual tech-stream canvas backdrop
- `about-interactive.bundle.js` — `KineticGrid` + `SwipeStack` credential deck
- `spring-text.bundle.js` — Spring-physics heading animations
