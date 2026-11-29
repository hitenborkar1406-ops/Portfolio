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

/* ── Cinematic scroll-stage narrative ── */
interface NarrativeLine {
  text: string;
  sub?: string;
  from: number;
  to: number;
  style?: 'hero' | 'accent' | 'quiet';
}

const NARRATIVE: NarrativeLine[] = [
  { text: 'Every great project',         sub: 'begins with a single idea.',       from: 0.00, to: 0.14, style: 'quiet'  },
  { text: 'Hiten Borkar',                sub: 'Developer · Engineer · Builder',   from: 0.16, to: 0.38, style: 'hero'   },
  { text: 'Crafting code that matters.',                                           from: 0.40, to: 0.56, style: 'accent' },
  { text: 'Welcome to my portfolio.',                                              from: 0.72, to: 0.88, style: 'quiet'  },
];

function narrativeOpacity(prog: number, from: number, to: number): number {
  const fadeIn = 0.06, fadeOut = 0.06;
  if (prog < from || prog > to) return 0;
  const inP = Math.min(1, (prog - from) / fadeIn);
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

  const handleSkip = useCallback(() => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const targetY = window.pageYOffset + rect.bottom;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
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

        if (barFillRef.current) {
          barFillRef.current.style.transform = `scaleX(${prog})`;
        }

        if (prog > 0.7) {
          const norm = (prog - 0.7) / 0.3;
          stage.style.opacity = String(Math.max(0, 1 - norm));
          stage.style.transform = `scale(${1 - norm * 0.08}) translateY(-${norm * 50}px)`;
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

  /* Scene starts at golden hour (modeProgress ≈ 0.3) and sweeps through sunset → dusk → starry night */
  const sceneProgress = 0.26 + scrollProgress * 0.74;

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
            meadow={{ birds: 18, swallows: true, wildflowers: 130, dandelions: 115, motes: true, squirrel: true }}
            grass={{ height: 48, density: 108 }}
            sky={{ sunGlow: 140, rays: 145, haze: 72, stars: 130, nightSky: 120, moonSize: 115, meteors: 120 }}
            tree={{ sway: 7 }}
            wind={{ strength: 6 }}
            vehicle={{
              type: 'car',
              carPaint: '#c8d820',
              carRoof: '#0e1118',
              x: 0.55,
              z: -5.8,
              size: 118,
              turn: 22,
              headColor: '#fff4e0',
              power: 7,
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

        {/* ── Cinematic narrative text overlays ── */}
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
                  transform: `translateY(${(1 - alpha) * 18}px)`,
                }}
              >
                <span className="portfolio-intro__narrative-main">{line.text}</span>
                {line.sub && <span className="portfolio-intro__narrative-sub">{line.sub}</span>}
              </div>
            );
          })}
        </div>

        <div
          className="portfolio-intro__hud-minimal"
          style={{
            opacity: scrollProgress > 0.8 ? Math.max(0, 1 - (scrollProgress - 0.8) / 0.15) : 1,
          }}
        >
          <div className="portfolio-intro__hud-row">
            <span className="portfolio-intro__hud-text">
              {scrollProgress >= 0.75 ? 'Entering Portfolio...' : 'Scroll to explore'}
            </span>
            <span className="portfolio-intro__hud-percent">{percentage}%</span>
          </div>
          <div className="portfolio-intro__track" aria-hidden="true">
            <div ref={barFillRef} className="portfolio-intro__fill" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioIntro;
