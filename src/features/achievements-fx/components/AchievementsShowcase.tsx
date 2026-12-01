import * as React from "react";
import { BorderBeam } from "../../hero-showcase/components/BorderBeam";

export interface AchievementPhoto {
  id: string;
  label: string;
  caption: string;
  src: string;
}

export interface AchievementRecord {
  id: string;
  rankCode: string;
  rankLabel: string;
  year: string;
  organization: string;
  title: string;
  project: string;
  accentColor: string;
  summary: string;
  highlights: string[];
  photos: AchievementPhoto[];
}

const ACHIEVEMENTS: AchievementRecord[] = [
  {
    id: "hacksagon",
    rankCode: "01",
    rankLabel: "2nd Place Winner",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM",
    title: "Hacksagon 2026",
    project: "Smart IV Drip Monitoring System",
    accentColor: "#EAAA00",
    summary:
      "Secured 2nd place among 2,100+ competitors nationwide for engineering an automated ESP32 + MQTT Smart IV Drip Monitoring prototype with real-time clinical telemetry.",
    highlights: [
      "2,100+ Participants",
      "Smart IV Drip Monitor",
      "Fluid-level Sensing",
      "Real-time Alerts",
    ],
    photos: [
      {
        id: "hacksagon-podium",
        label: "01 · Team Podium",
        caption: "2nd Place Podium — Hacksagon 2026",
        src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
      },
      {
        id: "hacksagon-demo",
        label: "02 · Prototype Demo",
        caption: "Live Hardware & Telemetry Demo — Smart IV System",
        src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
      },
    ],
  },
  {
    id: "ideathon",
    rankCode: "02",
    rankLabel: "2nd Runner-up",
    year: "2026",
    organization: "Technology Business Incubator",
    title: "Ideathon RCOEM TBI",
    project: "Smart IV Drip Monitoring System",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for presenting a hospital-ready automated drip flow controller, backflow prevention valve, and nurse station alerting architecture.",
    highlights: [
      "RCOEM TBI",
      "Smart IV Drip Monitor",
      "Patient Safety",
      "Real-time Alerts",
    ],
    photos: [
      {
        id: "ideathon-stage",
        label: "01 · Award Ceremony",
        caption: "2nd Runner-up Presentation — RCOEM TBI Ideathon",
        src: "assets/images/IDEATHON_IMAGE.jpeg",
      },
    ],
  },
];

function TrophyCrest({ kind, accent }: { kind: "trophy" | "crest"; accent: string }) {
  if (kind === "trophy") {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="ach-plaque__svg"
      >
        <circle cx="18" cy="18" r="16.5" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
        <path
          d="M12 10H24V15.5C24 19 21.3 21.8 18 21.8C14.7 21.8 12 19 12 15.5V10Z"
          stroke={accent}
          strokeWidth="1.6"
          fill={accent}
          fillOpacity="0.14"
        />
        <path
          d="M12 12H9.5C8.7 12 8 12.7 8 13.5V14.5C8 16.4 9.5 18 11.4 18H12.2M24 12H26.5C27.3 12 28 12.7 28 13.5V14.5C28 16.4 26.5 18 24.6 18H23.8"
          stroke={accent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M18 22V26M13.5 26H22.5"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="ach-plaque__svg"
    >
      <circle cx="18" cy="18" r="16.5" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
      <polygon
        points="18,7 26,12 26,22 18,28 10,22 10,12"
        stroke={accent}
        strokeWidth="1.6"
        fill={accent}
        fillOpacity="0.12"
      />
      <path
        d="M18 12.5L19.6 16L23.4 16.5L20.6 19.1L21.3 22.8L18 21L14.7 22.8L15.4 19.1L12.6 16.5L16.4 16L18 12.5Z"
        stroke={accent}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface PlaqueProps {
  record: AchievementRecord;
  index: number;
  onInspectPhoto: (record: AchievementRecord, photoIdx: number) => void;
}

function AchievementPlaque({ record, index, onInspectPhoto }: PlaqueProps) {
  const [photoIdx, setPhotoIdx] = React.useState(0);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const activePhoto = record.photos[photoIdx] || record.photos[0];

  const handlePointerMove = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 7,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  }, []);

  const handlePointerLeave = React.useCallback(() => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  }, []);

  return (
    <article
      className={`ach-plaque${tilt.active ? " is-tilted" : ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--ach-accent": record.accentColor,
          "--ach-mx": `${tilt.mx}%`,
          "--ach-my": `${tilt.my}%`,
          transform: tilt.active
            ? `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
            : "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        } as React.CSSProperties
      }
    >
      <BorderBeam
        color={record.accentColor}
        length={18}
        thickness={1.4}
        speed={7}
        delay={index * 1.8}
        style={{ height: "100%", borderRadius: "20px" }}
      >
        <div className="ach-plaque__surface">
          <div className="ach-plaque__sheen" aria-hidden="true" />

          {/* Header Strip */}
          <header className="ach-plaque__header">
            <div className="ach-plaque__crest-group">
              <TrophyCrest
                kind={record.id === "hacksagon" ? "trophy" : "crest"}
                accent={record.accentColor}
              />
              <div>
                <span className="ach-plaque__org">{record.organization}</span>
                <h3 className="ach-plaque__title">{record.title}</h3>
              </div>
            </div>
            <div className="ach-plaque__rank-wrap">
              <span className="ach-plaque__rank-pill">{record.rankLabel}</span>
              <span className="ach-plaque__year">{record.year}</span>
            </div>
          </header>

          {/* Evidence Photo Viewport */}
          <div className="ach-plaque__media">
            <button
              type="button"
              className="ach-plaque__photo-btn"
              onClick={() => onInspectPhoto(record, photoIdx)}
              aria-label={`Inspect ${activePhoto.caption}`}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="ach-plaque__img"
                loading="lazy"
              />
              <span className="ach-plaque__img-vignette" aria-hidden="true" />
              <span className="ach-plaque__caption-bar">
                <span className="ach-plaque__caption-text">{activePhoto.caption}</span>
                <span className="ach-plaque__zoom-badge">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M10 2H14V6M6 14H2V10M14 2L9.5 6.5M2 14L6.5 9.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Inspect
                </span>
              </span>
            </button>

            {record.photos.length > 1 && (
              <div className="ach-plaque__switcher" role="tablist" aria-label={`${record.title} gallery`}>
                {record.photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={photoIdx === idx}
                    className={`ach-plaque__switch-btn${photoIdx === idx ? " is-active" : ""}`}
                    onClick={() => setPhotoIdx(idx)}
                  >
                    {photo.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Summary & Metric Tags */}
          <div className="ach-plaque__body">
            <p className="ach-plaque__summary">{record.summary}</p>
            <ul className="ach-plaque__tags" aria-label="Recognition highlights">
              {record.highlights.map((item) => (
                <li key={item} className="ach-plaque__tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BorderBeam>
    </article>
  );
}

export function AchievementsShowcase() {
  const [lightbox, setLightbox] = React.useState<{
    record: AchievementRecord;
    photoIdx: number;
  } | null>(null);

  React.useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight" && lightbox.record.photos.length > 1) {
        setLightbox((prev) =>
          prev
            ? { ...prev, photoIdx: (prev.photoIdx + 1) % prev.record.photos.length }
            : null
        );
      } else if (e.key === "ArrowLeft" && lightbox.record.photos.length > 1) {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                photoIdx:
                  (prev.photoIdx - 1 + prev.record.photos.length) %
                  prev.record.photos.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const activeLightboxPhoto = lightbox
    ? lightbox.record.photos[lightbox.photoIdx] || lightbox.record.photos[0]
    : null;

  return (
    <div className="ach-showcase">
      <div className="ach-showcase__grid">
        {ACHIEVEMENTS.map((record, idx) => (
          <AchievementPlaque
            key={record.id}
            record={record}
            index={idx}
            onInspectPhoto={(rec, photoIdx) => setLightbox({ record: rec, photoIdx })}
          />
        ))}
      </div>

      {lightbox && activeLightboxPhoto && (
        <div
          className="ach-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.caption}
          onClick={() => setLightbox(null)}
        >
          <div className="ach-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="ach-lightbox__top">
              <div>
                <span className="ach-lightbox__kicker">
                  {lightbox.record.title} · {lightbox.record.rankLabel}
                </span>
                <p className="ach-lightbox__title">{activeLightboxPhoto.caption}</p>
              </div>
              <button
                type="button"
                className="ach-lightbox__close"
                onClick={() => setLightbox(null)}
                aria-label="Close photo preview"
              >
                ✕
              </button>
            </div>

            <div className="ach-lightbox__frame">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.caption}
                className="ach-lightbox__img"
              />
            </div>

            {lightbox.record.photos.length > 1 && (
              <div className="ach-lightbox__thumbs">
                {lightbox.record.photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    className={`ach-plaque__switch-btn${
                      lightbox.photoIdx === idx ? " is-active" : ""
                    }`}
                    onClick={() =>
                      setLightbox((prev) => (prev ? { ...prev, photoIdx: idx } : null))
                    }
                  >
                    {photo.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AchievementsShowcase;
