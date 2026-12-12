import * as React from "react";

export interface TechSpecInfo {
  category: string;
  role: string;
  summary: string;
  accent: string;
}

const TECH_SPECS: Record<string, TechSpecInfo> = {
  React: {
    category: "WEB UI",
    role: "Interactive Frontends",
    summary: "Built dynamic traffic congestion maps, multi-route comparisons, and interactive dashboards.",
    accent: "#61DAFB",
  },
  FastAPI: {
    category: "BACKEND",
    role: "Python ASGI APIs",
    summary: "REST endpoints serving XGBoost traffic congestion predictions and OSRM route queries.",
    accent: "#10B981",
  },
  Leaflet: {
    category: "GIS MAP",
    role: "Geospatial Rendering",
    summary: "Interactive congestion overlays and alternative corridor polylines for Nagpur city.",
    accent: "#22C55E",
  },
  XGBoost: {
    category: "ML MODEL",
    role: "Congestion Classifier",
    summary: "Trained on synthetic traffic data to predict Low, Medium, and High congestion 15 min ahead.",
    accent: "#EAAA00",
  },
  OSRM: {
    category: "ROUTING",
    role: "OpenStreetMap Engine",
    summary: "Compares alternate urban paths against predicted congestion to recommend faster routes.",
    accent: "#38BDF8",
  },
  IoT: {
    category: "HARDWARE",
    role: "Clinical IV Safety",
    summary: "Fluid-level sensing, blood backflow detection, automatic valve cutoff, and vital monitoring.",
    accent: "#F97316",
  },
  ESP32: {
    category: "MICROCONTROLLER",
    role: "Sensor & Valve Node",
    summary: "Drives real-time IV monitoring telemetry and threshold alerts for clinical safety.",
    accent: "#F97316",
  },
  C: {
    category: "LANGUAGE",
    role: "Procedural Systems",
    summary: "Core C programming foundation for memory management, pointers, and low-level constructs.",
    accent: "#659AD2",
  },
  "C++": {
    category: "LANGUAGE",
    role: "DSA & Competitive Coding",
    summary: "Primary problem-solving language with STL for algorithms, data structures, and contests.",
    accent: "#38BDF8",
  },
  Java: {
    category: "LANGUAGE",
    role: "Object-Oriented Systems",
    summary: "Strongly typed OOP design, class hierarchies, collections, and core Java abstractions.",
    accent: "#EA2D2E",
  },
  Python: {
    category: "LANGUAGE",
    role: "Backend & ML Pipelines",
    summary: "Powers FastAPI services, pandas/NumPy workflows, and XGBoost congestion modeling.",
    accent: "#3776AB",
  },
  JavaScript: {
    category: "LANGUAGE",
    role: "Interactive Web Apps",
    summary: "Client-side state, CarbonTrack SME responsiveness, and interactive DOM/UI systems.",
    accent: "#F7DF1E",
  },
  SQL: {
    category: "DATABASE",
    role: "Relational Queries",
    summary: "Structured schema modeling, joins, constraints, and normalized relational queries.",
    accent: "#38BDF8",
  },
  "HTML & CSS": {
    category: "WEB CORE",
    role: "Semantic Markup & UI",
    summary: "Accessible responsive layouts, CSS Grid/Flexbox systems, and CarbonTrack SME UI.",
    accent: "#E34F26",
  },
  pandas: {
    category: "ML & DATA",
    role: "Tabular Data Wrangling",
    summary: "Feature engineering, dataset cleaning, and preparation for congestion classification models.",
    accent: "#E70488",
  },
  NumPy: {
    category: "ML & DATA",
    role: "Numerical Computing",
    summary: "Vectorized array transformations and numeric preprocessing in Python ML notebooks.",
    accent: "#4D77CF",
  },
  Matplotlib: {
    category: "ML & DATA",
    role: "Data Visualization",
    summary: "Plotting training distributions, model accuracy curves, and analytical diagnostics.",
    accent: "#0EA5E9",
  },
  "DSA & OOP": {
    category: "CS CORE",
    role: "Algorithms & Abstraction",
    summary: "Trees, graphs, dynamic programming (144+ LeetCode), and modular object design.",
    accent: "#34D399",
  },
  DBMS: {
    category: "CS CORE",
    role: "Database Internals",
    summary: "ACID transactions, indexing fundamentals, normalization, and relational design.",
    accent: "#38BDF8",
  },
  "Operating Systems": {
    category: "CS CORE",
    role: "Processes & Concurrency",
    summary: "CPU scheduling, threads, synchronization primitives, deadlocks, and virtual memory.",
    accent: "#F59E0B",
  },
  "Computer Networks": {
    category: "CS CORE",
    role: "Protocols & 6G Research",
    summary: "TCP/IP stack fundamentals alongside ongoing co-authored 6G network security research.",
    accent: "#C084FC",
  },
  "UML & GoF": {
    category: "DESIGN",
    role: "OOD & Design Patterns",
    summary: "Class/sequence diagrams, object-oriented design, and reusable GoF software patterns.",
    accent: "#A855F7",
  },
  "Google Cloud (GCP)": {
    category: "CLOUD",
    role: "Compute, Storage & VPC",
    summary: "Hands-on GCP Computing Foundations across Compute Engine, Cloud Storage, VPC, and Cloud Shell.",
    accent: "#4285F4",
  },
  Linux: {
    category: "PLATFORM",
    role: "Arch Linux & Shell",
    summary: "Daily driver environment for CLI workflows, process management, and tooling.",
    accent: "#FCC624",
  },
  "Git & GitHub": {
    category: "TOOLS",
    role: "Version Control",
    summary: "Branching workflows, pull requests, collaborative repos, and static Pages publishing.",
    accent: "#F05032",
  },
  "VS Code": {
    category: "TOOLS",
    role: "Primary IDE",
    summary: "Configured polyglot development environment with debugging, linters, and Git tooling.",
    accent: "#007ACC",
  },
  MQTT: {
    category: "PROTOCOL",
    role: "IoT Telemetry Bus",
    summary: "Lightweight messaging linking Smart IV Drip sensors to real-time safety alerts.",
    accent: "#A855F7",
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
    summary: "Compute Engine, Cloud Storage, VPC networking, and Cloud Shell fundamentals.",
    accent: "#4285F4",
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

