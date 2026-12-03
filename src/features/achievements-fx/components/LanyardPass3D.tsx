import * as React from "react";
import * as THREE from "three";

export type HonorId = "hacksagon" | "ideathon";

interface LanyardPass3DProps {
  honorId: HonorId;
  activePhotoCode: string;
  flipTrigger: number;
  onPassClick?: () => void;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function buildStrapTexture(honorId: HonorId): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    const accent = honorId === "hacksagon" ? "#EAAA00" : "#38BDF8";
    ctx.fillStyle = honorId === "hacksagon" ? "#161B2E" : "#0F1B2E";
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle fabric weave
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 3;
    for (let y = -256; y < 768; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + 110);
      ctx.stroke();
    }

    // Center braided ribbon stripe
    ctx.fillStyle = accent;
    ctx.fillRect(96, 0, 64, 512);
    ctx.fillStyle = "#0B101D";
    ctx.fillRect(106, 0, 44, 512);

    ctx.save();
    ctx.translate(128, 256);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = accent;
    ctx.font = "800 26px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      honorId === "hacksagon" ? "HACKSAGON // 2026" : "IDEATHON // RCOEM TBI",
      0,
      0
    );
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCardFaceTexture(honorId: HonorId, side: "front" | "back"): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1440;
  const ctx = c.getContext("2d");

  if (ctx) {
    const isHacksagon = honorId === "hacksagon";
    const accent = isHacksagon ? "#EAAA00" : "#38BDF8";
    const secondary = isHacksagon ? "#FDE68A" : "#BAE6FD";

    // Crisp slate base gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 1440);
    bgGrad.addColorStop(0, "#1A2238");
    bgGrad.addColorStop(0.5, "#0D1322");
    bgGrad.addColorStop(1, "#070B14");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1440);

    // Warm/cool ambient glow orb behind rank emblem
    const rad = ctx.createRadialGradient(512, 430, 50, 512, 430, 620);
    rad.addColorStop(0, isHacksagon ? "rgba(234,170,0,0.28)" : "rgba(56,189,248,0.28)");
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1024, 1440);

    // Outer frame bevel
    drawRoundedRect(ctx, 36, 36, 952, 1368, 48);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.stroke();

    // Lanyard punch cutout visual
    drawRoundedRect(ctx, 392, 58, 240, 36, 18);
    ctx.fillStyle = "#04060C";
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    if (side === "front") {
      // Event Header Foil Band
      const foil = ctx.createLinearGradient(88, 140, 936, 200);
      foil.addColorStop(0, isHacksagon ? "#D97706" : "#0284C7");
      foil.addColorStop(0.5, secondary);
      foil.addColorStop(1, accent);
      drawRoundedRect(ctx, 88, 138, 848, 72, 18);
      ctx.fillStyle = foil;
      ctx.fill();

      ctx.fillStyle = "#070A12";
      ctx.font = "800 32px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        isHacksagon ? "NATIONAL HACKATHON · ABV-IIITM" : "RCOEM TECHNOLOGY BUSINESS INCUBATOR",
        512,
        175
      );

      // Large Bold Podium Seal
      ctx.beginPath();
      ctx.arc(512, 420, 144, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(8, 12, 22, 0.9)";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 7;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = "800 124px Georgia, serif";
      ctx.fillText(isHacksagon ? "#2" : "#3", 512, 405);
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 28px monospace";
      ctx.fillText("2026 PODIUM", 512, 492);

      // Main Title
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 78px Georgia, serif";
      ctx.fillText(isHacksagon ? "HACKSAGON 2026" : "IDEATHON RCOEM", 512, 650);

      // Placement Pill
      drawRoundedRect(ctx, 222, 712, 580, 70, 35);
      ctx.fillStyle = isHacksagon ? "rgba(234,170,0,0.18)" : "rgba(56,189,248,0.18)";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.fillStyle = secondary;
      ctx.font = "700 34px monospace";
      ctx.fillText(isHacksagon ? "2ND PLACE WINNER" : "2ND RUNNER-UP", 512, 748);

      // Clean Divider
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(88, 845);
      ctx.lineTo(936, 845);
      ctx.stroke();

      // Holder Name + Role
      ctx.textAlign = "left";
      ctx.fillStyle = "#94A3B8";
      ctx.font = "700 26px monospace";
      ctx.fillText("CREDENTIAL HOLDER", 88, 908);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 58px system-ui, sans-serif";
      ctx.fillText("HITEN BORKAR", 88, 976);

      ctx.fillStyle = accent;
      ctx.font = "700 30px monospace";
      ctx.fillText("SYSTEMS & IOT LEAD  //  RBU CSE", 88, 1034);

      // Bottom Stat Strip
      drawRoundedRect(ctx, 88, 1100, 408, 130, 20);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 2;
      ctx.stroke();

      drawRoundedRect(ctx, 528, 1100, 408, 130, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#94A3B8";
      ctx.font = "600 24px monospace";
      ctx.fillText("SCALE", 120, 1140);
      ctx.fillText("PROJECT", 560, 1140);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 36px system-ui, sans-serif";
      ctx.fillText(isHacksagon ? "2,100+ Teams" : "TBI Finals", 120, 1194);
      ctx.fillText("Smart IV Drip", 560, 1194);

      // Barcode footer
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      let bx = 88;
      for (let i = 0; i < 42; i++) {
        const w = (i * 7 + (isHacksagon ? 3 : 5)) % 4 === 0 ? 10 : 4;
        ctx.fillRect(bx, 1280, w, 68);
        bx += w + 7;
      }
      ctx.textAlign = "right";
      ctx.fillStyle = accent;
      ctx.font = "700 30px monospace";
      ctx.fillText(isHacksagon ? "PASS // HSG-02" : "PASS // TBI-03", 936, 1316);
    } else {
      // Back Side: Hardware Blueprint Specs
      ctx.textAlign = "left";
      ctx.fillStyle = accent;
      ctx.font = "700 30px monospace";
      ctx.fillText("SYSTEM VERIFICATION  //  BACK", 88, 178);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 58px Georgia, serif";
      ctx.fillText("Smart IV Drip Monitor", 88, 260);

      const specs = isHacksagon
        ? [
            ["EVENT", "Hacksagon 2026 (ABV-IIITM)"],
            ["RESULT", "2nd Place · 2,100+ Teams"],
            ["MCU", "ESP32 Dual-Core Wi-Fi / BLE"],
            ["BUS", "MQTT Live Clinical Alerts"],
            ["SAFETY", "Auto-Valve Backflow Stop"],
          ]
        : [
            ["EVENT", "RCOEM TBI Ideathon 2026"],
            ["RESULT", "2nd Runner-up Winner"],
            ["FOCUS", "Automated Hospital Flow"],
            ["HARDWARE", "Load Cell + Valve Actuator"],
            ["IMPACT", "Real-Time Nurse Alerting"],
          ];

      let sy = 380;
      for (const [k, v] of specs) {
        drawRoundedRect(ctx, 88, sy - 46, 848, 128, 18);
        ctx.fillStyle = "rgba(255,255,255,0.045)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = "700 28px monospace";
        ctx.fillText(k, 122, sy + 18);

        ctx.fillStyle = "#F8FAFC";
        ctx.font = "600 34px system-ui, sans-serif";
        ctx.fillText(v, 330, sy + 18);
        sy += 156;
      }

      drawRoundedRect(ctx, 88, 1210, 848, 114, 22);
      ctx.fillStyle = "rgba(52, 211, 153, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.5)";
      ctx.stroke();

      ctx.fillStyle = "#34D399";
      ctx.font = "700 30px monospace";
      ctx.textAlign = "center";
      ctx.fillText("● DRAG & THROW  ·  CLICK TO FLIP", 512, 1270);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function LanyardPass3D({
  honorId,
  flipTrigger,
  onPassClick,
}: LanyardPass3DProps) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const controlRef = React.useRef({
    honorId,
    spinImpulse: 0,
    swingImpulse: 0,
    flipTargetOffset: 0,
  });

  React.useEffect(() => {
    controlRef.current.honorId = honorId;
    controlRef.current.swingImpulse = 0.08;
    controlRef.current.spinImpulse = 0.19;
  }, [honorId]);

  React.useEffect(() => {
    if (flipTrigger > 0) {
      controlRef.current.flipTargetOffset += Math.PI;
      controlRef.current.spinImpulse = 0.24;
    }
  }, [flipTrigger]);

  React.useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    canvas.className = "ach-lanyard-canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0.18, 0.05, 5.25);
    camera.lookAt(0, 0, 0);

    // 3-point studio lighting so the beveled edge & card sheen read crisply in 3D
    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.95));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(3.2, 4.2, 5.5);
    scene.add(keyLight);

    const rimLightGold = new THREE.DirectionalLight(0xeaaa00, 1.65);
    rimLightGold.position.set(-3.8, 1.5, 2.5);
    scene.add(rimLightGold);

    const rimLightCyan = new THREE.DirectionalLight(0x38bdf8, 1.45);
    rimLightCyan.position.set(3.5, -1.8, -2.2);
    scene.add(rimLightCyan);

    const texCache: Record<
      HonorId,
      { strap: THREE.CanvasTexture; front: THREE.CanvasTexture; back: THREE.CanvasTexture }
    > = {
      hacksagon: {
        strap: buildStrapTexture("hacksagon"),
        front: buildCardFaceTexture("hacksagon", "front"),
        back: buildCardFaceTexture("hacksagon", "back"),
      },
      ideathon: {
        strap: buildStrapTexture("ideathon"),
        front: buildCardFaceTexture("ideathon", "front"),
        back: buildCardFaceTexture("ideathon", "back"),
      },
    };

    // Dual-strap V-yoke Verlet Pendulum
    const segCount = 5;
    const segLen = 0.25;
    const pinTop = new THREE.Vector3(0, 2.38, 0);
    const pinLeft = new THREE.Vector3(-0.62, 2.52, -0.18);
    const pinRight = new THREE.Vector3(0.62, 2.52, 0.14);

    const nodes = Array.from({ length: segCount + 1 }, (_, i) => ({
      pos: new THREE.Vector3(0, pinTop.y - i * segLen, 0),
      prev: new THREE.Vector3(0, pinTop.y - i * segLen, 0),
    }));

    const strapMat = new THREE.MeshStandardMaterial({
      map: texCache[controlRef.current.honorId].strap,
      roughness: 0.65,
      metalness: 0.18,
    });

    const leftCurve = new THREE.CatmullRomCurve3([
      pinLeft.clone(),
      new THREE.Vector3(),
      nodes[segCount].pos.clone(),
    ]);
    const rightCurve = new THREE.CatmullRomCurve3([
      pinRight.clone(),
      new THREE.Vector3(),
      nodes[segCount].pos.clone(),
    ]);

    const leftStrap = new THREE.Mesh(new THREE.TubeGeometry(leftCurve, 18, 0.048, 8, false), strapMat);
    const rightStrap = new THREE.Mesh(new THREE.TubeGeometry(rightCurve, 18, 0.048, 8, false), strapMat);
    scene.add(leftStrap, rightStrap);

    // Metallic clasp & swivel assembly
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.94,
      roughness: 0.18,
    });

    const badgePivot = new THREE.Group();
    scene.add(badgePivot);

    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.025, 14, 28), metalMat);
    ringMesh.position.set(0, -0.02, 0);
    badgePivot.add(ringMesh);

    const claspMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.085), metalMat);
    claspMesh.position.set(0, -0.16, 0);
    badgePivot.add(claspMesh);

    const cardW = 1.92;
    const cardH = 2.7;
    const cardThickness = 0.055;

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: texCache[controlRef.current.honorId].front,
      roughness: 0.18,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const backMat = new THREE.MeshPhysicalMaterial({
      map: texCache[controlRef.current.honorId].back,
      roughness: 0.2,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
    });
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.85,
      roughness: 0.24,
    });

    const cardBody = new THREE.Mesh(
      new THREE.BoxGeometry(cardW, cardH, cardThickness),
      [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]
    );
    cardBody.position.set(0, -0.24 - cardH / 2, 0);
    badgePivot.add(cardBody);

    let dragging = false;
    let pointerStart = { x: 0, y: 0, moved: false };
    const pointerWorld = new THREE.Vector3();
    const grabOffset = new THREE.Vector3();
    let spinYaw = 0.24; // slight angled rest so 3D depth & metallic bezel catch light right away
    let spinVel = 0;
    let cardRoll = 0;
    let cardPitch = 0;
    let appliedHonor: HonorId = controlRef.current.honorId;
    let lastFlipOffset = controlRef.current.flipTargetOffset;

    const screenToWorldAtZ0 = (clientX: number, clientY: number, out: THREE.Vector3) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      out.set(ndcX, ndcY, 0.5).unproject(camera);
      const dir = out.sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      out.copy(camera.position).add(dir.multiplyScalar(dist));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      pointerStart = { x: e.clientX, y: e.clientY, moved: false };
      screenToWorldAtZ0(e.clientX, e.clientY, pointerWorld);
      grabOffset.copy(nodes[segCount].pos).sub(pointerWorld);
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      if (
        Math.abs(e.clientX - pointerStart.x) > 8 ||
        Math.abs(e.clientY - pointerStart.y) > 8
      ) {
        pointerStart.moved = true;
      }
      const prevX = pointerWorld.x;
      screenToWorldAtZ0(e.clientX, e.clientY, pointerWorld);
      spinVel += (pointerWorld.x - prevX) * 0.48;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
      if (!pointerStart.moved) {
        spinVel += 0.25;
        controlRef.current.flipTargetOffset += Math.PI;
        onPassClick?.();
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 460;
      renderer?.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    let time = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;
      time += 0.016;

      if (appliedHonor !== controlRef.current.honorId) {
        appliedHonor = controlRef.current.honorId;
        const set = texCache[appliedHonor];
        strapMat.map = set.strap;
        strapMat.needsUpdate = true;
        frontMat.map = set.front;
        frontMat.needsUpdate = true;
        backMat.map = set.back;
        backMat.needsUpdate = true;
      }

      if (controlRef.current.flipTargetOffset !== lastFlipOffset) {
        lastFlipOffset = controlRef.current.flipTargetOffset;
        spinVel += 0.22;
      }

      if (controlRef.current.swingImpulse !== 0) {
        nodes[segCount].prev.x -= controlRef.current.swingImpulse;
        controlRef.current.swingImpulse = 0;
      }
      if (controlRef.current.spinImpulse !== 0) {
        spinVel += controlRef.current.spinImpulse;
        controlRef.current.spinImpulse = 0;
      }

      const damping = 0.985;
      const gravityY = -0.02;
      const breezeX = Math.sin(time * 1.4) * 0.00045;

      for (let i = 1; i <= segCount; i++) {
        const n = nodes[i];
        const vx = (n.pos.x - n.prev.x) * damping;
        const vy = (n.pos.y - n.prev.y) * damping;
        const vz = (n.pos.z - n.prev.z) * damping;
        n.prev.copy(n.pos);
        n.pos.x += vx + breezeX;
        n.pos.y += vy + gravityY;
        n.pos.z += vz;
      }

      if (dragging) {
        const tip = nodes[segCount];
        tip.pos.x = THREE.MathUtils.lerp(
          tip.pos.x,
          THREE.MathUtils.clamp(pointerWorld.x + grabOffset.x, -1.65, 1.65),
          0.46
        );
        tip.pos.y = THREE.MathUtils.lerp(
          tip.pos.y,
          THREE.MathUtils.clamp(pointerWorld.y + grabOffset.y, -0.1, 2.0),
          0.46
        );
      }

      for (let iter = 0; iter < 8; iter++) {
        nodes[0].pos.copy(pinTop);
        for (let i = 0; i < segCount; i++) {
          const a = nodes[i].pos;
          const b = nodes[i + 1].pos;
          const diff = new THREE.Vector3().subVectors(b, a);
          const dist = Math.max(diff.length(), 0.0001);
          const corr = diff.multiplyScalar((dist - segLen) / dist);
          if (i === 0) {
            b.sub(corr);
          } else {
            a.addScaledVector(corr, 0.5);
            b.addScaledVector(corr, -0.5);
          }
        }
      }

      const tip = nodes[segCount].pos;
      const mid = nodes[Math.floor(segCount / 2)].pos;
      leftCurve.points[0].copy(pinLeft);
      leftCurve.points[1].set(
        (pinLeft.x + mid.x) * 0.52,
        (pinLeft.y + mid.y) * 0.5,
        (pinLeft.z + mid.z) * 0.5
      );
      leftCurve.points[2].copy(tip);

      rightCurve.points[0].copy(pinRight);
      rightCurve.points[1].set(
        (pinRight.x + mid.x) * 0.52,
        (pinRight.y + mid.y) * 0.5,
        (pinRight.z + mid.z) * 0.5
      );
      rightCurve.points[2].copy(tip);

      leftStrap.geometry.dispose();
      leftStrap.geometry = new THREE.TubeGeometry(leftCurve, 18, 0.048, 8, false);
      rightStrap.geometry.dispose();
      rightStrap.geometry = new THREE.TubeGeometry(rightCurve, 18, 0.048, 8, false);

      const preTip = nodes[segCount - 1].pos;
      const dx = tip.x - preTip.x;
      const dy = Math.min(tip.y - preTip.y, -0.05);
      cardRoll = THREE.MathUtils.lerp(
        cardRoll,
        THREE.MathUtils.clamp(Math.atan2(dx, -dy) * 0.72, -0.58, 0.58),
        0.16
      );
      cardPitch = THREE.MathUtils.lerp(cardPitch, (tip.z - preTip.z) * 0.8 + 0.04, 0.14);

      spinYaw += spinVel;
      spinVel *= 0.94;
      const sideIndex = Math.round(spinYaw / Math.PI);
      const restSnap = sideIndex * Math.PI + (sideIndex % 2 === 0 ? 0.22 : -0.22);
      if (!dragging && Math.abs(spinVel) < 0.025) {
        spinYaw = THREE.MathUtils.lerp(spinYaw, restSnap, 0.04);
      }

      badgePivot.position.copy(tip);
      badgePivot.rotation.set(cardPitch, spinYaw, cardRoll);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      leftStrap.geometry.dispose();
      rightStrap.geometry.dispose();
      strapMat.dispose();
      Object.values(texCache).forEach((entry) => {
        entry.strap.dispose();
        entry.front.dispose();
        entry.back.dispose();
      });
      renderer?.dispose();
      canvas.remove();
    };
  }, [onPassClick]);

  return (
    <div className="ach-lanyard-free">
      <div className="ach-lanyard-stage__glow" aria-hidden="true" />
      <div ref={hostRef} className="ach-lanyard-stage__host" />
      <div className="ach-lanyard-free__bar">
        <span className="ach-lanyard-stage__tag">
          <span className="ach-gesture-hint__dot" />
          Drag &amp; Throw · Click Pass
        </span>
        <button
          type="button"
          className="ach-lanyard-flip-btn"
          onClick={() => {
            controlRef.current.flipTargetOffset += Math.PI;
            controlRef.current.spinImpulse = 0.24;
          }}
        >
          Flip Pass ↻
        </button>
      </div>
    </div>
  );
}

export default LanyardPass3D;
