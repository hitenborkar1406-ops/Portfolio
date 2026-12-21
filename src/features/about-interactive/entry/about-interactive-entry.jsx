import React from 'react';
import { createRoot } from 'react-dom/client';
import KineticGrid from '../components/KineticGrid';
import HoverImageReveal from '../components/HoverImageReveal';
import PlexusNetworkSpin from '../components/PlexusNetworkSpin';
import { TracingBeam } from '../components/TracingBeam';

const CREDENTIALS = [
  {
    id: 'nvidia-dl',
    title: 'Fundamentals of Deep Learning',
    subtitle: 'NVIDIA Deep Learning Institute',
    detail:
      'Neural network architectures, CNNs, transfer learning, and GPU-accelerated model training workflows.',
    accent: '#76B900',
    tag: 'NVIDIA',
  },
  {
    id: 'gcp-track',
    title: 'Computing Foundations Track',
    subtitle: 'Google Cloud',
    detail:
      'Cloud infrastructure, distributed networking, IAM, storage services, and scalable deployment pipelines.',
    accent: '#4285F4',
    tag: 'Google Cloud',
  },
  {
    id: 'kaggle-ml',
    title: 'Intermediate Machine Learning',
    subtitle: 'Kaggle',
    detail:
      'Feature engineering, gradient boosting (XGBoost), cross-validation, and data leakage prevention.',
    accent: '#20BEFF',
    tag: 'Kaggle',
  },
  {
    id: 'umich-python',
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

  const network = document.getElementById('plexusMount');
  if (network) {
    createRoot(network).render(
      <PlexusNetworkSpin background="transparent" baseColor="#628dff" nodeColor="#76e6ff"
        density={620} linkDistance={24} speed={34} depth={60} scale={119}
        advanced={{ turnRate: 6, coreBreath: 45, whiteColor: '#ffd689', nodeAlpha: 78, hover: 46 }} />
    );
  }

  const reveal = document.getElementById('credentialRevealMount');
  if (reveal) createRoot(reveal).render(<HoverImageReveal items={CREDENTIALS} />);

  const timelineMount = document.getElementById('aboutTimelineMount');
  if (timelineMount && !timelineMount.dataset.mounted) {
    timelineMount.dataset.mounted = 'true';
    createRoot(timelineMount).render(
      <TracingBeam>
        <div className="about__timeline about__timeline--traced">
          <div className="about__item about__item--timeline is-current">
            <span className="about__tl-dot" aria-hidden="true" />
            <div className="about__item-period">2024 – 2028 &bull; ACTIVE</div>
            <div className="about__item-title">Ramdeobaba University, Nagpur</div>
            <p className="about__item-detail">
              Bachelor of Technology in Computer Science and Engineering
              <br />
              <strong>CGPA: 8.57 / 10</strong>
            </p>
            <p className="about__item-detail">
              Blockchain Students Chapter member working on decentralized systems,
              smart contract security and peer workshops.
            </p>
          </div>

          <div className="about__item about__item--timeline">
            <span className="about__tl-dot" aria-hidden="true" />
            <div className="about__item-period">2024</div>
            <div className="about__item-title">CBSE Class XII (AISSCE)</div>
            <p className="about__item-detail">81.2%</p>
          </div>

          <div className="about__item about__item--timeline">
            <span className="about__tl-dot" aria-hidden="true" />
            <div className="about__item-period">2022</div>
            <div className="about__item-title">CBSE Class X (AISSE)</div>
            <p className="about__item-detail">88.4%</p>
          </div>
        </div>
      </TracingBeam>
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAboutInteractive);
} else {
  mountAboutInteractive();
}
