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
  pdf?: string;
}

export interface HonorSpec {
  id: HonorId;
  rankDisplay: string;
  rankLabel: string;
  tabMeta: string;
  year: string;
  organization: string;
  title: string;
  project: string;
  accentColor: string;
  summary: string;
  contributions: string[];
  metrics: { label: string; value: string }[];
}

const HONORS: HonorSpec[] = [
  {
    id: "hacksagon",
    rankDisplay: "02",
    rankLabel: "2nd place",
    tabMeta: "2nd place · 2,100+",
    year: "2026",
    organization: "National Hackathon · ABV-IIITM · Team Bandwidth Biotics",
    title: "Hacksagon 2026",
    project: "Smart IV Drip Monitoring System",
    accentColor: "#EAAA00",
    summary:
      "Placed 2nd among 2,100+ participants with an automated IoT IV safety prototype and real-time clinical alert pipeline.",
    contributions: [
      "Designed modules for fluid-level sensing, blood backflow detection, automatic valve control, and vital-sign monitoring.",
      "Sent live ESP32 readings over MQTT and triggered alerts at the nursing station.",
    ],
    metrics: [
      { label: "Placement", value: "2nd / 2,100+" },
      { label: "Project", value: "Smart IV Drip" },
      { label: "Stack", value: "ESP32 · C++ · MQTT" },
    ],
  },
  {
    id: "ideathon",
    rankDisplay: "03",
    rankLabel: "2nd Runner-up",
    tabMeta: "3rd place · ₹5,000",
    year: "2026",
    organization: "RCOEM TBI · Team CYBERSTER",
    title: "Ideathon RCOEM TBI",
    project: "Smart IV Drip Monitoring System",
    accentColor: "#38BDF8",
    summary:
      "Awarded 2nd Runner-up and a ₹5,000 prize at the RCOEM Technology Business Incubator for the hospital-ready IV safety controller.",
    contributions: [
      "Contributed to the automated IV safety prototype covering fluid-level sensing, backflow detection, valve cutoff, and vitals.",
      "Explained the automatic cutoff mechanism to the RCOEM TBI judges.",
    ],
    metrics: [
      { label: "Placement", value: "2nd Runner-up" },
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
  {
    id: "hacksagon-certificate", honorId: "hacksagon", code: "04",
    shortLabel: "Hacksagon PDF", tagLabel: "3–5 April 2026 · ABV-IIITM Gwalior",
    caption: "Top Performer · IoT-Enabled Healthcare & Assistive Technologies",
    src: "assets/images/HACKSAGON-certificate.jpg", pdf: "assets/downloads/HACKSAGON-2026.pdf",
    orientation: "landscape", objectPosition: "center",
  },
  {
    id: "ideathon-certificate", honorId: "ideathon", code: "05",
    shortLabel: "Ideathon PDF", tagLabel: "11 April 2026 · E-Cell & RCOEM-TBI",
    caption: "Certificate of Excellence · Contribution to Ideathon",
    src: "assets/images/IDEATHON-certificate.jpg", pdf: "assets/downloads/IDEATHON-2026.pdf",
    orientation: "landscape", objectPosition: "center",
  },
];

export function AchievementsShowcase() {
  const [activeHonorId, setActiveHonorId] = React.useState<HonorId>("hacksagon");
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const galleryRef = React.useRef<HTMLDialogElement>(null);

  const activeHonor = HONORS.find((h) => h.id === activeHonorId) || HONORS[0];
  const visiblePhotos = PHOTOS.filter((p) => p.honorId === activeHonorId && !p.pdf);
  const certificate = PHOTOS.find((p) => p.honorId === activeHonorId && p.pdf);
  const isLightboxOpen = lightboxIdx !== null;

  React.useLayoutEffect(() => {
    if (isLightboxOpen) galleryRef.current?.showModal();
  }, [isLightboxOpen]);

  const handleGalleryKey = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    const offset = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!offset) return;
    e.preventDefault();
    setLightboxIdx((i) => i === null ? i : (i + offset + PHOTOS.length) % PHOTOS.length);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % HONORS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + HONORS.length) % HONORS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = HONORS.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextHonor = HONORS[nextIdx];
    setActiveHonorId(nextHonor.id);
    tabRefs.current[nextHonor.id]?.focus();
  };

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
        {/* Standalone Top Honor Switcher (keeps Plinth Card uncluttered) */}
        <div className="ach-honor-tabs" role="tablist" aria-label="Achievement honors">
          {HONORS.map((honor, i) => {
            const selected = honor.id === activeHonor.id;
            return (
              <button
                key={honor.id}
                id={`ach-tab-${honor.id}`}
                ref={(el) => {
                  tabRefs.current[honor.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={`ach-honor-tab${selected ? " is-active" : ""}`}
                style={{ "--tab-accent": honor.accentColor } as React.CSSProperties}
                onClick={() => setActiveHonorId(honor.id)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
              >
                <span className="ach-honor-tab__index">0{i + 1}</span>
                <span className="ach-honor-tab__meta-wrap">
                  <span className="ach-honor-tab__label">{honor.title}</span>
                  <span className="ach-honor-tab__badge">{honor.tabMeta}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="ach-stage-grid">
          {/* Left Module: Spacious Frosted Obsidian Honor Plinth */}
          <div className="ach-plinth-col">
            <BorderBeam
              color={activeHonor.accentColor}
              length={16}
              thickness={1.4}
              speed={8}
              style={{ borderRadius: "20px", width: "100%", height: "100%" }}
            >
              <div className="ach-plinth-card">
                <div
                  className="ach-honor-panel"
                  role="tabpanel"
                  id={`ach-panel-${activeHonor.id}`}
                  aria-labelledby={`ach-tab-${activeHonor.id}`}
                  tabIndex={0}
                >
                  <div className="ach-rank-top-row">
                    <span className="ach-placement-pill">
                      {activeHonor.metrics[0]?.value || activeHonor.rankLabel}
                    </span>
                    <span className="ach-rank-kicker">
                      {activeHonor.organization} · {activeHonor.year}
                    </span>
                  </div>

                  {/* Hero Rank Typography */}
                  <div className="ach-rank-block">
                    <div className="ach-rank-monument" aria-hidden="true">
                      #{activeHonor.rankDisplay}
                    </div>
                    <div className="ach-rank-headings">
                      <h3 className="ach-rank-title">{activeHonor.title}</h3>
                      <span className="ach-rank-project">
                        {activeHonor.rankLabel} · {activeHonor.project}
                      </span>
                    </div>
                  </div>

                  {/* Scannable Engineering Contributions */}
                  <div className="ach-contrib">
                    <span className="ach-contrib__label">My Contributions</span>
                    <ul className="ach-contrib__list">
                      {activeHonor.contributions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Single Clean Footer Action Row */}
                <div className="ach-plinth-footer">
                  <div className="ach-meta-chips">
                    {activeHonor.metrics.slice(1).map((m) => (
                      <span key={m.label} className="ach-meta-chip">
                        <strong>{m.label}:</strong> {m.value}
                      </span>
                    ))}
                  </div>

                  {certificate && (
                    <button type="button" className="ach-certificate"
                      onClick={() => openPhotoLightbox(certificate.id)}>
                      View certificate
                    </button>
                  )}
                  <button
                    type="button"
                    className="ach-gallery-cta"
                    onClick={() => openPhotoLightbox(visiblePhotos[0].id)}
                  >
                    View Photos ({visiblePhotos.length}) ↗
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
                    loading="lazy"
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
        <dialog
          ref={galleryRef}
          className="ach-lightbox"
          aria-labelledby="achLightboxTitle"
          closedby="any"
          onKeyDown={handleGalleryKey}
          onClose={() => setLightboxIdx(null)}
        >
          <div className="ach-lightbox__panel">
            <div className="ach-lightbox__top">
              <div>
                <span
                  className="ach-lightbox__kicker"
                  style={{ color: activeLightboxHonor.accentColor }}
                >
                  {activeLightboxHonor.title} · {activeLightbox.pdf ? activeLightbox.tagLabel : activeLightboxHonor.rankLabel} (EVD //{" "}
                  {activeLightbox.code})
                </span>
                <h3 id="achLightboxTitle" className="ach-lightbox__title">
                  {activeLightbox.caption}
                </h3>
              </div>
              <form method="dialog">
                <button className="ach-lightbox__close" aria-label="Close gallery">✕</button>
              </form>
            </div>

            <div className="ach-lightbox__frame">
              <img
                key={activeLightbox.id}
                src={activeLightbox.src}
                alt={activeLightbox.caption}
                className="ach-lightbox__img"
              />
            </div>

            <div className="ach-lightbox__thumbs">
              {activeLightbox.pdf && (
                <a className="ach-certificate" href={activeLightbox.pdf} target="_blank" rel="noopener">
                  Open original PDF ↗
                </a>
              )}
              {PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  aria-current={lightboxIdx === idx ? "true" : undefined}
                  className={`ach-plaque__switch-btn${lightboxIdx === idx ? " is-active" : ""}`}
                  onClick={() => {
                    setLightboxIdx(idx);
                  }}
                >
                  {photo.code} · {photo.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

export default AchievementsShowcase;
