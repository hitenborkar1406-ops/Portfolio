import * as esbuild from 'esbuild';

const ENTRIES = [
  ['portfolio-intro', 'src/features/portfolio-intro/entry/portfolio-intro-entry.jsx'],
  ['traffic-wave', 'src/features/traffic-wave/entry/traffic-wave-entry.jsx'],
  ['hero-showcase', 'src/features/hero-showcase/entry/hero-showcase-entry.jsx'],
  ['projects-bookshelf', 'src/features/projects-bookshelf/entry/projects-bookshelf-entry.jsx'],
  ['stack-spiral', 'src/features/stack-spiral/entry/stack-spiral-entry.jsx'],
  ['activity-reveal', 'src/features/activity-reveal/entry/activity-reveal-entry.jsx'],
  ['profiles-grid', 'src/features/profiles-grid/entry/profiles-grid-entry.jsx'],
  ['formula-stream', 'src/features/formula-stream/entry/formula-stream-entry.jsx'],
  ['achievements-fx', 'src/features/achievements-fx/entry/achievements-fx-entry.jsx'],
  ['about-interactive', 'src/features/about-interactive/entry/about-interactive-entry.jsx'],
  ['contact-fx', 'src/features/contact-fx/entry/contact-fx-entry.jsx'],
  ['navigation-ui', 'src/features/navigation-ui/entry/navigation-ui-entry.jsx'],
  ['sunset-velocity', 'src/features/sunset-velocity/entry/sunset-velocity-entry.jsx'],
];

const watch = process.argv.includes('--watch');

async function main() {
  if (watch) {
    const contexts = await Promise.all(
      ENTRIES.map(([name, entryPoint]) =>
        esbuild.context({
          entryPoints: [entryPoint],
          bundle: true,
          outfile: `assets/bundles/${name}.bundle.js`,
          format: 'iife',
          minify: false,
        })
      )
    );
    await Promise.all(contexts.map((ctx) => ctx.watch()));
    console.log(`Watching ${ENTRIES.length} feature bundles...`);
    return;
  }

  const started = Date.now();
  await Promise.all(
    ENTRIES.map(([name, entryPoint]) =>
      esbuild.build({
        entryPoints: [entryPoint],
        bundle: true,
        outfile: `assets/bundles/${name}.bundle.js`,
        format: 'iife',
        minify: true,
      })
    )
  );
  console.log(`Built ${ENTRIES.length} bundles into assets/bundles/ in ${Date.now() - started}ms.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
