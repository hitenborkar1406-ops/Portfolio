import React from 'react';
import { createRoot } from 'react-dom/client';
import GlitterWrap from '../components/GlitterWrap';
import WeightHover from '../components/WeightHover';
import AchievementsShowcase from '../components/AchievementsShowcase';

function mountAchievementsFx() {
  const glitterMount = document.getElementById('achievementsGlitterMount');
  if (glitterMount && !glitterMount.dataset.mounted) {
    glitterMount.dataset.mounted = 'true';
    createRoot(glitterMount).render(
      <GlitterWrap
        particleCount={240}
        color1="#FFFFFF"
        color2="#F5C36C"
        color3="#38BDF8"
        speed={4}
        density={90}
        starSize={11}
        focalDepth={14}
        turbulence={1}
        brightness={65}
        glitterIntensity={4}
        trailAmount={90}
        reverse={false}
      />
    );
  }

  const weightMount = document.getElementById('achievementsWeightHoverMount');
  if (weightMount && !weightMount.dataset.mounted) {
    weightMount.dataset.mounted = 'true';
    createRoot(weightMount).render(
      <WeightHover
        label="Achievements"
        fromWeight={700}
        toWeight={800}
        staggerDuration={26}
        staggerFrom="center"
        fontSize="var(--text-section, clamp(2.1rem, 1.6rem + 1.8vw, 3.4rem))"
        color="var(--color-ink-deep, #F8F5EF)"
      />
    );
  }

  const showcaseMount = document.getElementById('achievementsShowcaseMount');
  if (showcaseMount && !showcaseMount.dataset.mounted) {
    showcaseMount.dataset.mounted = 'true';
    createRoot(showcaseMount).render(<AchievementsShowcase />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAchievementsFx);
} else {
  mountAchievementsFx();
}

