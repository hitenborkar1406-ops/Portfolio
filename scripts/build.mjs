import * as esbuild from 'esbuild';

const ENTRIES = [
  ['runtime', 'src/shared/runtime.js'],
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

// Standalone effects (including the 404 page) retain their own runtime.
const sharedReact = {
  name: 'shared-react',
  setup(build) {
    build.onResolve({ filter: /^(react|react-dom|react-dom\/client)$/ }, ({ path }) =>
      ({ path, namespace: 'runtime' }));
    build.onLoad({ filter: /.*/, namespace: 'runtime' }, ({ path }) =>
      ({ contents: `module.exports = window.portfolioRuntime[${JSON.stringify(path)}]` }));
  }
};

async function main() {
  const started = Date.now();
  await Promise.all(ENTRIES.map(async ([name, entry]) => {
    const options = {
      entryPoints: [entry], bundle: true, format: 'iife', minify: !watch,
      outfile: `assets/bundles/${name}.bundle.js`,
      plugins: ['runtime', 'sunset-velocity', 'traffic-wave'].includes(name) ? [] : [sharedReact],
    };
    if (watch) await (await esbuild.context(options)).watch();
    else await esbuild.build(options);
  }));
  console.log(`${watch ? 'Watching' : 'Built'} ${ENTRIES.length} bundles in ${Date.now() - started}ms.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
