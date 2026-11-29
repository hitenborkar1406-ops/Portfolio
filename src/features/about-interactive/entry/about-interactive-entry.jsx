import React from 'react';
import { createRoot } from 'react-dom/client';
import KineticGrid from '../components/KineticGrid';
import SwipeStack from '../components/SwipeStack';

const CREDENTIAL_CARDS = [
  {
    id: '6g-research',
    eyebrow: 'RESEARCH · IN PROGRESS',
    title: '6G Network Security',
    subtitle: 'Co-Authoring Research Paper',
    detail:
      'Investigating zero-trust architectures, AI-driven intrusion detection, and emerging threat vectors in next-generation 6G wireless networks.',
    accent: '#38BDF8',
    tag: '6G / Security',
  },
  {
    id: 'blockchain-chapter',
    eyebrow: 'CAMPUS ACTIVITY',
    title: 'Blockchain Students Chapter',
    subtitle: 'Ramdeobaba University, Nagpur',
    detail:
      'Active member collaborating on decentralized systems, smart contract security, and peer engineering workshops.',
    accent: '#A855F7',
    tag: 'Member',
  },
  {
    id: 'nvidia-dl',
    eyebrow: 'CERTIFICATION',
    title: 'Fundamentals of Deep Learning',
    subtitle: 'NVIDIA Deep Learning Institute',
    detail:
      'Neural network architectures, CNNs, transfer learning, and GPU-accelerated model training workflows.',
    accent: '#76B900',
    tag: 'NVIDIA',
  },
  {
    id: 'gcp-track',
    eyebrow: 'CERTIFICATION',
    title: 'Computing Foundations Track',
    subtitle: 'Google Cloud',
    detail:
      'Cloud infrastructure, distributed networking, IAM, storage services, and scalable deployment pipelines.',
    accent: '#4285F4',
    tag: 'Google Cloud',
  },
  {
    id: 'kaggle-ml',
    eyebrow: 'CERTIFICATION',
    title: 'Intermediate Machine Learning',
    subtitle: 'Kaggle',
    detail:
      'Feature engineering, gradient boosting (XGBoost), cross-validation, and data leakage prevention.',
    accent: '#20BEFF',
    tag: 'Kaggle',
  },
  {
    id: 'umich-python',
    eyebrow: 'CERTIFICATION',
    title: 'Programming for Everybody',
    subtitle: 'University of Michigan',
    detail:
      'Core Python data structures, algorithmic problem solving, and clean modular scripting foundations.',
    accent: '#F5C36C',
    tag: 'UMich',
  },
];

function mountAboutInteractive() {
  const gridMount = document.getElementById('aboutKineticGridMount');
  if (gridMount && !gridMount.dataset.mounted) {
    gridMount.dataset.mounted = 'true';
    createRoot(gridMount).render(
      <KineticGrid
        background="transparent"
        dotColor="#F5C36C"
        lineColor="#38BDF8"
        trailColor="#F5C36C"
        spacing={38}
        radius={250}
        strength={4}
        trail={true}
      />
    );
  }

  const stackMount = document.getElementById('aboutSwipeStackMount');
  if (stackMount && !stackMount.dataset.mounted) {
    stackMount.dataset.mounted = 'true';
    createRoot(stackMount).render(
      <SwipeStack items={CREDENTIAL_CARDS} swipeThreshold={50} />
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAboutInteractive);
} else {
  mountAboutInteractive();
}
