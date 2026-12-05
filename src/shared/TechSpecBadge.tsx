import * as React from "react";

export interface TechSpecInfo {
  category: string;
  role: string;
  summary: string;
  accent: string;
}

const TECH_SPECS: Record<string, TechSpecInfo> = {
  React: {
    category: "UI ENGINE",
    role: "Component & Spatial State",
    summary: "Interactive geospatial dashboards, 3D showcases, and reactive telemetry views.",
    accent: "#61DAFB",
  },
  FastAPI: {
    category: "API LAYER",
    role: "Async ASGI Backend",
    summary: "High-throughput REST & microservice endpoints serving OSRM routing and ML inference.",
    accent: "#10B981",
  },
  Leaflet: {
    category: "GIS MAP",
    role: "Geospatial Rendering",
    summary: "Custom corridor polygons, multi-route polylines, and live congestion heatmaps for Nagpur.",
    accent: "#22C55E",
  },
  XGBoost: {
    category: "ML MODEL",
    role: "Congestion Classifier",
    summary: "Gradient-boosted predictor forecasting arterial traffic bottlenecks 15 minutes ahead.",
    accent: "#EAAA00",
  },
  OSRM: {
    category: "ROUTING",
    role: "Contraction Hierarchies",
    summary: "Sub-second alternative route computation over OpenStreetMap road topology graphs.",
    accent: "#38BDF8",
  },
  IoT: {
    category: "EMBEDDED",
    role: "Clinical Sensor Mesh",
    summary: "Real-time fluid-weight sensing, blood-backflow detection, and automated solenoid cut-off.",
    accent: "#F97316",
  },
  ESP32: {
    category: "MICROCONTROLLER",
    role: "Dual-Core Wi-Fi MCU",
    summary: "Samples HX711 load cells, drives safety valves, and streams MQTT telemetry frames.",
    accent: "#F97316",
  },
  "C++": {
    category: "SYSTEMS",
    role: "Firmware & Algorithms",
    summary: "Deterministic embedded control loops on ESP32 alongside STL algorithmic problem solving.",
    accent: "#38BDF8",
  },
  MQTT: {
    category: "PROTOCOL",
    role: "Pub/Sub Telemetry Bus",
    summary: "Lightweight QoS messaging linking bedside IV monitor nodes to nurse alert dashboards.",
    accent: "#A855F7",
  },
  Python: {
    category: "CORE LANG",
    role: "Backend & ML Pipelines",
    summary: "Powers FastAPI services, pandas/NumPy data pipelines, and XGBoost model training.",
    accent: "#3776AB",
  },
  JavaScript: {
    category: "WEB RUNTIME",
    role: "Interactive WebGL & DOM",
    summary: "Event-driven canvas shaders, WebGL scenes, and lightweight progressive enhancements.",
    accent: "#F7DF1E",
  },
  Linux: {
    category: "OS / ARCH",
    role: "Daily Driver & Shell",
    summary: "Arch Linux workflow, systemd services, networking diagnostics, and repeatable tooling.",
    accent: "#FCC624",
  },
  "SQL & DBMS": {
    category: "DATA LAYER",
    role: "Relational Storage",
    summary: "Indexed query design, ACID normalization, and schema modeling for application telemetry.",
    accent: "#38BDF8",
  },
  "Google Cloud": {
    category: "CLOUD",
    role: "Compute & Hosting",
    summary: "Containerized backend deployments, cloud storage primitives, and API hosting.",
    accent: "#4285F4",
  },
  "Networks 6G": {
    category: "RESEARCH",
    role: "Next-Gen Security",
    summary: "Co-authored 6G physical-layer security research covering zero-trust wireless topologies.",
    accent: "#C084FC",
  },
  "Git & GitHub": {
    category: "WORKFLOW",
    role: "Version Control & CI",
    summary: "Clean branching history, automated static builds, and public Pages pipelines.",
    accent: "#F05032",
  },
};

let globalPopoverSupportInitialized = false;

function initGlobalHintFallback() {
  if (globalPopoverSupportInitialized || typeof document === "undefined") return;
  globalPopoverSupportInitialized = true;

  try {
    const probe = document.createElement("div");
    probe.popover = "hint";
    if (probe.popover !== "hint") {
      document.addEventListener(
        "beforetoggle",
        (ev: any) => {
          const target = ev?.target as HTMLElement | null;
          if (!target) return;
          const isToggletip =
            target.getAttribute("popover") === "hint" &&
            target.id &&
            document.querySelector(`[popovertarget="${CSS.escape(target.id)}"]`);
          if (ev.newState === "open" && isToggletip) {
            target.setAttribute("popover", "auto");
          }
        },
        true
      );
    }
  } catch {
    // Ignore in environments without native popover support
  }
}

interface TechSpecBadgeProps {
  label: string;
  compact?: boolean;
}

export function TechSpecBadge({ label, compact = false }: TechSpecBadgeProps) {
  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const popoverId = `spec-pop-${reactId}`;
  const anchorName = `--spec-anchor-${reactId}`;

  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popoverRef = React.useRef<HTMLDivElement>(null);
  const closeTimerRef = React.useRef<number | null>(null);
  const openedAtRef = React.useRef<number>(0);
  const [expanded, setExpanded] = React.useState(false);

  const spec: TechSpecInfo = TECH_SPECS[label] || {
    category: "SPEC",
    role: label,
    summary: `Core component in Hiten's software engineering and systems architecture stack.`,
    accent: "#EAAA00",
  };

  React.useEffect(() => {
    initGlobalHintFallback();
  }, []);

  React.useEffect(() => {
    const popEl = popoverRef.current;
    if (!popEl) return;
    const onToggle = (ev: any) => {
      setExpanded(ev?.newState === "open");
    };
    popEl.addEventListener("toggle", onToggle);
    return () => {
      popEl.removeEventListener("toggle", onToggle);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeOtherPopovers = (exceptEl: HTMLElement | null) => {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".tech-spec-popover").forEach((other) => {
      if (other === exceptEl) return;
      try {
        if ((other as any).matches?.(":popover-open")) {
          (other as any).hidePopover?.();
        }
      } catch {
        other.classList.remove("is-fallback-open");
      }
    });
  };

  const isPopoverOpen = () => {
    const popEl = popoverRef.current as any;
    if (!popEl) return false;
    try {
      return Boolean(popEl.matches?.(":popover-open"));
    } catch {
      return expanded;
    }
  };

  const openPopover = () => {
    clearCloseTimer();
    const popEl = popoverRef.current as any;
    const btnEl = triggerRef.current;
    if (!popEl || !btnEl) return;
    closeOtherPopovers(popEl);
    openedAtRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
    try {
      if (typeof popEl.showPopover === "function") {
        if (!popEl.matches(":popover-open")) {
          try {
            popEl.showPopover({ source: btnEl });
          } catch {
            popEl.showPopover();
          }
        }
      } else {
        setExpanded(true);
      }
    } catch {
      // Fallback when Popover API is unavailable (e.g. headless test DOM)
      setExpanded(true);
    }
  };

  const closePopover = () => {
    clearCloseTimer();
    const popEl = popoverRef.current as any;
    if (!popEl) return;
    try {
      if (typeof popEl.hidePopover === "function") {
        if (popEl.matches(":popover-open")) {
          popEl.hidePopover();
        }
      } else {
        setExpanded(false);
      }
    } catch {
      setExpanded(false);
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(closePopover, 120);
  };

  const handleTriggerClick = () => {
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if ((expanded || isPopoverOpen()) && now - openedAtRef.current > 220) {
      closePopover();
    } else {
      openPopover();
    }
  };

  const triggerAttrs = {
    interestfor: popoverId,
  } as Record<string, string>;

  const popAttrs = {
    popover: "hint",
  } as Record<string, string>;

  return (
    <span className="tech-spec-unit">
      <button
        ref={triggerRef}
        type="button"
        className={`tag tech-spec-trigger${compact ? " is-compact" : ""}${
          expanded ? " is-open" : ""
        }`}
        aria-expanded={expanded}
        aria-controls={popoverId}
        style={
          {
            "--spec-accent": spec.accent,
            anchorName,
          } as React.CSSProperties
        }
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") openPopover();
        }}
        onMouseLeave={scheduleClose}
        onFocus={openPopover}
        onBlur={scheduleClose}
        onClick={handleTriggerClick}
        onKeyDown={(e) => {
          if (e.key === "Escape") closePopover();
        }}
        {...triggerAttrs}
      >
        <span className="tech-spec-trigger__dot" aria-hidden="true" />
        <span>{label}</span>
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        role="tooltip"
        className={`tech-spec-popover${expanded ? " is-fallback-open" : ""}`}
        style={
          {
            "--spec-accent": spec.accent,
            positionAnchor: anchorName,
          } as React.CSSProperties
        }
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleClose}
        {...popAttrs}
      >
        <div className="tech-spec-popover__head">
          <span className="tech-spec-popover__cat">{spec.category}</span>
          <span className="tech-spec-popover__role">{spec.role}</span>
        </div>
        <p className="tech-spec-popover__desc">{spec.summary}</p>
      </div>
    </span>
  );
}

export default TechSpecBadge;

