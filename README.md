# Hiten Borkar — Portfolio

[Live portfolio](https://hitenborkar1406-ops.github.io/Portfolio/)

A static site about software development, GIS routing, healthcare IoT and 6G security research. The homepage uses HTML for navigation, the main introduction, project summaries and direct contact links. React powers individual interactive features.

## Local development

Use Node.js 22.23 or a compatible newer release.

```sh
npm ci
npm run build
npm test
python3 -m http.server 8173 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8173/). Run `npm run dev` in another terminal to watch the JavaScript and React sources. Run the build again after changing the contour generator.

## Where to edit

- `index.html` contains the portrait, project links, contact information and sharing dialog.
- `styles/tokens.css` and `styles/base.css` contain colors and type defaults. Component styles are in `styles/style.css`, with page layout and theme refinements in `styles/portfolio.css`.
- `scripts/contours.mjs` generates `assets/images/contours.svg` at build time. The route and telemetry illustrations in that directory are original diagrams. They use no map service or live data.
- `scripts/main.js` manages navigation, theme persistence, the portrait terminal, QR sharing and the activity chart. The GitHub and LeetCode figures are a snapshot ending November 23, 2026. Update the chart, counters and profile copy together when refreshing them.
- `src/portfolio.js` imports the active homepage features from `src/features/`. Older visual experiments remain in the source tree for reference. The homepage does not load them.
- `scene.html` loads the optional WebGL meadow. `404.html` uses its own sunset illustration. The existing scene and swipe interaction draw on [OriginKit](https://www.originkit.dev/).
- `assets/downloads/HITEN_RESUME.pdf` is linked throughout the site. The contact form opens an email draft in the visitor’s mail app. It also supports copying the draft.

## Verification and deployment

`npm test` checks all three documents, local assets, navigation targets, the share dialog, activity chart, theme, command search, stack animation controls, gallery, credentials and contact form. Check both themes in a browser as well, especially the 320px mobile layout and the desktop header. Use Ctrl+K or Cmd+K for command search.

The build produces three independent page bundles in `assets/bundles/`. Include the generated files when deploying the static repository to GitHub Pages. Keep relative asset paths so the site works under the `/Portfolio/` project prefix. Vercel redirects are in `vercel.json`.
