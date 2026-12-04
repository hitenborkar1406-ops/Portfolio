import * as React from "react";
import { BorderBeam } from "../../hero-showcase/components/BorderBeam";

export type HonorId = "hacksagon" | "ideathon";

export interface ExhibitionPhoto {
  id: string;
  honorId: HonorId;
  code: string;
  shortLabel: string;
  caption: string;
  src: string;
}

export interface HonorSpec {
  id: HonorId;
  index: string;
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
    index: "01",
    rankLabel: "2nd Place Winner",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM",
    title: "Hacksagon 2026",
    accentColor: "#EAAA00",
    summary:
      "Secured 2nd place nationwide out of 2,100+ participants by engineering an automated ESP32 + MQTT Smart IV Drip Monitoring prototype with real-time clinical telemetry.",
    metrics: [
      { label: "Field", value: "2,100+ Teams" },
      { label: "System", value: "Smart IV Drip" },
      { label: "Stack", value: "ESP32 · MQTT" },
    ],
  },
  {
    id: "ideathon",
    index: "02",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "Technology Business Incubator",
    title: "Ideathon RCOEM TBI",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for pitching a hospital-ready automated drip flow controller with blood-backflow prevention and nurse alerting.",
    metrics: [
      { label: "Stage", value: "2nd Runner-up" },
      { label: "Jury", value: "RCOEM TBI" },
      { label: "Focus", value: "Patient Safety" },
    ],
  },
];

const EVIDENCE_PHOTOS: ExhibitionPhoto[] = [
  {
    id: "hacksagon-podium",
    honorId: "hacksagon",
    code: "01",
    shortLabel: "Team Podium",
    caption: "2nd Place Podium — Hacksagon 2026 (2,100+ Participants)",
    src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
  },
  {
    id: "hacksagon-demo",
    honorId: "hacksagon",
    code: "02",
    shortLabel: "Hardware Demo",
    caption: "Live Hardware Prototype Demo — Smart IV Drip System",
    src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
  },
  {
    id: "ideathon-stage",
    honorId: "ideathon",
    code: "03",
    shortLabel: "Ideathon Award",
    caption: "2nd Runner-up Presentation — RCOEM TBI Ideathon",
    src: "assets/images/IDEATHON_IMAGE.jpeg",
  },
];

export function AchievementsShowcase() {
  const [activePhotoIdx, setActivePhotoIdx] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lensEnabled, setLensEnabled] = React.useState(true);
  const [lensPos, setLensPos] = React.useState({
    xPct: 50,
    yPct: 50,
    px: 0,
    py: 0,
    active: false,
  });

  const activePhoto = EVIDENCE_PHOTOS[activePhotoIdx] || EVIDENCE_PHOTOS[0];
  const activeHonor =
    HONORS.find((h) => h.id === activePhoto.honorId) || HONORS[0];

  const selectHonor = React.useCallback((honorId: HonorId) => {
    const idx = EVIDENCE_PHOTOS.findIndex((p) => p.honorId === honorId);
    if (idx >= 0) setActivePhotoIdx(idx);
  }, []);

  const stepPhoto = React.useCallback((delta: number) => {
    setActivePhotoIdx(
      (prev) => (prev + delta + EVIDENCE_PHOTOS.length) % EVIDENCE_PHOTOS.length
    );
  }, []);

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

  const handleStageMouseMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!lensEnabled || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setLensPos({
      xPct: (px / rect.width) * 100,
      yPct: (py / rect.height) * 100,
      px,
      py,
      active: true,
    });
  };

  return (
    <div
      className="ach-showcase-pro"
      style={{ "--ach-accent": activeHonor.accentColor } as React.CSSProperties}
    >
      {/* Asymmetric 12-Col Editorial Grid (Transparent over WebGL Glitter Backdrop) */}
      <div className="ach-pro-grid">
        {/* Left Column: Stacked Competition Index Cards (Both Always Visible) */}
        <div className="ach-pro-index" role="tablist" aria-label="Competition honors">
          {HONORS.map((honor) => {
            const isSelected = activeHonor.id === honor.id;
            return (
              <button
                key={honor.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`ach-index-card${isSelected ? " is-active" : ""}`}
                style={{ "--card-accent": honor.accentColor } as React.CSSProperties}
                onClick={() => selectHonor(honor.id)}
              >
                <span className="ach-index-card__spine" aria-hidden="true" />
                <div className="ach-index-card__top">
                  <span className="ach-index-card__meta">
                    {honor.index} · {honor.organization}
                  </span>
                  <span className="ach-index-card__year">{honor.year}</span>
                </div>

                <div className="ach-index-card__title-row">
                  <h3 className="ach-index-card__title">{honor.title}</h3>
                  <span className="ach-index-card__badge">{honor.rankLabel}</span>
                </div>

                {isSelected && (
                  <div className="ach-index-card__details">
                    <p className="ach-index-card__summary">{honor.summary}</p>
                    <dl className="ach-index-card__metrics">
                      {honor.metrics.map((m) => (
                        <div key={m.label}>
                          <dt>{m.label}</dt>
                          <dd>{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </button>
            );
          })}

          <div className="ach-pro-tools">
            <button
              type="button"
              className={`ach-tool-btn${lensEnabled ? " is-on" : ""}`}
              onClick={() => setLensEnabled((v) => !v)}
              aria-pressed={lensEnabled}
            >
              <span className="ach-tool-btn__dot" aria-hidden="true" />
              <span>Optical Lens {lensEnabled ? "On" : "Off"}</span>
            </button>
            <button
              type="button"
              className="ach-tool-btn"
              onClick={() => setLightboxOpen(true)}
            >
              Fullscreen ↗
            </button>
          </div>
        </div>

        {/* Right Column: Optical Lens Stage + 3-Up Widescreen Thumbnail Gallery */}
        <div className="ach-pro-stage">
          <BorderBeam
            color={activeHonor.accentColor}
            length={20}
            thickness={1.4}
            speed={7}
            style={{ borderRadius: "20px" }}
          >
            <button
              type="button"
              className="ach-lens-frame"
              onPointerMove={handleStageMouseMove}
              onPointerLeave={() =>
                setLensPos((p) => ({ ...p, active: false }))
              }
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect photo in lightbox: ${activePhoto.caption}`}
            >
              <img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="ach-lens-frame__img"
              />

              {/* Optical Magnifier Lens Overlay */}
              {lensEnabled && lensPos.active && (
                <div
                  className="ach-optical-lens"
                  aria-hidden="true"
                  style={{
                    left: `${lensPos.px}px`,
                    top: `${lensPos.py}px`,
                    backgroundImage: `url(${activePhoto.src})`,
                    backgroundPosition: `${lensPos.xPct}% ${lensPos.yPct}%`,
                  }}
                >
                  <span className="ach-optical-lens__tag">2.0× ZOOM</span>
                </div>
              )}

              <span className="ach-lens-frame__vignette" aria-hidden="true" />
              <span className="ach-lens-frame__bar">
                <span className="ach-lens-frame__code">
                  EVD // {activePhoto.code}
                </span>
                <span className="ach-lens-frame__caption">
                  {activePhoto.caption}
                </span>
                <span className="ach-lens-frame__hint">
                  {lensEnabled ? "Hover to magnify · Click fullscreen" : "Click fullscreen ↗"}
                </span>
              </span>
            </button>
          </BorderBeam>

          {/* 3-Up Clean Widescreen Thumbnail Selector Strip */}
          <div className="ach-pro-thumbs" role="tablist" aria-label="Evidence photos">
            {EVIDENCE_PHOTOS.map((photo, idx) => {
              const isCurrent = idx === activePhotoIdx;
              const thumbHonor = HONORS.find((h) => h.id === photo.honorId);
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  className={`ach-wide-thumb${isCurrent ? " is-current" : ""}`}
                  style={
                    {
                      "--thumb-accent": thumbHonor?.accentColor || "#EAAA00",
                    } as React.CSSProperties
                  }
                  onClick={() => setActivePhotoIdx(idx)}
                >
                  <div className="ach-wide-thumb__media">
                    <img src={photo.src} alt={photo.shortLabel} loading="lazy" />
                  </div>
                  <div className="ach-wide-thumb__meta">
                    <span className="ach-wide-thumb__code">{photo.code}</span>
                    <span className="ach-wide-thumb__label">{photo.shortLabel}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Esc / Keyboard Lightbox Modal */}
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
