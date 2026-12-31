import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MeadowSundown from './meadow-sundown';
import '../styles/PortfolioIntro.css';

gsap.registerPlugin(ScrollTrigger);

export interface PortfolioIntroProps {
  onComplete?: () => void;
  onUnavailable?: () => void;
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
    to: 0.23,
    style: 'quiet',
  },
  {
    eyebrow: 'REAL-TIME GRAPHICS',
    text: 'Built for the browser',
    sub: 'Three.js and WebGL render the landscape as you scroll.',
    from: 0.23,
    to: 0.48,
    style: 'hero',
  },
  {
    eyebrow: 'LIGHTING',
    text: 'Dusk in the valley',
    sub: 'Tap the car to toggle its headlights.',
    from: 0.48,
    to: 0.72,
    style: 'accent',
  },
  {
    eyebrow: 'HITEN BORKAR',
    text: 'Explore my work',
    sub: 'See my software projects, hardware prototypes, and 6G research.',
    from: 0.72,
    to: 0.96,
    style: 'quiet',
  },
];

function narrativeOpacity(prog: number, from: number, to: number): number {
  // Only one caption occupies the sky at a time. Keep it legible if scrolling stops mid-transition.
  if (prog < from || prog >= to) return 0;
  const inP = from === 0 ? 1 : 0.55 + (prog - from) / 0.06;
  const outP = 0.55 + (to - prog) / 0.06;
  return Math.min(1, inP, outP);
}

export const PortfolioIntro: React.FC<PortfolioIntroProps> = ({
  children, onUnavailable,
}) => {
  const lightweight = navigator.hardwareConcurrency <= 4 ||
    ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? Infinity) <= 4;
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [manualLights, setManualLights] = useState<boolean | null>(null);
  const autoLights = scrollProgress >= 0.50;
  const lightsOn = manualLights ?? autoLights;
  const toggleLights = () => setManualLights(current => current === null ? !autoLights : null);
  // A manual override lasts until the scene crosses dusk in either direction.
  useEffect(() => setManualLights(null), [autoLights]);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);

  const handleSkip = useCallback(() => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const targetY = window.pageYOffset + rect.bottom;
    document.getElementById('mainContent')?.focus({ preventScroll: true });
    if (location.hash === '#intro') history.replaceState(history.state, '', '#mainContent');
    window.scrollTo({ top: targetY, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const prog = self.progress;
        setScrollProgress(prog);
        stage.inert = prog > 0.965;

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
  }, []);

  const percentage = Math.min(100, Math.round(scrollProgress * 100));

  // Start at the golden-hour lighting preset and finish at night.
  const sceneProgress = (1 + scrollProgress * 2) / 3;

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
          Skip intro ↓
        </button>

        <div className="portfolio-intro__canvas-wrap">
          <MeadowSundown
            season="summer"
            background="transparent"
            onUnavailable={onUnavailable}
            advanced={lightweight ? { detail: 55, pixelRatio: 0.9 } : undefined}
            meadow={{ birds: 18, swallows: true, wildflowers: 135, dandelions: 120, motes: true, squirrel: true }}
            grass={{ height: 86, density: 108 }}
            sky={{ sunGlow: 105, rays: 74, haze: 55, stars: 135, nightSky: 120, moonSize: 115, meteors: 130 }}
            tree={{ sway: 7 }}
            wind={{ strength: 6 }}
            vehicle={{
              type: 'car',
              carPaint: '#d6221c',
              carRoof: '#0e1116',
              x: -1.35,
              z: -5.2,
              size: 112,
              turn: -10,
              headColor: '#f2f7ff',
              power: 8,
              lights: lightsOn ? 'on' : 'off',
            }}
            onVehicleTap={toggleLights}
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
          <button type="button" className="portfolio-intro__lights" aria-pressed={lightsOn}
            onClick={toggleLights}>
            <svg aria-hidden="true" width="22" height="18" viewBox="0 0 24 20"
              fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M12 3Q22 3 22 10T12 17Q8 10 12 3ZM2 5h5M1 10h6M2 15h5" />
            </svg>
            Headlights
            <span aria-hidden="true">{lightsOn ? 'On' : 'Off'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioIntro;
