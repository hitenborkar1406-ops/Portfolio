import React from 'react';
import { createRoot } from 'react-dom/client';
import AchievementsShowcase from '../components/AchievementsShowcase';

function mountAchievementsFx() {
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

