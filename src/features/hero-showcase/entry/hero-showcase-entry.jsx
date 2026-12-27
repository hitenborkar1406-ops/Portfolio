import { navigateTabs } from '../../../shared/tabNavigation';
import { github, leetcode } from '../../../shared/activity';
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import SmokyText from '../components/SmokyText';
import ScrambleText from '../components/ScrambleText';
import LinkPreview from '../components/LinkPreview';
import PixelReveal from '../components/PixelReveal';
import BorderBeam from '../components/BorderBeam';

function HeroNameShowcase() {
  return (
    <div className="hero-smoky-name">
      <SmokyText
        text="HITEN"
        color="var(--hero-first)"
        intensity={9}
        position="bottomLeft"
        animationMode="singleLine"
        appearTrigger="default"
        appearTransition={{ type: 'tween', ease: 'easeOut', duration: 1.15, delay: 0 }}
        font={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(min(14vw, 3.6rem), 6.8vw, 5.8rem)',
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: '-0.015em',
          textAlign: 'left',
        }}
      />
      <SmokyText
        text="BORKAR"
        color="var(--hero-gold)"
        intensity={10}
        position="bottomLeft"
        animationMode="singleLine"
        appearTrigger="default"
        appearTransition={{ type: 'tween', ease: 'easeOut', duration: 1.25, delay: 0.14 }}
        font={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(min(14vw, 3.6rem), 6.8vw, 5.8rem)',
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-0.015em',
          textAlign: 'left',
        }}
      />
      <div className="hero-scramble-roles">
        <ScrambleText
          words="BACKEND  /  IoT  /  6G RESEARCH"
          enterAnimation={{ mode: 'none' }}
          color="var(--hero-gold)"
          font={{
            fontFamily: 'var(--font-outlier)',
            fontSize: 'var(--text-label)',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textAlign: 'left',
          }}
        />
      </div>
    </div>
  );
}

function ProofIcon({ path }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

function HeroProofStrip() {
  return (
    <div className="hero-proof-strip">
      <span className="hero-proof-item">
        <ProofIcon path="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v6m-4 0h8" />
        <LinkPreview
          title="2nd at Hacksagon"
          link="#achievements"
          imageSrc="assets/images/HACKSAGON_TEAM_MAIN_IMAGE.jpeg"
          previewTitle="Smart IV Drip Monitoring"
          previewSub="Hacksagon 2026 · 2,100+ participants"
          accent="#F5C36C"
        />
      </span>
      <span className="hero-proof-item">
        <ProofIcon path="M5 3h10l4 4v14H5ZM14 3v5h5M9 12h6m-6 4h5" />
        <LinkPreview
          title="6G research"
          link="#research"
          previewTitle="6G Network Security Research"
          previewSub="Research paper in progress"
          accent="#38BDF8"
        />
      </span>
      <span className="hero-proof-item">
        <ProofIcon path="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
        <LinkPreview
          title={`LeetCode · ${leetcode.solved} solved`}
          link="https://leetcode.com/u/Hiten-1406/"
          previewTitle="LeetCode @Hiten-1406"
          previewSub={`${leetcode.solved} Solved · ${leetcode.streak}-Day Streak · ${leetcode.acceptance}% Acc`}
          accent="#FFA116"
        />
      </span>
    </div>
  );
}

const shortcuts = new Map([
  ['about', 'about'], ['skills', 'my-stack'], ['projects', 'projects'], ['resume', 'resumeReadBtn']
]);

function TerminalPrompt() {
  const [reply, setReply] = useState('');
  function execute(command) {
    const id = shortcuts.get(command.trim().toLowerCase());
    if (!id) {
      setReply('Try about, skills, projects or resume.');
      return;
    }
    setReply('');
    const target = document.getElementById(id);
    if (id === 'resumeReadBtn') target?.click();
    else {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  }
  return (
    <form className="term-command" onSubmit={event => {
      event.preventDefault();
      const field = event.currentTarget.elements.namedItem('command');
      execute(field.value);
      field.value = '';
    }}>
      <div>{Array.from(shortcuts.keys(), command =>
        <button key={command} type="button" onClick={() => execute(command)}>{command}</button>)}
      </div>
      <label><span aria-hidden="true">$</span>
        <input name="command" aria-label="Terminal command" autoCapitalize="off" autoComplete="off"
          spellCheck="false" placeholder="Type a command" maxLength={32} />
        <button aria-label="Run command" type="submit">↵</button>
      </label>
      <span role="status">{reply}</span>
    </form>
  );
}

function trackPortrait(event) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const node = event.currentTarget;
  const rect = node.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  node.style.setProperty('--tilt-x', (-y / rect.height * 7) + 'deg');
  node.style.setProperty('--tilt-y', (x / rect.width * 7) + 'deg');
  node.style.setProperty('--tracking', (Math.atan2(y, x) * 180 / Math.PI + 32.4) + 'deg');
  node.classList.add('is-tracking');
}

function HeroRightCard() {
  const [mode, setMode] = useState('portrait');

  return (
    <BorderBeam color="#F5C36C" length={16} thickness={1.5} speed={6} className="portrait-tilt"
      onPointerMove={mode === 'portrait' ? trackPortrait : undefined}
      onPointerLeave={e => e.currentTarget.classList.remove('is-tracking')}
      onClick={e => e.currentTarget.classList.remove('is-tracking')}>
      <div className="hero-auth-card">
      <div className="hero-auth-card__bar">
        <div className="hero-auth-card__tabs" role="tablist" aria-label="Hero card mode"
          onKeyDown={navigateTabs}>
          <button
            type="button"
            role="tab"
            id="hero-tab-portrait"
            aria-controls="hero-card-panel"
            tabIndex={mode === 'portrait' ? 0 : -1}
            aria-selected={mode === 'portrait'}
            className={`hero-auth-tab ${mode === 'portrait' ? 'is-active' : ''}`}
            onClick={() => setMode('portrait')}
          >
            Profile
          </button>
          <button
            type="button"
            role="tab"
            id="hero-tab-terminal"
            aria-controls="hero-card-panel"
            tabIndex={mode === 'terminal' ? 0 : -1}
            aria-selected={mode === 'terminal'}
            className={`hero-auth-tab ${mode === 'terminal' ? 'is-active' : ''}`}
            onClick={() => setMode('terminal')}
          >
            Terminal
          </button>
        </div>
        <span className="hero-auth-status">
          <span className="hero-auth-dot" aria-hidden="true" />
          <span>Nagpur, IN</span>
        </span>
      </div>

      {mode === 'portrait' ? (
        <div id="hero-card-panel" role="tabpanel" aria-labelledby="hero-tab-portrait" className="hero-auth-portrait-wrap">
          <div className="hero-auth-pixel-stage">
            <PixelReveal
              imageSrc="assets/avatar.jpg?v=20261203b"
              gridSize={10}
              transitionColor="#0a0d16"
              edgeHeight={14}
              transition={{ type: 'tween', duration: 0.65, ease: 'easeOut' }}
              direction="up"
            />
          </div>
          <div className="hero-auth-caption">
            <div>
              <strong>Hiten Borkar</strong>
              <span>B.Tech CSE · Class of 2028</span>
            </div>
            <span className="hero-auth-cgpa">8.57 CGPA</span>
          </div>
        </div>
      ) : (
        <div id="hero-card-panel" role="tabpanel" aria-labelledby="hero-tab-terminal" className="hero-auth-terminal">
          <div className="hero-term-line">
            <span className="hero-term-prompt">$</span> neofetch --profile
          </div>
          <div className="hero-term-kv">
            <span>os</span><strong>Arch Linux x86_64</strong>
            <span>focus</span><strong>Distributed Backends &amp; 6G</strong>
            <span>stack</span><strong>FastAPI · React · C++ · ESP32</strong>
            <span>shipped</span><strong>Traffic ML (Nagpur) · IV IoT</strong>
            <span>rank</span><strong>2nd at Hacksagon (2.1k+)</strong>
            <span>practice</span><strong>{leetcode.solved} LeetCode · {github.total} Contribs</strong>
          </div>
          <TerminalPrompt />
          <div className="hero-term-foot">
            <span className="hero-term-live">Arch Linux</span>
            <span>RBU CSE</span>
          </div>
        </div>
      )}
      </div>
    </BorderBeam>
  );
}

function mountHeroShowcase() {
  const nameEl = document.getElementById('heroSmokyNameMount');
  if (nameEl && !nameEl.dataset.mounted) {
    nameEl.dataset.mounted = 'true';
    createRoot(nameEl).render(<HeroNameShowcase />);
  }

  const proofEl = document.getElementById('heroProofStripMount');
  if (proofEl && !proofEl.dataset.mounted) {
    proofEl.dataset.mounted = 'true';
    createRoot(proofEl).render(<HeroProofStrip />);
  }

  const cardEl = document.getElementById('heroRightCardMount');
  if (cardEl && !cardEl.dataset.mounted) {
    cardEl.dataset.mounted = 'true';
    createRoot(cardEl).render(<HeroRightCard />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountHeroShowcase);
} else {
  mountHeroShowcase();
}

