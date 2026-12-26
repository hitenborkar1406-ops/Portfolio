// Fine strands of light carry the dusk colours from the intro into the page.
(function initCurrent() {
  const canvas = document.getElementById('ambientCurrent');
  const toggle = document.getElementById('ambientToggle');
  const main = document.getElementById('mainContent');
  const hero = document.getElementById('hero');
  const ctx = canvas?.getContext('2d');
  if (!ctx || !toggle || !main || !hero || !window.IntersectionObserver || !window.ResizeObserver) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forced = matchMedia('(forced-colors: active), print');
  let width, height, narrow, gold, blue, highlight;
  let visible = false, featured = false, dirty = true;
  let paused = reduced.matches;
  let elapsed = 0, last = 0, request = 0;

  // Keep fine strokes sharp without allocating a full 3x/4x display buffer.
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    narrow = width <= 768;
    const light = document.documentElement.dataset.theme === 'light';
    const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2400000 / (width * height)));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    gold = ctx.createLinearGradient(0, 0, width, 0);
    const colors = light
      ? ['#bf6e12', '#b65e0b', '#c97d16', '#97500c', '#cf8523']
      : ['#bc711a', '#fa9925', '#ffe0a0', '#ef961d', '#ffca70'];
    colors.forEach((color, i) => gold.addColorStop([0, .42, .57, .76, 1][i], color));
    blue = light ? '#426990' : '#7cb8ed';
    highlight = light ? '#a75803' : '#ffde8a';
  }

  // The wave has depth: the far edge lags the near edge, so the strands
  // fold together, fan out and cross as they move across the screen.
  const columns = 112;
  const ridge = new Float32Array(columns + 1);
  const spread = new Float32Array(columns + 1);
  const bend = new Float32Array(columns + 1);
  const { sin, cos, exp, PI } = Math;
  function ribbon(time, warm) {
    const count = narrow ? 28 : 46;
    const depth = (narrow ? Math.min(height, 860) * .65 : height) * (warm ? 1 : .8);
    const phase = warm ? 0 : 2.4;
    const drift = sin(time * .34 + phase);
    const lift = cos(time * .48 + phase);
    for (let i = 0; i <= columns; i++) {
      const u = i / columns;
      const x = narrow ? u * .55 + .15 : u;
      const turn = 1 / (1 + exp(-18 * (x - .535 - .034 * drift)));
      const arc = sin(9.8 * x + phase + .62 * lift);
      const y = .87 - .54 * turn - .092 * arc + .05 * sin(13 * x - time * .56 + phase);
      ridge[i] = narrow ? (y - .18) * Math.min(height, 860) * .62 : y * height;
      spread[i] = depth * (.14 * sin(x * 10.5 + .82 * drift + phase) + .04 * lift);
      bend[i] = depth * (.085 * cos(x * 14 + phase - time * .42));
    }

    const step = width / columns;
    ctx.strokeStyle = warm ? gold : blue;
    for (let row = 0; row < count; row++) {
      const v = row * 2 / (count - 1) - 1;
      const bow = 1 - v * v;
      ctx.beginPath();
      for (let i = 0; i <= columns; i++) {
        ctx.lineTo(i * step, ridge[i] + spread[i] * v + bend[i] * bow);
      }
      const shine = .5 + .5 * cos(7 * v - time * .85 + phase);
      ctx.lineWidth = row % 9 === 0 ? 1.1 : .68;
      ctx.globalAlpha = (warm ? .54 : .23) * (.37 + .63 * shine);
      ctx.stroke();
    }

    // Carry a few bright pulses along the curves, with a soft trailing glow.
    if (warm) {
      ctx.fillStyle = highlight;
      ctx.shadowColor = '#ffb343';
      for (let k = 0; k < (narrow ? 3 : 6); k++) {
        const head = (k * .17 + time * .06) % 1;
        const v = sin(k * 12.8 + 2);
        for (let n = 0; n < 16; n++) {
          const u = head - n * 1.6 / width;
          if (u < 0) break;
          ctx.shadowBlur = n === 0 ? 9 : 0;
          ctx.globalAlpha = .9 * (1 - n / 16);
          ctx.beginPath();
          ctx.arc(u * width, strandY(u, v), n ? 1 : 2.3, 0, PI * 2);
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;
    }

    // Smaller specks drift out of the ribbons.
    ctx.fillStyle = warm ? gold : blue;
    for (let j = 0; j < (narrow ? 84 : 160); j++) {
      const u = (j * .618034 + time * (.024 + .012 * sin(j * 3))) % 1;
      const x = u * width;
      const py = strandY(u, sin(j * 37)) + 15 * sin(j * 7 + time * .6);
      ctx.globalAlpha = (warm ? .85 : .46) * (.65 + .35 * sin(j + time));
      const size = j % 13 === 0 ? 2 : 1.25;
      ctx.fillRect(x, py, size, size);
    }
  }

  function strandY(u, v) {
    const i = Math.floor(u * columns);
    const bow = 1 - v * v;
    const y = ridge[i] + spread[i] * v + bend[i] * bow;
    const next = ridge[i + 1] + spread[i + 1] * v + bend[i + 1] * bow;
    return y + (next - y) * (u * columns - i);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ribbon(elapsed, false);
    ribbon(elapsed, true);
    // Sparse embers drifting above the main wave.
    ctx.fillStyle = gold;
    for (let i = 0; i < (narrow ? 44 : 115); i++) {
      const x = width * ((i * .618034 + .012 * sin(elapsed * .35 + i)) % 1);
      const y = height * (1 - (i * .387 + elapsed * (.01 + .006 * cos(i))) % 1);
      const size = 1.1 + .7 * sin(i * 18);
      ctx.globalAlpha = .42 + .28 * sin(i + elapsed * .9);
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    request = 0;
    const interval = featured ? (narrow ? 40 : 33) : 80;
    if (dirty || now - last >= interval - 1) {
      if (dirty) resize();
      if (last && !paused) elapsed += Math.min(now - last, 100) / 1000;
      last = now;
      draw();
      dirty = false;
    }
    schedule();
  }

  function schedule() {
    if (!visible || forced.matches || document.hidden || (paused && !dirty)) {
      cancelAnimationFrame(request);
      request = last = 0;
    } else if (!request) {
      request = requestAnimationFrame(frame);
    }
  }

  function sync() {
    toggle.hidden = !visible || forced.matches;
    toggle.dataset.paused = String(paused);
    toggle.title = (paused ? 'Play' : 'Pause') + ' background animation';
    toggle.setAttribute('aria-label', toggle.title);
    schedule();
  }

  function refresh() {
    dirty = true;
    schedule();
  }

  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  reduced.addEventListener('change', () => { paused = reduced.matches; sync(); });
  forced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', schedule);
  new ResizeObserver(refresh).observe(canvas);
  new MutationObserver(refresh).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });
  // Begin just before the navigation scrolls into view as the intro fades.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { rootMargin: '0px 0px 160px 0px' }).observe(main);
  const heroThreshold = .35;
  new IntersectionObserver(([entry]) => {
    featured = entry.intersectionRatio >= heroThreshold;
    canvas.classList.toggle('is-hero', featured);
  }, { threshold: heroThreshold }).observe(hero);
  document.documentElement.classList.add('has-current');
  sync();
})();
