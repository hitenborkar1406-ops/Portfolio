// Interpolate cubic curves at build time. The homepage needs no canvas or frame loop.
import { writeFileSync } from 'node:fs';

function sweep(start, end, count, strength) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const coords = start.map((v, j) => Math.round(v + (end[j] - v) * t));
    const opacity = strength * (0.32 + 0.68 * Math.sin(t * Math.PI));
    return '  <path opacity="' + opacity.toFixed(2) + '" d="M' + coords.slice(0, 2).join(' ') +
      'C' + coords.slice(2).join(' ') + '"/>';
  }).join('\n');
}

export function buildContours() {
  const lower = sweep(
    [-20,555, 265,845,485,980,731,586, 956,226,1245,534,1460,177],
    [-20,825, 380,615,456,760,804,763, 1160,766,1268,345,1460,566], 52, 0.65);
  const upper = sweep(
    [490,-30, 1010,90,625,395,1000,464, 1300,518,1200,166,1460,120],
    [868,-30, 1070,100,1000,224,1190,182, 1330,151,1332,12,1460,-12], 34, 0.34);
  writeFileSync('assets/images/contours.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 820" preserveAspectRatio="none" fill="none" stroke-width=".85">
  <defs>
    <linearGradient id="gold" gradientUnits="userSpaceOnUse" x2="1440">
      <stop stop-color="#b98140" stop-opacity=".6"/>
      <stop offset=".28" stop-color="#966333" stop-opacity=".26"/>
      <stop offset=".52" stop-color="#f3b65c"/>
      <stop offset=".75" stop-color="#cc752f"/>
      <stop offset="1" stop-color="#ffcb79"/>
    </linearGradient>
  </defs>
  <g stroke="url(#gold)">
${lower}
${upper}
  </g>
</svg>\n`);
}
