/* eslint-disable */
// Border Beam — 21st.dev (adapted with CSS @property conic sweep)

import * as React from "react";

interface BorderBeamProps extends React.ComponentProps<"div"> {
  color?: string;
  length?: number;
  thickness?: number;
  speed?: number;
  delay?: number;
}

const RING_MASK =
  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)";

export function BorderBeam({
  color = "#F5C36C",
  length = 14,
  thickness = 1.5,
  speed = 6,
  delay = 0,
  className = "",
  style,
  children,
  ...props
}: BorderBeamProps) {
  return (
    <div
      className={`ok-border-beam ${className}`}
      style={
        {
          position: "relative",
          borderRadius: "18px",
          "--border-beam-duration": `${speed}s`,
          "--border-beam-delay": `${delay}s`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="ok-border-beam__ring"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          background: `conic-gradient(from var(--border-beam-angle, 0deg), transparent, ${color} ${length}%, transparent calc(${length}% * 1.35))`,
          padding: thickness,
          WebkitMask: RING_MASK,
          WebkitMaskComposite: "xor",
          mask: RING_MASK,
          maskComposite: "exclude",
        }}
      />
    </div>
  );
}

export default BorderBeam;

