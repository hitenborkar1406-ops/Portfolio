import * as React from "react";
import { BorderBeam } from "../../hero-showcase/components/BorderBeam";

export type HonorId = "hacksagon" | "ideathon";

export interface ExhibitionPhoto {
  id: string;
  honorId: HonorId;
  code: string;
  serial: string;
  shortLabel: string;
  caption: string;
  src: string;
}

export interface HonorSpec {
  id: HonorId;
  rankCode: string;
  rankLabel: string;
  year: string;
  organization: string;
  title: string;
  accentColor: string;
  percentileLabel: string;
  percentileValue: number;
  summary: string;
  telemetry: { key: string; value: string }[];
}

const HONORS: HonorSpec[] = [
  {
    id: "hacksagon",
    rankCode: "02",
    rankLabel: "2nd Place Winner",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM",
    title: "Hacksagon 2026",
    accentColor: "#EAAA00",
    percentileLabel: "TOP 0.1% · OUT OF 2,100+ COMPETITORS",
    percentileValue: 96,
    summary:
      "Secured 2nd place nationwide out of 2,100+ participants by building an automated ESP32 + MQTT Smart IV Drip Monitoring system with live clinical telemetry and threshold alerts.",
    telemetry: [
      { key: "rank", value: "2nd Place Winner · National Podium" },
      { key: "scale", value: "2,100+ Competitors Nationwide" },
      { key: "build", value: "Smart IV Drip Monitor (ESP32 · MQTT)" },
      { key: "scope", value: "Fluid Sensing · Valve Cut-off · Alerts" },
    ],
  },
  {
    id: "ideathon",
    rankCode: "03",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "Technology Business Incubator",
    title: "Ideathon RCOEM TBI",
    accentColor: "#38BDF8",
    percentileLabel: "INCUBATOR FINALS · PODIUM RECOGNITION",
    percentileValue: 91,
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for pitching the Smart IV Drip Monitoring architecture focused on automated blood-backflow prevention and nurse station safety.",
    telemetry: [
      { key: "rank", value: "2nd Runner-up · Incubator Finals" },
      { key: "jury", value: "RCOEM TBI Innovation Panel" },
      { key: "build", value: "Automated IV Drip Flow Controller" },
      { key: "scope", value: "Backflow Prevention · Patient Safety" },
    ],
  },
];

const EVIDENCE_PHOTOS: ExhibitionPhoto[] = [
  {
    id: "hacksagon-podium",
    honorId: "hacksagon",
    code: "01",
    serial: "SN // HSG-26-A",
    shortLabel: "Team Podium",
    caption: "2nd Place Podium — Hacksagon 2026 (2,100+ Participants)",
    src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
  },
  {
    id: "hacksagon-demo",
    honorId: "hacksagon",
    code: "02",
    serial: "SN // HSG-26-B",
    shortLabel: "Hardware Demo",
    caption: "Live Hardware Prototype Demo — Smart IV Drip System",
    src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
  },
  {
    id: "ideathon-stage",
    honorId: "ideathon",
    code: "03",
    serial: "SN // TBI-26-C",
    shortLabel: "Ideathon Award",
    caption: "2nd Runner-up Presentation — RCOEM TBI Ideathon",
    src: "assets/images/IDEATHON_IMAGE.jpeg",
  },
];

function PrecisionRankSeal({
  rankCode,
  accent,
  year,
}: {
  rankCode: string;
  accent: string;
  year: string;
}) {
  return (
    <div
      className="ach-seal"
      aria-hidden="true"
      style={{ "--ach-accent": accent } as React.CSSProperties}
    >
      <svg viewBox="0 0 112 112" className="ach-seal__svg">
        <defs>
          <radialGradient id={`sealGlow-${rankCode}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
            <stop offset="68%" stopColor={accent} stopOpacity="0.08" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="56" cy="56" r="52" fill={`url(#sealGlow-${rankCode})`} />
        <g className="ach-seal__ring-outer">
          <circle
            cx="56"
            cy="56"
            r="49"
            fill="none"
            stroke={accent}
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="56"
            cy="56"
            r="44"
            fill="none"
            stroke={accent}
            strokeOpacity="0.82"
            strokeWidth="1.5"
            strokeDasharray="48 22 14 22"
          />
        </g>
        <g className="ach-seal__ring-inner">
          <circle
            cx="56"
            cy="56"
            r="36"
            fill="none"
            stroke="#F8FAFC"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="16 8"
          />
        </g>
      </svg>
      <div className="ach-seal__center">
        <span className="ach-seal__hash">#</span>
        <span className="ach-seal__num">{rankCode}</span>
        <span className="ach-seal__yr">{year}</span>
      </div>
    </div>
  );
}

export function AchievementsShowcase() {
  const [activePhotoIdx, setActivePhotoIdx] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [dragDx, setDragDx] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const [slabTilt, setSlabTilt] = React.useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    hovered: false,
  });

  const dragOriginRef = React.useRef<{ x: number; moved: boolean } | null>(null);

  const activePhoto = EVIDENCE_PHOTOS[activePhotoIdx] || EVIDENCE_PHOTOS[0];
  const activeHonor =
    HONORS.find((h) => h.id === activePhoto.honorId) || HONORS[0];
  const activeHonorIdx = HONORS.findIndex((h) => h.id === activeHonor.id);

  const selectHonor = React.useCallback((honorId: HonorId) => {
    const idx = EVIDENCE_PHOTOS.findIndex((p) => p.honorId === honorId);
    if (idx >= 0) setActivePhotoIdx(idx);
  }, []);

  const stepPhoto = React.useCallback((delta: number) => {
    setActivePhotoIdx(
      (prev) => (prev + delta + EVIDENCE_PHOTOS.length) % EVIDENCE_PHOTOS.length
    );
  }, []);

  const handleFrontPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragOriginRef.current = { x: e.clientX, moved: false };
    setIsDragging(true);
    setDragDx(0);
  };

  const handleFrontPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && e.pointerType !== "touch") {
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      setSlabTilt({
        rx: (0.5 - py) * 9,
        ry: (px - 0.5) * 11,
        gx: px * 100,
        gy: py * 100,
        hovered: true,
      });
    }

    if (!dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.x;
    if (Math.abs(dx) > 10) {
      dragOriginRef.current.moved = true;
    }
    setDragDx(dx);
  };

  const handleFrontPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const { moved } = dragOriginRef.current;
    const finalDx = dragDx;
    dragOriginRef.current = null;
    setIsDragging(false);
    setDragDx(0);

    if (finalDx < -48) {
      stepPhoto(1);
    } else if (finalDx > 48) {
      stepPhoto(-1);
    } else if (!moved) {
      setLightboxOpen(true);
    }
  };

  const handleFrontPointerLeave = () => {
    setSlabTilt((s) => ({ ...s, rx: 0, ry: 0, hovered: false }));
  };

  React.useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        stepPhoto(1);
      } else if (e.key === "ArrowLeft") {
        stepPhoto(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, stepPhoto]);

  return (
    <div
      className="ach-vault"
      style={{ "--ach-accent": activeHonor.accentColor } as React.CSSProperties}
    >
      {/* Top Floating Pill Dock & Live Navigation Cue */}
      <div className="ach-topbar">
        <div
          className="ach-pill-dock"
          role="tablist"
          aria-label="Competition honors"
        >
          <span
            className="ach-pill-dock__slider"
            aria-hidden="true"
            style={{
              transform: `translateX(${activeHonorIdx * 100}%)`,
            }}
          />
          {HONORS.map((honor, idx) => {
            const isSelected = activeHonor.id === honor.id;
            return (
              <button
                key={honor.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`ach-pill-dock__btn${isSelected ? " is-active" : ""}`}
                onClick={() => selectHonor(honor.id)}
              >
                <span className="ach-pill-dock__num">0{idx + 1}</span>
                <span className="ach-pill-dock__label">{honor.title}</span>
                <span className="ach-pill-dock__badge">{honor.rankLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="ach-gesture-hint" aria-hidden="true">
          <span className="ach-gesture-hint__dot" />
          <span>DRAG 3D SLAB TO FLIP · CLICK TO INSPECT</span>
        </div>
      </div>

      {/* Main Smoked-Glass Holographic Stage */}
      <BorderBeam
        color={activeHonor.accentColor}
        length={22}
        thickness={1.5}
        speed={6}
        style={{ borderRadius: "24px" }}
      >
        <div className="ach-stage ach-stage--kinetic">
          {/* HUD Engraved Corners */}
          <span className="ach-hud-corner ach-hud-corner--tl" aria-hidden="true" />
          <span className="ach-hud-corner ach-hud-corner--tr" aria-hidden="true" />
          <span className="ach-hud-corner ach-hud-corner--bl" aria-hidden="true" />
          <span className="ach-hud-corner ach-hud-corner--br" aria-hidden="true" />

          {/* Left Column: Precision Rank Seal + Percentile Meter + Telemetry Block */}
          <div className="ach-stage__info" aria-live="polite">
            <div className="ach-stage__head">
              <PrecisionRankSeal
                rankCode={activeHonor.rankCode}
                accent={activeHonor.accentColor}
                year={activeHonor.year}
              />
              <div className="ach-stage__titles">
                <span className="ach-stage__org">{activeHonor.organization}</span>
                <h3 className="ach-stage__title">{activeHonor.title}</h3>
                <span className="ach-stage__pill">{activeHonor.rankLabel}</span>
              </div>
            </div>

            {/* Percentile / Podium Dominance Gauge */}
            <div className="ach-meter">
              <div className="ach-meter__top">
                <span className="ach-meter__label">{activeHonor.percentileLabel}</span>
                <span className="ach-meter__pct">{activeHonor.percentileValue}%</span>
              </div>
              <div className="ach-meter__track">
                <div
                  key={activeHonor.id}
                  className="ach-meter__fill"
                  style={{ width: `${activeHonor.percentileValue}%` }}
                />
              </div>
            </div>

            <p className="ach-stage__summary">{activeHonor.summary}</p>

            {/* $ verify --award terminal spec readout */}
            <div className="ach-spec-box">
              <div className="ach-spec-box__cmd">
                <span className="ach-spec-box__prompt">$</span>
                <span>verify --award {activeHonor.id}</span>
              </div>
              <dl className="ach-spec-box__rows">
                {activeHonor.telemetry.map((row) => (
                  <div key={row.key} className="ach-spec-box__row">
                    <dt>{row.key}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="ach-spec-box__foot">
                <span className="ach-spec-box__status">● podium verified</span>
                <span>RBU · 2026</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Swiping Holographic Evidence Slab Coverflow */}
          <div className="ach-stage__cinema">
            <div className="ach-coverflow">
              {EVIDENCE_PHOTOS.map((photo, idx) => {
                const n = EVIDENCE_PHOTOS.length;
                // Cyclic signed distance in [-1, 0, +1] for 3 items
                let rel = (idx - activePhotoIdx + n) % n;
                if (rel > n / 2) rel -= n;
                const isFront = rel === 0;

                const tx = isFront ? dragDx : rel * 44;
                const tz = isFront ? (isDragging ? 20 : 32) : -110;
                const ry = isFront
                  ? isDragging
                    ? Math.max(-18, Math.min(18, dragDx * 0.08))
                    : slabTilt.ry
                  : rel * -16;
                const rx = isFront && !isDragging ? slabTilt.rx : 0;
                const rz = isFront ? dragDx * 0.018 : rel * 3.5;
                const scale = isFront ? 1 : 0.86;
                const zIndex = isFront ? 30 : 15;

                return (
                  <div
                    key={photo.id}
                    className={`ach-slab${isFront ? " is-front" : ""}${
                      isDragging && isFront ? " is-dragging" : ""
                    }`}
                    style={
                      {
                        transform: `translate3d(${tx}px, 0px, ${tz}px) rotateX(${rx.toFixed(
                          2
                        )}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(
                          2
                        )}deg) scale(${scale})`,
                        zIndex,
                        opacity: isFront ? 1 : 0.56,
                        "--ach-gx": `${slabTilt.gx}%`,
                        "--ach-gy": `${slabTilt.gy}%`,
                      } as React.CSSProperties
                    }
                    onPointerDown={isFront ? handleFrontPointerDown : undefined}
                    onPointerMove={isFront ? handleFrontPointerMove : undefined}
                    onPointerUp={isFront ? handleFrontPointerUp : undefined}
                    onPointerLeave={isFront ? handleFrontPointerLeave : undefined}
                    onClick={!isFront ? () => setActivePhotoIdx(idx) : undefined}
                    role={isFront ? "button" : "button"}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isFront) {
                          setLightboxOpen(true);
                        } else {
                          setActivePhotoIdx(idx);
                        }
                      }
                    }}
                    aria-label={
                      isFront
                        ? `Inspect full photo or drag to switch: ${photo.caption}`
                        : `Select ${photo.caption}`
                    }
                  >
                    {/* Graded Slab Metallic Header */}
                    <div className="ach-slab__header">
                      <span className="ach-slab__serial">{photo.serial}</span>
                      <span className="ach-slab__grade">
                        {photo.honorId === "hacksagon" ? "2ND PLACE" : "2ND RUNNER-UP"}
                      </span>
                    </div>

                    {/* Photo Glass Frame + Holographic Foil Sheen */}
                    <div className="ach-slab__media">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="ach-slab__img"
                        draggable={false}
                      />
                      <span
                        className={`ach-slab__foil${
                          isFront && slabTilt.hovered ? " is-on" : ""
                        }`}
                        aria-hidden="true"
                      />
                      <span className="ach-slab__scanline" aria-hidden="true" />
                      <span className="ach-slab__vignette" aria-hidden="true" />
                    </div>

                    {/* Slab Footer Caption */}
                    <div className="ach-slab__footer">
                      <span className="ach-slab__caption">{photo.caption}</span>
                      {isFront && <span className="ach-slab__zoom">Inspect ↗</span>}
                    </div>
                  </div>
                );
              })}

              {/* Prev / Next Quick Stepper */}
              <div className="ach-coverflow__controls">
                <button
                  type="button"
                  className="ach-cinema__arrow"
                  onClick={() => stepPhoto(-1)}
                  aria-label="Previous evidence slab"
                >
                  ←
                </button>
                <span className="ach-coverflow__counter">
                  0{activePhotoIdx + 1} / 0{EVIDENCE_PHOTOS.length}
                </span>
                <button
                  type="button"
                  className="ach-cinema__arrow"
                  onClick={() => stepPhoto(1)}
                  aria-label="Next evidence slab"
                >
                  →
                </button>
              </div>
            </div>

            {/* All 3 Evidence Thumbnails Filmstrip */}
            <div className="ach-filmstrip" aria-label="Evidence gallery">
              {EVIDENCE_PHOTOS.map((photo, idx) => {
                const isCurrent = idx === activePhotoIdx;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    className={`ach-filmstrip__item${isCurrent ? " is-current" : ""}`}
                    onClick={() => setActivePhotoIdx(idx)}
                    aria-label={`Show ${photo.caption}`}
                  >
                    <img src={photo.src} alt={photo.shortLabel} loading="lazy" />
                    <span className="ach-filmstrip__meta">
                      <span className="ach-filmstrip__code">{photo.code}</span>
                      <span className="ach-filmstrip__lbl">{photo.shortLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </BorderBeam>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="ach-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxOpen(false)}
        >
          <div className="ach-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="ach-lightbox__top">
              <div>
                <span className="ach-lightbox__kicker">
                  {activeHonor.title} · {activeHonor.rankLabel} (EVD // {activePhoto.code})
                </span>
                <p className="ach-lightbox__title">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                className="ach-lightbox__close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo preview"
              >
                ✕
              </button>
            </div>

            <div className="ach-lightbox__frame">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="ach-lightbox__img"
              />
            </div>

            <div className="ach-lightbox__thumbs">
              {EVIDENCE_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`ach-plaque__switch-btn${
                    activePhotoIdx === idx ? " is-active" : ""
                  }`}
                  onClick={() => setActivePhotoIdx(idx)}
                >
                  {photo.code} · {photo.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AchievementsShowcase;
