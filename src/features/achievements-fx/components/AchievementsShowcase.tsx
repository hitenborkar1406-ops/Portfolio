import * as React from "react";
import { BorderBeam } from "../../hero-showcase/components/BorderBeam";

export type HonorId = "hacksagon" | "ideathon";

export interface ExhibitionCard {
  id: string;
  honorId: HonorId;
  code: string;
  shortLabel: string;
  tagLabel: string;
  caption: string;
  src: string;
}

export interface HonorSpec {
  id: HonorId;
  rankDisplay: string;
  rankLabel: string;
  year: string;
  organization: string;
  title: string;
  accentColor: string;
  summary: string;
  metrics: { label: string; value: string }[];
}

const HONORS: HonorSpec[] = [
  {
    id: "hacksagon",
    rankDisplay: "02",
    rankLabel: "2nd Place Winner",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM",
    title: "Hacksagon 2026",
    accentColor: "#EAAA00",
    summary:
      "Secured 2nd place nationwide out of 2,100+ competitors for engineering an automated ESP32 + MQTT Smart IV Drip Monitoring prototype with real-time clinical telemetry.",
    metrics: [
      { label: "Field Scale", value: "2,100+ Teams" },
      { label: "System", value: "Smart IV Drip" },
      { label: "Hardware", value: "ESP32 · MQTT" },
    ],
  },
  {
    id: "ideathon",
    rankDisplay: "03",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "Technology Business Incubator",
    title: "Ideathon RCOEM TBI",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for presenting a hospital-ready automated drip flow controller with blood-backflow prevention and nurse alerting.",
    metrics: [
      { label: "Standing", value: "2nd Runner-up" },
      { label: "Jury", value: "RCOEM TBI" },
      { label: "Safety", value: "Auto-Valve" },
    ],
  },
];

const CARDS: ExhibitionCard[] = [
  {
    id: "hacksagon-podium",
    honorId: "hacksagon",
    code: "01",
    shortLabel: "Team Podium",
    tagLabel: "HACKSAGON · 2ND PLACE",
    caption: "2nd Place Podium — Hacksagon 2026 (2,100+ Participants)",
    src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
  },
  {
    id: "hacksagon-demo",
    honorId: "hacksagon",
    code: "02",
    shortLabel: "Hardware Demo",
    tagLabel: "SMART IV · PROTOTYPE DEMO",
    caption: "Live Hardware & Telemetry Demo — Smart IV Drip System",
    src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
  },
  {
    id: "ideathon-stage",
    honorId: "ideathon",
    code: "03",
    shortLabel: "Ideathon Award",
    tagLabel: "IDEATHON TBI · 2ND RUNNER-UP",
    caption: "2nd Runner-up Presentation — RCOEM TBI Ideathon",
    src: "assets/images/IDEATHON_IMAGE.jpeg",
  },
];

export function AchievementsShowcase() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);
  const [dragOffset, setDragOffset] = React.useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = React.useState(false);
  const [hoverTilt, setHoverTilt] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const dragStartRef = React.useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const frontCard = CARDS[activeIdx] || CARDS[0];
  const activeHonor = HONORS.find((h) => h.id === frontCard.honorId) || HONORS[0];

  const stepCard = React.useCallback((delta: number) => {
    setActiveIdx((prev) => (prev + delta + CARDS.length) % CARDS.length);
  }, []);

  const selectHonor = React.useCallback((honorId: HonorId) => {
    const matchIdx = CARDS.findIndex((c) => c.honorId === honorId);
    if (matchIdx >= 0) setActiveIdx(matchIdx);
  }, []);

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? null : (p + 1) % CARDS.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((p) => (p === null ? null : (p - 1 + CARDS.length) % CARDS.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  const onFrontPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setIsDragging(true);
    setDragOffset({ x: 0, y: 0 });
  };

  const onFrontPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && e.pointerType !== "touch") {
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      setHoverTilt({
        rx: (0.5 - py) * 5.5,
        ry: (px - 0.5) * 6.5,
        gx: px * 100,
        gy: py * 100,
        active: true,
      });
    }

    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = (e.clientY - dragStartRef.current.y) * 0.25;
    if (Math.abs(dx) > 9 || Math.abs(dy) > 9) {
      dragStartRef.current.moved = true;
    }
    setDragOffset({ x: dx, y: dy });
  };

  const onFrontPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const moved = dragStartRef.current.moved;
    const finalDx = dragOffset.x;
    dragStartRef.current = null;
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });

    if (finalDx < -52) {
      stepCard(1);
    } else if (finalDx > 52) {
      stepCard(-1);
    } else if (!moved) {
      setLightboxIdx(activeIdx);
    }
  };

  const onFrontPointerLeave = () => {
    setHoverTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const activeLightbox = lightboxIdx !== null ? CARDS[lightboxIdx] : null;
  const activeLightboxHonor = activeLightbox
    ? HONORS.find((h) => h.id === activeLightbox.honorId) || HONORS[0]
    : null;

  return (
    <div
      className="ach-showcase-stage"
      style={{ "--ach-accent": activeHonor.accentColor } as React.CSSProperties}
    >
      {/* Clean Open Asymmetric Grid (Transparent over WebGL Starlight) */}
      <div className="ach-editorial-split">
        {/* Left Column: Honor Selector Pills + Giant Rank Typography + Stats */}
        <div className="ach-editorial-left" aria-live="polite">
          <div className="ach-honor-pills" role="tablist" aria-label="Honors filter">
            {HONORS.map((honor) => {
              const selected = honor.id === activeHonor.id;
              return (
                <button
                  key={honor.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`ach-honor-pill${selected ? " is-active" : ""}`}
                  style={{ "--pill-accent": honor.accentColor } as React.CSSProperties}
                  onClick={() => selectHonor(honor.id)}
                >
                  <span className="ach-honor-pill__dot" aria-hidden="true" />
                  <span>{honor.title}</span>
                  <span className="ach-honor-pill__year">{honor.rankLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="ach-rank-hero">
            <span className="ach-rank-hero__num" aria-hidden="true">
              #{activeHonor.rankDisplay}
            </span>
            <div className="ach-rank-hero__titles">
              <span className="ach-rank-hero__org">
                {activeHonor.organization} · {activeHonor.year}
              </span>
              <h3 className="ach-rank-hero__title">{activeHonor.title}</h3>
            </div>
          </div>

          <p className="ach-rank-hero__summary">{activeHonor.summary}</p>

          <dl className="ach-clean-stats">
            {activeHonor.metrics.map((m) => (
              <div key={m.label} className="ach-clean-stats__cell">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          {/* Deck Controls Row */}
          <div className="ach-deck-bar">
            <div className="ach-deck-bar__nav">
              <button
                type="button"
                className="ach-deck-arrow"
                onClick={() => stepCard(-1)}
                aria-label="Previous photo"
              >
                ←
              </button>
              <span className="ach-deck-counter">
                {frontCard.code} / 0{CARDS.length}
              </span>
              <button
                type="button"
                className="ach-deck-arrow"
                onClick={() => stepCard(1)}
                aria-label="Next photo"
              >
                →
              </button>
            </div>

            <button
              type="button"
              className="ach-deck-expand"
              onClick={() => setLightboxIdx(activeIdx)}
            >
              View Fullscreen ↗
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Stacked Exhibition Print Deck */}
        <div className="ach-editorial-right">
          <div className="ach-stack-deck" aria-label="Draggable exhibition photo stack">
            {CARDS.map((card, idx) => {
              // 0 = front card, 1 = middle behind, 2 = back card
              const depth = (idx - activeIdx + CARDS.length) % CARDS.length;
              const isFront = depth === 0;
              const tx = isFront ? dragOffset.x : depth * 18;
              const ty = isFront ? dragOffset.y : depth * 14;
              const rotZ = isFront ? dragOffset.x * 0.025 : depth * 2.6;
              const rotX = isFront && !isDragging ? hoverTilt.rx : 0;
              const rotY = isFront && !isDragging ? hoverTilt.ry : 0;
              const scale = isFront ? 1 : 1 - depth * 0.055;
              const zIndex = CARDS.length - depth;

              const cardHonor = HONORS.find((h) => h.id === card.honorId) || HONORS[0];

              return (
                <div
                  key={card.id}
                  className={`ach-print-card${isFront ? " is-front" : ""}${
                    isFront && isDragging ? " is-dragging" : ""
                  }`}
                  style={
                    {
                      "--print-accent": cardHonor.accentColor,
                      "--gx": `${hoverTilt.gx}%`,
                      "--gy": `${hoverTilt.gy}%`,
                      transform: `translate3d(${tx}px, ${ty}px, 0) perspective(1100px) rotateX(${rotX.toFixed(
                        2
                      )}deg) rotateY(${rotY.toFixed(2)}deg) rotate(${rotZ.toFixed(2)}deg) scale(${scale})`,
                      zIndex,
                      opacity: isFront ? 1 : depth === 1 ? 0.72 : 0.45,
                    } as React.CSSProperties
                  }
                  onPointerDown={isFront ? onFrontPointerDown : undefined}
                  onPointerMove={isFront ? onFrontPointerMove : undefined}
                  onPointerUp={isFront ? onFrontPointerUp : undefined}
                  onPointerLeave={isFront ? onFrontPointerLeave : undefined}
                  onClick={!isFront ? () => setActiveIdx(idx) : undefined}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (isFront) setLightboxIdx(idx);
                      else setActiveIdx(idx);
                    }
                  }}
                  aria-label={
                    isFront
                      ? `Swipe photo or click to inspect fullscreen: ${card.caption}`
                      : `Focus ${card.shortLabel}: ${card.caption}`
                  }
                >
                  {isFront ? (
                    <BorderBeam
                      color={cardHonor.accentColor}
                      length={18}
                      thickness={1.4}
                      speed={7}
                      style={{ borderRadius: "18px" }}
                    >
                      <div className="ach-print-card__inner">
                        <div className="ach-print-card__meta-top">
                          <span className="ach-print-card__code">EVD // {card.code}</span>
                          <span className="ach-print-card__tag">{card.tagLabel}</span>
                        </div>
                        <div className="ach-print-card__photo">
                          <img
                            src={card.src}
                            alt={card.caption}
                            draggable={false}
                          />
                          <span
                            className={`ach-print-card__sheen${
                              hoverTilt.active ? " is-on" : ""
                            }`}
                            aria-hidden="true"
                          />
                          <span className="ach-print-card__edge-vignette" aria-hidden="true" />
                        </div>
                        <div className="ach-print-card__meta-bottom">
                          <span className="ach-print-card__cap">{card.caption}</span>
                          <span className="ach-print-card__hint">Swipe or Click</span>
                        </div>
                      </div>
                    </BorderBeam>
                  ) : (
                    <div className="ach-print-card__inner">
                      <div className="ach-print-card__meta-top">
                        <span className="ach-print-card__code">EVD // {card.code}</span>
                        <span className="ach-print-card__tag">{card.tagLabel}</span>
                      </div>
                      <div className="ach-print-card__photo">
                        <img src={card.src} alt={card.caption} draggable={false} />
                        <span className="ach-print-card__edge-vignette" aria-hidden="true" />
                      </div>
                      <div className="ach-print-card__meta-bottom">
                        <span className="ach-print-card__cap">{card.caption}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Minimal Dots Progress Strip */}
          <div className="ach-stack-dots" role="tablist" aria-label="Select photo card">
            {CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`ach-stack-dot${idx === activeIdx ? " is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Show ${card.shortLabel}`}
              >
                <span>{card.code}</span>
                <span>{card.shortLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeLightbox && activeLightboxHonor && (
        <div
          className="ach-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.caption}
          onClick={() => setLightboxIdx(null)}
        >
          <div className="ach-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="ach-lightbox__top">
              <div>
                <span className="ach-lightbox__kicker">
                  {activeLightboxHonor.title} · {activeLightboxHonor.rankLabel} (EVD // {activeLightbox.code})
                </span>
                <p className="ach-lightbox__title">{activeLightbox.caption}</p>
              </div>
              <button
                type="button"
                className="ach-lightbox__close"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo preview"
              >
                ✕
              </button>
            </div>

            <div className="ach-lightbox__frame">
              <img
                src={activeLightbox.src}
                alt={activeLightbox.caption}
                className="ach-lightbox__img"
              />
            </div>

            <div className="ach-lightbox__thumbs">
              {CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  className={`ach-plaque__switch-btn${
                    lightboxIdx === idx ? " is-active" : ""
                  }`}
                  onClick={() => setLightboxIdx(idx)}
                >
                  {card.code} · {card.shortLabel}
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
