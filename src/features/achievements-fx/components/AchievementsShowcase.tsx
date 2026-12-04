import * as React from "react";

export interface ShowcasePanelItem {
  id: string;
  index: string;
  title: string;
  rankLabel: string;
  organization: string;
  year: string;
  accentColor: string;
  summary: string;
  shortSpine: string;
  caption: string;
  src: string;
}

const PANELS: ShowcasePanelItem[] = [
  {
    id: "hacksagon-podium",
    index: "01",
    title: "Hacksagon 2026",
    rankLabel: "2nd Place Winner",
    organization: "National Hackathon · ABV-IIITM",
    year: "2026",
    accentColor: "#EAAA00",
    summary:
      "Secured 2nd place nationwide out of 2,100+ competitors with the Smart IV Drip Monitoring prototype (ESP32 · MQTT · live clinical telemetry).",
    shortSpine: "Hacksagon Podium",
    caption: "2nd Place Podium — Hacksagon 2026 (2,100+ Participants)",
    src: "assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg",
  },
  {
    id: "hacksagon-demo",
    index: "02",
    title: "Hardware Prototype Demo",
    rankLabel: "Hacksagon 2026 · Smart IV",
    organization: "Embedded & Clinical IoT System",
    year: "2026",
    accentColor: "#F5C36C",
    summary:
      "Demonstrated continuous load-cell weight sensing, automated backflow cut-off valve control, and real-time nurse station buzzer & web dashboard alerts.",
    shortSpine: "Prototype Demo",
    caption: "Live Hardware & Telemetry Demo — Smart IV Drip System",
    src: "assets/images/HACKSAGON_SOLO_IMAGE.jpeg",
  },
  {
    id: "ideathon-stage",
    index: "03",
    title: "Ideathon RCOEM TBI",
    rankLabel: "2nd Runner-up",
    organization: "Technology Business Incubator",
    year: "2026",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up at the RCOEM TBI Ideathon for presenting a hospital-ready patient safety architecture preventing IV air embolism and fluid backflow.",
    shortSpine: "Ideathon RCOEM TBI",
    caption: "2nd Runner-up Presentation — RCOEM TBI Ideathon",
    src: "assets/images/IDEATHON_IMAGE.jpeg",
  },
];

export function AchievementsShowcase() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const stepLightbox = React.useCallback((delta: number) => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + delta + PANELS.length) % PANELS.length
    );
  }, []);

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        stepLightbox(1);
      } else if (e.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, stepLightbox]);

  const activeLightbox = lightboxIdx !== null ? PANELS[lightboxIdx] : null;

  return (
    <div className="ach-accordion-wrap">
      <div
        className="ach-accordion"
        role="region"
        aria-label="Honors and hackathon showcase panels"
      >
        {PANELS.map((panel, idx) => {
          const isActive = idx === activeIdx;
          return (
            <article
              key={panel.id}
              className={`ach-panel${isActive ? " is-active" : ""}`}
              style={{ "--panel-accent": panel.accentColor } as React.CSSProperties}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <img
                src={panel.src}
                alt={panel.caption}
                className="ach-panel__img"
                loading={idx === 0 ? "eager" : "lazy"}
              />

              <span className="ach-panel__rim" aria-hidden="true" />
              <span className="ach-panel__scrim" aria-hidden="true" />

              {/* Accessible panel trigger sibling (focus/click expands; clicking active opens lightbox) */}
              <button
                type="button"
                className="ach-panel__hit"
                aria-expanded={isActive}
                aria-label={
                  isActive
                    ? `Inspect full photo: ${panel.caption}`
                    : `Expand ${panel.title} — ${panel.rankLabel}`
                }
                onFocus={() => setActiveIdx(idx)}
                onClick={() => {
                  if (isActive) {
                    setLightboxIdx(idx);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
              />

              {/* Collapsed Vertical Spine Label */}
              <div className="ach-panel__collapsed" aria-hidden="true">
                <span className="ach-panel__spine-title">{panel.shortSpine}</span>
                <span className="ach-panel__spine-num">{panel.index}</span>
              </div>

              {/* Expanded Editorial Overlay */}
              <div className="ach-panel__content" aria-hidden={!isActive}>
                <div className="ach-panel__eyebrow">
                  <span className="ach-panel__org">
                    {panel.index} · {panel.organization} · {panel.year}
                  </span>
                  <span className="ach-panel__badge">{panel.rankLabel}</span>
                </div>

                <div className="ach-panel__footer">
                  <div className="ach-panel__copy">
                    <h3 className="ach-panel__title">{panel.title}</h3>
                    <p className="ach-panel__summary">{panel.summary}</p>
                  </div>
                  <span className="ach-panel__inspect">Inspect ↗</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Keyboard-Accessible Esc/Arrow Lightbox */}
      {activeLightbox && (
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
                  {activeLightbox.title} · {activeLightbox.rankLabel}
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
              {PANELS.map((panel, idx) => (
                <button
                  key={panel.id}
                  type="button"
                  className={`ach-plaque__switch-btn${
                    lightboxIdx === idx ? " is-active" : ""
                  }`}
                  onClick={() => setLightboxIdx(idx)}
                >
                  {panel.index} · {panel.shortSpine}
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
