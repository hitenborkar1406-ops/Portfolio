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
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      targetTilt = nx;
    };
    const onMouseEnter = () => {
      boost = 1;
    };
    const onMouseLeave = () => {
      boost = 0;
      targetTilt = 0;
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseenter', onMouseEnter);
    canvas.addEventListener('mouseleave', onMouseLeave);

    // Stars in upper sky
    const stars = Array.from({ length: 55 }, (_, i) => ({
      x: ((i * 197) % 1000) / 1000,
      y: ((i * 313) % 420) / 1000,
      r: (i % 3) * 0.55 + 0.5,
      phase: i * 0.7,
    }));

    // Speed streaks
    const streaks = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 173) % 1000) / 1000,
      y: 0.62 + (((i * 89) % 360) / 1000),
      len: 40 + (i % 5) * 26,
      speed: 0.7 + (i % 4) * 0.35,
    }));

    let last = performance.now();

    const drawCar = (cx: number, cy: number, scale: number, t: number, speedMul: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const bounce = Math.sin(t * 9.5) * 1.4;
      const pitch = Math.sin(t * 4.2) * 0.008;
      ctx.translate(0, bounce);
      ctx.rotate(pitch);

      // Ground shadow under car
      const shadowGrad = ctx.createRadialGradient(0, 34, 12, 0, 34, 155);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
      shadowGrad.addColorStop(0.65, 'rgba(0, 0, 0, 0.45)');
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(0, 34, 155, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rear taillight glow & light trail
      const tailGlow = ctx.createRadialGradient(-118, 4, 2, -145, 6, 70 + speedMul * 25);
      tailGlow.addColorStop(0, 'rgba(255, 45, 55, 0.75)');
      tailGlow.addColorStop(0.4, 'rgba(255, 40, 60, 0.22)');
      tailGlow.addColorStop(1, 'rgba(255, 40, 60, 0)');
      ctx.fillStyle = tailGlow;
      ctx.beginPath();
      ctx.ellipse(-145, 6, 75 + speedMul * 30, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Headlight beam forward
      const beamGrad = ctx.createLinearGradient(125, 8, 340 + speedMul * 60, 22);
      beamGrad.addColorStop(0, 'rgba(255, 225, 150, 0.48)');
      beamGrad.addColorStop(0.5, 'rgba(234, 170, 0, 0.14)');
      beamGrad.addColorStop(1, 'rgba(234, 170, 0, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(128, 4);
      ctx.lineTo(350 + speedMul * 60, -14);
      ctx.lineTo(350 + speedMul * 60, 34);
      ctx.lineTo(128, 16);
      ctx.closePath();
      ctx.fill();

      // Main GT Coupe Body Silhouette (facing right)
      const bodyGrad = ctx.createLinearGradient(0, -34, 0, 24);
      bodyGrad.addColorStop(0, '#f5c36c');
      bodyGrad.addColorStop(0.22, '#d6881c');
      bodyGrad.addColorStop(0.55, '#5b1e36');
      bodyGrad.addColorStop(1, '#180c1c');

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-124, 16);
      ctx.lineTo(-128, -4);
      ctx.quadraticCurveTo(-124, -14, -104, -16); // rear deck + ducktail
      ctx.lineTo(-82, -18);
      ctx.bezierCurveTo(-52, -38, -22, -40, 12, -37); // fastback roofline
      ctx.bezierCurveTo(36, -34, 52, -20, 64, -16); // raked windshield
      ctx.bezierCurveTo(96, -15, 122, -8, 132, 4); // long M4/GT hood
      ctx.quadraticCurveTo(136, 15, 126, 20); // front splitter nose
      ctx.lineTo(96, 20);
      ctx.arc(74, 20, 24, 0, Math.PI, true); // front wheel arch
      ctx.lineTo(-48, 20);
      ctx.arc(-72, 20, 24, 0, Math.PI, true); // rear wheel arch
      ctx.closePath();
      ctx.fill();

      // Specular rim highlight along shoulder line
      ctx.strokeStyle = 'rgba(255, 240, 195, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-108, -14);
      ctx.bezierCurveTo(-54, -36, -16, -37, 14, -34);
      ctx.moveTo(64, -14);
      ctx.bezierCurveTo(94, -12, 118, -6, 127, 2);
      ctx.stroke();

      // Side window glasshouse
      const glassGrad = ctx.createLinearGradient(-40, -34, 30, -14);
      glassGrad.addColorStop(0, '#1e1028');
      glassGrad.addColorStop(0.5, '#3b1c40');
      glassGrad.addColorStop(1, '#120818');
      ctx.fillStyle = glassGrad;
      ctx.beginPath();
      ctx.moveTo(-72, -16);
      ctx.bezierCurveTo(-46, -33, -18, -34, 12, -32);
      ctx.bezierCurveTo(32, -30, 44, -19, 52, -15);
      ctx.closePath();
      ctx.fill();

      // Sunset reflection streak on window
      ctx.fillStyle = 'rgba(255, 195, 110, 0.25)';
      ctx.beginPath();
      ctx.moveTo(-36, -28);
      ctx.lineTo(14, -29);
      ctx.lineTo(26, -18);
      ctx.lineTo(-22, -18);
      ctx.closePath();
      ctx.fill();

      // Tail-light & Headlight LEDs
      ctx.fillStyle = '#ff384c';
      ctx.fillRect(-126, -6, 12, 4);
      ctx.fillStyle = '#fff5d6';
      ctx.beginPath();
      ctx.ellipse(126, 2, 7, 3, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Wheels (rotating 5-spoke alloys)
      const wheelRot = t * (16 + speedMul * 10);
      for (const wx of [-72, 74]) {
        ctx.save();
        ctx.translate(wx, 20);
        // Tire
        ctx.fillStyle = '#09090d';
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
        // Rim
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
        ctx.stroke();
        // Spokes
        ctx.rotate(wheelRot);
        ctx.strokeStyle = 'rgba(255, 232, 175, 0.85)';
        ctx.lineWidth = 1.6;
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 13);
          ctx.stroke();
        }
        ctx.fillStyle = '#eaaa00';
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speedMul = 1 + boost * 0.75;
      time += dt * speedMul;
      currentTilt += (targetTilt - currentTilt) * 0.08;

      const horizonY = height * 0.62;

      // 1. Sunset Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
      sky.addColorStop(0, '#0a0412');
      sky.addColorStop(0.38, '#230926');
      sky.addColorStop(0.72, '#7d1e32');
      sky.addColorStop(0.92, '#d96b27');
      sky.addColorStop(1, '#f5c36c');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, horizonY + 2);

      // 2. Twinkling Stars
      for (const s of stars) {
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2 + s.phase));
        ctx.fillStyle = `rgba(255, 240, 210, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Glowing Horizon Sun (with synthwave/sunset bands)
      const sunX = width * 0.5 - currentTilt * 30;
      const sunY = horizonY - height * 0.03;
      const sunR = Math.min(width, height) * 0.16;

      const sunHalo = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.4);
      sunHalo.addColorStop(0, 'rgba(255, 215, 110, 0.55)');
      sunHalo.addColorStop(0.45, 'rgba(234, 120, 40, 0.22)');
      sunHalo.addColorStop(1, 'rgba(234, 80, 40, 0)');
      ctx.fillStyle = sunHalo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 2.4, 0, Math.PI * 2);
      ctx.fill();

      const sunDisc = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
      sunDisc.addColorStop(0, '#fff2b2');
      sunDisc.addColorStop(0.55, '#f59e0b');
      sunDisc.addColorStop(1, '#db2777');
      ctx.fillStyle = sunDisc;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();

      // 4. Parallax Distant Mountains
      ctx.fillStyle = '#17081c';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      const peaks = [0, 0.14, 0.28, 0.42, 0.56, 0.72, 0.86, 1.0];
      const heights = [0.05, 0.13, 0.07, 0.15, 0.06, 0.14, 0.08, 0.05];
      for (let i = 0; i < peaks.length; i++) {
        ctx.lineTo(peaks[i] * width - currentTilt * 18, horizonY - heights[i] * height);
      }
      ctx.lineTo(width, horizonY);
      ctx.closePath();
      ctx.fill();

      // 5. Highway Asphalt
      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      roadGrad.addColorStop(0, '#14091b');
      roadGrad.addColorStop(0.3, '#0e0713');
      roadGrad.addColorStop(1, '#07040a');
      ctx.fillStyle = roadGrad;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // Horizon glow line
      ctx.fillStyle = 'rgba(245, 195, 108, 0.65)';
      ctx.fillRect(0, horizonY - 1, width, 2);

      // 6. Scrolling Highway Lane Markings & Roadside Reflectors
      const roadH = height - horizonY;
      const laneY = horizonY + roadH * 0.52;
      const dashSpacing = 110;
      const dashOffset = (time * 360) % dashSpacing;
      ctx.fillStyle = 'rgba(234, 170, 0, 0.78)';
      for (let x = -dashOffset; x < width + dashSpacing; x += dashSpacing) {
        ctx.fillRect(x, laneY, 52, 3.5);
      }

      // Guardrail / shoulder posts
      const postSpacing = 140;
      const postOffset = (time * 240) % postSpacing;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(0, horizonY + roadH * 0.14, width, 2);
      for (let x = -postOffset; x < width + postSpacing; x += postSpacing) {
        ctx.fillStyle = 'rgba(255, 190, 80, 0.55)';
        ctx.fillRect(x, horizonY + roadH * 0.11, 3, 12);
      }

      // 7. Moving Speed Streaks
      ctx.lineCap = 'round';
      for (const st of streaks) {
        const sx = ((st.x * width - time * 520 * st.speed) % (width + 180) + width + 180) % (width + 180) - 90;
        const sy = st.y * height;
        ctx.strokeStyle = 'rgba(245, 195, 108, 0.18)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + st.len * speedMul, sy);
        ctx.stroke();
      }

      // 8. Moving Car cruising down the highway
      const carScale = Math.max(0.68, Math.min(1.18, width / 920));
      const carX = width * 0.46 + Math.sin(time * 0.7) * 28 + currentTilt * 36;
      const carY = horizonY + roadH * 0.46;
      drawCar(carX, carY, carScale, time, boost);

      rafId = requestAnimationFrame(render);
    };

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
