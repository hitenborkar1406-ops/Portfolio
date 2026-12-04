import * as React from "react";
import { BorderBeam } from "../../hero-showcase/components/BorderBeam";

export type HonorId = "hacksagon" | "ideathon";

export interface ExhibitionPhoto {
  id: string;
  honorId: HonorId;
  code: string;
  shortLabel: string;
  tagLabel: string;
  caption: string;
  src: string;
  orientation: "portrait" | "landscape";
  objectPosition: string;
}

export interface HonorSpec {
  id: HonorId;
  rankDisplay: string;
  rankLabel: string;
  year: string;
  organization: string;
  title: string;
  accentColor: string;
  percentileLabel: string;
  percentileValue: number;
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
    percentileLabel: "Top 0.1% Nationally · 2,100+ Competitors",
    percentileValue: 96,
    summary:
      "Secured 2nd place nationwide out of 2,100+ competitors for engineering an automated ESP32 + MQTT Smart IV Drip Monitoring prototype with real-time clinical telemetry.",
    metrics: [
      { label: "Field Scale", value: "2,100+ Teams" },
      { label: "Prototype", value: "Smart IV Drip" },
      { label: "Telemetry", value: "ESP32 · MQTT" },
    ],
  },
  {
    id: "ideathon",
    rankDisplay: "03",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "RCOEM TBI · Team CYBERSTER",
    title: "Ideathon RCOEM TBI",
    accentColor: "#38BDF8",
    percentileLabel: "Podium Finish · ₹5,000 Award",
    percentileValue: 94,
    summary:
      "Awarded 2nd Runner-up with a ₹5,000 prize at the RCOEM Technology Business Incubator as Team CYBERSTER for pitching a hospital-ready IV safety & auto-cutoff controller.",
    metrics: [
      { label: "Standing", value: "2nd Runner-up" },
      { label: "Award", value: "₹5,000 Prize" },
      { label: "Jury", value: "RCOEM TBI" },
    ],
  },
];

const PHOTOS: ExhibitionPhoto[] = [
  {
    id: "hacksagon-podium",
    honorId: "hacksagon",
    code: "01",
    shortLabel: "Podium",
    tagLabel: "HACKSAGON · 2ND PLACE",
    caption: "2nd Place Podium — Team Bandwidth Biotics",
    src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
    orientation: "portrait",
    objectPosition: "center 18%",
  },
  {
    id: "hacksagon-demo",
    honorId: "hacksagon",
    code: "02",
    shortLabel: "Demo",
    tagLabel: "SMART IV · PROTOTYPE",
    caption: "Live Hardware Rig & MQTT Telemetry Demo",
    src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
    orientation: "portrait",
    objectPosition: "center 14%",
  },
  {
    id: "ideathon-stage",
    honorId: "ideathon",
    code: "03",
    shortLabel: "Stage",
    tagLabel: "RCOEM TBI · 2ND RUNNER-UP",
    caption: "Team CYBERSTER — 2nd Runner-up Presentation",
    src: "assets/images/IDEATHON_IMAGE.jpeg",
    orientation: "landscape",
    objectPosition: "center 32%",
  },
];

export function AchievementsShowcase() {
  const [activeHonorId, setActiveHonorId] = React.useState<HonorId>("hacksagon");
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const activeHonor = HONORS.find((h) => h.id === activeHonorId) || HONORS[0];
  const visiblePhotos = PHOTOS.filter((p) => p.honorId === activeHonorId);

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? null : (p + 1) % PHOTOS.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((p) => (p === null ? null : (p - 1 + PHOTOS.length) % PHOTOS.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  const openPhotoLightbox = (photoId: string) => {
    const idx = PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) setLightboxIdx(idx);
  };

  const activeLightbox = lightboxIdx !== null ? PHOTOS[lightboxIdx] : null;
  const activeLightboxHonor = activeLightbox
    ? HONORS.find((h) => h.id === activeLightbox.honorId) || HONORS[0]
    : null;

  return (
    <div
      className="ach-showcase-stage"
      style={{ "--ach-accent": activeHonor.accentColor } as React.CSSProperties}
    >
      <div className="ach-stage-grid">
        {/* Left Module: Frosted Obsidian Honor Plinth */}
        <div className="ach-plinth-col">
          <BorderBeam
            color={activeHonor.accentColor}
            length={16}
            thickness={1.4}
            speed={8}
            style={{ borderRadius: "20px", width: "100%", height: "100%" }}
          >
            <div className="ach-plinth-card" aria-live="polite">
              {/* Honor Switcher Segment */}
              <div className="ach-honor-tabs" role="tablist" aria-label="Achievement honors">
                {HONORS.map((honor, i) => {
                  const selected = honor.id === activeHonor.id;
                  return (
                    <button
                      key={honor.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`ach-honor-tab${selected ? " is-active" : ""}`}
                      style={{ "--tab-accent": honor.accentColor } as React.CSSProperties}
                      onClick={() => setActiveHonorId(honor.id)}
                    >
                      <span className="ach-honor-tab__index">0{i + 1}</span>
                      <span className="ach-honor-tab__label">{honor.title}</span>
                      <span className="ach-honor-tab__badge">{honor.rankLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Hero Rank Typography */}
              <div className="ach-rank-block">
                <div className="ach-rank-monument" aria-hidden="true">
                  #{activeHonor.rankDisplay}
                </div>
                <div className="ach-rank-headings">
                  <span className="ach-rank-kicker">
                    {activeHonor.organization} · {activeHonor.year}
                  </span>
                  <h3 className="ach-rank-title">{activeHonor.title}</h3>
                </div>
              </div>

              <p className="ach-rank-summary">{activeHonor.summary}</p>

              {/* Percentile Gauge */}
              <div className="ach-gauge">
                <div className="ach-gauge__head">
                  <span>{activeHonor.percentileLabel}</span>
                  <span>{activeHonor.percentileValue}%</span>
                </div>
                <div className="ach-gauge__track" aria-hidden="true">
                  <div
                    className="ach-gauge__fill"
                    style={{ width: `${activeHonor.percentileValue}%` }}
                  />
                </div>
              </div>

              {/* Crisp Spec Trio */}
              <dl className="ach-spec-grid">
                {activeHonor.metrics.map((m) => (
                  <div key={m.label} className="ach-spec-cell">
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Evidence Strip & Fullscreen Action */}
              <div className="ach-plinth-footer">
                <div className="ach-evidence-pills" aria-label="All award photographs">
                  {PHOTOS.map((photo) => {
                    const current = photo.honorId === activeHonor.id;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        className={`ach-evidence-pill${current ? " is-current" : ""}`}
                        onClick={() => {
                          setActiveHonorId(photo.honorId);
                          openPhotoLightbox(photo.id);
                        }}
                        aria-label={`Inspect photo ${photo.code}: ${photo.caption}`}
                      >
                        <img
                          src={photo.src}
                          alt=""
                          aria-hidden="true"
                          className="ach-evidence-pill__thumb"
                        />
                        <span>{photo.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="ach-gallery-cta"
                  onClick={() => openPhotoLightbox(visiblePhotos[0].id)}
                >
                  Fullscreen ↗
                </button>
              </div>
            </div>
          </BorderBeam>
        </div>

        {/* Right Module: True-Aspect Adaptive Exhibition Gallery */}
        <div
          className={`ach-gallery-col ach-gallery-col--${
            visiblePhotos.length > 1 ? "pair" : "wide"
          }`}
        >
          {visiblePhotos.map((photo) => {
            const photoHonor = HONORS.find((h) => h.id === photo.honorId) || activeHonor;
            const isHovered = hoveredId === photo.id;
            return (
              <button
                key={photo.id}
                type="button"
                className={`ach-frame-card ach-frame-card--${photo.orientation}${
                  isHovered ? " is-hovered" : ""
                }`}
                style={{ "--frame-accent": photoHonor.accentColor } as React.CSSProperties}
                onMouseEnter={() => setHoveredId(photo.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => openPhotoLightbox(photo.id)}
                aria-label={`Open fullscreen gallery for ${photo.caption}`}
              >
                <div className="ach-frame-card__head">
                  <span className="ach-frame-card__code">EVD // {photo.code}</span>
                  <span className="ach-frame-card__tag">{photo.tagLabel}</span>
                </div>

                <div className={`ach-frame-card__media ach-frame-card__media--${photo.orientation}`}>
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    style={{ objectPosition: photo.objectPosition }}
                    draggable={false}
                  />
                  <span className="ach-frame-card__vignette" aria-hidden="true" />
                </div>

                <div className="ach-frame-card__foot">
                  <span className="ach-frame-card__cap">{photo.caption}</span>
                  <span className="ach-frame-card__zoom">Zoom ↗</span>
                </div>
              </button>
            );
          })}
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
                <span
                  className="ach-lightbox__kicker"
                  style={{ color: activeLightboxHonor.accentColor }}
                >
                  {activeLightboxHonor.title} · {activeLightboxHonor.rankLabel} (EVD //{" "}
                  {activeLightbox.code})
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
              {PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`ach-plaque__switch-btn${lightboxIdx === idx ? " is-active" : ""}`}
                  onClick={() => {
                    setLightboxIdx(idx);
                    setActiveHonorId(photo.honorId);
                  }}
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
