import React, { useLayoutEffect, useRef, useState } from 'react';
import { copyToClipboard } from '../../../shared/clipboard';
import { repositories } from '../../../shared/activity';
import ProcessFlow from '../../../shared/ProcessFlow';

const studies = [
  {
    problem: 'A short route across Nagpur can be slow by the time a driver reaches a busy junction. I wanted to compare routes using expected traffic along the way.',
    work: 'I built the React map and FastAPI service, trained an XGBoost classifier on synthetic traffic data, and integrated OSRM for route alternatives.',
    image: 'assets/images/traffic-demo.png',
    thumbnail: 'assets/images/traffic-thumb.webp',
    width: 1360, height: 810,
    alt: 'Nagpur map comparing suggested routes and a 15-minute traffic forecast',
    caption: <>The demo estimates 18 minutes for a 9 km trip from Ajni Square to Sitabuldi. Predictions are illustrative. Map © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>.</>,
    steps: [
      ['Route', 'Leaflet displays the selected endpoints on OpenStreetMap. OSRM returns candidate routes.'],
      ['Forecast', 'The model estimates low, medium or high congestion 15 minutes ahead. Synthetic training data limits how well it can represent a real rush hour.'],
      ['Compare', 'The map shows alternate routes alongside predicted congestion so the driver can compare distance and estimated time.'],
    ],
  },
  {
    problem: 'Nurses checking IV bags by hand can miss a low fluid level or backflow between rounds. Our team explored how to flag those events at the nursing station.',
    work: 'I designed modules for fluid-level sensing, backflow detection, valve control and vital-sign monitoring. We presented the prototype at Hacksagon and Ideathon in April 2026.',
    image: 'assets/images/iv-demo.png',
    thumbnail: 'assets/images/iv-thumb.webp',
    width: 1135, height: 671,
    alt: 'Smart IV dashboard with simulated fluid levels, vital signs and a chart of recent readings',
    caption: 'The dashboard plots the last 30 readings using simulated patient data. This is a hackathon prototype for demonstration only.',
    steps: [
      ['Sense', 'A load cell measures changes in bag weight. The prototype also checks for backflow and monitors vital signs.'],
      ['Transmit', 'An ESP32 sends sensor readings over MQTT so the dashboard can update as fluid levels change.'],
      ['Alert', 'A buzzer at the nursing station signals that the IV needs attention. The prototype also includes an automatic valve cutoff.'],
    ],
  }
];

function StudyLink({ slug }) {
  const [status, setStatus] = useState('idle');
  const url = new URL(document.querySelector('link[rel="canonical"]').href);
  url.searchParams.set('study', slug);
  url.hash = 'projects';
  return (
    <>
      <button type="button" aria-live="polite" onClick={async () => {
        setStatus(await copyToClipboard(url.href) ? 'copied' : 'manual');
      }}>{status === 'copied' ? 'Link copied' : 'Copy study link'}</button>
      {status === 'manual' && <input readOnly aria-label="Case study link" value={url.href}
        ref={field => field?.select()} onFocus={event => event.target.select()} />}
    </>
  );
}

export function CaseStudies({ projects, initialStudy }) {
  const dialog = useRef(null);
  const [selected, select] = useState(initialStudy);
  useLayoutEffect(() => {
    if (selected >= 0) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [selected]);

  function closeStudy() {
    select(-1);
    const url = new URL(location.href);
    if (url.searchParams.get('study') === projects[selected]?.slug) {
      url.searchParams.delete('study');
      history.replaceState(history.state, '', url);
      document.getElementById('projects').focus({ preventScroll: true });
    }
  }
  const study = studies[selected];
  const project = projects[selected];
  return (
    <>
      <div className="study-links">
        {projects.map((item, i) => (
          <button type="button" key={item.title} aria-haspopup="dialog" onClick={() => select(i)}>
            <img src={studies[i].thumbnail} loading="lazy" alt="" />
            <span><small>Case study 0{i + 1}</small>{item.title}</span>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="portfolio-dialog study" aria-labelledby="caseTitle"
        closedby="any" onClose={closeStudy}>
        <header className="dialog-bar">
          <h2 id="caseTitle">{project?.title}</h2>
          <form method="dialog"><button aria-label="Close case study">✕</button></form>
        </header>
        {study && <div className="study-body" key={selected}>
          <div className="dialog-actions">
            <a target="_blank" rel="noopener" href={project.liveUrl}>Live demo ↗</a>
            <a target="_blank" rel="noopener" href={project.githubUrl}>GitHub source ↗</a>
            <StudyLink slug={project.slug} />
          </div>
          <h3>The problem</h3><p>{study.problem}</p>
          <h3>My contribution</h3><p>{study.work}</p>
          <h3>How it works</h3>
          <ProcessFlow steps={study.steps} label="System architecture" />
          <figure>
            <img loading="lazy" src={study.image} width={study.width} height={study.height} alt={study.alt}/>
            <figcaption>{study.caption}</figcaption>
          </figure>
        </div>}
      </dialog>
    </>
  );
}

const catalog = {
  SMART_TRAFFIC_MANAGEMENT_SYSTEM: ['Smart City Traffic', 'Congestion forecasting and route planning for Nagpur.'],
  'hexagon-new': ['Smart IV Drip', 'A dashboard for monitoring IV fluid levels and alerts.'],
  IPL_CRUNCH: ['IPL Crunch', 'Ball-by-ball analysis of IPL matches from 2008 to 2024, including toss outcomes.'],
  'VEHICLE-RENTAL-SYSTEM': ['Vehicle Rental System', 'Flask and SQLite bookings with checks for overlapping reservations.'],
  DSA: ['DSA', 'My data structures and algorithms practice.'],
  Portfolio: ['Portfolio', 'The source for this site, including the interactive stack and activity calendars.'],
};

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function RepositoryExplorer() {
  const [language, filter] = useState('All');
  const options = ['All', ...new Set(repositories.map(repo => repo.language))];
  const shown = repositories.filter(repo => language === 'All' || repo.language === language);
  if (!repositories.length) return null;
  return (
    <div className="repo-browser">
      <div className="repo-header">
        <h3>Selected repositories</h3>
        <div role="group" aria-label="Filter by primary language" className="repo-filters">
          {options.map(option => (
            <button type="button" key={option} aria-pressed={language === option} onClick={() => filter(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="repo-list" aria-live="polite">
        {shown.map(({ name, language, pushed }) => (
          <a href={'https://github.com/hitenborkar1406-ops/' + encodeURIComponent(name)}
            key={name} target="_blank" rel="noopener">
            <strong>{catalog[name]?.[0] || name} ↗</strong>
            <span>{catalog[name]?.[1]}</span>
            <small>{language} · Pushed <time dateTime={pushed}>{dateFormat.format(new Date(pushed))}</time></small>
          </a>
        ))}
      </div>
    </div>
  );
}
