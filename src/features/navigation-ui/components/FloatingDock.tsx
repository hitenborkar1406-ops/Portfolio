/* eslint-disable */
// Floating Dock — 21st.dev (macOS-style magnification dock)

import React, { useRef, useState } from "react";

export interface DockItem {
  title: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  icon: React.ReactNode;
}

export function FloatingDock({ items }: { items: DockItem[] }) {
  const dockRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  return (
    <div
      ref={dockRef}
      className="ok-floating-dock"
      onMouseMove={(e) => setMouseX(e.clientX)}
      onMouseLeave={() => {
        setMouseX(null);
        setHoveredTitle(null);
      }}
      role="navigation"
      aria-label="Quick Dock"
    >
      {items.map((item) => (
        <DockIconButton
          key={item.title}
          item={item}
          mouseX={mouseX}
          isHovered={hoveredTitle === item.title}
          onHover={(h) => setHoveredTitle(h ? item.title : null)}
        />
      ))}
    </div>
  );
}

function DockIconButton({
  item,
  mouseX,
  isHovered,
  onHover,
}: {
  item: DockItem;
  mouseX: number | null;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
}) {
  const btnRef = useRef<HTMLElement>(null);

  let size = 40;
  if (mouseX !== null && btnRef.current) {
    const rect = btnRef.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - center);
    if (dist < 110) {
      size = 40 + (1 - dist / 110) * 18;
    }
  }

  const content = (
    <>
      {isHovered && <span className="ok-floating-dock__tip">{item.title}</span>}
      <span className="ok-floating-dock__icon" aria-hidden="true">
        {item.icon}
      </span>
    </>
  );

  if (item.onClick) {
    return (
      <button
        ref={btnRef as React.RefObject<HTMLButtonElement>}
        type="button"
        className="ok-floating-dock__btn"
        style={{ width: size, height: size }}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        onClick={item.onClick}
        aria-label={item.title}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      ref={btnRef as React.RefObject<HTMLAnchorElement>}
      href={item.href || "#"}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      className="ok-floating-dock__btn"
      style={{ width: size, height: size }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      aria-label={item.title}
    >
      {content}
    </a>
  );
}

export default FloatingDock;

