import * as esbuild from 'esbuild';
import { buildContours } from './contours.mjs';

const options = {
  entryPoints: {
    portfolio: 'src/portfolio.js',
    'portfolio-intro': 'src/features/portfolio-intro/entry/portfolio-intro-entry.jsx',
    'sunset-velocity': 'src/features/sunset-velocity/entry/sunset-velocity-entry.jsx',
  },
  entryNames: '[name].bundle',
  outdir: 'assets/bundles',
  bundle: true,
  format: 'iife',
  minify: true,
  logLevel: 'info',
};

buildContours();
if (process.argv.includes('--watch')) {
  const context = await esbuild.context(options);
  await context.watch();
} else {
  await esbuild.build(options);
}
