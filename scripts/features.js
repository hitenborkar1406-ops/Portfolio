// Each bundle mounts its own React root. Keep the shared runtime ahead of these imports.
(() => {
  const scriptUrl = new URL(document.currentScript.src);
  const version = scriptUrl.search;
  const intro = document.getElementById('portfolioIntroMount');
  const previewLink = document.querySelector('#intro .intro-preview');
  const load = (name, attempt = 0) => {
    const url = name === 'portfolio-intro'
      ? new URL(intro.dataset.module, document.baseURI)
      : new URL('../assets/bundles/' + name + '.bundle.js' + version, scriptUrl);
    // A failed import is cached for its URL for the lifetime of this document.
    if (attempt) url.searchParams.set('retry', attempt);
    return import(url.href);
  };
  const replay = document.getElementById('replayIntro');

  function showPreview() {
    intro.classList.remove('loading');
    previewLink.hidden = false;
    replay.textContent = 'View intro';
  }

  let introAttempt = 0;
  function startIntro() {
    if (intro.dataset.mounted || (introAttempt && intro.classList.contains('loading'))) return;
    intro.classList.add('loading');
    previewLink.hidden = false;
    replay.textContent = '↺ Replay intro';
    load('portfolio-intro', introAttempt++).catch(showPreview);
  }

  function replayIntro() {
    startIntro();
    window.scrollTo({ top: 0, behavior: 'instant' });
    intro.focus({ preventScroll: true });
  }

  intro.addEventListener('intro-unavailable', showPreview, { once: true });
  replay.hidden = false;
  replay.addEventListener('click', replayIntro);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#intro') replayIntro();
  });

  // The early preview and the live scene share one startup decision.
  if (intro.classList.contains('loading') || location.hash === '#intro') {
    startIntro();
    if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
      // Edge can restore the old scroll offset after deferred scripts have run.
      // Reset a home reload once, without overriding a section link or Back.
      const reset = () => {
        if (!location.hash || location.hash === '#intro') window.scrollTo({ top: 0, behavior: 'instant' });
      };
      reset();
      window.addEventListener('pageshow', () => requestAnimationFrame(reset), { once: true });
    }
  }

  const sections = {
    projects: ['projects-bookshelf'],
    'my-stack': ['stack-spiral'],
    profiles: ['profiles-grid', 'activity-reveal', 'formula-stream'],
    achievements: ['achievements-fx'],
    about: ['about-interactive'],
    contact: ['contact-fx']
  };
  // Keep the actual HTML links until the section loader is available. The
  // empty mounts already reserve the space needed by their interactive views.
  const fallbacks = new Map();
  for (const node of document.querySelectorAll('[data-fallback]')) {
    const name = node.dataset.fallback;
    if (!fallbacks.has(name)) fallbacks.set(name, []);
    fallbacks.get(name).push({ host: node.parentElement, node });
    node.parentElement.replaceChildren();
  }
  const failed = new Set();
  const attempts = new Map();

  async function loadFeature(name) {
    const attempt = attempts.get(name) || 0;
    attempts.set(name, attempt + 1);
    failed.delete(name);
    const views = fallbacks.get(name) || [];
    const retry = views[0]?.node.querySelector('button');
    if (retry) retry.disabled = true;
    // Don't leave an empty section while a slow request is still in flight.
    const reveal = () => {
      for (const { host, node } of views) {
        if (!host.dataset.mounted && !node.isConnected) host.replaceChildren(node);
      }
    };
    const pending = views.length && !attempt ? setTimeout(reveal, 500) : null;
    try {
      await load(name, attempt);
      fallbacks.delete(name);
    } catch {
      failed.add(name);
      reveal();
      if (retry) retry.disabled = false;
      else if (views.length) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Retry interactive view';
        button.addEventListener('click', () => loadFeature(name));
        views[0].node.append(button);
      }
    } finally {
      clearTimeout(pending);
    }
  }
  window.addEventListener('online', () => Array.from(failed).forEach(loadFeature));
  const mount = section => sections[section.id].forEach(loadFeature);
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
    if (!destination || destination.id === 'intro' || !window.ResizeObserver) return;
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
