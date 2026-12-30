import { navigateTabs } from '../../../shared/tabNavigation';
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import BookshelfCoverFlip, { ADVANCED_DEFAULTS } from '../components/BookshelfCoverFlip';
import LinkPreview from '../../hero-showcase/components/LinkPreview';
import TechSpecBadge from '../../../shared/TechSpecBadge';

import { CaseStudies, RepositoryExplorer } from '../components/ProjectDetails';

const PROJECTS = [
  {
    slug: 'smart-traffic',
    index: '01 / 02',
    badge: 'GIS platform',
    title: 'Smart City Traffic Management',
    label: 'GIS & ML',
    subtitle: 'React · FastAPI · XGBoost',
    spineColor: '#0B3954',
    coverColor: '#0E4D71',
    textColor: '#F8FAFC',
    artVariant: 2,
    summary:
      'I built a map of Nagpur that helps drivers compare routes and spot congestion.',
    highlights: [
      'Predicts congestion 15 minutes ahead with XGBoost.',
      'Compares routes with OpenStreetMap and OSRM.',
      'Displays traffic heatmaps and local alerts.',
    ],
    tags: ['React', 'FastAPI', 'Leaflet', 'XGBoost', 'OSRM'],
    liveUrl: 'https://smart-traffic-management-system-pi.vercel.app/',
    githubUrl: 'https://github.com/hitenborkar1406-ops/SMART_TRAFFIC_MANAGEMENT_SYSTEM',
  },
  {
    slug: 'iv-monitor',
    index: '02 / 02',
    badge: 'Award-winning IoT project',
    title: 'Smart IV Drip Monitoring',
    label: 'Healthcare IoT',
    subtitle: 'ESP32 · C++ · MQTT',
    spineColor: '#6D132B',
    coverColor: '#8B1A37',
    textColor: '#F8FAFC',
    artVariant: 3,
    summary:
      'I helped build an IV monitor that alerts nurses when fluid levels drop or blood flows back.',
    highlights: [
      'Tracks fluid levels with an ESP32 and load cells.',
      'Triggers a buzzer at the nursing station.',
      'Plots live readings on a web dashboard.',
    ],
    tags: ['IoT', 'ESP32', 'C++', 'MQTT'],
    liveUrl: 'https://clever-halva-75f827.netlify.app/',
    githubUrl: 'https://github.com/hitenborkar1406-ops/hexagon-new',
  },
];

function ProjectSpreadContent({ project }) {
  return (
    <div className="book-spread-inner">
      <div>
        <div className="book-spread__eyebrow">
          <span>{project.index}</span>
          <span className="detailed-card__badge">{project.badge}</span>
        </div>
        <h3 className="book-spread__title">{project.title}</h3>
        <p className="book-spread__summary">{project.summary}</p>
        <ul className="book-spread__highlights">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>

      <div className="book-spread__footer">
        <div className="book-spread__tags">
          {project.tags.map((tag) => (
            <TechSpecBadge key={tag} label={tag} compact />
          ))}
        </div>
        <div className="detailed-card__links">
          {project.liveUrl && (
            <LinkPreview
              title="View Live ↗"
              link={project.liveUrl}
              previewTitle={project.title}
              previewSub={project.badge}
              accent="#F5C36C"
            />
          )}
          <LinkPreview
            title="GitHub ↗"
            link={project.githubUrl}
            previewTitle={`${project.title} · Source`}
            previewSub={project.tags.slice(0, 3).join(' · ')}
            accent="#38BDF8"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectsBookshelfSection() {
  const [initialStudy] = useState(() => {
    const slug = new URLSearchParams(location.search).get('study');
    return location.hash === '#projects' ? PROJECTS.findIndex(item => item.slug === slug) : -1;
  });
  const [activeIdx, setActiveIdx] = useState(Math.max(0, initialStudy));
  const activeProject = PROJECTS[activeIdx] || PROJECTS[0];

  return (
    <div className="projects-bookshelf-layout">
      <div className="projects-bookshelf-tabs" role="tablist" aria-label="Select project volume" onKeyDown={navigateTabs}>
        {PROJECTS.map((p, idx) => (
          <button
            key={p.title}
            type="button"
            role="tab"
            id={`project-tab-${idx}`}
            aria-controls="selected-project"
            tabIndex={idx === activeIdx ? 0 : -1}
            aria-selected={idx === activeIdx}
            className={`projects-bookshelf-tab ${idx === activeIdx ? 'is-active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            <span className="projects-bookshelf-tab__num">0{idx + 1}</span>
            <span>{p.title}</span>
          </button>
        ))}
      </div>

      <div className="projects-bookshelf-panel" id="selected-project" role="tabpanel"
        aria-labelledby={`project-tab-${activeIdx}`}>
        <div className="projects-bookshelf-stage">
          <BookshelfCoverFlip
            font={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16 }}
            books={PROJECTS}
            monogram="HB"
            size={560}
            spineWidth={15}
            speed={50}
            background="#00000000"
            activeIndex={activeIdx}
            onActiveBookChange={(idx) => setActiveIdx(idx)}
            onBookClick={(idx) => setActiveIdx(idx)}
            renderDetail={(project) => <ProjectSpreadContent project={project} />}
            advanced={{
              ...ADVANCED_DEFAULTS,
              titleSize: 38,
              coverScale: 120,
              coverAspect: 72,
              floorColor: '#EAAA00',
              floorOpacity: 20,
              starColor: '#EAAA00',
              holdMs: 3800,
            }}
          />
        </div>

        {/* Show details below the books when the stage cannot fit an open spread. */}
        <div className="projects-bookshelf-mobile-detail">
          <div className="book-spread-page book-spread-page--mobile">
            <ProjectSpreadContent project={activeProject} />
          </div>
        </div>
      </div>
      <CaseStudies projects={PROJECTS} initialStudy={initialStudy} />
      <RepositoryExplorer />
    </div>
  );
}

function mountProjectsBookshelf() {
  const mount = document.getElementById('projectsBookshelfMount');
  if (mount && !mount.dataset.mounted) {
    mount.dataset.mounted = 'true';
    const root = createRoot(mount);
    root.render(<ProjectsBookshelfSection />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountProjectsBookshelf);
} else {
  mountProjectsBookshelf();
}
