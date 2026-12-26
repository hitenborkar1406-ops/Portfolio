// Each bundle mounts its own React root. Keep the shared runtime ahead of these imports.
(() => {
  const version = new URL(document.currentScript.src).search;
  const load = name => import('../assets/bundles/' + name + '.bundle.js' + version);
  const intro = document.getElementById('portfolioIntroMount');
  const replay = document.getElementById('replayIntro');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const constrained = navigator.connection?.saveData || navigator.deviceMemory <= 4 ||
    navigator.hardwareConcurrency <= 4;
  let seen = false;
  try { seen = localStorage.getItem('hb.introSeen') === '1'; } catch { /* storage disabled */ }

  function startIntro() {
    if (intro.dataset.mounted || intro.classList.contains('loading')) return;
    intro.classList.add('loading');
    load('portfolio-intro').catch(() => {
      intro.classList.remove('loading');
      replay.textContent = 'Intro unavailable';
      replay.disabled = true;
    });
  }
  replay.hidden = false;
  replay.addEventListener('click', () => {
    startIntro();
    window.scrollTo({ top: 0, behavior: 'instant' });
    intro.focus({ preventScroll: true });
  });
  intro.tabIndex = -1;
  if (!seen && !location.hash && !constrained && !reduced.matches) startIntro();

  const sections = {
    projects: ['projects-bookshelf'],
    'my-stack': ['stack-spiral'],
    profiles: ['profiles-grid', 'activity-reveal', 'formula-stream'],
    achievements: ['achievements-fx'],
    about: ['about-interactive'],
    contact: ['contact-fx']
  };
  const mount = section => sections[section.id].forEach(name => {
    load(name).catch(error => console.error('Could not load ' + name, error));
  });
  const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      mount(entry.target);
    }
  }, { rootMargin: '650px 0px' });
  const anchor = document.getElementById(location.hash.slice(1));
  for (const id of Object.keys(sections)) {
    const section = document.getElementById(id);
    if (!observer || section.contains(anchor)) mount(section);
    else observer.observe(section);
  }

  // Lazy sections can resize above a fragment while the browser is landing on it.
  // Keep that destination stable only until the visitor takes over.
  function alignFragment() {
    const destination = document.getElementById(location.hash.slice(1));
    if (!destination || !window.ResizeObserver) return;
    const listeners = new AbortController();
    const align = () => {
      const center = destination.id === 'my-stack' && destination.offsetHeight > window.innerHeight;
      const target = center ? document.getElementById('stackSpiralMount') : destination;
      target.scrollIntoView({ behavior: 'instant', block: center ? 'center' : 'start' });
    };
    const sizes = new ResizeObserver(align);
    const stop = () => {
      listeners.abort();
      sizes.disconnect();
      clearTimeout(timer);
    };
    const timer = setTimeout(stop, 5000);
    for (const event of ['keydown', 'wheel', 'pointerdown', 'touchstart', 'hashchange']) {
      window.addEventListener(event, stop, { passive: true, signal: listeners.signal });
    }
    sizes.observe(document.getElementById('mainContent'));
    sizes.observe(document.getElementById('aboutTimelineMount'));
    window.addEventListener('load', align, { once: true, signal: listeners.signal });
  }
  alignFragment();

  const preview = document.getElementById('resumePreview');
  const frame = preview.querySelector('iframe');
  const expand = document.getElementById('expandResume');
  function setExpanded(on) {
    preview.classList.toggle('expanded', on);
    expand.setAttribute('aria-pressed', String(on));
    expand.textContent = on ? 'Restore' : 'Full screen';
  }
  expand.onclick = () => setExpanded(!preview.classList.contains('expanded'));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href*="HITEN_RESUME.pdf"]:not([download])');
    if (!link || preview.contains(link) || !preview.showModal || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    preview.showModal();
    // Size the frame before starting Edge's PDF viewer.
    frame.src = link.href + (frame.clientWidth >= 850 ? '#zoom=100' : '#view=FitH');
  });
  preview.onclose = () => {
    frame.removeAttribute('src');
    setExpanded(false);
  };
})();
