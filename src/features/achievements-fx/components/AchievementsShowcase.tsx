import * as React from "react";
import { HonorId, LanyardPass3D } from "./LanyardPass3D";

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
    rankLabel: "2nd Place Winner",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM",
    title: "Hacksagon 2026",
    accentColor: "#EAAA00",
    summary:
      "Secured 2nd place nationwide out of 2,100+ participants by engineering an automated ESP32 + MQTT Smart IV Drip Monitoring prototype with real-time clinical telemetry.",
    metrics: [
      { label: "Standing", value: "2nd / 2,100+" },
      { label: "Prototype", value: "Smart IV Drip" },
      { label: "Core Stack", value: "ESP32 · MQTT" },
    ],
  },
  {
    id: "ideathon",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "Technology Business Incubator",
    title: "Ideathon RCOEM TBI",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for pitching a hospital-ready automated drip flow controller with blood-backflow prevention and nurse alerting.",
    metrics: [
      { label: "Standing", value: "2nd Runner-up" },
      { label: "Panel", value: "RCOEM TBI" },
      { label: "Safety", value: "Auto-Valve Control" },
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
  const [flipTrigger, setFlipTrigger] = React.useState(0);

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
      {/* Top Floating Honor Selector */}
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
      </div>

      {/* Open Transparent Two-Column Showcase (Zero nested dark box clutter) */}
      <div className="ach-open-stage">
        {/* Left: Free-Floating 3D Dual-Strap Lanyard Pass */}
        <div className="ach-open-stage__lanyard">
          <LanyardPass3D
            honorId={activeHonor.id}
            activePhotoCode={activePhoto.code}
            flipTrigger={flipTrigger}
            onPassClick={() => setFlipTrigger((t) => t + 1)}
          />
        </div>

        {/* Right: Clean Editorial Story + Metrics Strip + Uncluttered Photo Frame */}
        <div className="ach-open-stage__content" aria-live="polite">
          <header className="ach-editorial-head">
            <span className="ach-stage__org">{activeHonor.organization}</span>
            <div className="ach-cinema__title-line">
              <h3 className="ach-stage__title">{activeHonor.title}</h3>
              <span className="ach-stage__pill">{activeHonor.rankLabel}</span>
            </div>
            <p className="ach-stage__summary">{activeHonor.summary}</p>
          </header>

          <dl className="ach-clean-metrics">
            {activeHonor.metrics.map((m) => (
              <div key={m.label} className="ach-clean-metrics__item">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="ach-gallery-clean">
            <button
              type="button"
              className="ach-photo-frame"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect photo: ${activePhoto.caption}`}
            >
              <img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="ach-photo-frame__img"
              />
              <span className="ach-photo-frame__vignette" aria-hidden="true" />
              <span className="ach-photo-frame__bar">
                <span className="ach-photo-frame__caption">
                  {activePhoto.caption}
                </span>
                <span className="ach-photo-frame__zoom">Inspect ↗</span>
              </span>
            </button>

            <div className="ach-gallery-controls">
              <div className="ach-gallery-thumbs" role="tablist" aria-label="Evidence photos">
                {EVIDENCE_PHOTOS.map((photo, idx) => {
                  const isCurrent = idx === activePhotoIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      className={`ach-thumb-pill${isCurrent ? " is-current" : ""}`}
                      onClick={() => setActivePhotoIdx(idx)}
                    >
                      <img src={photo.src} alt="" aria-hidden="true" loading="lazy" />
                      <span>{photo.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="ach-gallery-stepper">
                <button
                  type="button"
                  className="ach-cinema__arrow"
                  onClick={() => stepPhoto(-1)}
                  aria-label="Previous photo"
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
                  aria-label="Next photo"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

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
