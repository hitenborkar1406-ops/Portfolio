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
  rankCode: string;
  rankLabel: string;
  year: string;
  organization: string;
  title: string;
  accentColor: string;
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
    shortLabel: "Hacksagon Podium",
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
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="68%" stopColor={accent} stopOpacity="0.06" />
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
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="56"
            cy="56"
            r="44"
            fill="none"
            stroke={accent}
            strokeOpacity="0.72"
            strokeWidth="1.4"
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
            strokeOpacity="0.16"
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
  const [glare, setGlare] = React.useState({ x: 50, y: 50, active: false });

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

  return (
    <div
      className="ach-vault"
      style={{ "--ach-accent": activeHonor.accentColor } as React.CSSProperties}
    >
      {/* Top Honor Rail Selector */}
      <div className="ach-tabs" role="tablist" aria-label="Competition honors">
        {HONORS.map((honor, idx) => {
          const isSelected = activeHonor.id === honor.id;
          return (
            <button
              key={honor.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`ach-tab${isSelected ? " is-active" : ""}`}
              style={{ "--tab-accent": honor.accentColor } as React.CSSProperties}
              onClick={() => selectHonor(honor.id)}
            >
              <span className="ach-tab__index">0{idx + 1}</span>
              <span className="ach-tab__meta">
                <span className="ach-tab__title">{honor.title}</span>
                <span className="ach-tab__rank">{honor.rankLabel}</span>
              </span>
              <span className="ach-tab__dot" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Main Smoked-Glass Spotlight Stage */}
      <BorderBeam
        color={activeHonor.accentColor}
        length={20}
        thickness={1.4}
        speed={7}
        style={{ borderRadius: "22px" }}
      >
        <div
          className="ach-stage"
          onPointerMove={(e) => {
            if (e.pointerType === "touch") return;
            const r = e.currentTarget.getBoundingClientRect();
            setGlare({
              x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
              y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
              active: true,
            });
          }}
          onPointerLeave={() => setGlare((g) => ({ ...g, active: false }))}
          style={
            {
              "--ach-gx": `${glare.x}%`,
              "--ach-gy": `${glare.y}%`,
            } as React.CSSProperties
          }
        >
          <div
            className={`ach-stage__glare${glare.active ? " is-on" : ""}`}
            aria-hidden="true"
          />

          {/* Left Column: Precision Seal + Honor Editorial + Telemetry Readout */}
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

            <p className="ach-stage__summary">{activeHonor.summary}</p>

            {/* $ verify --honor terminal spec readout matching portfolio aesthetic */}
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

          {/* Right Column: Widescreen Evidence Cinema + 3-Photo Filmstrip */}
          <div className="ach-stage__cinema">
            <div className="ach-cinema__frame">
              <button
                type="button"
                className="ach-cinema__photo-trigger"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect photo: ${activePhoto.caption}`}
              >
                <img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="ach-cinema__img"
                />
                <span className="ach-cinema__vignette" aria-hidden="true" />
                <span className="ach-cinema__overlay">
                  <span className="ach-cinema__idx">
                    EVD // {activePhoto.code}
                  </span>
                  <span className="ach-cinema__caption">
                    {activePhoto.caption}
                  </span>
                  <span className="ach-cinema__zoom">Inspect ↗</span>
                </span>
              </button>

              <div className="ach-cinema__arrows">
                <button
                  type="button"
                  className="ach-cinema__arrow"
                  onClick={() => stepPhoto(-1)}
                  aria-label="Previous photo"
                >
                  ←
                </button>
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

            {/* All 3 Evidence Thumbnails Visible at a Glance */}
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
