import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MeadowSundown from './meadow-sundown';
import '../styles/PortfolioIntro.css';

gsap.registerPlugin(ScrollTrigger);

export interface PortfolioIntroProps {
  onComplete?: () => void;
  children?: React.ReactNode;
}

/* ── Cinematic scroll-stage narrative (upper sky band — never obstructs M4 or tree) ── */
interface NarrativeLine {
  eyebrow: string;
  text: string;
  sub?: string;
  from: number;
  to: number;
  style?: 'hero' | 'accent' | 'quiet';
}

const NARRATIVE: NarrativeLine[] = [
  {
    eyebrow: 'HITEN BORKAR · PORTFOLIO',
    text: 'A drive at dusk',
    sub: 'Scroll through the valley as the sun sets.',
    from: 0.00,
    to: 0.25,
    style: 'quiet',
  },
  {
    eyebrow: 'REAL-TIME GRAPHICS',
    text: 'Built for the browser',
    sub: 'Three.js and WebGL render the landscape as you scroll.',
    from: 0.23,
    to: 0.51,
    style: 'hero',
  },
  {
    eyebrow: 'LIGHTING',
    text: 'Headlights on',
    sub: 'Watch the light move across the grass.',
    from: 0.49,
    to: 0.76,
    style: 'accent',
  },
  {
    eyebrow: 'HITEN BORKAR',
    text: 'Explore my work',
    sub: 'See my software projects, hardware prototypes, and 6G research.',
    from: 0.73,
    to: 0.96,
    style: 'quiet',
  },
];

function narrativeOpacity(prog: number, from: number, to: number): number {
  const fadeIn = from === 0 ? 0.001 : 0.06;
  const fadeOut = 0.06;
  if (prog < from || prog > to) return 0;
  const inP = from === 0 ? 1 : Math.min(1, (prog - from) / fadeIn);
  const outP = Math.min(1, (to - prog) / fadeOut);
  return Math.min(inP, outP);
}

export const PortfolioIntro: React.FC<PortfolioIntroProps> = ({
  children,
}) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);

  const remember = useCallback(() => {
    try { localStorage.setItem('hb.introSeen', '1'); } catch { /* storage disabled */ }
  }, []);

  const handleSkip = useCallback(() => {
    if (!trackRef.current) return;
    remember();
    const rect = trackRef.current.getBoundingClientRect();
    const targetY = window.pageYOffset + rect.bottom;
    window.scrollTo({ top: targetY, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [remember]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    let completed = false;
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const prog = self.progress;
        if (!completed && prog >= 0.98) {
          completed = true;
          remember();
        }
        setScrollProgress(prog);

        if (barFillRef.current) {
          barFillRef.current.style.transform = `scaleX(${prog})`;
        }

        if (prog > 0.78) {
          const norm = (prog - 0.78) / 0.22;
          stage.style.opacity = String(Math.max(0, 1 - norm));
          stage.style.transform = `scale(${1 - norm * 0.06}) translateY(-${norm * 40}px)`;
          stage.style.pointerEvents = norm > 0.85 ? 'none' : 'auto';
        } else {
          stage.style.opacity = '1';
          stage.style.transform = 'scale(1) translateY(0)';
          stage.style.pointerEvents = 'auto';
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [remember]);

  const percentage = Math.min(100, Math.round(scrollProgress * 100));

  /* Scene starts at golden hour (modeProgress ≈ 0.25) and sweeps through sunset → dusk → starry night */
  const sceneProgress = 0.25 + scrollProgress * 0.75;

  return (
    <div className="portfolio-intro__track-wrapper" ref={trackRef}>
      {children}
      <div className="portfolio-intro__pinned-stage" ref={stageRef}>
        <button
          type="button"
          className="portfolio-intro__skip"
          onClick={handleSkip}
          aria-label="Skip to portfolio content"
        >
          Skip to Content ↓
        </button>

        <div className="portfolio-intro__canvas-wrap">
          <MeadowSundown
            season="summer"
            meadow={{ birds: 18, swallows: true, wildflowers: 135, dandelions: 120, motes: true, squirrel: true }}
            grass={{ height: 86, density: 108 }}
            sky={{ sunGlow: 140, rays: 145, haze: 70, stars: 135, nightSky: 120, moonSize: 115, meteors: 130 }}
            tree={{ sway: 7 }}
            wind={{ strength: 6 }}
            vehicle={{
              type: 'car',
              carPaint: '#d6221c',
              carRoof: '#0e1116',
              x: -1.35,
              z: -5.2,
              size: 112,
              turn: -16,
              headColor: '#f2f7ff',
              power: 8,
              lights: 'auto',
            }}
            day={{ scroll: 'off' }}
            modeProgress={sceneProgress}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              aspectRatio: 'unset',
            }}
          />
          <div className="portfolio-intro__vignette" aria-hidden="true" />
        </div>

        {/* ── Upper-Sky Editorial Narrative (keeps M4 turnout & oak hill clear) ── */}
        <div className="portfolio-intro__narrative" aria-hidden="true">
          {NARRATIVE.map((line, i) => {
            const alpha = narrativeOpacity(scrollProgress, line.from, line.to);
            if (alpha < 0.01) return null;
            return (
              <div
                key={i}
                className={`portfolio-intro__narrative-line portfolio-intro__narrative--${line.style || 'quiet'}`}
                style={{
                  opacity: alpha,
                  transform: `translateY(${(1 - alpha) * 14}px)`,
                }}
              >
                <span className="portfolio-intro__narrative-eyebrow">{line.eyebrow}</span>
                <span className="portfolio-intro__narrative-main">{line.text}</span>
                {line.sub && <span className="portfolio-intro__narrative-sub">{line.sub}</span>}
              </div>
            );
          })}
        </div>

        <div
          className="portfolio-intro__hud-minimal"
          style={{
            opacity: scrollProgress > 0.84 ? Math.max(0, 1 - (scrollProgress - 0.84) / 0.14) : 1,
          }}
        >
          <div className="portfolio-intro__hud-row">
            <span className="portfolio-intro__hud-text">
              {scrollProgress >= 0.72 ? 'Opening portfolio' : 'Scroll to explore'}
            </span>
            <span className="portfolio-intro__hud-percent">{percentage}%</span>
          </div>
          <div className="portfolio-intro__track" aria-hidden="true">
            <div ref={barFillRef} className="portfolio-intro__fill" />
          </div>
          <div className="portfolio-intro__hud-hint">
            Select the car to toggle its headlights
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioIntro;
