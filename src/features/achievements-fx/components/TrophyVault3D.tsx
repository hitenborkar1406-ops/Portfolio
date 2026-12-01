import * as React from "react";
import * as THREE from "three";

export type HonorId = "hacksagon" | "ideathon";

interface TrophyVault3DProps {
  activeHonor: HonorId;
  accentColor: string;
  spinPulse: number;
}

export function TrophyVault3D({
  activeHonor,
  accentColor,
  spinPulse,
}: TrophyVault3DProps) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const stateRef = React.useRef({
    honor: activeHonor,
    accent: accentColor,
    spinBoost: 0,
  });

  React.useEffect(() => {
    stateRef.current.honor = activeHonor;
    stateRef.current.accent = accentColor;
    stateRef.current.spinBoost = 0.24;
  }, [activeHonor, accentColor, spinPulse]);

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
    canvas.className = "ach-trophy-canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.65, 6.2);
    camera.lookAt(0, 0.1, 0);

    // Studio 3-point + under-pedestal lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.4);
    keyLight.position.set(3.5, 5.2, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.85);
    rimLight.position.set(-4.2, 2.4, -3.5);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0xeaaa00, 2.6, 8);
    underGlow.position.set(0, -1.1, 1.1);
    scene.add(underGlow);

    const rootGroup = new THREE.Group();
    rootGroup.position.y = 0.05;
    scene.add(rootGroup);

    // ── Shared Architectural Pedestal Assembly ─────────────────
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0b101d,
      metalness: 0.85,
      roughness: 0.28,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xeaaa00,
      emissive: 0xeaaa00,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.18,
    });
    const wireAccentMat = new THREE.MeshBasicMaterial({
      color: 0xeaaa00,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });

    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -1.12;
    rootGroup.add(pedestalGroup);

    const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.32, 0.14, 8), baseMat);
    tier1.position.y = -0.14;
    pedestalGroup.add(tier1);

    const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 1.0, 0.14, 8), baseMat);
    tier2.position.y = 0;
    pedestalGroup.add(tier2);

    const plinthSeam = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.018, 12, 48), trimMat);
    plinthSeam.rotation.x = Math.PI / 2;
    plinthSeam.position.y = 0.08;
    pedestalGroup.add(plinthSeam);

    // Rotating Holographic Floor Reticles
    const holoFloorRing = new THREE.Mesh(
      new THREE.RingGeometry(1.48, 1.54, 64),
      new THREE.MeshBasicMaterial({
        color: 0xeaaa00,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
      })
    );
    holoFloorRing.rotation.x = -Math.PI / 2;
    holoFloorRing.position.y = -0.22;
    pedestalGroup.add(holoFloorRing);

    const holoOuterDashed = new THREE.Group();
    holoOuterDashed.position.y = -0.22;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(i % 3 === 0 ? 0.14 : 0.07, 0.012, 0.024),
        trimMat
      );
      tick.position.set(Math.cos(a) * 1.78, 0, Math.sin(a) * 1.78);
      tick.rotation.y = -a;
      holoOuterDashed.add(tick);
    }
    pedestalGroup.add(holoOuterDashed);

    // ── Monument A: Hacksagon Championship Gold Chalice ──────────
    const hacksagonGroup = new THREE.Group();
    hacksagonGroup.position.y = 0.12;
    rootGroup.add(hacksagonGroup);

    const goldMetal = new THREE.MeshStandardMaterial({
      color: 0xf5c36c,
      emissive: 0x7c4a03,
      emissiveIntensity: 0.32,
      metalness: 0.94,
      roughness: 0.14,
    });
    const obsidianGlass = new THREE.MeshStandardMaterial({
      color: 0x101726,
      metalness: 0.72,
      roughness: 0.15,
    });

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.32, 0.56, 8), obsidianGlass);
    stem.position.y = -0.68;
    hacksagonGroup.add(stem);

    const cupBody = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.24, 1.05, 8), goldMetal);
    cupBody.position.y = 0.08;
    hacksagonGroup.add(cupBody);

    const cupInnerCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: 0xfff0c2,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.95,
        metalness: 0.4,
        roughness: 0.1,
      })
    );
    cupInnerCore.position.y = 0.72;
    hacksagonGroup.add(cupInnerCore);

    const crownHalo = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.028, 16, 48), goldMetal);
    crownHalo.rotation.x = Math.PI / 2;
    crownHalo.position.y = 0.62;
    hacksagonGroup.add(crownHalo);

    // Swept Laurel Handles
    for (const side of [-1, 1]) {
      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.042, 12, 28, Math.PI * 1.15),
        goldMetal
      );
      handle.position.set(side * 0.56, 0.18, 0);
      handle.rotation.z = side > 0 ? -Math.PI * 0.58 : Math.PI * 0.43;
      hacksagonGroup.add(handle);
    }

    // ── Monument B: Ideathon Crystal Octahedron Tesseract ──────
    const ideathonGroup = new THREE.Group();
    ideathonGroup.position.y = 0.22;
    ideathonGroup.visible = false;
    rootGroup.add(ideathonGroup);

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.52,
      metalness: 0.88,
      roughness: 0.1,
      transparent: true,
      opacity: 0.88,
    });

    const outerCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.84, 0), crystalMat);
    ideathonGroup.add(outerCrystal);

    const crystalCage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.98, 0), wireAccentMat);
    ideathonGroup.add(crystalCage);

    const innerPrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.44, 0),
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.0,
        metalness: 0.5,
        roughness: 0.08,
      })
    );
    ideathonGroup.add(innerPrism);

    // Vertical Gimbal Pillars
    for (const side of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.38, 0.18), baseMat);
      fin.position.set(side * 1.12, -0.15, 0);
      fin.rotation.z = side * -0.14;
      ideathonGroup.add(fin);
    }

    // ── Orbital Gyroscope Astrolabe Rings (Shared) ────────────
    const gyroRingA = new THREE.Group();
    gyroRingA.rotation.set(0.42, 0.2, 0.35);
    const ringAMesh = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.016, 12, 72), trimMat);
    gyroRingA.add(ringAMesh);
    const satA = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), trimMat);
    satA.position.set(1.48, 0, 0);
    gyroRingA.add(satA);
    rootGroup.add(gyroRingA);

    const gyroRingB = new THREE.Group();
    gyroRingB.rotation.set(-0.55, 0.4, -0.45);
    const ringBMesh = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.012, 12, 72), wireAccentMat);
    gyroRingB.add(ringBMesh);
    const satB = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), trimMat);
    satB.position.set(-1.72, 0, 0);
    gyroRingB.add(satB);
    rootGroup.add(gyroRingB);

    // ── Floating Starlight Particles ───────────────────────────
    const particleCount = 72;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.15 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * 2.2;
      pPos[i * 3] = Math.cos(theta) * radius;
      pPos[i * 3 + 1] = phi;
      pPos[i * 3 + 2] = Math.sin(theta) * radius;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf5c36c,
      size: 0.048,
      transparent: true,
      opacity: 0.78,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    rootGroup.add(particles);

    // ── Interactive Drag + Hover Parallax ──────────────────────
    let dragActive = false;
    let lastX = 0;
    let lastY = 0;
    let rotVelY = 0.0055;
    let targetTiltX = 0;
    let manualYaw = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragActive = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetTiltX = THREE.MathUtils.clamp(-ny * 0.28, -0.22, 0.22);
      }
      if (!dragActive) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      manualYaw += dx * 0.011;
      rotVelY = dx * 0.0025;
      rootGroup.rotation.x = THREE.MathUtils.clamp(rootGroup.rotation.x + dy * 0.005, -0.35, 0.35);
    };
    const onPointerUp = (e: PointerEvent) => {
      dragActive = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    // Resize handling
    const handleResize = () => {
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 380;
      renderer?.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Visibility pause
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const targetAccent = new THREE.Color(stateRef.current.accent);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      const { honor, accent } = stateRef.current;
      targetAccent.set(accent);

      trimMat.color.lerp(targetAccent, 0.12);
      trimMat.emissive.lerp(targetAccent, 0.12);
      wireAccentMat.color.lerp(targetAccent, 0.12);
      (holoFloorRing.material as THREE.MeshBasicMaterial).color.lerp(targetAccent, 0.12);
      particleMat.color.lerp(targetAccent, 0.12);
      underGlow.color.lerp(targetAccent, 0.12);

      const showHacksagon = honor === "hacksagon";
      hacksagonGroup.visible = showHacksagon;
      ideathonGroup.visible = !showHacksagon;

      if (stateRef.current.spinBoost > 0.001) {
        manualYaw += stateRef.current.spinBoost;
        stateRef.current.spinBoost *= 0.91;
      }

      if (!dragActive) {
        rotVelY = THREE.MathUtils.lerp(rotVelY, 0.0045, 0.04);
        manualYaw += rotVelY;
      }

      rootGroup.rotation.y = manualYaw;
      rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetTiltX, 0.06);

      // Levitation & core pulse
      hacksagonGroup.position.y = 0.12 + Math.sin(elapsed * 1.9) * 0.055;
      cupInnerCore.rotation.y = elapsed * 1.4;
      cupInnerCore.rotation.x = Math.sin(elapsed * 1.1) * 0.3;

      ideathonGroup.position.y = 0.22 + Math.sin(elapsed * 1.9) * 0.06;
      outerCrystal.rotation.y = elapsed * 0.75;
      crystalCage.rotation.y = -elapsed * 0.5;
      crystalCage.rotation.z = elapsed * 0.35;
      innerPrism.rotation.y = -elapsed * 1.6;

      gyroRingA.rotation.z += dt * 0.55;
      gyroRingA.rotation.x += dt * 0.18;
      gyroRingB.rotation.z -= dt * 0.42;
      gyroRingB.rotation.y += dt * 0.22;
      holoOuterDashed.rotation.y = -elapsed * 0.22;
      particles.rotation.y = elapsed * 0.16;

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
      renderer?.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div className="ach-trophy-stage">
      <div
        className="ach-trophy-stage__aura"
        aria-hidden="true"
        style={{ "--ach-accent": accentColor } as React.CSSProperties}
      />
      <div ref={hostRef} className="ach-trophy-stage__canvas-host" />
      <div className="ach-trophy-stage__hud">
        <span className="ach-trophy-stage__badge">
          <span className="ach-trophy-stage__pulse" />
          3D WEBGL TROPHY MONOLITH
        </span>
        <span className="ach-trophy-stage__hint">Drag to inspect 360°</span>
      </div>
    </div>
  );
}

export default TrophyVault3D;
