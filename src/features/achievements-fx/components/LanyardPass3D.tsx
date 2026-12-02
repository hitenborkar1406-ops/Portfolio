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
    const bg = honorId === "hacksagon" ? "#111626" : "#0B1626";
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    // Woven diagonal nylon ribs
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 3;
    for (let y = -256; y < 768; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + 128);
      ctx.stroke();
    }

    // Center accent weave stripe
    ctx.fillStyle = accent;
    ctx.fillRect(108, 0, 40, 512);
    ctx.fillStyle = "#080C18";
    ctx.fillRect(114, 0, 28, 512);

    ctx.save();
    ctx.translate(128, 256);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = accent;
    ctx.font = "700 22px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const stamp = honorId === "hacksagon" ? "HACKSAGON // 2026" : "IDEATHON // RCOEM TBI";
    ctx.fillText(stamp, 0, 0);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCardFaceTexture(honorId: HonorId, side: "front" | "back"): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 1080;
  const ctx = c.getContext("2d");

  if (ctx) {
    const isHacksagon = honorId === "hacksagon";
    const accent = isHacksagon ? "#EAAA00" : "#38BDF8";
    const secondary = isHacksagon ? "#F5C36C" : "#7DD3FC";

    // Card obsidian slate base gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 768, 1080);
    bgGrad.addColorStop(0, "#141B2E");
    bgGrad.addColorStop(0.55, "#0B101D");
    bgGrad.addColorStop(1, "#060911");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 768, 1080);

    // Subtle radial spotlight
    const rad = ctx.createRadialGradient(384, 340, 40, 384, 340, 520);
    rad.addColorStop(0, isHacksagon ? "rgba(234,170,0,0.22)" : "rgba(56,189,248,0.22)");
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 768, 1080);

    // Architectural grid hairlines
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let x = 64; x < 768; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1080);
      ctx.stroke();
    }
    for (let y = 64; y < 1080; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(768, y);
      ctx.stroke();
    }

    // Top lanyard slot cutout visual + metallic collar
    drawRoundedRect(ctx, 294, 42, 180, 30, 15);
    ctx.fillStyle = "#04060B";
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Outer anodized bevel frame
    drawRoundedRect(ctx, 28, 28, 712, 1024, 38);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    if (side === "front") {
      // Top Holographic Ribbon Bar
      const foil = ctx.createLinearGradient(64, 105, 704, 155);
      foil.addColorStop(0, isHacksagon ? "#B45309" : "#0369A1");
      foil.addColorStop(0.5, secondary);
      foil.addColorStop(1, accent);
      drawRoundedRect(ctx, 64, 108, 640, 56, 14);
      ctx.fillStyle = foil;
      ctx.fill();

      ctx.fillStyle = "#07090F";
      ctx.font = "800 26px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        isHacksagon ? "NATIONAL HACKATHON  ·  ABV-IIITM" : "RCOEM TECHNOLOGY BUSINESS INCUBATOR",
        384,
        136
      );

      // Rank Numeral Medallion Circle
      ctx.beginPath();
      ctx.arc(384, 315, 108, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(8, 12, 22, 0.85)";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(384, 315, 92, 0, Math.PI * 2);
      ctx.setLineDash([10, 8]);
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = accent;
      ctx.font = "800 84px Georgia, serif";
      ctx.fillText(isHacksagon ? "#02" : "#03", 384, 306);
      ctx.fillStyle = "#E2E8F0";
      ctx.font = "700 20px monospace";
      ctx.fillText("2026 PODIUM", 384, 366);

      // Competition Headline
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 58px Georgia, serif";
      ctx.fillText(isHacksagon ? "HACKSAGON 2026" : "IDEATHON RCOEM", 384, 488);

      // Placement Badge Pill
      drawRoundedRect(ctx, 184, 536, 400, 52, 26);
      ctx.fillStyle = isHacksagon ? "rgba(234,170,0,0.16)" : "rgba(56,189,248,0.16)";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = secondary;
      ctx.font = "700 24px monospace";
      ctx.fillText(isHacksagon ? "2ND PLACE WINNER" : "2ND RUNNER-UP", 384, 563);

      // Divider
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(68, 635);
      ctx.lineTo(700, 635);
      ctx.stroke();

      // Holder Identity Block
      ctx.textAlign = "left";
      ctx.fillStyle = "#94A3B8";
      ctx.font = "600 20px monospace";
      ctx.fillText("CREDENTIAL HOLDER", 68, 682);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 42px system-ui, sans-serif";
      ctx.fillText("HITEN BORKAR", 68, 732);

      ctx.fillStyle = accent;
      ctx.font = "600 24px monospace";
      ctx.fillText("SYSTEMS & IOT LEAD  //  RBU CSE", 68, 774);

      // Key Metric Pills Row
      drawRoundedRect(ctx, 68, 822, 304, 96, 16);
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.stroke();

      drawRoundedRect(ctx, 396, 822, 304, 96, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#94A3B8";
      ctx.font = "600 18px monospace";
      ctx.fillText("FIELD SCALE", 92, 852);
      ctx.fillText("PROTOTYPE", 420, 852);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 26px system-ui, sans-serif";
      ctx.fillText(isHacksagon ? "2,100+ Teams" : "TBI Finals", 92, 890);
      ctx.fillText("Smart IV Drip", 420, 890);

      // Bottom Serial Barcode
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      let bx = 68;
      for (let i = 0; i < 44; i++) {
        const w = (i * 7 + (isHacksagon ? 3 : 5)) % 4 === 0 ? 7 : 3;
        ctx.fillRect(bx, 956, w, 48);
        bx += w + 5;
      }
      ctx.textAlign = "right";
      ctx.fillStyle = accent;
      ctx.font = "700 22px monospace";
      ctx.fillText(isHacksagon ? "PASS // HSG-02" : "PASS // TBI-03", 700, 982);
    } else {
      // Back Side: Hardware Blueprint & Verified Technical Spec
      ctx.textAlign = "left";
      ctx.fillStyle = accent;
      ctx.font = "700 24px monospace";
      ctx.fillText("VERIFIED ENGINEERING PASS  //  BACK", 68, 134);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 44px Georgia, serif";
      ctx.fillText("Smart IV Drip Monitor", 68, 198);

      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(68, 240);
      ctx.lineTo(700, 240);
      ctx.stroke();

      const specs = isHacksagon
        ? [
            ["EVENT", "Hacksagon 2026 (National)"],
            ["RESULT", "2nd Place · 2,100+ Competitors"],
            ["MCU", "ESP32 Dual-Core Wi-Fi / BLE"],
            ["PROTOCOL", "MQTT Real-Time Telemetry Bus"],
            ["SENSORS", "Load Cell Weight & Optical Drop"],
            ["ACTUATION", "Auto-Valve Backflow Cut-Off"],
          ]
        : [
            ["EVENT", "RCOEM TBI Ideathon 2026"],
            ["RESULT", "2nd Runner-up Winner"],
            ["FOCUS", "Patient Safety & Clinical Flow"],
            ["CONTROL", "Automated Bubble & Backflow Stop"],
            ["ALERTING", "Nurse Station Buzzer & Live UI"],
            ["DEPLOY", "Hospital Bedside Prototype"],
          ];

      let sy = 310;
      for (const [k, v] of specs) {
        drawRoundedRect(ctx, 68, sy - 32, 632, 76, 14);
        ctx.fillStyle = "rgba(255,255,255,0.035)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = "700 20px monospace";
        ctx.fillText(k, 92, sy + 6);

        ctx.fillStyle = "#F1F5F9";
        ctx.font = "600 24px system-ui, sans-serif";
        ctx.fillText(v, 250, sy + 6);
        sy += 98;
      }

      // Bottom holographic verified stamp
      drawRoundedRect(ctx, 68, 924, 632, 82, 16);
      ctx.fillStyle = "rgba(52, 211, 153, 0.12)";
      ctx.fill();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.45)";
      ctx.stroke();

      ctx.fillStyle = "#34D399";
      ctx.font = "700 24px monospace";
      ctx.textAlign = "center";
      ctx.fillText("● DRAG & THROW  ·  CLICK TO FLIP SIDE", 384, 966);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function LanyardPass3D({
  honorId,
  activePhotoCode,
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

  // Trigger playful swing & texture update when honor or flipTrigger changes
  React.useEffect(() => {
    controlRef.current.honorId = honorId;
    controlRef.current.swingImpulse = 0.085;
    controlRef.current.spinImpulse = 0.22;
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
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0.1, 6.2);

    // Crisp studio 3-point lighting for laminated plastic sheen + metal clasp
    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.85));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(2.8, 3.8, 5.2);
    scene.add(keyLight);

    const rimLightGold = new THREE.DirectionalLight(0xeaaa00, 1.45);
    rimLightGold.position.set(-3.5, 1.2, 2.4);
    scene.add(rimLightGold);

    const rimLightCyan = new THREE.DirectionalLight(0x38bdf8, 1.35);
    rimLightCyan.position.set(3.2, -1.6, -2.2);
    scene.add(rimLightCyan);

    // Cache textures for both honors so switching has zero GC/canvas stutter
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

    // ── Verlet Rope Chain (7 nodes from top pin y=2.25 down to card clasp) ──
    const segCount = 6;
    const segLen = 0.23;
    const pinPos = new THREE.Vector3(0, 2.32, 0);
    const nodes = Array.from({ length: segCount + 1 }, (_, i) => ({
      pos: new THREE.Vector3(0, pinPos.y - i * segLen, 0),
      prev: new THREE.Vector3(0, pinPos.y - i * segLen, 0),
    }));

    const strapMat = new THREE.MeshStandardMaterial({
      map: texCache[controlRef.current.honorId].strap,
      roughness: 0.72,
      metalness: 0.12,
    });
    const curve = new THREE.CatmullRomCurve3(nodes.map((n) => n.pos.clone()));
    const strapMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.052, 8, false), strapMat);
    scene.add(strapMesh);

    // Top mounting stud
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      metalness: 0.92,
      roughness: 0.22,
    });
    const topPin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 20), metalMat);
    topPin.rotation.x = Math.PI / 2;
    topPin.position.copy(pinPos);
    scene.add(topPin);

    // Hanging badge rigid assembly anchored to last rope node
    const badgePivot = new THREE.Group();
    scene.add(badgePivot);

    // Metal swivel ring + alligator clip
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 12, 24), metalMat);
    ringMesh.position.set(0, -0.04, 0);
    badgePivot.add(ringMesh);

    const claspMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.075), metalMat);
    claspMesh.position.set(0, -0.17, 0);
    badgePivot.add(claspMesh);

    // Laminated Double-Sided Competition Card
    const cardW = 1.62;
    const cardH = 2.28;
    const cardThickness = 0.036;

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: texCache[controlRef.current.honorId].front,
      roughness: 0.2,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
    });
    const backMat = new THREE.MeshPhysicalMaterial({
      map: texCache[controlRef.current.honorId].back,
      roughness: 0.22,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.16,
    });
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.7,
      roughness: 0.3,
    });

    const cardBody = new THREE.Mesh(
      new THREE.BoxGeometry(cardW, cardH, cardThickness),
      [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]
    );
    cardBody.position.set(0, -0.24 - cardH / 2, 0);
    badgePivot.add(cardBody);

    // ── Pointer Grab / Flick / Spin Physics State ───────────────
    let dragging = false;
    let pointerStart = { x: 0, y: 0, moved: false };
    const pointerWorld = new THREE.Vector3();
    const grabOffset = new THREE.Vector3();
    let spinYaw = 0;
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
      const tip = nodes[segCount].pos;
      grabOffset.copy(tip).sub(pointerWorld);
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
      const vx = pointerWorld.x - prevX;
      spinVel += vx * 0.45;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
      if (!pointerStart.moved) {
        // Quick click spins 180deg to show back/front & toggles callback if needed
        spinVel += 0.25;
        controlRef.current.flipTargetOffset += Math.PI;
        onPassClick?.();
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    // ResizeObserver & Visibility Pause
    const handleResize = () => {
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 420;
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

      // Sync honor textures cleanly when switched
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

      // Verlet integration
      const damping = 0.985;
      const gravityY = -0.019;
      const breezeX = Math.sin(time * 1.45) * 0.00055;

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
        const targetX = THREE.MathUtils.clamp(pointerWorld.x + grabOffset.x, -1.6, 1.6);
        const targetY = THREE.MathUtils.clamp(pointerWorld.y + grabOffset.y, -0.25, 2.0);
        tip.pos.x = THREE.MathUtils.lerp(tip.pos.x, targetX, 0.45);
        tip.pos.y = THREE.MathUtils.lerp(tip.pos.y, targetY, 0.45);
      }

      // Distance constraints (keep woven strap taut)
      for (let iter = 0; iter < 8; iter++) {
        nodes[0].pos.copy(pinPos);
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

      // Update rope tube geometry along current Verlet chain
      for (let i = 0; i <= segCount; i++) {
        curve.points[i].copy(nodes[i].pos);
      }
      strapMesh.geometry.dispose();
      strapMesh.geometry = new THREE.TubeGeometry(curve, 22, 0.052, 8, false);

      // Update rigid badge orientation from rope tangent & spin velocity
      const tip = nodes[segCount].pos;
      const preTip = nodes[segCount - 1].pos;
      const dx = tip.x - preTip.x;
      const dy = Math.min(tip.y - preTip.y, -0.05);
      const targetRoll = THREE.MathUtils.clamp(Math.atan2(dx, -dy) * 0.72, -0.58, 0.58);
      cardRoll = THREE.MathUtils.lerp(cardRoll, targetRoll, 0.16);
      cardPitch = THREE.MathUtils.lerp(cardPitch, (tip.z - preTip.z) * 0.8 + 0.05, 0.14);

      spinYaw += spinVel;
      spinVel *= 0.94;
      // Gentle resting spring pull toward the nearest front/back facing angle
      const restSnap = Math.round(spinYaw / Math.PI) * Math.PI;
      if (!dragging && Math.abs(spinVel) < 0.03) {
        spinYaw = THREE.MathUtils.lerp(spinYaw, restSnap, 0.045);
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
      strapMesh.geometry.dispose();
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
    <div className="ach-lanyard-stage">
      <div className="ach-lanyard-stage__glow" aria-hidden="true" />
      <div ref={hostRef} className="ach-lanyard-stage__host" />
      <div className="ach-lanyard-stage__hud">
        <span className="ach-lanyard-stage__tag">
          <span className="ach-gesture-hint__dot" />
          3D PHYSICS LANYARD · EVD // {activePhotoCode}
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
