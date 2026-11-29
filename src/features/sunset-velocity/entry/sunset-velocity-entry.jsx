import React from 'react';
import { createRoot } from 'react-dom/client';
import SunsetVelocity from '../components/SunsetVelocity';

function mountSunsetVelocity() {
  const el = document.getElementById('sunsetVelocityMount');
  if (el && !el.dataset.mounted) {
    el.dataset.mounted = 'true';
    createRoot(el).render(<SunsetVelocity />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountSunsetVelocity);
} else {
  mountSunsetVelocity();
}

