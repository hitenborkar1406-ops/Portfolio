import * as React from "react";
import { BorderBeam } from "../../hero-showcase/components/BorderBeam";
import { HonorId, TrophyVault3D } from "./TrophyVault3D";

export interface ExhibitionPhoto {
  id: string;
  honorId: HonorId;
  indexLabel: string;
  shortLabel: string;
  caption: string;
  src: string;
}

export interface HonorSpec {
  id: HonorId;
  rankNumeral: string;
  rankLabel: string;
  year: string;
  organization: string;
  title: string;
  metricBadge: string;
  accentColor: string;
  summary: string;
  highlights: string[];
}

const HONORS: HonorSpec[] = [
  {
    id: "hacksagon",
    rankNumeral: "02",
    rankLabel: "2nd Place Winner",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM",
    title: "Hacksagon 2026",
    metricBadge: "2,100+ Competitors",
    accentColor: "#EAAA00",
    summary:
      "Secured 2nd place nationwide among 2,100+ participants for engineering the ESP32 + MQTT Smart IV Drip Monitoring prototype with real-time clinical fluid & valve telemetry.",
    highlights: [
      "2,100+ Field",
      "Smart IV Drip Monitor",
      "Fluid-Level Sensing",
      "Real-Time Alerts",
    ],
  },
  {
    id: "ideathon",
    rankNumeral: "03",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "Technology Business Incubator",
    title: "Ideathon RCOEM TBI",
    metricBadge: "Clinical IoT Pitch",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for presenting the hospital-ready drip flow regulation system, backflow prevention valve, and automated nurse alerting flow.",
    highlights: [
      "RCOEM TBI",
      "Smart IV Drip Monitor",
      "Patient Safety",
      "Automated Valve",
    ],
  },
];

const EVIDENCE_PHOTOS: ExhibitionPhoto[] = [
  {
    id: "hacksagon-podium",
    honorId: "hacksagon",
    indexLabel: "EVD // 01",
    shortLabel: "Team Podium",
    caption: "2nd Place Podium — Hacksagon 2026",
    src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
  },
  {
    id: "hacksagon-demo",
    honorId: "hacksagon",
    indexLabel: "EVD // 02",
    shortLabel: "Prototype Demo",
    caption: "Live Hardware & Telemetry Demo — Smart IV System",
    src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
  },
  {
    id: "ideathon-stage",
    honorId: "ideathon",
    indexLabel: "EVD // 03",
    shortLabel: "Award Ceremony",
    caption: "2nd Runner-up Presentation — RCOEM TBI Ideathon",
    src: "assets/images/IDEATHON_IMAGE.jpeg",
  },
];

export function AchievementsShowcase() {
  const [activePhotoIdx, setActivePhotoIdx] = React.useState(0);
  const [spinPulse, setSpinPulse] = React.useState(0);
  const [deckHover, setDeckHover] = React.useState(false);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const activePhoto = EVIDENCE_PHOTOS[activePhotoIdx] || EVIDENCE_PHOTOS[0];
  const activeHonor =
    HONORS.find((h) => h.id === activePhoto.honorId) || HONORS[0];

  const selectPhoto = React.useCallback((idx: number) => {
    setActivePhotoIdx(idx);
    setSpinPulse((p) => p + 1);
  }, []);

  const selectHonor = React.useCallback((honorId: HonorId) => {
    const firstMatch = EVIDENCE_PHOTOS.findIndex((p) => p.honorId === honorId);
    if (firstMatch >= 0) {
      setActivePhotoIdx(firstMatch);
      setSpinPulse((p) => p + 1);
    }
  }, []);

  const stepPhoto = React.useCallback((delta: number) => {
    setActivePhotoIdx(
      (prev) => (prev + delta + EVIDENCE_PHOTOS.length) % EVIDENCE_PHOTOS.length
    );
    setSpinPulse((p) => p + 1);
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
      className="ach-exhibition"
      style={{ "--ach-accent": activeHonor.accentColor } as React.CSSProperties}
    >
      {/* Top Open Exhibition Stage (No enclosing boxy card!) */}
      <div className="ach-arena">
        {/* Left: Real-Time 3D WebGL Sculpture Monolith */}
        <div className="ach-arena__sculpt">
          <TrophyVault3D
            activeHonor={activeHonor.id}
            accentColor={activeHonor.accentColor}
            spinPulse={spinPulse}
          />
        </div>

        {/* Right: Physical Fanned Museum Evidence Deck + Editorial Dossier */}
        <div className="ach-arena__showcase">
          <div className="ach-rank-watermark" aria-hidden="true">
            #{activeHonor.rankNumeral}
          </div>

          <div
            className={`ach-deck${deckHover ? " is-fanned" : ""}`}
            onMouseEnter={() => setDeckHover(true)}
            onMouseLeave={() => setDeckHover(false)}
          >
            {EVIDENCE_PHOTOS.map((photo, idx) => {
              const offset =
                (idx - activePhotoIdx + EVIDENCE_PHOTOS.length) %
                EVIDENCE_PHOTOS.length;
              const isFront = offset === 0;
              const tiltDeg =
                offset === 0 ? 0 : offset === 1 ? (deckHover ? 6.5 : 3.8) : deckHover ? -6.5 : -3.8;
              const shiftX =
                offset === 0 ? 0 : offset === 1 ? (deckHover ? 28 : 16) : deckHover ? -24 : -14;
              const shiftY = offset === 0 ? 0 : offset === 1 ? 10 : 16;
              const scale = offset === 0 ? 1 : offset === 1 ? 0.93 : 0.87;
              const zIndex = offset === 0 ? 30 : offset === 1 ? 20 : 10;

              return (
                <div
                  key={photo.id}
                  className={`ach-deck__plate${isFront ? " is-front" : ""}`}
                  style={{
                    transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${tiltDeg}deg) scale(${scale})`,
                    zIndex,
                    opacity: isFront ? 1 : 0.72,
                  }}
                >
                  <button
                    type="button"
                    className="ach-deck__plate-btn"
                    onClick={() => {
                      if (isFront) {
                        setLightboxOpen(true);
                      } else {
                        selectPhoto(idx);
                      }
                    }}
                    aria-label={
                      isFront
                        ? `Inspect full photo: ${photo.caption}`
                        : `Bring to front: ${photo.caption}`
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="ach-deck__img"
                      loading="lazy"
                    />
                    <span className="ach-deck__corner ach-deck__corner--tl" aria-hidden="true" />
                    <span className="ach-deck__corner ach-deck__corner--tr" aria-hidden="true" />
                    <span className="ach-deck__corner ach-deck__corner--bl" aria-hidden="true" />
                    <span className="ach-deck__corner ach-deck__corner--br" aria-hidden="true" />
                    <span className="ach-deck__vignette" aria-hidden="true" />
                    <span className="ach-deck__bar">
                      <span className="ach-deck__code">{photo.indexLabel}</span>
                      <span className="ach-deck__caption">{photo.caption}</span>
                      <span className="ach-deck__inspect">
                        {isFront ? "Inspect ↗" : "Focus"}
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Floating Editorial Recognition Readout */}
          <div className="ach-dossier" aria-live="polite">
            <div className="ach-dossier__eyebrow">
              <span className="ach-dossier__org">{activeHonor.organization}</span>
              <span className="ach-dossier__badge">{activeHonor.rankLabel}</span>
            </div>

            <div className="ach-dossier__title-row">
              <h3 className="ach-dossier__title">{activeHonor.title}</h3>
              <div className="ach-dossier__nav">
                <button
                  type="button"
                  className="ach-dossier__arrow"
                  onClick={() => stepPhoto(-1)}
                  aria-label="Previous evidence photo"
                >
                  ←
                </button>
                <span className="ach-dossier__counter">
                  0{activePhotoIdx + 1} / 0{EVIDENCE_PHOTOS.length}
                </span>
                <button
                  type="button"
                  className="ach-dossier__arrow"
                  onClick={() => stepPhoto(1)}
                  aria-label="Next evidence photo"
                >
                  →
                </button>
              </div>
            </div>

            <p className="ach-dossier__summary">{activeHonor.summary}</p>

            <ul className="ach-dossier__specs" aria-label="Honor highlights">
              {activeHonor.highlights.map((item) => (
                <li key={item} className="ach-dossier__spec">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Plinth Selectors (Shows both honors + all 3 thumbnails at a glance) */}
      <div className="ach-plinths" role="tablist" aria-label="Honors selector">
        {HONORS.map((honor) => {
          const isActive = activeHonor.id === honor.id;
          const honorPhotos = EVIDENCE_PHOTOS.map((photo, idx) => ({
            photo,
            idx,
          })).filter((entry) => entry.photo.honorId === honor.id);

          return (
            <div
              key={honor.id}
              className={`ach-plinth${isActive ? " is-active" : ""}`}
              style={{ "--plinth-accent": honor.accentColor } as React.CSSProperties}
            >
              <BorderBeam
                color={honor.accentColor}
                length={isActive ? 22 : 10}
                thickness={isActive ? 1.5 : 0.8}
                speed={isActive ? 6 : 11}
                style={{ borderRadius: "16px" }}
              >
                <div className="ach-plinth__inner">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="ach-plinth__trigger"
                    onClick={() => selectHonor(honor.id)}
                  >
                    <div className="ach-plinth__top">
                      <span className="ach-plinth__num">RANK {honor.rankNumeral}</span>
                      <span className="ach-plinth__metric">{honor.metricBadge}</span>
                    </div>
                    <div className="ach-plinth__name">{honor.title}</div>
                    <div className="ach-plinth__sub">{honor.rankLabel} · {honor.year}</div>
                  </button>

                  <div className="ach-plinth__thumbs" aria-label={`${honor.title} evidence photos`}>
                    {honorPhotos.map(({ photo, idx }) => {
                      const isCurrentPhoto = idx === activePhotoIdx;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          className={`ach-plinth__thumb${isCurrentPhoto ? " is-current" : ""}`}
                          onClick={() => selectPhoto(idx)}
                          aria-label={`View ${photo.caption}`}
                          title={photo.shortLabel}
                        >
                          <img src={photo.src} alt={photo.shortLabel} loading="lazy" />
                          <span>{photo.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </BorderBeam>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Photographic Inspection Lightbox */}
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
                  {activeHonor.title} · {activeHonor.rankLabel} ({activePhoto.indexLabel})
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
                  onClick={() => selectPhoto(idx)}
                >
                  {photo.indexLabel} · {photo.shortLabel}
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
