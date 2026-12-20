/* eslint-disable */
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { github, leetcode } from "../../../shared/activity";
import StarBurst from "./StarBurst";

gsap.registerPlugin(ScrollTrigger);

export interface BentoItem {
  id: number | string;
  title: string;
  subtitle: string;
  handle: string;
  description: string;
  href: string;
  accent: string;
  chips: string[];
  badgeText: string;
  icon: React.ReactNode;
}

export interface StaggeredGridProps {
  bentoItems: BentoItem[];
  centerText?: string;
  className?: string;
}

function ProfileCardVisual({ id, accent }: { id: string | number; accent: string }) {
  if (id === "github") {
    const week = github.counts.slice(-7);
    const peak = Math.max(1, ...week);
    const bars = week.map((n: number) => 100 * n / peak);
    return (
      <div className="profile-card-meter" aria-hidden="true">
        <span className="profile-card-meter__lbl">7d contributions</span>
        <div className="profile-card-spark">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{
                height: `${h}%`,
                background: accent,
                opacity: 0.45 + (h / 100) * 0.55,
              }}
            />
          ))}
        </div>
      </div>
    );
  }
  if (id === "leetcode") {
    return (
      <div className="profile-card-meter" aria-hidden="true">
        <span className="profile-card-meter__lbl">{leetcode.solved} solved · E / M / H</span>
        <div className="profile-card-split">
          <span style={{ flex: leetcode.easy, background: "#34D399" }} />
          <span style={{ flex: leetcode.medium, background: "#FFA116" }} />
          <span style={{ flex: leetcode.hard, background: "#F43F5E" }} />
        </div>
      </div>
    );
  }
  return (
    <div className="profile-card-meter" aria-hidden="true">
      <span className="profile-card-meter__lbl">RBU CSE &apos;28 · 8.57 CGPA</span>
      <div className="profile-card-split">
        <span style={{ width: "78%", background: accent }} />
      </div>
    </div>
  );
}

export function StaggeredGrid({
  bentoItems,
  className = "",
}: StaggeredGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | number | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".profile-spotlight-card"));
    if (!cards.length) return;

    const revealAll = () => {
      cards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 35}ms`;
        card.classList.add("is-visible");
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          revealAll();
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "120px 0px" }
    );
    observer.observe(el);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      revealAll();
      observer.disconnect();
    }

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <div ref={gridRef} className={`profiles-spotlight-grid ${className}`}>
      {bentoItems.map((item) => {
        const isHovered = hoveredId === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-spotlight-card"
            style={{ "--card-accent": item.accent } as React.CSSProperties}
            onPointerEnter={() => setHoveredId(item.id)}
            onPointerLeave={() => setHoveredId(null)}
            onPointerMove={handlePointerMove}
            aria-label={`Visit ${item.title} Profile`}
          >
            <div className="profile-spotlight-card__starburst" aria-hidden="true">
              <StarBurst
                color={item.accent}
                starCount={40}
                speed={isHovered ? 14 : 7}
                centerX={50}
                centerY={10}
                starSize={10}
                opacity={isHovered ? 56 : 18}
                flowerIntensity={isHovered ? 12 : 5}
                twinkleSpeed={5}
              />
            </div>
            <div className="profile-spotlight-card__top-bar" aria-hidden="true" />
            <div className="profile-spotlight-card__glow" aria-hidden="true" />

            <div className="profile-spotlight-card__head">
              <div className="profile-spotlight-card__icon">{item.icon}</div>
              <span className="profile-spotlight-card__status">
                <span className="profile-spotlight-card__dot" aria-hidden="true" />
                <span>{item.badgeText}</span>
              </span>
            </div>

            <div className="profile-spotlight-card__body">
              <h3 className="profile-spotlight-card__title">{item.title}</h3>
              <div className="profile-spotlight-card__handle">{item.handle}</div>
              <p className="profile-spotlight-card__desc">{item.description}</p>
            </div>

            <ProfileCardVisual id={item.id} accent={item.accent} />

            <div className="profile-spotlight-card__chips">
              {item.chips.map((chip) => (
                <span key={chip} className="profile-spotlight-card__chip">
                  {chip}
                </span>
              ))}
            </div>

            <div className="profile-spotlight-card__footer">
              <span>{item.subtitle}</span>
              <span className="profile-spotlight-card__arrow" aria-hidden="true">→</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}

export default StaggeredGrid;
