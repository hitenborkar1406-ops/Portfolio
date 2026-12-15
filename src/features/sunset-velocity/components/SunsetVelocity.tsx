import React, { useEffect, useRef } from 'react';

export default function SunsetVelocity() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;
    let boost = 0;
    let targetTilt = 0;
    let currentTilt = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      targetTilt = nx;
    };
    const onMouseEnter = () => {
      boost = 1;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    };
    const onMouseLeave = () => { boost = 0; targetTilt = 0; };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseenter', onMouseEnter);
    canvas.addEventListener('mouseleave', onMouseLeave);

    // Stars with varying warmth
    const stars = Array.from({ length: 80 }, (_, i) => ({
      x: ((i * 197 + 43) % 1000) / 1000,
      y: ((i * 313 + 71) % 450) / 1000,
      r: (i % 4) * 0.45 + 0.4,
      phase: i * 0.7,
      warm: i % 5 < 2, // some warm-tinted stars
    }));

    // Speed streaks (more varied)
    const streaks = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 173 + 29) % 1000) / 1000,
      y: 0.60 + (((i * 89 + 41) % 380) / 1000),
      len: 35 + (i % 6) * 24,
      speed: 0.6 + (i % 5) * 0.3,
      alpha: 0.08 + (i % 3) * 0.06,
    }));

    // Dust/particle sparkles near road
    const dust = Array.from({ length: 30 }, (_, i) => ({
      x: ((i * 251 + 17) % 1000) / 1000,
      y: ((i * 137 + 53) % 300) / 1000,
      r: 0.6 + (i % 3) * 0.4,
      speed: 0.3 + (i % 4) * 0.25,
      phase: i * 1.3,
    }));

    let last = performance.now();
    const stopAt = last + 4500;

    // ── Draw a detailed BMW M4 GT silhouette (facing right) ──
    const drawCar = (cx: number, cy: number, scale: number, t: number, speedMul: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const bounce = Math.sin(t * 9.5) * 1.2;
      const pitch = Math.sin(t * 4.2) * 0.006;
      ctx.translate(0, bounce);
      ctx.rotate(pitch);

      // Ground shadow
      const shadowGrad = ctx.createRadialGradient(0, 36, 10, 0, 36, 160);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.9)');
      shadowGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.5)');
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(0, 36, 160, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rear taillight glow & trailing bloom
      const tailGlow = ctx.createRadialGradient(-125, 2, 3, -160, 4, 85 + speedMul * 30);
      tailGlow.addColorStop(0, 'rgba(255, 35, 50, 0.85)');
      tailGlow.addColorStop(0.3, 'rgba(255, 30, 55, 0.3)');
      tailGlow.addColorStop(0.7, 'rgba(200, 20, 40, 0.08)');
      tailGlow.addColorStop(1, 'rgba(200, 20, 40, 0)');
      ctx.fillStyle = tailGlow;
      ctx.beginPath();
      ctx.ellipse(-155, 4, 90 + speedMul * 35, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Headlight beam (warm golden cone)
      ctx.save();
      const beamLen = 320 + speedMul * 80;
      const beamGrad = ctx.createLinearGradient(130, 6, 130 + beamLen, 20);
      beamGrad.addColorStop(0, 'rgba(255, 230, 160, 0.52)');
      beamGrad.addColorStop(0.3, 'rgba(234, 180, 40, 0.18)');
      beamGrad.addColorStop(0.7, 'rgba(234, 170, 0, 0.06)');
      beamGrad.addColorStop(1, 'rgba(234, 170, 0, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(132, 2);
      ctx.lineTo(130 + beamLen, -20);
      ctx.lineTo(130 + beamLen, 38);
      ctx.lineTo(132, 18);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // ── Main BMW M4 GT body ──
      // São Paulo Yellow gradient with cinematic sunset reflections
      const bodyGrad = ctx.createLinearGradient(0, -38, 0, 28);
      bodyGrad.addColorStop(0, '#ede76a');
      bodyGrad.addColorStop(0.15, '#d4c726');
      bodyGrad.addColorStop(0.4, '#c8a81c');
      bodyGrad.addColorStop(0.65, '#7a4216');
      bodyGrad.addColorStop(1, '#1c0e10');

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      // Start at rear bumper bottom
      ctx.moveTo(-130, 20);
      // Rear bumper (slightly concave diffuser)
      ctx.lineTo(-134, 6);
      ctx.quadraticCurveTo(-134, -4, -126, -8);
      // Trunk/deck lid
      ctx.lineTo(-108, -14);
      // C-pillar fastback sweep (smooth curve up to roof)
      ctx.bezierCurveTo(-88, -18, -68, -38, -32, -42);
      // Roof (long flat with very slight arc)
      ctx.bezierCurveTo(-10, -44, 8, -44, 18, -42);
      // A-pillar: steeply raked windshield
      ctx.bezierCurveTo(38, -38, 56, -24, 68, -18);
      // Long BMW M4 hood (hood is ~40% of the car)
      ctx.bezierCurveTo(82, -16, 108, -12, 128, -6);
      // Nose: aggressive low front end
      ctx.quadraticCurveTo(136, -2, 138, 6);
      // Front splitter lip
      ctx.quadraticCurveTo(140, 18, 132, 22);
      // Front wheel arch
      ctx.lineTo(102, 22);
      ctx.arc(80, 22, 24, 0, Math.PI, true);
      ctx.lineTo(56, 22);
      // Underbody between axles
      ctx.lineTo(-42, 22);
      // Rear wheel arch
      ctx.arc(-66, 22, 26, 0, Math.PI, true);
      ctx.lineTo(-92, 22);
      ctx.closePath();
      ctx.fill();

      // Shoulder/character line highlight (crisp specular edge)
      ctx.strokeStyle = 'rgba(255, 248, 210, 0.7)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-112, -12);
      ctx.bezierCurveTo(-84, -16, -66, -36, -30, -40);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(68, -16);
      ctx.bezierCurveTo(88, -14, 112, -10, 130, -4);
      ctx.stroke();

      // Lower body line
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-92, 12);
      ctx.lineTo(56, 12);
      ctx.stroke();

      // Side window/greenhouse
      const glassGrad = ctx.createLinearGradient(-30, -38, 20, -16);
      glassGrad.addColorStop(0, '#1a0c24');
      glassGrad.addColorStop(0.3, '#3d1840');
      glassGrad.addColorStop(0.7, '#2a1030');
      glassGrad.addColorStop(1, '#0e0614');
      ctx.fillStyle = glassGrad;
      ctx.beginPath();
      ctx.moveTo(-78, -16);
      ctx.bezierCurveTo(-62, -34, -34, -38, -10, -38);
      ctx.bezierCurveTo(8, -38, 28, -34, 48, -22);
      ctx.lineTo(56, -16);
      ctx.closePath();
      ctx.fill();

      // B-pillar divider
      ctx.strokeStyle = 'rgba(200, 180, 60, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, -38);
      ctx.lineTo(-10, -16);
      ctx.stroke();

      // Sunset reflection streak on window
      ctx.fillStyle = 'rgba(255, 200, 120, 0.22)';
      ctx.beginPath();
      ctx.moveTo(-48, -32);
      ctx.lineTo(-6, -34);
      ctx.lineTo(6, -22);
      ctx.lineTo(-34, -20);
      ctx.closePath();
      ctx.fill();

      // Kidney grille area (dark with chrome trim)
      ctx.fillStyle = '#080608';
      ctx.beginPath();
      ctx.moveTo(126, -4);
      ctx.quadraticCurveTo(136, 0, 136, 10);
      ctx.lineTo(132, 14);
      ctx.lineTo(118, 14);
      ctx.lineTo(118, -2);
      ctx.closePath();
      ctx.fill();
      // Chrome grille surround
      ctx.strokeStyle = 'rgba(220, 210, 180, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(126, -3);
      ctx.quadraticCurveTo(135, 1, 135, 10);
      ctx.stroke();

      // Tail-light LED strip
      ctx.fillStyle = '#ff2838';
      ctx.shadowColor = '#ff2838';
      ctx.shadowBlur = 8;
      ctx.fillRect(-132, -6, 16, 4);
      ctx.fillRect(-132, 0, 10, 2);
      ctx.shadowBlur = 0;

      // Headlight (crisp LED with corona)
      ctx.fillStyle = '#fffae0';
      ctx.shadowColor = '#fff4c0';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.ellipse(132, 2, 8, 3.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // DRL accent strip
      ctx.strokeStyle = '#fff8d0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(120, -4);
      ctx.lineTo(132, 0);
      ctx.stroke();

      // ── Wheels (rotating multi-spoke alloys) ──
      const wheelRot = t * (18 + speedMul * 12);
      for (const [wx, wr] of [[-66, 22], [80, 20]] as [number, number][]) {
        ctx.save();
        ctx.translate(wx, 22);
        // Tire
        ctx.fillStyle = '#060608';
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.fill();
        // Tire sidewall detail
        ctx.strokeStyle = 'rgba(40, 40, 50, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, wr - 2, 0, Math.PI * 2);
        ctx.stroke();
        // Rim barrel
        ctx.strokeStyle = '#b89c30';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, wr * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        // Rotating multi-spoke
        ctx.save();
        ctx.rotate(wheelRot);
        ctx.strokeStyle = 'rgba(255, 240, 185, 0.8)';
        ctx.lineWidth = 1.4;
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * wr * 0.64, Math.sin(a) * wr * 0.64);
          ctx.stroke();
        }
        // Center cap
        ctx.fillStyle = '#d4a620';
        ctx.beginPath();
        ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.restore();
      }

      // Ground reflection (subtle mirror effect under car)
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.scale(1, -0.3);
      ctx.translate(0, -190);
      const reflGrad = ctx.createLinearGradient(0, 0, 0, 30);
      reflGrad.addColorStop(0, '#c8a81c');
      reflGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = reflGrad;
      ctx.fillRect(-130, 0, 270, 30);
      ctx.restore();

      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speedMul = 1 + boost * 0.75;
      time += dt * speedMul;
      currentTilt += (targetTilt - currentTilt) * 0.08;

      const horizonY = height * 0.58;

      // 1. Rich layered sunset sky
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
      sky.addColorStop(0, '#060210');
      sky.addColorStop(0.18, '#0e0320');
      sky.addColorStop(0.38, '#250832');
      sky.addColorStop(0.55, '#5c143a');
      sky.addColorStop(0.72, '#a82e28');
      sky.addColorStop(0.88, '#d96b1a');
      sky.addColorStop(0.96, '#f0a830');
      sky.addColorStop(1, '#f5cf6c');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, horizonY + 2);

      // 2. Twinkling stars with warmth variation
      for (const s of stars) {
        const alpha = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(time * 1.8 + s.phase));
        const col = s.warm
          ? `rgba(255, 230, 190, ${alpha.toFixed(2)})`
          : `rgba(230, 240, 255, ${alpha.toFixed(2)})`;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Dramatic sun with layered halos and synthwave lines
      const sunX = width * 0.5 - currentTilt * 35;
      const sunY = horizonY - height * 0.02;
      const sunR = Math.min(width, height) * 0.17;

      // Outer atmospheric halo
      const outerHalo = ctx.createRadialGradient(sunX, sunY, sunR * 0.1, sunX, sunY, sunR * 3.0);
      outerHalo.addColorStop(0, 'rgba(255, 220, 120, 0.4)');
      outerHalo.addColorStop(0.3, 'rgba(255, 140, 50, 0.15)');
      outerHalo.addColorStop(0.6, 'rgba(200, 60, 80, 0.05)');
      outerHalo.addColorStop(1, 'rgba(100, 20, 40, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 3.0, 0, Math.PI * 2);
      ctx.fill();

      // Inner sun disc
      const sunDisc = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
      sunDisc.addColorStop(0, '#fff8c8');
      sunDisc.addColorStop(0.3, '#ffcc40');
      sunDisc.addColorStop(0.6, '#f07020');
      sunDisc.addColorStop(1, '#c02060');
      ctx.fillStyle = sunDisc;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();

      // Synthwave horizontal scan lines through the sun
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      const lineGap = sunR * 0.14;
      for (let ly = sunY - sunR * 0.6; ly < sunY + sunR; ly += lineGap) {
        const prog = (ly - (sunY - sunR)) / (sunR * 2);
        if (prog < 0.4) continue;
        const lineAlpha = prog * prog * 0.65;
        ctx.fillStyle = `rgba(0, 0, 0, ${lineAlpha.toFixed(2)})`;
        ctx.fillRect(sunX - sunR, ly, sunR * 2, 2);
      }
      ctx.restore();

      // 4. Layered parallax mountains (3 layers for depth)
      // Far mountains (faded)
      ctx.fillStyle = 'rgba(18, 6, 22, 0.6)';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      const farPeaks = [0, 0.1, 0.22, 0.35, 0.48, 0.6, 0.75, 0.88, 1.0];
      const farH = [0.04, 0.10, 0.06, 0.13, 0.08, 0.15, 0.07, 0.11, 0.04];
      for (let i = 0; i < farPeaks.length; i++) {
        ctx.lineTo(farPeaks[i] * width - currentTilt * 10, horizonY - farH[i] * height);
      }
      ctx.lineTo(width, horizonY);
      ctx.closePath();
      ctx.fill();

      // Near mountains (darker, more defined)
      ctx.fillStyle = '#11061a';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      const nearPeaks = [0, 0.14, 0.3, 0.46, 0.58, 0.72, 0.86, 1.0];
      const nearH = [0.03, 0.09, 0.05, 0.12, 0.04, 0.10, 0.06, 0.03];
      for (let i = 0; i < nearPeaks.length; i++) {
        ctx.lineTo(nearPeaks[i] * width - currentTilt * 20, horizonY - nearH[i] * height);
      }
      ctx.lineTo(width, horizonY);
      ctx.closePath();
      ctx.fill();

      // 5. Highway with atmospheric perspective
      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      roadGrad.addColorStop(0, '#120818');
      roadGrad.addColorStop(0.15, '#0e0614');
      roadGrad.addColorStop(0.5, '#09040d');
      roadGrad.addColorStop(1, '#050308');
      ctx.fillStyle = roadGrad;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // Warm horizon glow line
      const hGlowGrad = ctx.createLinearGradient(0, horizonY - 3, 0, horizonY + 3);
      hGlowGrad.addColorStop(0, 'rgba(245, 200, 110, 0)');
      hGlowGrad.addColorStop(0.5, 'rgba(245, 195, 108, 0.75)');
      hGlowGrad.addColorStop(1, 'rgba(234, 160, 60, 0)');
      ctx.fillStyle = hGlowGrad;
      ctx.fillRect(0, horizonY - 3, width, 6);

      // Road surface texture lines
      const roadH = height - horizonY;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let y = horizonY + 20; y < height; y += 18) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 6. Lane markings (animated scrolling)
      const laneY = horizonY + roadH * 0.50;
      const dashSpacing = 105;
      const dashOffset = (time * 380) % dashSpacing;
      ctx.fillStyle = 'rgba(234, 170, 0, 0.82)';
      for (let x = -dashOffset; x < width + dashSpacing; x += dashSpacing) {
        ctx.fillRect(x, laneY, 50, 3.5);
      }
      // Second lane (further away)
      const lane2Y = horizonY + roadH * 0.28;
      const dash2Spacing = 80;
      const dash2Offset = (time * 280) % dash2Spacing;
      ctx.fillStyle = 'rgba(234, 170, 0, 0.35)';
      for (let x = -dash2Offset; x < width + dash2Spacing; x += dash2Spacing) {
        ctx.fillRect(x, lane2Y, 32, 2);
      }

      // Guardrail with reflector posts
      const postSpacing = 130;
      const postOffset = (time * 260) % postSpacing;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.fillRect(0, horizonY + roadH * 0.12, width, 1.5);
      for (let x = -postOffset; x < width + postSpacing; x += postSpacing) {
        // Post
        ctx.fillStyle = 'rgba(100, 100, 110, 0.4)';
        ctx.fillRect(x, horizonY + roadH * 0.08, 2.5, 14);
        // Reflector
        ctx.fillStyle = 'rgba(255, 200, 80, 0.65)';
        ctx.fillRect(x - 0.5, horizonY + roadH * 0.09, 3.5, 3.5);
      }

      // Road edge marking (white)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(0, horizonY + roadH * 0.72, width, 2);

      // 7. Speed streaks
      ctx.lineCap = 'round';
      for (const st of streaks) {
        const sx = ((st.x * width - time * 540 * st.speed) % (width + 200) + width + 200) % (width + 200) - 100;
        const sy = st.y * height;
        ctx.strokeStyle = `rgba(245, 200, 120, ${st.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + st.len * speedMul, sy);
        ctx.stroke();
      }

      // 8. Dust sparkles near the road
      for (const d of dust) {
        const dx = ((d.x * width - time * 180 * d.speed) % (width + 100) + width + 100) % (width + 100) - 50;
        const dy = horizonY + roadH * 0.3 + d.y * roadH * 0.5;
        const sparkle = 0.15 + 0.4 * (0.5 + 0.5 * Math.sin(time * 3.5 + d.phase));
        ctx.fillStyle = `rgba(255, 220, 150, ${sparkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(dx, dy, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 9. The car cruising
      const carScale = Math.max(0.72, Math.min(1.22, width / 880));
      const carX = width * 0.44 + Math.sin(time * 0.65) * 24 + currentTilt * 40;
      const carY = horizonY + roadH * 0.48;
      drawCar(carX, carY, carScale, time, boost);

      // 10. Atmospheric fog/haze near horizon
      const fogGrad = ctx.createLinearGradient(0, horizonY - height * 0.08, 0, horizonY + roadH * 0.15);
      fogGrad.addColorStop(0, 'rgba(200, 100, 50, 0)');
      fogGrad.addColorStop(0.5, 'rgba(180, 80, 40, 0.06)');
      fogGrad.addColorStop(1, 'rgba(100, 40, 30, 0)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, horizonY - height * 0.08, width, height * 0.08 + roadH * 0.15);

      if (!reduceMotion.matches && (now < stopAt || boost)) rafId = requestAnimationFrame(render);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseenter', onMouseEnter);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
      }}
    />
  );
}
