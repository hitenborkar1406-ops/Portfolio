/* eslint-disable */
// Animated Beam — Magic UI (adapted for SVG + CSS dash animation)

import React, { useEffect, useId, useState } from "react";

export interface AnimatedBeamProps {
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
}

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 2.6,
  delay = 0,
  pathColor = "rgba(255, 255, 255, 0.14)",
  pathWidth = 2,
  pathOpacity = 0.28,
  gradientStartColor = "#38BDF8",
  gradientStopColor = "#F5C36C",
}: AnimatedBeamProps) {
  const id = useId().replace(/[:]/g, "");
  const [pathD, setPathD] = useState("");
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updatePath = () => {
      const container = containerRef.current;
      const fromEl = fromRef.current;
      const toEl = toRef.current;
      if (!container || !fromEl || !toEl) return;

      const cRect = container.getBoundingClientRect();
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const width = cRect.width;
      const height = cRect.height;
      setSvgSize({ width, height });

      const startX = fRect.left - cRect.left + fRect.width / 2;
      const startY = fRect.top - cRect.top + fRect.height / 2;
      const endX = tRect.left - cRect.left + tRect.width / 2;
      const endY = tRect.top - cRect.top + tRect.height / 2;

      const ctrlX = (startX + endX) / 2;
      const ctrlY = (startY + endY) / 2 - curvature;
      setPathD(`M ${startX},${startY} Q ${ctrlX},${ctrlY} ${endX},${endY}`);
    };

    updatePath();
    const ro = new ResizeObserver(updatePath);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", updatePath);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  if (!pathD || svgSize.width <= 0) return null;

  return (
    <svg
      fill="none"
      width={svgSize.width}
      height={svgSize.height}
      viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
      className="magic-animated-beam-svg"
      aria-hidden="true"
    >
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />
      <path
        d={pathD}
        stroke={`url(#beam-grad-${id})`}
        strokeWidth={pathWidth + 0.6}
        strokeLinecap="round"
        className={`magic-animated-beam-pulse ${reverse ? "is-reverse" : ""}`}
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
      <defs>
        <linearGradient id={`beam-grad-${id}`} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="45%" stopColor={gradientStartColor} stopOpacity="1" />
          <stop offset="75%" stopColor={gradientStopColor} stopOpacity="1" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default AnimatedBeam;
