/* eslint-disable */
// Tubelight Navbar — 21st.dev (adapted with scroll-spy + smooth sliding lamp indicator)

import React, { useEffect, useRef, useState } from "react";

export interface TubelightNavItem {
  name: string;
  url: string;
  sectionId?: string;
  external?: boolean;
  icon: React.ReactNode;
}

interface TubelightNavbarProps {
  items: TubelightNavItem[];
  onOpenCommandMenu: () => void;
}

export function TubelightNavbar({ items, onOpenCommandMenu }: TubelightNavbarProps) {
  const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl";
  const [activeTab, setActiveTab] = useState("");
  const [lampRect, setLampRect] = useState<{ left: number; width: number } | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Measure active pill position for smooth sliding tubelight lamp
  const updateLamp = (tabName: string) => {
    const track = trackRef.current;
    const el = itemRefs.current[tabName];
    if (!track || !el) {
      setLampRect(null);
      return;
    }
    const tr = track.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    setLampRect({
      left: er.left - tr.left,
      width: er.width,
    });
  };

  useEffect(() => {
    updateLamp(activeTab);
    const onResize = () => updateLamp(activeTab);
    window.addEventListener("resize", onResize);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      ro = new ResizeObserver(() => updateLamp(activeTab));
      ro.observe(trackRef.current);
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => updateLamp(activeTab)).catch(() => {});
    }

    return () => {
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [activeTab]);

  // Automatic scroll-spy across portfolio sections
  useEffect(() => {
    const sectionItems = items.filter((it) => it.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = sectionItems.find((it) => it.sectionId === entry.target.id);
            setActiveTab(matched?.name ?? "");
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    // The landing and contact sections have no tab in the track.
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="tubelight-nav" role="toolbar" aria-label="Main Navigation">
      <div className="tubelight-nav__track" ref={trackRef}>
        {lampRect && (
          <div
            className="tubelight-nav__lamp"
            style={{
              transform: `translateX(${lampRect.left}px)`,
              width: `${lampRect.width}px`,
            }}
            aria-hidden="true"
          >
            <div className="tubelight-nav__bar">
              <div className="tubelight-nav__glow-lg" />
              <div className="tubelight-nav__glow-sm" />
            </div>
          </div>
        )}

        {items.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <a
              key={item.name}
              ref={(el) => {
                itemRefs.current[item.name] = el;
              }}
              href={item.url}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={() => {
                if (!item.external) setActiveTab(item.name);
              }}
              className={`tubelight-nav__item ${isActive ? "is-active" : ""}`}
              aria-current={isActive ? "location" : undefined}
              aria-label={item.name}
            >
              <span className="tubelight-nav__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="tubelight-nav__label">{item.name}</span>
            </a>
          );
        })}

        <span className="tubelight-nav__sep" aria-hidden="true" />

        <button
          type="button"
          className="tubelight-nav__cmd"
          onClick={onOpenCommandMenu}
          aria-label="Open Command Menu (Ctrl+K or Cmd+K)"
          aria-keyshortcuts="Control+k Meta+k"
          title={`Command Menu (${shortcut} K)`}
          onPointerMove={e => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            e.currentTarget.style.setProperty("--shine", x * 100 + "%");
            e.currentTarget.style.setProperty("--tilt", (x - .5) * 14 + "deg");
          }}
        >
          <kbd aria-hidden="true"><span>{shortcut}</span>K</kbd>
        </button>

        <a
          href="#contact"
          className="tubelight-nav__cta creepy-btn creepy-btn--sm"
          id="navCreepyBtn"
          role="button"
          aria-label="Get in Touch"
        >
          <svg className="tubelight-nav__mail" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          <span className="creepy-btn__eyes" aria-hidden="true">
            <span className="creepy-btn__eye"><span className="creepy-btn__pupil" /></span>
            <span className="creepy-btn__eye"><span className="creepy-btn__pupil" /></span>
          </span>
          <span className="creepy-btn__cover">Get in Touch</span>
          <span className="creepy-btn__placeholder" aria-hidden="true">Get in Touch</span>
        </a>
      </div>
    </div>
  );
}

export default TubelightNavbar;

