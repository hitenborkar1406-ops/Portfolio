import React, { useEffect, useRef, useState } from "react";

interface TracingBeamProps {
  children: React.ReactNode;
  className?: string;
}

export function TracingBeam({ children, className = "" }: TracingBeamProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(260);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (contentRef.current) {
        setSvgHeight(Math.max(180, contentRef.current.offsetHeight));
      }
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    if (contentRef.current) ro.observe(contentRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.8;
      const end = vh * 0.25;
      const total = rect.height + (start - end);
      const passed = start - rect.top;
      const next = Math.max(0, Math.min(1, passed / Math.max(1, total)));
      setProgress(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const beamTop = Math.max(0, progress * svgHeight * 0.72);
  const beamEnd = Math.min(svgHeight, beamTop + svgHeight * 0.42);
  const dotY = Math.max(10, Math.min(svgHeight - 10, progress * svgHeight));

  const pathD = `M 10 0 V ${Math.max(20, svgHeight - 12)}`;

  return (
    <div ref={containerRef} className={`tracing-beam-root ${className}`}>
      <div className="tracing-beam-rail" aria-hidden="true">
        <div
          className="tracing-beam-dot"
          style={{ transform: `translateY(${dotY}px)` }}
        >
          <span className="tracing-beam-dot__inner" />
        </div>
        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className="tracing-beam-svg"
        >
          <path
            d={pathD}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.5"
          />
          <path
            d={pathD}
            fill="none"
            stroke="url(#aceternity-tracing-grad)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="aceternity-tracing-grad"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={beamTop}
              y2={beamEnd}
            >
              <stop offset="0" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="0.3" stopColor="#38BDF8" stopOpacity="1" />
              <stop offset="0.7" stopColor="#F5C36C" stopOpacity="1" />
              <stop offset="1" stopColor="#F5C36C" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef} className="tracing-beam-content">
        {children}
      </div>
    </div>
  );
}

export default TracingBeam;

