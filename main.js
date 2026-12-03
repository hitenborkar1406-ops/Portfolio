/* main.js — Obsidian & Gold Portfolio Motion System */

/* ── Multi-instance Three.js coordination (Modern Web Guidance) ──────── */
(function () {
  try { delete window.__THREE__; } catch (e) {}
  if (typeof console !== 'undefined' && console.warn) {
    var _warn = console.warn;
    console.warn = function () {
      if (arguments[0] && typeof arguments[0] === 'string' && arguments[0].indexOf('THREE.WARNING: Multiple instances') !== -1) {
        return;
      }
      return _warn.apply(console, arguments);
    };
  }
})();

/* ── Mobile nav toggle ─────────────────────────────── */
(function () {
  var nav = document.querySelector('.nav');
  var links = document.querySelector('.glass-dock__items') || document.querySelector('.nav__links');
  if (!nav || !links) return;

  var openClass = links.classList.contains('glass-dock__items') ? 'glass-dock__items--open' : 'nav__links--open';

  /* Create burger */
  var burger = document.createElement('button');
  burger.className = 'nav__burger';
  burger.setAttribute('aria-label', 'Open menu');
  burger.setAttribute('aria-expanded', 'false');
  burger.innerHTML = '<span></span><span></span><span></span>';
  nav.querySelector('.nav__inner').appendChild(burger);

  burger.addEventListener('click', function () {
    var open = links.classList.toggle(openClass);
    burger.classList.toggle('nav__burger--open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  /* Close on link click */
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove(openClass);
      burger.classList.remove('nav__burger--open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ── GlassDock Interactive Magnetic Tooltip System ── */
(function () {
  var dock = document.getElementById('glassDock');
  var tooltip = document.getElementById('dockTooltip');
  var tooltipText = document.getElementById('dockTooltipText');
  if (!dock || !tooltip || !tooltipText) return;

  var items = dock.querySelectorAll('.glass-dock__item');
  var lastIndex = null;
  var hideTimeout = null;

  items.forEach(function (item, index) {
    item.addEventListener('mouseenter', function () {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
        hideTimeout = null;
      }

      var title = item.getAttribute('data-title');
      if (!title) return;

      var direction = 0;
      if (lastIndex !== null && lastIndex !== index) {
        direction = index > lastIndex ? 1 : -1;
      }

      // Set text first so tooltip dynamically sizes itself
      tooltipText.textContent = title;

      // Animate text transition if direction changed
      if (direction !== 0) {
        tooltipText.className = 'glass-dock__tooltip-text ' + (direction > 0 ? 'glass-dock__tooltip-text--slide-in-right' : 'glass-dock__tooltip-text--slide-in-left');
        void tooltipText.offsetWidth; // Force reflow
        tooltipText.className = 'glass-dock__tooltip-text glass-dock__tooltip-text--active';
      } else {
        tooltipText.className = 'glass-dock__tooltip-text glass-dock__tooltip-text--active';
      }

      // Compute exact position relative to dock
      var dockRect = dock.getBoundingClientRect();
      var itemRect = item.getBoundingClientRect();
      var tooltipWidth = tooltip.offsetWidth || 84;

      var x = (itemRect.left - dockRect.left) + (itemRect.width / 2) - (tooltipWidth / 2);

      tooltip.style.transform = 'translate3d(' + Math.round(x) + 'px, 0, 0) scale(1)';
      tooltip.classList.add('glass-dock__tooltip--visible');

      lastIndex = index;
    });
  });

  dock.addEventListener('mouseleave', function () {
    hideTimeout = setTimeout(function () {
      tooltip.classList.remove('glass-dock__tooltip--visible');
      tooltip.style.transform = tooltip.style.transform.replace(/scale\(1\)/, 'scale(0.92)');
      lastIndex = null;
    }, 100);
  });
})();

/* ── Smart Auto-Hiding Navigation ──────────────────── */
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;

  var lastY = window.pageYOffset || 0;
  var ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        nav.classList.toggle('nav--stuck', y > 40);

        if (y > 180 && y > lastY + 6) {
          nav.classList.add('nav--hide');
        } else if (y < lastY - 6 || y <= 50) {
          nav.classList.remove('nav--hide');
        }

        lastY = y;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ── Active Nav Links & Progress Rail Tracker ──────── */
(function () {
  var sections = document.querySelectorAll('section[id], header[id]');
  var navLinks = document.querySelectorAll('.nav__link, .glass-dock__item');
  var rail = document.getElementById('rail');
  var railDots = rail ? rail.querySelectorAll('.rail__dot') : [];

  if (!sections.length) return;

  var sectionBounds = [];
  function measureSections() {
    sectionBounds = Array.prototype.map.call(sections, function (sec) {
      return {
        id: sec.getAttribute('id'),
        top: sec.offsetTop,
        height: sec.offsetHeight
      };
    });
  }
  measureSections();
  window.addEventListener('resize', measureSections, { passive: true });
  window.addEventListener('load', measureSections, { passive: true });

  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      scrollTicking = false;
      var scrollPos = window.pageYOffset + 180;
      var currentId = '';

      for (var i = 0; i < sectionBounds.length; i++) {
        var s = sectionBounds[i];
        if (scrollPos >= s.top && scrollPos < s.top + s.height) {
          currentId = s.id;
          break;
        }
      }

      if (!currentId && window.pageYOffset < 300) {
        currentId = 'hero';
      }

      if (currentId) {
        navLinks.forEach(function (link) {
          var href = link.getAttribute('href');
          var isActive = href === '#' + currentId;
          link.classList.toggle('nav__link--active', isActive);
          link.classList.toggle('glass-dock__item--active', isActive);
        });

        if (railDots.length) {
          railDots.forEach(function (dot) {
            dot.classList.toggle('on', dot.getAttribute('data-target') === currentId);
          });
        }
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Rail dots smooth scroll click */
  if (railDots.length) {
    railDots.forEach(function (dot) {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = dot.getAttribute('data-target');
        var targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
})();

/* ── Scroll Reveal & Masked Line Typography ────────── */
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealTargets = document.querySelectorAll('[data-rv], .mask-line, .reveal');

  if (!revealTargets.length) return;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add('rv-in', 'reveal--visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('rv-in', 'reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealTargets.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ── Scroll Motion Engine ───────────────────────────
   One rAF loop, started by scroll/resize and stopped when everything
   has settled. Drives: progress bar, hero parallax, section-head rules,
   stacked Projects/Skills cards, and scrubbed (reversible) reveals.
   Only transform / opacity / CSS variables are written per frame. */
(function () {
  var root = document.documentElement;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var smooth = function (t) { return t * t * (3 - 2 * t); };

    /* Smoothed value: t = target, v = eased current value */
    function Sm(v) { this.v = v; this.t = v; }
    Sm.prototype.step = function (k) {
      this.v += (this.t - this.v) * k;
      if (Math.abs(this.t - this.v) < 0.0006) this.v = this.t;
      return this.v !== this.t;
    };

    var vh = window.innerHeight;
    var vw = window.innerWidth;
    var sy = window.pageYOffset;
    var compact = vw < 700;

    var bar = document.getElementById('scrollProgress');
    var hero = document.getElementById('hero');
    var heroContent = hero && hero.querySelector('.hero__content');
    var heroHeadline = hero && hero.querySelector('.hero__headline');
    var heroPortrait = hero && hero.querySelector('.hero__portrait');
    var heroCue = hero && hero.querySelector('.hero__cue');
    var heroH = hero ? hero.offsetHeight : 1;
    var heroS = new Sm(0);

    var heads = Array.prototype.map.call(document.querySelectorAll('.section__head'), function (el) {
      return { el: el, d: new Sm(0), last: -1 };
    });

    var stacks = ['projectsStack', 'skillsStack'].map(function (id) {
      var box = document.getElementById(id);
      if (!box) return [];
      return Array.prototype.map.call(box.querySelectorAll('[data-stack]'), function (el) {
        return { el: el, e: new Sm(0), r: new Sm(0), seen: false, top: 0 };
      });
    });

    var scrubs = Array.prototype.map.call(document.querySelectorAll('[data-scrub]'), function (el) {
      return {
        el: el,
        type: el.getAttribute('data-scrub') || 'rise',
        stagger: parseFloat(el.getAttribute('data-stagger')) || 0,
        e: new Sm(0),
        top: 0,
        done: false
      };
    });

    /* Layout positions of animated elements, measured with our own
       transforms removed so the animation can't feed back into itself. */
    function measure() {
      vh = window.innerHeight;
      vw = window.innerWidth;
      compact = vw < 700;
      if (hero) heroH = Math.max(1, hero.offsetHeight);

      heads.forEach(function (h) {
        h.baseTop = h.el.getBoundingClientRect().top + window.pageYOffset;
      });

      stacks.forEach(function (list) {
        list.forEach(function (it) {
          var t = it.el.style.transform;
          it.el.style.transform = 'none';
          it.baseTop = it.el.getBoundingClientRect().top + window.pageYOffset;
          it.el.style.transform = t;
        });
      });

      var saved = scrubs.map(function (s) {
        var t = s.el.style.transform;
        s.el.style.transform = 'none';
        return t;
      });
      scrubs.forEach(function (s) {
        s.top = s.el.getBoundingClientRect().top + window.pageYOffset;
      });
      scrubs.forEach(function (s, i) {
        s.el.style.transform = saved[i];
      });
    }

    function scrubTransform(type, k) {
      var m = compact ? 0.6 : 1;
      switch (type) {
        case 'tilt':
          return 'translate3d(0,' + (k * 60 * m).toFixed(2) + 'px,0) rotateX(' + (k * 14).toFixed(2) + 'deg)';
        case 'left':
          return 'translate3d(' + (k * -70 * m).toFixed(2) + 'px,0,0)';
        case 'right':
          return 'translate3d(' + (k * 70 * m).toFixed(2) + 'px,0,0)';
        case 'scale':
          return 'translate3d(0,' + (k * 36 * m).toFixed(2) + 'px,0) scale(' + (1 - k * 0.08).toFixed(4) + ')';
        default:
          return 'translate3d(0,' + (k * 56 * m).toFixed(2) + 'px,0)';
      }
    }

    var running = false;
    var last = 0;
    var snap = true;

    function tick(now) {
      var dt = Math.min(Math.max((now - last) / 1000, 0.001), 0.05);
      last = now;
      var k = snap ? 1 : 1 - Math.exp(-dt * 11);
      sy = window.pageYOffset;
      var moving = false;

      /* ── Phase 1: Pure mathematical targets (Zero DOM layout reads!) ── */
      var maxScroll = root.scrollHeight - vh;

      /* ── Targets ── */
      heroS.t = clamp(sy / heroH, 0, 1);

      heads.forEach(function (h) {
        var headTop = (h.baseTop || 0) - sy;
        h.d.t = clamp((vh * 0.9 - headTop) / (vh * 0.3), 0, 1);
      });

      stacks.forEach(function (list) {
        list.forEach(function (it, i) {
          var currentTop = (it.baseTop || 0) - sy;
          it.top = currentTop;
          it.e.t = clamp((vh * 0.99 - currentTop) / (vh * 0.4), 0, 1);
          if (i < list.length - 1) {
            var nextTop = (list[i + 1].baseTop || 0) - sy;
            var diff = nextTop - currentTop;
            it.r.t = diff <= vh ? clamp(1 - diff / vh, 0, 1) : 0;
          } else {
            it.r.t = 0;
          }
        });
      });

      scrubs.forEach(function (s) {
        s.e.t = clamp((vh * 0.92 - (s.top - sy)) / (vh * 0.4) - s.stagger * 0.18, 0, 1);
        /* At the very bottom nothing can scroll further, so let it finish */
        if (maxScroll > 0 && sy >= maxScroll - 4) s.e.t = 1;
      });

      /* ── Phase 2: ease + writes ── */
      if (bar) {
        bar.style.transform = 'scaleX(' + (maxScroll > 0 ? clamp(sy / maxScroll, 0, 1) : 0).toFixed(4) + ')';
      }

      if (heroS.step(k)) moving = true;
      if (hero) {
        var hp = heroS.v;
        if (heroContent) {
          heroContent.style.opacity = '1';
        }
        if (heroHeadline) {
          heroHeadline.style.transform = 'translate3d(0,' + (-hp * 36).toFixed(2) + 'px,0)';
        }
        if (heroPortrait) {
          heroPortrait.style.transform =
            'translate3d(0,' + (hp * 54).toFixed(2) + 'px,0) scale(' + (1 - hp * 0.14).toFixed(4) + ') rotate(' + (-hp * 4).toFixed(2) + 'deg)';
          heroPortrait.style.opacity = (1 - hp * 0.55).toFixed(3);
        }
        if (heroCue) {
          heroCue.style.opacity = clamp(1 - hp * 8, 0, 1).toFixed(3);
        }
      }

      heads.forEach(function (h) {
        if (h.d.step(k)) moving = true;
        if (Math.abs(h.d.v - h.last) > 0.002 || (h.d.v === h.d.t && h.d.v !== h.last)) {
          h.el.style.setProperty('--draw', h.d.v.toFixed(3));
          h.last = h.d.v;
        }
      });

      stacks.forEach(function (list) {
        list.forEach(function (it) {
          if (it.e.step(k)) moving = true;
          if (it.r.step(k)) moving = true;
          var ee = smooth(it.e.v);
          var rr = smooth(it.r.v);
          var ty = (1 - ee) * (compact ? 24 : 40) - rr * 22;
          var sc = (0.96 + 0.04 * ee) * (1 - 0.055 * rr);
          it.el.style.transform = 'translate3d(0,' + ty.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
          it.el.style.opacity = clamp(ee * 1.4, 0, 1).toFixed(3);
          it.el.style.setProperty('--dim', rr.toFixed(3));

          if (!it.seen && ee > 0.85 && it.top < vh * 0.7) {
            it.seen = true;
            it.el.classList.add('is-seen');
            if (it.el.classList.contains('skills__group')) it.el.classList.add('is-peek');
          }
        });
      });

      scrubs.forEach(function (s) {
        if (s.e.step(k)) moving = true;
        var ee = smooth(s.e.v);
        var el = s.el;
        if (ee >= 0.999) {
          if (!s.done) {
            s.done = true;
            el.style.transform = '';
            el.style.opacity = '';
            el.style.transition = '';
            el.classList.add('is-done');
          }
        } else {
          if (s.done) {
            s.done = false;
            el.classList.remove('is-done');
          }
          el.style.transition = 'none';
          el.style.opacity = ee.toFixed(3);
          el.style.transform = scrubTransform(s.type, 1 - ee);
        }
      });

      snap = false;
      if (moving) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    }

    function kick() {
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(tick);
    }

    function remeasure() {
      measure();
      snap = true;
      kick();
    }

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', remeasure);
    window.addEventListener('load', remeasure);

    measure();
    kick();
  } catch (err) {
    /* Never leave content hidden if the engine fails */
    root.classList.remove('js');
    if (window.console) console.warn('Scroll engine disabled', err);
  }
})();

/* ── Creepy Eyes Button (Peeking & Pupil Tracking) ──── */
(function () {
  var buttons = document.querySelectorAll('.creepy-btn');
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    var eyes = btn.querySelector('.creepy-btn__eyes');
    var pupils = btn.querySelectorAll('.creepy-btn__pupil');
    if (!eyes || !pupils.length) return;

    function updateEyes(clientX, clientY) {
      var rect = eyes.getBoundingClientRect();
      var centerX = rect.left + rect.width / 2;
      var centerY = rect.top + rect.height / 2;

      var dx = clientX - centerX;
      var dy = clientY - centerY;
      var angle = Math.atan2(-dy, dx) + Math.PI / 2;

      var visionRangeX = 180;
      var visionRangeY = 75;
      var distance = Math.hypot(dx, dy);

      var x = (Math.sin(angle) * Math.min(distance, visionRangeX)) / visionRangeX;
      var y = (Math.cos(angle) * Math.min(distance, visionRangeY)) / visionRangeY;

      var transformStr = 'translate(calc(-50% + ' + (x * 50) + '%), calc(-50% + ' + (y * 50) + '%))';
      pupils.forEach(function (pupil) {
        pupil.style.transform = transformStr;
      });
    }

    function resetEyes() {
      pupils.forEach(function (pupil) {
        pupil.style.transform = 'translate(-50%, -50%)';
      });
    }

    btn.addEventListener('mousemove', function (e) {
      updateEyes(e.clientX, e.clientY);
    });

    btn.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) {
        updateEyes(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    btn.addEventListener('mouseleave', resetEyes);
    btn.addEventListener('blur', resetEyes);

    var cachedBtnRect = null;
    function updateBtnRect() {
      cachedBtnRect = btn.getBoundingClientRect();
    }
    window.addEventListener('resize', updateBtnRect, { passive: true });
    window.addEventListener('scroll', updateBtnRect, { passive: true });

    window.addEventListener('mousemove', function (e) {
      if (!cachedBtnRect) updateBtnRect();
      var d = Math.hypot(
        e.clientX - (cachedBtnRect.left + cachedBtnRect.width / 2),
        e.clientY - (cachedBtnRect.top + cachedBtnRect.height / 2)
      );
      if (d < 300) {
        updateEyes(e.clientX, e.clientY);
      }
    }, { passive: true });
  });
})();

/* ── Back-to-top visibility ────────────────────────── */
(function () {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  var visible = false;
  window.addEventListener('scroll', function () {
    var show = window.scrollY > 600;
    if (show !== visible) {
      visible = show;
      btn.classList.toggle('back-to-top--visible', show);
    }
  }, { passive: true });
})();

/* ── Social Flip Button Mobile Touch Support ───────── */
(function () {
  var flip = document.getElementById('social-flip');
  if (!flip) return;

  flip.addEventListener('touchstart', function (e) {
    if (!e.target.closest('.social-flip__node')) {
      flip.classList.toggle('is-flipped');
    }
  }, { passive: true });

  document.addEventListener('touchstart', function (e) {
    if (!flip.contains(e.target)) {
      flip.classList.remove('is-flipped');
    }
  }, { passive: true });
})();

/* ── ShareSheet Dialog Controller ──────────────────── */
(function () {
  var root = document.getElementById('shareSheetRoot');
  var backdrop = document.getElementById('shareSheetBackdrop');
  var dialog = document.getElementById('shareSheetDialog');
  var closeBtn = document.getElementById('shareSheetClose');
  var backBtn = document.getElementById('shareSheetBack');
  var titleEl = document.getElementById('shareSheetTitle');
  var subtitleEl = document.getElementById('shareSheetSubtitle');
  var feedbackEl = document.getElementById('shareSheetFeedback');
  var doneBtn = document.getElementById('shareSheetDone');
  var qrContainer = document.getElementById('shareSheetQrContainer');
  var downloadQrBtn = document.getElementById('shareSheetDownloadQr');

  var viewShare = document.getElementById('kssViewShare');
  var viewCopied = document.getElementById('kssViewCopied');
  var viewMore = document.getElementById('kssViewMore');
  var viewQr = document.getElementById('kssViewQr');

  var triggers = document.querySelectorAll('#shareSheetTrigger, #footerShareBtn');

  if (!root || !dialog) return;

  var currentQrSvg = '';
  var returnFocusEl = null;
  var bodyScrollLocks = 0;
  var previousBodyOverflow = '';

  function lockScroll() {
    if (bodyScrollLocks === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    bodyScrollLocks++;
  }

  function unlockScroll() {
    bodyScrollLocks = Math.max(0, bodyScrollLocks - 1);
    if (bodyScrollLocks === 0) {
      document.body.style.overflow = previousBodyOverflow;
    }
  }

  function getShareUrl() {
    var u = window.location.href;
    if (!u || u.startsWith('file:') || u.includes('localhost') || u.includes('127.0.0.1')) {
      return 'https://hitenborkar1406-ops.github.io/Portfolio/';
    }
    return u;
  }

  function getShareTitle() {
    return document.title || 'Hiten Borkar — Portfolio';
  }

  function setView(viewName) {
    if (feedbackEl) {
      feedbackEl.textContent = '';
      feedbackEl.style.display = 'none';
    }

    viewShare.style.display = viewName === 'share' ? 'block' : 'none';
    viewCopied.style.display = viewName === 'copied' ? 'block' : 'none';
    viewMore.style.display = viewName === 'more' ? 'block' : 'none';
    viewQr.style.display = viewName === 'qr' ? 'block' : 'none';

    if (viewName === 'share') {
      backBtn.style.display = 'none';
      titleEl.textContent = 'Share';
      subtitleEl.textContent = 'Choose where to share';
    } else if (viewName === 'copied') {
      backBtn.style.display = 'none';
      titleEl.textContent = 'Link copied!';
      subtitleEl.textContent = 'You can now paste it anywhere';
    } else if (viewName === 'more') {
      backBtn.style.display = 'inline-flex';
      titleEl.textContent = 'More Options';
      subtitleEl.textContent = 'Additional ways to share';
    } else if (viewName === 'qr') {
      backBtn.style.display = 'inline-flex';
      titleEl.textContent = 'Share via QR';
      subtitleEl.textContent = 'Scan the QR code to open the link';
      generateQr();
    }
  }

  function showFeedback(msg) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.style.display = 'block';
  }

  function openSheet(triggerEl) {
    returnFocusEl = triggerEl || document.activeElement;
    lockScroll();
    setView('share');
    root.style.display = 'flex';
    void root.offsetHeight;
    root.classList.add('is-open');

    var focusable = dialog.querySelector('button:not(:disabled)');
    if (focusable) focusable.focus();
  }

  function closeSheet() {
    root.classList.remove('is-open');
    unlockScroll();
    setTimeout(function () {
      root.style.display = 'none';
      if (returnFocusEl && typeof returnFocusEl.focus === 'function') {
        returnFocusEl.focus();
      }
    }, 250);
  }

  triggers.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openSheet(btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeSheet);
  if (doneBtn) doneBtn.addEventListener('click', closeSheet);
  if (backdrop) backdrop.addEventListener('click', closeSheet);
  if (backBtn) backBtn.addEventListener('click', function () { setView('share'); });

  /* Escape key and tab trapping */
  document.addEventListener('keydown', function (e) {
    if (!root.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeSheet();
      return;
    }

    if (e.key === 'Tab') {
      var nodes = Array.from(dialog.querySelectorAll('button:not(:disabled), a[href]')).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* Copy Link Function */
  function copyLink() {
    var url = getShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        setView('copied');
      }).catch(function () {
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      var ok = document.execCommand('copy');
      if (ok) {
        setView('copied');
      } else {
        showFeedback('Could not copy link automatically.');
      }
    } catch (err) {
      showFeedback('Could not copy link automatically.');
    } finally {
      document.body.removeChild(ta);
    }
  }

  /* Channel Click Actions */
  var channelButtons = dialog.querySelectorAll('.kss-dest');
  channelButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var channel = btn.getAttribute('data-channel');
      var url = getShareUrl();
      var title = getShareTitle();
      var encUrl = encodeURIComponent(url);
      var encText = encodeURIComponent(title);

      if (channel === 'link') {
        copyLink();
      } else if (channel === 'whatsapp') {
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(title + ' ' + url), '_blank', 'noopener,noreferrer');
      } else if (channel === 'telegram') {
        window.open('https://t.me/share/url?url=' + encUrl + '&text=' + encText, '_blank', 'noopener,noreferrer');
      } else if (channel === 'x') {
        window.open('https://twitter.com/intent/tweet?url=' + encUrl + '&text=' + encText, '_blank', 'noopener,noreferrer');
      } else if (channel === 'instagram') {
        if (navigator.share) {
          navigator.share({ title: title, url: url }).catch(function () {});
        } else {
          copyLink();
          showFeedback('Link copied! Paste it in Instagram.');
        }
      } else if (channel === 'more') {
        setView('more');
      }
    });
  });

  /* More List Actions */
  var moreButtons = dialog.querySelectorAll('.kss-list button');
  moreButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var act = btn.getAttribute('data-action');
      var url = getShareUrl();
      var title = getShareTitle();

      if (act === 'mail') {
        window.location.assign('mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(title + '\n' + url));
      } else if (act === 'sms') {
        window.location.assign('sms:?body=' + encodeURIComponent(title + ' ' + url));
      } else if (act === 'browser') {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else if (act === 'qr') {
        setView('qr');
      }
    });
  });

  /* Generate SVG QR Code using qrcode-generator */
  function generateQr() {
    if (!qrContainer) return;
    try {
      if (typeof window.qrcode !== 'function') {
        qrContainer.innerHTML = '<p style="padding:12px;font-size:12px;color:#DDE3E8;">QR generator loading...</p>';
        return;
      }
      var url = getShareUrl();
      var qr = window.qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      var cells = qr.getModuleCount();
      var margin = 4;
      var n = cells + margin * 2;
      var rects = '';
      for (var y = 0; y < cells; y++) {
        for (var x = 0; x < cells; x++) {
          if (qr.isDark(y, x)) {
            rects += '<rect x="' + (x + margin) + '" y="' + (y + margin) + '" width="1" height="1"/>';
          }
        }
      }
      currentQrSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + (n * 10) + '" height="' + (n * 10) + '" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + n + 'v' + n + 'H0z"/><g fill="#090A0F">' + rects + '</g></svg>';
      qrContainer.innerHTML = currentQrSvg;
    } catch (e) {
      qrContainer.innerHTML = '<p style="padding:12px;font-size:12px;color:#F8FAFC;">Could not generate QR code.</p>';
    }
  }

  /* Download QR SVG */
  if (downloadQrBtn) {
    downloadQrBtn.addEventListener('click', function () {
      if (!currentQrSvg) return;
      var blob = new Blob([currentQrSvg], { type: 'image/svg+xml;charset=utf-8' });
      var href = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = href;
      a.download = 'portfolio-qr.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(href);
      }, 1000);
    });
  }
})();

/* Award photos use ordinary image links when a modal is unavailable. */
(function () {
  var section = document.getElementById('achievements');
  var preview = document.getElementById('award-preview');
  if (!section || !preview || typeof preview.showModal !== 'function') return;

  var image = document.getElementById('award-preview-image');
  var caption = document.getElementById('award-preview-caption');
  section.querySelectorAll('.award__photo').forEach(function (link) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      caption.textContent = link.querySelector('span').firstChild.textContent.trim();
      preview.showModal();
    });
  });
  preview.addEventListener('click', function (event) {
    if (event.target !== preview) return;
    var rect = preview.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) preview.close();
  });
})();

/* ── Offline Connection Detector ─────────────────── */
(function () {
  var overlay = document.getElementById('offlineOverlay');
  var statusText = document.getElementById('offlineStatusText');
  if (!overlay) return;

  function setOffline() {
    overlay.classList.add('offline-overlay--active');
    overlay.setAttribute('aria-hidden', 'false');
    if (statusText) statusText.textContent = 'Attempting to reconnect...';
  }

  function setOnline() {
    if (statusText) statusText.textContent = 'Connection restored!';
    setTimeout(function () {
      overlay.classList.remove('offline-overlay--active');
      overlay.setAttribute('aria-hidden', 'true');
    }, 700);
  }

  window.addEventListener('offline', setOffline);
  window.addEventListener('online', setOnline);

  if (typeof navigator.onLine === 'boolean' && !navigator.onLine) {
    setOffline();
  }
})();

/* ── Cyber Portrait 3D Tilt ──────────────────────────────────────────────── */
(function () {
  var card = document.getElementById('cyberPortraitCard');
  if (!card) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var rafId = null;
  var currentX = 0, currentY = 0;
  var targetX = 0, targetY = 0;

  function update() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    card.style.transform = 'perspective(1000px) rotateX(' + (-currentY).toFixed(2) + 'deg) rotateY(' + currentX.toFixed(2) + 'deg) translateZ(6px)';
    if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
      rafId = requestAnimationFrame(update);
    } else {
      rafId = null;
    }
  }

  function onMouseMove(e) {
    var rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = x * 14;
    targetY = y * 14;
    if (!rafId) rafId = requestAnimationFrame(update);
  }

  function onMouseLeave() {
    targetX = 0;
    targetY = 0;
    if (!rafId) rafId = requestAnimationFrame(update);
  }

  card.addEventListener('mousemove', onMouseMove);
  card.addEventListener('mouseleave', onMouseLeave);
})();

/* ── Projects Category Filter ──────────────────────────────────────────────── */
(function () {
  function initProjectFilters() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.detailed-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var filter = btn.getAttribute('data-filter') || 'all';
        cards.forEach(function (card) {
          if (filter === 'all') {
            card.style.display = 'flex';
          } else {
            var categories = (card.getAttribute('data-category') || '').split(' ');
            card.style.display = categories.indexOf(filter) !== -1 ? 'flex' : 'none';
          }
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectFilters);
  } else {
    initProjectFilters();
  }
})();

/* ── Swinging Lanyard Badge (Hero) — Hallmark compliant ─────────────────────── */
(function () {
  var canvas = document.getElementById('badgeCanvas');
  if (!canvas) return;

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var dpr = Math.min(window.devicePixelRatio || 1, 1.3);

  // ─── Constants ───
  var N = 10;
  var SUB = 1 / 200;
  var SLOT_Y = 27;
  var MAX_SLOT_BEND = (32 * Math.PI) / 180;
  var MIN_CRIMP_ANGLE = (105 * Math.PI) / 180;

  // ─── Read tokens from CSS ───
  function getToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  var tokens = {
    strapColor: getToken('--brand-marigold') || '#EAAA00',
    cardColor: getToken('--color-ink-deep') || '#090A0F',
    strapColorMuted: getToken('--color-ink-2') || '#94A3B8',
    clipColor: getToken('--color-ink-2') || '#94A3B8',
    holderColor: getToken('--color-paper') || '#F8FAFC',
    borderColor: getToken('--color-rule-strong') || '#CBD5E1',
    shadowColor: getToken('--color-ink') || '#000000',
    accent: getToken('--color-accent') || '#EAAA00',
    accentWarm: getToken('--color-accent-warm') || '#FB8500',
    paper: getToken('--color-paper') || '#F8FAFC',
    ink: getToken('--color-ink') || '#0F172A',
    inkDeep: getToken('--color-ink-deep') || '#020617',
  };

  // ─── Default Props — tuned for hero: card aligns with headline ───
  var props = {
    background: 'transparent',
    strapColor: tokens.strapColor,
    cardColor: tokens.cardColor,
    image: { src: 'assets/avatar.jpg?v=20261203', alt: 'Hiten Borkar' },
    imageOffsetY: 0,
    size: 270,
    ropeLength: 26,
    gravity: 40,
    damping: 55,
    speed: 45,
    advanced: {
      hover: 80,
      grain: 0,
      vignette: 0,
      stretch: 30,
      dragStiffness: 60,
      ropeWeight: 20,
      iterations: 8,
      anchorY: 0,
      strapSpread: 85,
      strapWidth: 12,
      strapSheen: 25,
      clipLength: 68,
      clipColor: tokens.clipColor,
      holderWidth: 60,
      holderColor: tokens.holderColor,
      holderOpacity: 94,
      holderRadius: 9,
      borderColor: tokens.borderColor,
      insertTop: 64,
      insertMargin: 14,
      holeSize: 21,
      gloss: 35,
      shadowColor: tokens.shadowColor,
      shadowOpacity: 45,
      shadowBlur: 20,
      shadowX: 15,
      shadowY: 20,
    }
  };

  // ─── Update tokens on theme change ───
  function refreshTokens() {
    tokens.strapColor = getToken('--brand-marigold') || '#EAAA00';
    tokens.cardColor = getToken('--color-ink-deep') || '#090A0F';
    tokens.strapColorMuted = getToken('--color-ink-2') || '#94A3B8';
    tokens.clipColor = getToken('--color-ink-2') || '#94A3B8';
    tokens.holderColor = getToken('--color-paper') || '#F8FAFC';
    tokens.borderColor = getToken('--color-rule-strong') || '#CBD5E1';
    tokens.shadowColor = getToken('--color-ink') || '#000000';
    tokens.accent = getToken('--color-accent') || '#EAAA00';
    tokens.accentWarm = getToken('--color-accent-warm') || '#FB8500';
    tokens.paper = getToken('--color-paper') || '#F8FAFC';
    tokens.ink = getToken('--color-ink') || '#0F172A';
    tokens.inkDeep = getToken('--color-ink-deep') || '#020617';

    props.strapColor = tokens.strapColor;
    props.cardColor = tokens.cardColor;
    props.advanced.clipColor = tokens.clipColor;
    props.advanced.holderColor = tokens.holderColor;
    props.advanced.borderColor = tokens.borderColor;
    props.advanced.shadowColor = tokens.shadowColor;
  }

  if (!prefersReduced) {
    var themeObserver = new MutationObserver(function() { refreshTokens(); startLoop(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // ─── Helpers ───
  function parseColor(c) {
    if (!c || typeof c !== 'string') return [0, 0, 0, 1];
    var s = c.trim();
    if (s[0] === '#') {
      var h = s.slice(1);
      if (h.length === 3 || h.length === 4) h = h.split('').map(function(x){return x+x;}).join('');
      var n = parseInt(h.slice(0, 6), 16);
      var a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
    }
    var m = s.match(/rgba?\(([^)]+)\)/);
    if (m) {
      var p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
      return [p[0] || 0, p[1] || 0, p[2] || 0, p[3] ?? 1];
    }
    return [0, 0, 0, 1];
  }

  function rgba(c, a) {
    var _parseColor = parseColor(c), r = _parseColor[0], g = _parseColor[1], b = _parseColor[2], al = _parseColor[3];
    return 'rgba(' + (r|0) + ',' + (g|0) + ',' + (b|0) + ',' + (al * (a || 1)) + ')';
  }

  function mix(c1, c2, t) {
    var a = parseColor(c1), b = parseColor(c2);
    var k = Math.max(0, Math.min(1, t));
    return 'rgba(' +
      ((a[0] + (b[0] - a[0]) * k) | 0) + ',' +
      ((a[1] + (b[1] - a[1]) * k) | 0) + ',' +
      ((a[2] + (b[2] - a[2]) * k) | 0) + ',' +
      (a[3] + (b[3] - a[3]) * k) + ')';
  }

  function imageSrc(v) {
    if (!v) return undefined;
    if (typeof v === 'string') return v;
    if (typeof v.src === 'string' && v.src) return v.src;
    return undefined;
  }

  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function rr(ctx, x, y, w, h, r) {
    var k = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + k, y);
    ctx.arcTo(x + w, y, x + w, y + h, k);
    ctx.arcTo(x + w, y + h, x, y + h, k);
    ctx.arcTo(x, y + h, x, y, k);
    ctx.arcTo(x, y, x + w, y, k);
    ctx.closePath();
  }

  // ─── Image Cache ───
  var IMAGE_CACHE = new Map();
  function getImage(src) {
    if (!src) return null;
    var img = IMAGE_CACHE.get(src);
    if (!img) {
      img = new Image();
      img.decoding = 'async';
      img.src = src;
      IMAGE_CACHE.set(src, img);
    }
    return (img.complete && img.naturalWidth > 0) ? img : null;
  }

  // ─── Noise/Grain ───
  var noise = document.createElement('canvas');
  noise.width = 128; noise.height = 128;
  var nctx = noise.getContext('2d');
  if (nctx) {
    var id = nctx.createImageData(128, 128);
    for (var i = 0; i < id.data.length; i += 4) {
      var v = Math.random() < 0.5 ? 0 : 255;
      id.data[i] = v; id.data[i+1] = v; id.data[i+2] = v; id.data[i+3] = Math.random() * 120;
    }
    nctx.putImageData(id, 0, 0);
  }
  var grainPattern = null;

  // ─── State ───
  var W = 0, H = 0;
  var raf = 0, last = -1, acc = 0, ready = false, visible = true, restFrames = 0;
  var vx0 = 0, vy0 = 0, vx1 = 0, vy1 = 0;

  var iJ = N;
  var iRA = N + 1;
  var iP = 2 * N + 1;
  var iB = 2 * N + 2;

  var pts = [];
  for (var i = 0; i <= iB; i++) pts.push({ x: 0, y: 0, px: 0, py: 0, im: 1 });

  var leftIdx = [], rightIdx = [];
  for (var k = 0; k < N; k++) leftIdx.push(k);
  leftIdx.push(iJ);
  for (var k = 0; k < N; k++) rightIdx.push(iRA + k);
  rightIdx.push(iJ);

  var ptrX = 0, ptrY = 0, over = 0, overTarget = 0;
  var userDrag = null;

  // ─── Geometry ───
  function advOf(v) {
    var base = {
      hover: 100, grain: 0, vignette: 0, stretch: 50, dragStiffness: 50,
      ropeWeight: 30, iterations: 12, anchorY: 0, strapSpread: 95,
      strapWidth: 14, strapSheen: 30, clipLength: 68, clipColor: tokens.clipColor,
      holderWidth: 62, holderColor: tokens.holderColor, holderOpacity: 94,
      holderRadius: 9, borderColor: tokens.borderColor, insertTop: 64,
      insertMargin: 14, holeSize: 21, gloss: 35,
      shadowColor: tokens.shadowColor, shadowOpacity: 45, shadowBlur: 20,
      shadowX: 15, shadowY: 20
    };
    return Object.assign({}, base, v.advanced || {});
  }

  function geom(v, adv) {
    var sz = Math.max(50, v.size);
    var s = sz / 400;
    var cx = W / 2;
    var ay = (adv.anchorY / 100) * H;
    var jy = (v.ropeLength / 100) * H;
    var spread = adv.strapSpread * s;
    var clipLen = adv.clipLength * s;
    var slotY = SLOT_Y * s;
    var hH = sz;
    var hW = (sz * adv.holderWidth) / 100;
    var stick = hH - slotY;
    var segL = Math.hypot(spread, jy - ay) / N;
    var minJB = Math.sqrt(clipLen * clipLen + stick * stick + 2 * clipLen * stick * Math.cos(MAX_SLOT_BEND));
    var minSP = Math.sqrt(segL * segL + clipLen * clipLen - 2 * segL * clipLen * Math.cos(MIN_CRIMP_ANGLE));
    return { s: s, cx: cx, ay: ay, jy: jy, spread: spread, clipLen: clipLen, slotY: slotY, hH: hH, hW: hW, stick: stick, segL: segL, minJB: minJB, minSP: minSP };
  }

  function place(G) {
    for (var k = 0; k <= N; k++) {
      var t = k / N;
      var l = pts[leftIdx[k]];
      l.x = G.cx - G.spread * (1 - t);
      l.y = G.ay + (G.jy - G.ay) * t;
      var r = pts[rightIdx[k]];
      r.x = G.cx + G.spread * (1 - t);
      r.y = G.ay + (G.jy - G.ay) * t;
    }
    pts[iP].x = G.cx; pts[iP].y = G.jy + G.clipLen;
    pts[iB].x = G.cx; pts[iB].y = G.jy + G.clipLen + G.stick;
    for (var i = 0; i < pts.length; i++) { pts[i].px = pts[i].x; pts[i].py = pts[i].y; }
  }

  function grabPoint(t, lx) {
    var P = pts[iP], B = pts[iB];
    var len = Math.hypot(B.x - P.x, B.y - P.y) || 1;
    var ux = (B.x - P.x) / len, uy = (B.y - P.y) / len;
    return { x: P.x + ux * t * len + uy * lx, y: P.y + uy * t * len - ux * lx };
  }

  function satisfy(a, b, rest) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var d = Math.hypot(dx, dy) || 1e-6;
    var w = a.im + b.im; if (!w) return;
    var diff = (d - rest) / (d * w);
    a.x += dx * diff * a.im; a.y += dy * diff * a.im;
    b.x -= dx * diff * b.im; b.y -= dy * diff * b.im;
  }

  function apart(a, b, minD) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var d = Math.hypot(dx, dy) || 1e-6;
    if (d >= minD) return;
    var w = a.im + b.im; if (!w) return;
    var diff = (d - minD) / (d * w);
    a.x += dx * diff * a.im; a.y += dy * diff * a.im;
    b.x -= dx * diff * b.im; b.y -= dy * diff * b.im;
  }

  function soft(a, b, rest, k) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var d = Math.hypot(dx, dy) || 1e-6;
    var w = a.im + b.im; if (!w) return;
    var diff = ((d - rest) / (d * w)) * k;
    a.x += dx * diff * a.im; a.y += dy * diff * a.im;
    b.x -= dx * diff * b.im; b.y -= dy * diff * b.im;
  }

  function tether(A, p, maxD) {
    var dx = p.x - A.x, dy = p.y - A.y;
    var d = Math.hypot(dx, dy);
    if (d > maxD && d > 0) { p.x = A.x + (dx / d) * maxD; p.y = A.y + (dy / d) * maxD; }
  }

  function keepIn(G) {
    var P = pts[iP], B = pts[iB];
    var pad = G.s + 1, hw = G.hW / 2;
    var xOk = vx1 - vx0 > G.hW + 2 * pad;
    var yOk = vy1 - vy0 > G.hH + 2 * pad;
    if (!xOk && !yOk) return;
    for (var tIdx = 0; tIdx < 2; tIdx++) {
      var t = tIdx === 0 ? -G.slotY / G.stick : 1;
      for (var side = -1; side <= 1; side += 2) {
        var len = Math.hypot(B.x - P.x, B.y - P.y) || 1;
        var ux = (B.x - P.x) / len, uy = (B.y - P.y) / len;
        var cx = P.x + ux * t * len + uy * side * hw;
        var cy = P.y + uy * t * len - ux * side * hw;
        var dx = 0, dy = 0;
        if (xOk) dx = Math.max(0, vx0 + pad - cx) + Math.min(0, vx1 - pad - cx);
        if (yOk && tIdx === 0) {
          // Keep top of card from rising past ceiling
          dy = Math.max(0, vy0 + pad - cy);
        }
        if (!dx && !dy) continue;
        var den = (1 - t) * (1 - t) + t * t;
        P.x += (dx * (1 - t)) / den; P.y += (dy * (1 - t)) / den;
        B.x += (dx * t) / den; B.y += (dy * t) / den;
      }
    }
  }

  function step(h, v, adv, G, hoverAmt, settling) {
    var ropeIm = 1 / Math.max(0.02, (adv.ropeWeight / 100) * 0.5);
    for (var i = 0; i < pts.length; i++) pts[i].im = ropeIm;
    pts[iP].im = 1; pts[iB].im = 1;
    var LA = pts[0], RA = pts[iRA];
    LA.im = 0; RA.im = 0;
    LA.x = LA.px = G.cx - G.spread; LA.y = LA.py = G.ay;
    RA.x = RA.px = G.cx + G.spread; RA.y = RA.py = G.ay;

    var g = 15 * H * (Math.max(0, v.gravity) / 50);
    var c = settling ? 12 : 2 * (Math.max(0, v.damping) / 50);
    var keep = Math.exp(-c * h);
    var maxStep = H * 0.04;

    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; if (p.im === 0) continue;
      var vx = (p.x - p.px) * keep, vy = (p.y - p.py) * keep;
      var sp = Math.hypot(vx, vy);
      if (sp > maxStep) { vx *= maxStep / sp; vy *= maxStep / sp; }
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + g * h * h;
    }

    var grab = settling ? null : userDrag;
    if (!settling && !grab && hoverAmt > 0 && over > 0.001) {
      var B = pts[iB];
      B.x += (ptrX - B.x) * 12 * hoverAmt * over * h * h;
    }
    if (grab) {
      var P = pts[iP], B = pts[iB];
      var gp = grabPoint(grab.t, grab.lx);
      var f = 1 - Math.exp(-((adv.dragStiffness / 50) * 20) * h);
      var dX = (grab.tx - gp.x) * f, dY = (grab.ty - gp.y) * f;
      var t = grab.t, den = (1 - t) * (1 - t) + t * t;
      P.x += (dX * (1 - t)) / den; P.y += (dY * (1 - t)) / den;
      B.x += (dX * t) / den; B.y += (dY * t) / den;
    }

    var iters = Math.max(1, Math.min(15, Math.round(adv.iterations)));
    var give = Math.max(0, Math.min(1, adv.stretch / 100));
    var kStep = 1 - 0.12 * give;
    var kIter = give <= 0 ? 1 : 1 - Math.pow(1 - kStep, 1 / iters);
    var reach = 1 + 0.5 * give;

    for (var it = 0; it < iters; it++) {
      for (var k = 0; k < N; k++) {
        soft(pts[leftIdx[k]], pts[leftIdx[k + 1]], G.segL, kIter);
        soft(pts[rightIdx[k]], pts[rightIdx[k + 1]], G.segL, kIter);
      }
      satisfy(pts[iJ], pts[iP], G.clipLen);
      satisfy(pts[iP], pts[iB], G.stick);
      for (var k = 1; k <= N; k++) {
        tether(LA, pts[leftIdx[k]], k * G.segL * reach);
        tether(RA, pts[rightIdx[k]], k * G.segL * reach);
      }
      satisfy(pts[leftIdx[N - 1]], pts[rightIdx[N - 1]], 0);
      apart(pts[iJ], pts[iB], G.minJB);
      apart(pts[leftIdx[N - 1]], pts[iP], G.minSP);
      apart(pts[rightIdx[N - 1]], pts[iP], G.minSP);
      satisfy(pts[iJ], pts[iP], G.clipLen);
      satisfy(pts[iP], pts[iB], G.stick);
      keepIn(G);
      if (pts[iB].y < pts[iP].y + G.stick * 0.7) {
        pts[iB].y = pts[iP].y + G.stick;
        pts[iB].x = pts[iP].x;
      }
    }
  }

  function settle() {
    var v = props, adv = advOf(v), G = geom(v, adv);
    place(G);
    for (var i = 0; i < 20; i++) step(SUB, v, adv, G, 0, true);
    for (var i = 0; i < pts.length; i++) { pts[i].px = pts[i].x; pts[i].py = pts[i].y; }
    // Start with a natural physical displacement so on page entrance the badge swings alive and comes to rest
    if (pts[iB] && pts[iP]) {
      pts[iB].x += 30;
      pts[iP].x += 15;
    }
    restFrames = 0;
  }

  function settleAsync() {
    return new Promise(function(resolve) {
      if (typeof requestIdleCallback !== 'undefined') {
        requestIdleCallback(function() { settle(); resolve(); }, { timeout: 500 });
      } else {
        setTimeout(function() { settle(); resolve(); }, 0);
      }
    });
  }

  // ─── Drawing Helpers ───
  var SHADOW_OFF = 20000;

  function withShadow(adv, s, draw) {
    ctx.save();
    ctx.shadowColor = rgba(adv.shadowColor, adv.shadowOpacity / 100);
    ctx.shadowBlur = adv.shadowBlur * s * dpr;
    ctx.shadowOffsetX = (SHADOW_OFF + adv.shadowX * s) * dpr;
    ctx.shadowOffsetY = adv.shadowY * s * dpr;
    ctx.translate(-SHADOW_OFF, 0);
    ctx.fillStyle = tokens.ink; ctx.strokeStyle = tokens.ink;
    draw();
    ctx.restore();
  }

  function polyline(list) {
    ctx.beginPath(); ctx.moveTo(list[0].x, list[0].y);
    for (var i = 1; i < list.length; i++) ctx.lineTo(list[i].x, list[i].y);
  }

  function angDiff(a, b) {
    var d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return Math.abs(d);
  }

  function smooth(e, first) {
    if (first) ctx.moveTo(e[0][0], e[0][1]); else ctx.lineTo(e[0][0], e[0][1]);
    for (var i = 1; i < e.length - 1; i++)
      ctx.quadraticCurveTo(e[i][0], e[i][1], (e[i][0] + e[i+1][0]) / 2, (e[i][1] + e[i+1][1]) / 2);
    ctx.lineTo(e[e.length-1][0], e[e.length-1][1]);
  }

  function strapEdges(list, base, width, restSeg, sMerge, sFull) {
    var n = list.length;
    var L = [], R = [], wf = [], fade = [], sUp = new Array(n);
    sUp[n-1] = 0;
    for (var i = n-2; i >= 0; i--) sUp[i] = sUp[i+1] + Math.hypot(list[i+1].x - list[i].x, list[i+1].y - list[i].y);
    for (var i = 0; i < n; i++) {
      var a = list[Math.max(0, i-1)], b = list[Math.min(n-1, i+1)];
      var tx = b.x - a.x, ty = b.y - a.y;
      var tl = Math.hypot(tx, ty) || 1;
      var ang = Math.atan2(ty, tx);
      var dev = angDiff(ang, base);
      var turn = 0.84 + 0.16 * Math.abs(Math.cos(Math.min(dev * 1.2, Math.PI / 2)));
      var ratio = tl / Math.max(1e-3, restSeg * (i === 0 || i === n-1 ? 1 : 2));
      var k = Math.max(0, Math.min(1, (sUp[i] - sMerge) / Math.max(1e-3, sFull - sMerge)));
      var fd = k * k * (3 - 2 * k);
      var f = 1 - (1 - turn * Math.max(0.72, Math.min(1, 1 - (ratio - 1) * 1.2))) * fd;
      wf.push(f); fade.push(fd);
      var nx = -ty / tl, ny = tx / tl;
      var hw = (width / 2) * f;
      L.push([list[i].x + nx * hw, list[i].y + ny * hw]);
      R.push([list[i].x - nx * hw, list[i].y - ny * hw]);
    }
    return { list: list, L: L, R: R, wf: wf, fade: fade };
  }

  function outline(st) {
    smooth(st.L, true);
    smooth(st.R.slice().reverse(), false);
    ctx.closePath();
  }

  function alongStrap(st, rgb, alpha) {
    var list = st.list, n = list.length;
    var x0 = list[0].x, y0 = list[0].y;
    var ax = list[n-1].x - x0, ay = list[n-1].y - y0;
    var aa = ax * ax + ay * ay || 1;
    var g = ctx.createLinearGradient(x0, y0, x0 + ax, y0 + ay);
    var t = 0;
    for (var i = 0; i < n; i++) {
      t = Math.max(t, Math.min(1, ((list[i].x - x0) * ax + (list[i].y - y0) * ay) / aa));
      g.addColorStop(t, 'rgba(' + rgb + ',' + Math.max(0, alpha(i)) + ')');
    }
    return g;
  }

  function drawStraps(left, right, baseL, baseR, width, color, sheen, restSeg) {
    var n = left.length, J = left[n-1], S = left[n-2];
    var stem = Math.hypot(S.x - J.x, S.y - J.y);
    var lx = left[n-3].x - S.x, ly = left[n-3].y - S.y;
    var rx = right[n-3].x - S.x, ry = right[n-3].y - S.y;
    var c = (lx * rx + ly * ry) / ((Math.hypot(lx, ly) * Math.hypot(rx, ry)) || 1);
    var half = Math.acos(Math.max(-1, Math.min(1, c))) / 2;
    var crotch = stem + Math.min(4 * width, width / 2 / Math.max(0.05, Math.sin(half)));
    var sMerge = crotch + 0.5 * width, sFull = sMerge + 2.5 * width;
    var A = strapEdges(left, baseL, width, restSeg, sMerge, sFull);
    var B = strapEdges(right, baseR, width, restSeg, sMerge, sFull);
    for (var si = 0; si < 2; si++) {
      var st = si === 0 ? A : B;
      ctx.beginPath(); outline(st); ctx.fillStyle = color; ctx.fill();
      if (st.wf.some(function(f){return f < 0.99;})) {
        ctx.beginPath(); outline(st);
        ctx.fillStyle = alongStrap(st, '0,0,0', function(i){return Math.min(0.3, (1 - st.wf[i]) * 1.6);});
        ctx.fill();
      }
      if (sheen > 0) {
        ctx.beginPath();
        smooth(st.L.map(function(l, i){return [l[0] + (st.R[i][0] - l[0]) * 0.3, l[1] + (st.R[i][1] - l[1]) * 0.3];}), true);
        ctx.strokeStyle = alongStrap(st, '255,255,255', function(i){return sheen * 0.3 * st.fade[i];});
        ctx.lineWidth = width * 0.22; ctx.lineJoin = 'round'; ctx.stroke();
      }
    }
  }

  var tileKey = '', tilePat = null, tileM = new DOMMatrix();
  function insertTile(img, color, iw, ih, offY) {
    var q = 2 * dpr;
    var tw = Math.ceil(iw * q) + 2, th = Math.ceil(ih * q) + 2;
    var off = Math.max(-250, Math.min(250, typeof offY === 'number' && isFinite(offY) ? offY : 0));
    var key = (img ? img.src : '') + '|' + color + '|' + tw + '|' + th + '|' + off;
    if (key === tileKey) return tilePat;
    tileKey = key; tilePat = null;
    var c = document.createElement('canvas'); c.width = tw; c.height = th;
    var t = c.getContext('2d'); if (!t) return null;
    t.fillStyle = color; t.fillRect(0, 0, tw, th);
    if (img) {
      var sc = Math.max(tw / img.naturalWidth, th / img.naturalHeight);
      var dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
      t.imageSmoothingQuality = 'high';
      t.drawImage(img, (tw - dw) / 2, (th - dh) * (0.5 - (off / 250) * 0.5), dw, dh);
    }
    tilePat = ctx.createPattern(c, 'no-repeat');
    return tilePat;
  }

  function drawCard(v, adv, G, ang, hoverAmt) {
    var s = G.s, P = pts[iP], top = -G.slotY, left = -G.hW / 2, r = adv.holderRadius * s;
    ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(ang);

    var holeR = (adv.holeSize / 2) * s;
    var holeX = Math.min(80 * s, G.hW / 2 - holeR - 6 * s);
    var sleevePath = function() {
      rr(ctx, left, top, G.hW, G.hH, r);
      if (holeR > 0) for (var hi = 0; hi < 2; hi++) {
        var hx = hi === 0 ? -holeX : holeX;
        ctx.moveTo(hx + holeR, 0); ctx.arc(hx, 0, holeR, 0, Math.PI * 2);
      }
      var sw = 30 * s, sh = 6.5 * s;
      ctx.moveTo(-sw + sh, -sh); ctx.lineTo(sw - sh, -sh);
      ctx.arc(sw - sh, 0, sh, -Math.PI/2, Math.PI/2);
      ctx.lineTo(-sw + sh, sh); ctx.arc(-sw + sh, 0, sh, Math.PI/2, Math.PI*1.5);
      ctx.closePath();
    };

    ctx.globalAlpha = Math.max(0, Math.min(1, adv.holderOpacity / 100));
    ctx.fillStyle = adv.holderColor; sleevePath(); ctx.fill('evenodd');
    ctx.globalAlpha = 1;

    var m = adv.insertMargin * s;
    var ix = left + m, iy = top + adv.insertTop * s;
    var iw = G.hW - 2 * m, ih = G.hH - adv.insertTop * s - 8 * s;
    var img = getImage(imageSrc(v.image));
    var tile = insertTile(img, v.cardColor, iw, ih, v.imageOffsetY);
    if (tile) {
      tileM.a = tileM.d = 1 / (2 * dpr);
      tileM.e = ix - 1 / (2 * dpr); tileM.f = iy - 1 / (2 * dpr);
      tile.setTransform(tileM); ctx.fillStyle = tile;
    } else ctx.fillStyle = v.cardColor;
    ctx.fillRect(ix, iy, iw, ih);

    ctx.lineWidth = 1.5 * s; ctx.strokeStyle = adv.borderColor;
    for (var hi = 0; hi < 2; hi++) {
      var hx = hi === 0 ? -holeX : holeX;
      ctx.beginPath(); ctx.arc(hx, 0, holeR, 0, Math.PI * 2); ctx.stroke();
    }
    rr(ctx, -30 * s, -6.5 * s, 60 * s, 13 * s, 6.5 * s); ctx.stroke();
    ctx.lineWidth = 1 * s; ctx.strokeStyle = adv.borderColor;
    ctx.beginPath(); ctx.moveTo(left + 3 * s, top + 48 * s); ctx.lineTo(-left - 3 * s, top + 48 * s); ctx.stroke();
    ctx.strokeStyle = tokens.clipColor;
    ctx.beginPath(); ctx.moveTo(left + 3 * s, top + 51 * s); ctx.lineTo(-left - 3 * s, top + 51 * s); ctx.stroke();

    var gl = adv.gloss / 100;
    if (gl > 0) {
      var lg = ctx.createLinearGradient(left, 0, -left, 0);
      lg.addColorStop(0, 'rgba(255,255,255,' + (0.7 * gl) + ')');
      lg.addColorStop(0.1, 'rgba(255,255,255,0)');
      lg.addColorStop(0.86, 'rgba(0,0,0,0)');
      lg.addColorStop(1, 'rgba(0,0,0,' + (0.14 * gl) + ')');
      ctx.fillStyle = lg; sleevePath(); ctx.fill('evenodd');
      var sp = 0.35 + Math.sin(ang) * 1.1 + over * hoverAmt * ((ptrX - P.x) / Math.max(1, W)) * 0.6;
      if (sp > -0.15 && sp < 1.15) {
        var bg = ctx.createLinearGradient(left, top, -left, top + G.hH);
        var a = Math.max(0, Math.min(1, sp - 0.14)), b = Math.max(0, Math.min(1, sp)), c = Math.max(0, Math.min(1, sp + 0.14));
        bg.addColorStop(a, 'rgba(255,255,255,0)');
        bg.addColorStop(b, 'rgba(255,255,255,' + (0.45 * gl) + ')');
        bg.addColorStop(c, 'rgba(255,255,255,0)');
        ctx.fillStyle = bg; sleevePath(); ctx.fill('evenodd');
      }
    }

    ctx.lineWidth = 2 * s; ctx.strokeStyle = adv.borderColor;
    rr(ctx, left, top, G.hW, G.hH, r); ctx.stroke();
    ctx.lineWidth = 1 * s; ctx.strokeStyle = tokens.inkDeep + 'CC';
    rr(ctx, left + 5 * s, top + 5 * s, G.hW - 10 * s, G.hH - 10 * s, Math.max(0, r - 4 * s)); ctx.stroke();
    ctx.restore();
  }

  function drawClip(v, adv, G, cardAng, front) {
    var J = pts[iJ], P = pts[iP];
    var Sl = pts[leftIdx[N-1]], Sr = pts[rightIdx[N-1]];
    var s = G.s, L = Math.hypot(P.x - J.x, P.y - J.y) || 1;
    var ux = (P.x - J.x) / L, uy = (P.y - J.y) / L;
    var ang = Math.atan2(uy, ux) - Math.PI / 2;
    var silver = adv.clipColor, light = mix(silver, tokens.paper, 0.7), dark = mix(silver, tokens.ink, 0.5);
    var metal = function(x0, x1) {
      var g = ctx.createLinearGradient(x0, 0, x1, 0);
      g.addColorStop(0, light); g.addColorStop(0.35, silver);
      g.addColorStop(0.75, mix(silver, tokens.ink, 0.2)); g.addColorStop(1, dark);
      return g;
    };

    var T = { x: J.x + ux * 0.3 * L, y: J.y + uy * 0.3 * L };
    var cs = Math.cos(cardAng), sn = Math.sin(cardAng);
    var Bt = { x: P.x - sn * 2 * s, y: P.y + cs * 2 * s };
    var ry = Math.max(4 * s, Math.hypot(Bt.x - T.x, Bt.y - T.y) / 2);
    var rx = ry * 0.55, ringW = 4.2 * s;
    var ringAng = Math.atan2(Bt.y - T.y, Bt.x - T.x) - Math.PI / 2;
    var ringArc = function(a0, a1) { ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, a0, a1); };
    var wire = function(a0, a1, shade) {
      ctx.lineCap = 'round'; ringArc(a0, a1);
      ctx.strokeStyle = mix(dark, tokens.ink, shade); ctx.lineWidth = ringW; ctx.stroke();
      ringArc(a0, a1);
      ctx.strokeStyle = mix(silver, tokens.ink, shade); ctx.lineWidth = ringW * 0.62; ctx.stroke();
      ringArc(a0 + 0.12, a1 - 0.12);
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.75 * (1 - shade)) + ')'; ctx.lineWidth = ringW * 0.2; ctx.stroke();
    };

    ctx.save(); ctx.translate((T.x + Bt.x)/2, (T.y + Bt.y)/2); ctx.rotate(ringAng);
    if (!front) { wire(-Math.PI/2, Math.PI/2, 0.3); ctx.restore(); return; }
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 3 * s * dpr;
    ctx.shadowOffsetX = 1.5 * s * dpr; ctx.shadowOffsetY = 2 * s * dpr;
    ringArc(Math.PI/2, Math.PI*1.5); ctx.strokeStyle = dark; ctx.lineWidth = ringW; ctx.stroke(); ctx.restore();
    wire(Math.PI/2, Math.PI*1.5, 0); ctx.restore();

    ctx.save(); ctx.translate(J.x, J.y); ctx.rotate(ang);
    var strapW = adv.strapWidth * s;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var tabW = strapW;
    var sx = (Sl.x + Sr.x)/2 - J.x, sy = (Sl.y + Sr.y)/2 - J.y;
    var stemLen = Math.hypot(sx, sy) || 1;
    var tabLen = Math.min(stemLen, strapW * 0.25);
    ctx.save(); ctx.rotate(-ang); ctx.rotate(Math.atan2(sy, sx) + Math.PI/2);
    ctx.fillStyle = v.strapColor; rr(ctx, -tabW/2, -tabLen, tabW, tabLen + 0.05 * L, tabW * 0.15); ctx.fill(); ctx.restore();

    ctx.lineWidth = 0.034 * L; ctx.strokeStyle = dark;
    ctx.beginPath(); ctx.ellipse(0, 0.245 * L, 0.05 * L, 0.065 * L, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 0.018 * L; ctx.strokeStyle = light;
    ctx.beginPath(); ctx.ellipse(0, 0.245 * L, 0.05 * L, 0.065 * L, 0, Math.PI * 0.9, Math.PI * 1.6); ctx.stroke();

    var cw = strapW * 1.55, ch = 0.22 * L;
    ctx.fillStyle = metal(-cw/2, cw/2); rr(ctx, -cw/2, -0.03 * L, cw, ch, 0.05 * L); ctx.fill();
    ctx.strokeStyle = mix(dark, tokens.ink, 0.25); ctx.lineWidth = 0.016 * L; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 0.012 * L;
    rr(ctx, -cw/2 + 0.03 * L, -0.03 * L + 0.03 * L, cw - 0.06 * L, ch - 0.06 * L, 0.03 * L); ctx.stroke();
    ctx.restore();
  }

  function draw(v, adv, G, hoverAmt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    var s = G.s, P = pts[iP], B = pts[iB];
    var dx = B.x - P.x;
    var dy = Math.max(10, B.y - P.y);
    var ang = Math.atan2(dy, dx) - Math.PI / 2;
    ang = Math.max(-0.85, Math.min(0.85, ang));
    var left = leftIdx.map(function(i){return pts[i];});
    var right = rightIdx.map(function(i){return pts[i];});
    var strapW = adv.strapWidth * s;
    var baseL = Math.atan2(G.jy - G.ay, G.spread), baseR = Math.atan2(G.jy - G.ay, -G.spread);

    if (adv.shadowOpacity > 0) {
      withShadow(adv, s, function() { ctx.lineWidth = strapW; ctx.lineJoin = 'round'; polyline(left); ctx.stroke(); polyline(right); ctx.stroke(); });
      withShadow(adv, s, function() { ctx.translate(P.x, P.y); ctx.rotate(ang); rr(ctx, -G.hW/2, -G.slotY, G.hW, G.hH, adv.holderRadius * s); ctx.fill(); });
    }

    var sheen = adv.strapSheen / 100;
    drawStraps(left, right, baseL, baseR, strapW, v.strapColor, sheen, G.segL);
    drawClip(v, adv, G, ang, false); drawCard(v, adv, G, ang, hoverAmt); drawClip(v, adv, G, ang, true);

    var vig = adv.vignette / 100;
    if (vig > 0) {
      var rg = ctx.createRadialGradient(W/2, H/2, Math.min(W,H)*0.3, W/2, H/2, Math.hypot(W,H)*0.6);
      rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,' + (vig * 0.9) + ')');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    }
    var gr = adv.grain / 100;
    if (gr > 0) {
      if (!grainPattern) grainPattern = ctx.createPattern(noise, 'repeat');
      if (grainPattern) {
        ctx.save(); ctx.globalAlpha = gr * 0.6;
        var ox = Math.floor(Math.random() * 128), oy = Math.floor(Math.random() * 128);
        ctx.translate(-ox, -oy); ctx.fillStyle = grainPattern; ctx.fillRect(0, 0, W + 128, H + 128); ctx.restore();
      }
    }
  }

  // ─── Hit Test & Pointer ───
  function hitCard(x, y) {
    var v = props, adv = advOf(v), G = geom(v, adv);
    var P = pts[iP], B = pts[iB];
    var len = Math.hypot(B.x - P.x, B.y - P.y) || 1;
    var ux = (B.x - P.x) / len, uy = (B.y - P.y) / len;
    var dx = x - P.x, dy = y - P.y;
    var lx = dx * uy - dy * ux, ly = dx * ux + dy * uy;
    var pad = 6;
    if (Math.abs(lx) <= G.hW/2 + pad && ly >= -G.slotY - pad && ly <= G.stick + pad)
      return { t: Math.max(0.02, Math.min(1, ly / G.stick)), lx: lx };
    return null;
  }

  function onDown(e) {
    if (prefersReduced) return;
    var adv = advOf(props); if (adv.hover <= 0) return;
    var x = e.offsetX, y = e.offsetY, hit = hitCard(x, y);
    if (!hit) return;
    userDrag = { t: hit.t, lx: hit.lx, tx: x, ty: y };
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    canvas.style.cursor = 'grabbing'; e.preventDefault();
    restFrames = 0;
    startLoop();
  }
  function onMove(e) {
    ptrX = e.offsetX; ptrY = e.offsetY; overTarget = 1;
    restFrames = 0;
    startLoop();
    if (userDrag) { userDrag.tx = ptrX; userDrag.ty = ptrY; return; }
    if (!prefersReduced) canvas.style.cursor = hitCard(ptrX, ptrY) ? 'grab' : 'default';
  }
  function onLeave() { if (!userDrag) overTarget = 0; }
  function onUp(e) { if (!userDrag) return; userDrag = null; try { canvas.releasePointerCapture(e.pointerId); } catch (_) {} canvas.style.cursor = 'grab'; restFrames = 0; startLoop(); }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  // Dynamic window proximity & drag tracking
  window.addEventListener('pointermove', function (e) {
    if (!visible) return;
    var rect = canvas.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    var cx = e.clientX - rect.left;
    var cy = e.clientY - rect.top;

    if (userDrag) {
      userDrag.tx = cx;
      userDrag.ty = cy;
      restFrames = 0;
      startLoop();
    } else {
      var dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      var dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      var dist = Math.hypot(dx, dy);
      if (dist < 420) {
        ptrX = cx;
        ptrY = cy;
        overTarget = Math.max(0, 1 - dist / 420);
        restFrames = 0;
        startLoop();
      } else if (overTarget > 0) {
        overTarget = 0;
      }
    }
  }, { passive: true });

  // Scroll momentum reaction: scrolling imparts dynamic swinging impulse
  var lastBadgeScroll = window.pageYOffset;
  window.addEventListener('scroll', function () {
    var curScroll = window.pageYOffset;
    var diff = curScroll - lastBadgeScroll;
    lastBadgeScroll = curScroll;
    if (Math.abs(diff) > 0.5 && visible && pts[iB]) {
      var impulse = Math.max(-12, Math.min(12, diff * 0.45));
      pts[iB].x += impulse;
      pts[iP].x += impulse * 0.3;
      restFrames = 0;
      startLoop();
    }
  }, { passive: true });

// ─── Resize & Animation Loop ───
  var badgeAnchor = document.getElementById('heroBadgeAnchor');

  function measureView() {
    vx0 = 0; vy0 = 0; vx1 = W; vy1 = H;
  }

  function startLoop() {
    if (visible && !raf) {
      last = -1;
      raf = requestAnimationFrame(frame);
    }
  }

  function frame(now) {
    if (!visible) { raf = 0; return; }
    if (!ready) {
      raf = requestAnimationFrame(frame);
      return;
    }
    var dt = last < 0 ? 0 : Math.min((now - last) / 1000, 1/20);
    last = now;
    var v = props, adv = advOf(v), G = geom(v, adv);
    var hoverAmt = prefersReduced ? 0 : Math.max(0, adv.hover) / 50;
    over += (overTarget - over) * (1 - Math.exp(-dt * 6));
    if (!prefersReduced) {
      var simDt = dt * (Math.max(0, v.speed) / 50);
      acc += simDt;
      var n = 0;
      while (acc >= SUB && n < 4) { step(SUB, v, adv, G, hoverAmt, false); acc -= SUB; n++; }
      if (n >= 4) acc = 0;
    }
    draw(v, adv, G, hoverAmt);

    // Sleep only when badge is completely at rest for a sustained duration and no interaction is active
    if (!userDrag && over < 0.001 && overTarget === 0) {
      var maxV = 0;
      for (var i = 0; i < pts.length; i++) {
        var dX = pts[i].x - pts[i].px;
        var dY = pts[i].y - pts[i].py;
        var sp = dX * dX + dY * dY;
        if (sp > maxV) maxV = sp;
      }
      if (maxV < 0.0002) {
        restFrames++;
        if (restFrames > 120) {
          raf = 0;
          return;
        }
      } else {
        restFrames = 0;
      }
    } else {
      restFrames = 0;
    }
    raf = requestAnimationFrame(frame);
  }

  function resize() {
    var container = badgeAnchor || canvas.parentElement;
    if (!container) return;
    var w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    var changed = w !== W || h !== H;
    W = w; H = h;
    dpr = Math.min(1.3, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    measureView();
    if (changed) {
      settleAsync().then(function() {
        ready = true;
        startLoop();
      });
    } else {
      ready = true;
      startLoop();
    }
    var v = props, adv = advOf(v); draw(v, adv, geom(v, adv), 0);
  }

  var ro = new ResizeObserver(resize);
  ro.observe(badgeAnchor || canvas.parentElement);

  // Defer initial resize until after paint
  if (document.readyState === 'complete') {
    requestAnimationFrame(resize);
  } else {
    window.addEventListener('load', function() { requestAnimationFrame(resize); }, { once: true });
  }

  var io = new IntersectionObserver(function(entries) {
    visible = entries[0].isIntersecting;
    if (visible) {
      startLoop();
    } else {
      raf = 0;
    }
  });
  io.observe(badgeAnchor || canvas.parentElement);

  // Cleanup on page unload
  window.addEventListener('beforeunload', function() {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
  });
})();

/* ── Ambient Spotlight Cursor Follower (Modern Web Guidance) ──────── */
(function initAmbientSpotlight() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var spotlight = document.getElementById('ambientSpotlight');
  if (!spotlight) return;
  var ticking = false;
  var lastX = window.innerWidth / 2;
  var lastY = window.innerHeight * 0.3;

  window.addEventListener('pointermove', function(e) {
    lastX = e.clientX;
    lastY = e.clientY;
    if (!ticking) {
      window.requestAnimationFrame(function() {
        spotlight.style.setProperty('--mouse-x', lastX + 'px');
        spotlight.style.setProperty('--mouse-y', lastY + 'px');
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ── Activity Matrix: GitHub & LeetCode Heatmap ───────────────────── */
(function initActivityMatrix() {
  var grid = document.getElementById("activityMatrixGrid");
  var caption = document.getElementById("activityMatrixCaption");
  var tooltip = document.getElementById("activityTooltip");
  var tabGh = document.getElementById("tabGithub");
  var tabLc = document.getElementById("tabLeetcode");
  var metricTotal = document.getElementById("metricTotal");
  var metricStreak = document.getElementById("metricStreak");
  var metricBestStreak = document.getElementById("metricBestStreak");
  var metricRate = document.getElementById("metricRate");
  var metricTotalLbl = document.getElementById("metricTotalLbl");
  var metricStreakLbl = document.getElementById("metricStreakLbl");
  var metricBestStreakLbl = document.getElementById("metricBestStreakLbl");
  var metricRateLbl = document.getElementById("metricRateLbl");

  if (!grid) return;

  var GITHUB_DATA = [["2025-11-23",0,0],["2025-11-24",0,0],["2025-11-25",0,0],["2025-11-26",0,0],["2025-11-27",0,0],["2025-11-28",0,0],["2025-11-29",0,0],["2025-11-30",0,0],["2025-12-01",0,0],["2025-12-02",0,0],["2025-12-03",0,0],["2025-12-04",0,0],["2025-12-05",0,0],["2025-12-06",0,0],["2025-12-07",0,0],["2025-12-08",0,0],["2025-12-09",0,0],["2025-12-10",0,0],["2025-12-11",0,0],["2025-12-12",0,0],["2025-12-13",0,0],["2025-12-14",0,0],["2025-12-15",0,0],["2025-12-16",0,0],["2025-12-17",0,0],["2025-12-18",0,0],["2025-12-19",0,0],["2025-12-20",0,0],["2025-12-21",0,0],["2025-12-22",0,0],["2025-12-23",0,0],["2025-12-24",0,0],["2025-12-25",0,0],["2025-12-26",0,0],["2025-12-27",0,0],["2025-12-28",0,0],["2025-12-29",0,0],["2025-12-30",0,0],["2025-12-31",0,0],["2026-01-01",0,0],["2026-01-02",0,0],["2026-01-03",0,0],["2026-01-04",0,0],["2026-01-05",0,0],["2026-01-06",0,0],["2026-01-07",0,0],["2026-01-08",0,0],["2026-01-09",0,0],["2026-01-10",0,0],["2026-01-11",0,0],["2026-01-12",0,0],["2026-01-13",0,0],["2026-01-14",0,0],["2026-01-15",0,0],["2026-01-16",0,0],["2026-01-17",0,0],["2026-01-18",0,0],["2026-01-19",0,0],["2026-01-20",0,0],["2026-01-21",0,0],["2026-01-22",0,0],["2026-01-23",0,0],["2026-01-24",0,0],["2026-01-25",0,0],["2026-01-26",0,0],["2026-01-27",0,0],["2026-01-28",0,0],["2026-01-29",0,0],["2026-01-30",0,0],["2026-01-31",0,0],["2026-02-01",1,1],["2026-02-02",2,1],["2026-02-03",0,0],["2026-02-04",0,0],["2026-02-05",0,0],["2026-02-06",0,0],["2026-02-07",0,0],["2026-02-08",0,0],["2026-02-09",0,0],["2026-02-10",0,0],["2026-02-11",0,0],["2026-02-12",0,0],["2026-02-13",0,0],["2026-02-14",0,0],["2026-02-15",0,0],["2026-02-16",0,0],["2026-02-17",0,0],["2026-02-18",0,0],["2026-02-19",0,0],["2026-02-20",0,0],["2026-02-21",0,0],["2026-02-22",0,0],["2026-02-23",0,0],["2026-02-24",0,0],["2026-02-25",0,0],["2026-02-26",0,0],["2026-02-27",0,0],["2026-02-28",1,1],["2026-03-01",0,0],["2026-03-02",0,0],["2026-03-03",0,0],["2026-03-04",0,0],["2026-03-05",0,0],["2026-03-06",0,0],["2026-03-07",0,0],["2026-03-08",0,0],["2026-03-09",0,0],["2026-03-10",0,0],["2026-03-11",0,0],["2026-03-12",0,0],["2026-03-13",0,0],["2026-03-14",0,0],["2026-03-15",0,0],["2026-03-16",0,0],["2026-03-17",0,0],["2026-03-18",0,0],["2026-03-19",0,0],["2026-03-20",0,0],["2026-03-21",0,0],["2026-03-22",0,0],["2026-03-23",0,0],["2026-03-24",0,0],["2026-03-25",0,0],["2026-03-26",0,0],["2026-03-27",0,0],["2026-03-28",0,0],["2026-03-29",9,2],["2026-03-30",2,1],["2026-03-31",7,2],["2026-04-01",5,2],["2026-04-02",0,0],["2026-04-03",0,0],["2026-04-04",0,0],["2026-04-05",0,0],["2026-04-06",0,0],["2026-04-07",0,0],["2026-04-08",1,1],["2026-04-09",5,2],["2026-04-10",0,0],["2026-04-11",0,0],["2026-04-12",0,0],["2026-04-13",0,0],["2026-04-14",0,0],["2026-04-15",0,0],["2026-04-16",0,0],["2026-04-17",0,0],["2026-04-18",0,0],["2026-04-19",0,0],["2026-04-20",0,0],["2026-04-21",0,0],["2026-04-22",1,1],["2026-04-23",0,0],["2026-04-24",0,0],["2026-04-25",0,0],["2026-04-26",0,0],["2026-04-27",0,0],["2026-04-28",0,0],["2026-04-29",0,0],["2026-04-30",0,0],["2026-05-01",0,0],["2026-05-02",0,0],["2026-05-03",0,0],["2026-05-04",0,0],["2026-05-05",0,0],["2026-05-06",0,0],["2026-05-07",0,0],["2026-05-08",0,0],["2026-05-09",0,0],["2026-05-10",0,0],["2026-05-11",0,0],["2026-05-12",1,1],["2026-05-13",5,2],["2026-05-14",0,0],["2026-05-15",1,1],["2026-05-16",2,1],["2026-05-17",0,0],["2026-05-18",0,0],["2026-05-19",0,0],["2026-05-20",0,0],["2026-05-21",0,0],["2026-05-22",0,0],["2026-05-23",0,0],["2026-05-24",0,0],["2026-05-25",0,0],["2026-05-26",0,0],["2026-05-27",0,0],["2026-05-28",0,0],["2026-05-29",0,0],["2026-05-30",0,0],["2026-05-31",0,0],["2026-06-01",0,0],["2026-06-02",0,0],["2026-06-03",0,0],["2026-06-04",0,0],["2026-06-05",0,0],["2026-06-06",0,0],["2026-06-07",0,0],["2026-06-08",0,0],["2026-06-09",0,0],["2026-06-10",0,0],["2026-06-11",0,0],["2026-06-12",0,0],["2026-06-13",0,0],["2026-06-14",0,0],["2026-06-15",0,0],["2026-06-16",0,0],["2026-06-17",0,0],["2026-06-18",0,0],["2026-06-19",0,0],["2026-06-20",0,0],["2026-06-21",0,0],["2026-06-22",0,0],["2026-06-23",0,0],["2026-06-24",0,0],["2026-06-25",0,0],["2026-06-26",0,0],["2026-06-27",0,0],["2026-06-28",0,0],["2026-06-29",0,0],["2026-06-30",0,0],["2026-07-01",0,0],["2026-07-02",0,0],["2026-07-03",0,0],["2026-07-04",0,0],["2026-07-05",0,0],["2026-07-06",0,0],["2026-07-07",0,0],["2026-07-08",0,0],["2026-07-09",0,0],["2026-07-10",0,0],["2026-07-11",0,0],["2026-07-12",0,0],["2026-07-13",0,0],["2026-07-14",0,0],["2026-07-15",0,0],["2026-07-16",0,0],["2026-07-17",0,0],["2026-07-18",0,0],["2026-07-19",0,0],["2026-07-20",0,0],["2026-07-21",0,0],["2026-07-22",0,0],["2026-07-23",0,0],["2026-07-24",0,0],["2026-07-25",0,0],["2026-07-26",0,0],["2026-07-27",0,0],["2026-07-28",0,0],["2026-07-29",0,0],["2026-07-30",0,0],["2026-07-31",0,0],["2026-08-01",0,0],["2026-08-02",0,0],["2026-08-03",0,0],["2026-08-04",0,0],["2026-08-05",0,0],["2026-08-06",1,1],["2026-08-07",1,1],["2026-08-08",0,0],["2026-08-09",0,0],["2026-08-10",0,0],["2026-08-11",0,0],["2026-08-12",0,0],["2026-08-13",0,0],["2026-08-14",0,0],["2026-08-15",0,0],["2026-08-16",0,0],["2026-08-17",0,0],["2026-08-18",0,0],["2026-08-19",0,0],["2026-08-20",4,1],["2026-08-21",0,0],["2026-08-22",0,0],["2026-08-23",0,0],["2026-08-24",0,0],["2026-08-25",0,0],["2026-08-26",0,0],["2026-08-27",0,0],["2026-08-28",0,0],["2026-08-29",0,0],["2026-08-30",0,0],["2026-08-31",0,0],["2026-09-01",0,0],["2026-09-02",0,0],["2026-09-03",0,0],["2026-09-04",0,0],["2026-09-05",0,0],["2026-09-06",0,0],["2026-09-07",0,0],["2026-09-08",0,0],["2026-09-09",0,0],["2026-09-10",0,0],["2026-09-11",0,0],["2026-09-12",0,0],["2026-09-13",0,0],["2026-09-14",10,3],["2026-09-15",1,1],["2026-09-16",2,1],["2026-09-17",0,0],["2026-09-18",1,1],["2026-09-19",0,0],["2026-09-20",0,0],["2026-09-21",0,0],["2026-09-22",0,0],["2026-09-23",0,0],["2026-09-24",0,0],["2026-09-25",0,0],["2026-09-26",0,0],["2026-09-27",0,0],["2026-09-28",0,0],["2026-09-29",0,0],["2026-09-30",0,0],["2026-10-01",0,0],["2026-10-02",1,1],["2026-10-03",0,0],["2026-10-04",9,2],["2026-10-05",8,2],["2026-10-06",5,2],["2026-10-07",3,1],["2026-10-08",2,1],["2026-10-09",3,1],["2026-10-10",4,1],["2026-10-11",4,1],["2026-10-12",2,1],["2026-10-13",4,1],["2026-10-14",5,2],["2026-10-15",16,4],["2026-10-16",1,1],["2026-10-17",2,1],["2026-10-18",10,3],["2026-10-19",3,1],["2026-10-20",6,2],["2026-10-21",4,1],["2026-10-22",3,1],["2026-10-23",3,1],["2026-10-24",18,4],["2026-10-25",4,1],["2026-10-26",2,1],["2026-10-27",2,1],["2026-10-28",2,1],["2026-10-29",1,1],["2026-10-30",2,1],["2026-10-31",2,1],["2026-11-01",2,1],["2026-11-02",1,1],["2026-11-03",1,1],["2026-11-04",1,1],["2026-11-05",2,1],["2026-11-06",11,3],["2026-11-07",6,2],["2026-11-08",11,3],["2026-11-09",33,4],["2026-11-10",86,4],["2026-11-11",61,4],["2026-11-12",18,4],["2026-11-13",5,2],["2026-11-14",33,4],["2026-11-15",6,2],["2026-11-16",2,1],["2026-11-17",2,1],["2026-11-18",3,1],["2026-11-19",1,1],["2026-11-20",1,1],["2026-11-21",10,3],["2026-11-22",1,1],["2026-11-23",1,1]];
  var LEETCODE_DATA = [["2025-11-23",0,0],["2025-11-24",0,0],["2025-11-25",0,0],["2025-11-26",0,0],["2025-11-27",0,0],["2025-11-28",0,0],["2025-11-29",0,0],["2025-11-30",0,0],["2025-12-01",0,0],["2025-12-02",0,0],["2025-12-03",0,0],["2025-12-04",0,0],["2025-12-05",0,0],["2025-12-06",0,0],["2025-12-07",0,0],["2025-12-08",0,0],["2025-12-09",0,0],["2025-12-10",0,0],["2025-12-11",0,0],["2025-12-12",0,0],["2025-12-13",0,0],["2025-12-14",0,0],["2025-12-15",0,0],["2025-12-16",0,0],["2025-12-17",0,0],["2025-12-18",0,0],["2025-12-19",0,0],["2025-12-20",0,0],["2025-12-21",0,0],["2025-12-22",0,0],["2025-12-23",0,0],["2025-12-24",0,0],["2025-12-25",0,0],["2025-12-26",0,0],["2025-12-27",0,0],["2025-12-28",0,0],["2025-12-29",0,0],["2025-12-30",0,0],["2025-12-31",0,0],["2026-01-01",0,0],["2026-01-02",0,0],["2026-01-03",0,0],["2026-01-04",0,0],["2026-01-05",0,0],["2026-01-06",0,0],["2026-01-07",0,0],["2026-01-08",0,0],["2026-01-09",0,0],["2026-01-10",0,0],["2026-01-11",0,0],["2026-01-12",0,0],["2026-01-13",0,0],["2026-01-14",0,0],["2026-01-15",0,0],["2026-01-16",0,0],["2026-01-17",0,0],["2026-01-18",0,0],["2026-01-19",0,0],["2026-01-20",0,0],["2026-01-21",0,0],["2026-01-22",0,0],["2026-01-23",0,0],["2026-01-24",0,0],["2026-01-25",0,0],["2026-01-26",0,0],["2026-01-27",0,0],["2026-01-28",0,0],["2026-01-29",0,0],["2026-01-30",0,0],["2026-01-31",0,0],["2026-02-01",0,0],["2026-02-02",0,0],["2026-02-03",0,0],["2026-02-04",0,0],["2026-02-05",0,0],["2026-02-06",0,0],["2026-02-07",0,0],["2026-02-08",0,0],["2026-02-09",0,0],["2026-02-10",0,0],["2026-02-11",0,0],["2026-02-12",0,0],["2026-02-13",0,0],["2026-02-14",0,0],["2026-02-15",0,0],["2026-02-16",0,0],["2026-02-17",0,0],["2026-02-18",0,0],["2026-02-19",0,0],["2026-02-20",0,0],["2026-02-21",0,0],["2026-02-22",0,0],["2026-02-23",0,0],["2026-02-24",0,0],["2026-02-25",0,0],["2026-02-26",0,0],["2026-02-27",0,0],["2026-02-28",0,0],["2026-03-01",0,0],["2026-03-02",0,0],["2026-03-03",0,0],["2026-03-04",0,0],["2026-03-05",4,3],["2026-03-06",0,0],["2026-03-07",6,3],["2026-03-08",0,0],["2026-03-09",2,2],["2026-03-10",3,2],["2026-03-11",5,3],["2026-03-12",5,3],["2026-03-13",6,3],["2026-03-14",9,4],["2026-03-15",6,3],["2026-03-16",3,2],["2026-03-17",2,2],["2026-03-18",4,3],["2026-03-19",5,3],["2026-03-20",0,0],["2026-03-21",5,3],["2026-03-22",1,1],["2026-03-23",4,3],["2026-03-24",1,1],["2026-03-25",1,1],["2026-03-26",0,0],["2026-03-27",0,0],["2026-03-28",0,0],["2026-03-29",0,0],["2026-03-30",0,0],["2026-03-31",0,0],["2026-04-01",0,0],["2026-04-02",0,0],["2026-04-03",0,0],["2026-04-04",0,0],["2026-04-05",0,0],["2026-04-06",0,0],["2026-04-07",0,0],["2026-04-08",0,0],["2026-04-09",0,0],["2026-04-10",0,0],["2026-04-11",0,0],["2026-04-12",0,0],["2026-04-13",0,0],["2026-04-14",0,0],["2026-04-15",0,0],["2026-04-16",0,0],["2026-04-17",0,0],["2026-04-18",0,0],["2026-04-19",0,0],["2026-04-20",0,0],["2026-04-21",0,0],["2026-04-22",0,0],["2026-04-23",0,0],["2026-04-24",0,0],["2026-04-25",0,0],["2026-04-26",0,0],["2026-04-27",0,0],["2026-04-28",0,0],["2026-04-29",0,0],["2026-04-30",0,0],["2026-05-01",0,0],["2026-05-02",0,0],["2026-05-03",0,0],["2026-05-04",0,0],["2026-05-05",0,0],["2026-05-06",0,0],["2026-05-07",0,0],["2026-05-08",0,0],["2026-05-09",0,0],["2026-05-10",0,0],["2026-05-11",0,0],["2026-05-12",0,0],["2026-05-13",0,0],["2026-05-14",0,0],["2026-05-15",0,0],["2026-05-16",0,0],["2026-05-17",0,0],["2026-05-18",0,0],["2026-05-19",0,0],["2026-05-20",0,0],["2026-05-21",0,0],["2026-05-22",0,0],["2026-05-23",0,0],["2026-05-24",0,0],["2026-05-25",0,0],["2026-05-26",0,0],["2026-05-27",0,0],["2026-05-28",0,0],["2026-05-29",0,0],["2026-05-30",0,0],["2026-05-31",0,0],["2026-06-01",0,0],["2026-06-02",0,0],["2026-06-03",0,0],["2026-06-04",0,0],["2026-06-05",0,0],["2026-06-06",0,0],["2026-06-07",0,0],["2026-06-08",0,0],["2026-06-09",0,0],["2026-06-10",0,0],["2026-06-11",0,0],["2026-06-12",0,0],["2026-06-13",0,0],["2026-06-14",0,0],["2026-06-15",0,0],["2026-06-16",0,0],["2026-06-17",0,0],["2026-06-18",0,0],["2026-06-19",0,0],["2026-06-20",0,0],["2026-06-21",0,0],["2026-06-22",0,0],["2026-06-23",0,0],["2026-06-24",0,0],["2026-06-25",0,0],["2026-06-26",0,0],["2026-06-27",2,2],["2026-06-28",0,0],["2026-06-29",2,2],["2026-06-30",0,0],["2026-07-01",2,2],["2026-07-02",0,0],["2026-07-03",0,0],["2026-07-04",0,0],["2026-07-05",0,0],["2026-07-06",0,0],["2026-07-07",0,0],["2026-07-08",0,0],["2026-07-09",0,0],["2026-07-10",0,0],["2026-07-11",0,0],["2026-07-12",0,0],["2026-07-13",0,0],["2026-07-14",0,0],["2026-07-15",0,0],["2026-07-16",0,0],["2026-07-17",0,0],["2026-07-18",0,0],["2026-07-19",0,0],["2026-07-20",0,0],["2026-07-21",0,0],["2026-07-22",0,0],["2026-07-23",0,0],["2026-07-24",0,0],["2026-07-25",0,0],["2026-07-26",0,0],["2026-07-27",0,0],["2026-07-28",0,0],["2026-07-29",0,0],["2026-07-30",0,0],["2026-07-31",0,0],["2026-08-01",0,0],["2026-08-02",0,0],["2026-08-03",0,0],["2026-08-04",0,0],["2026-08-05",0,0],["2026-08-06",0,0],["2026-08-07",0,0],["2026-08-08",0,0],["2026-08-09",0,0],["2026-08-10",0,0],["2026-08-11",0,0],["2026-08-12",0,0],["2026-08-13",0,0],["2026-08-14",0,0],["2026-08-15",0,0],["2026-08-16",0,0],["2026-08-17",0,0],["2026-08-18",0,0],["2026-08-19",0,0],["2026-08-20",0,0],["2026-08-21",0,0],["2026-08-22",0,0],["2026-08-23",0,0],["2026-08-24",0,0],["2026-08-25",0,0],["2026-08-26",0,0],["2026-08-27",0,0],["2026-08-28",0,0],["2026-08-29",0,0],["2026-08-30",0,0],["2026-08-31",0,0],["2026-09-01",0,0],["2026-09-02",0,0],["2026-09-03",0,0],["2026-09-04",0,0],["2026-09-05",0,0],["2026-09-06",0,0],["2026-09-07",0,0],["2026-09-08",0,0],["2026-09-09",0,0],["2026-09-10",0,0],["2026-09-11",0,0],["2026-09-12",0,0],["2026-09-13",0,0],["2026-09-14",0,0],["2026-09-15",0,0],["2026-09-16",0,0],["2026-09-17",0,0],["2026-09-18",0,0],["2026-09-19",0,0],["2026-09-20",0,0],["2026-09-21",0,0],["2026-09-22",0,0],["2026-09-23",0,0],["2026-09-24",3,2],["2026-09-25",2,2],["2026-09-26",4,3],["2026-09-27",2,2],["2026-09-28",1,1],["2026-09-29",2,2],["2026-09-30",2,2],["2026-10-01",3,2],["2026-10-02",3,2],["2026-10-03",1,1],["2026-10-04",11,4],["2026-10-05",19,4],["2026-10-06",2,2],["2026-10-07",13,4],["2026-10-08",4,3],["2026-10-09",3,2],["2026-10-10",3,2],["2026-10-11",3,2],["2026-10-12",7,3],["2026-10-13",1,1],["2026-10-14",1,1],["2026-10-15",3,2],["2026-10-16",2,2],["2026-10-17",1,1],["2026-10-18",10,4],["2026-10-19",8,4],["2026-10-20",3,2],["2026-10-21",8,4],["2026-10-22",1,1],["2026-10-23",1,1],["2026-10-24",1,1],["2026-10-25",5,3],["2026-10-26",2,2],["2026-10-27",4,3],["2026-10-28",6,3],["2026-10-29",1,1],["2026-10-30",1,1],["2026-10-31",1,1],["2026-11-01",2,2],["2026-11-02",2,2],["2026-11-03",1,1],["2026-11-04",1,1],["2026-11-05",14,4],["2026-11-06",9,4],["2026-11-07",10,4],["2026-11-08",14,4],["2026-11-09",8,4],["2026-11-10",7,3],["2026-11-11",2,2],["2026-11-12",2,2],["2026-11-13",1,1],["2026-11-14",2,2],["2026-11-15",1,1],["2026-11-16",1,1],["2026-11-17",1,1],["2026-11-18",1,1],["2026-11-19",1,1],["2026-11-20",2,2],["2026-11-21",1,1],["2026-11-22",1,1],["2026-11-23",1,1]];

  function formatDate(dStr) {
    var parts = dStr.split("-");
    var d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function renderGrid(dataset, isLeetcode) {
    grid.innerHTML = "";
    var frag = document.createDocumentFragment();

    dataset.forEach(function (item) {
      var date = item[0];
      var count = item[1];
      var lvl = item[2];
      var cell = document.createElement("div");
      cell.className = "activity-matrix-cell lvl-" + lvl;
      cell.dataset.count = count;
      cell.dataset.date = formatDate(date);
      cell.dataset.type = isLeetcode ? "problem" : "contribution";
      frag.appendChild(cell);
    });

    grid.appendChild(frag);
  }

  function setView(tab) {
    var isLc = tab === "leetcode";

    if (tabGh && tabLc) {
      tabGh.classList.toggle("is-active", !isLc);
      tabGh.setAttribute("aria-selected", !isLc);
      tabLc.classList.toggle("is-active", isLc);
      tabLc.setAttribute("aria-selected", isLc);
    }

    if (!isLc) {
      renderGrid(GITHUB_DATA, false);
      if (caption) caption.textContent = "492 CONTRIBUTIONS IN THE LAST YEAR";
      if (metricTotal) metricTotal.textContent = "492";
      if (metricTotalLbl) metricTotalLbl.textContent = "Total Contributions";
      if (metricStreak) metricStreak.textContent = "48 Days";
      if (metricStreakLbl) metricStreakLbl.textContent = "Current Streak";
      if (metricBestStreak) metricBestStreak.textContent = "52 Days";
      if (metricBestStreakLbl) metricBestStreakLbl.textContent = "Longest Streak";
      if (metricRate) metricRate.textContent = "11 Repos";
      if (metricRateLbl) metricRateLbl.textContent = "Public Repositories";
    } else {
      renderGrid(LEETCODE_DATA, true);
      if (caption) caption.textContent = "144 PROBLEMS SOLVED • 61 DAY STREAK";
      if (metricTotal) metricTotal.textContent = "144";
      if (metricTotalLbl) metricTotalLbl.textContent = "Problems Solved";
      if (metricStreak) metricStreak.textContent = "61 Days";
      if (metricStreakLbl) metricStreakLbl.textContent = "Solving Streak";
      if (metricBestStreak) metricBestStreak.textContent = "82 Days";
      if (metricBestStreakLbl) metricBestStreakLbl.textContent = "Total Active Days";
      if (metricRate) metricRate.textContent = "95E / 47M / 2H";
      if (metricRateLbl) metricRateLbl.textContent = "Easy / Medium / Hard";
    }
  }

  // Initial render
  setView("github");

  if (tabGh) tabGh.addEventListener("click", function () { setView("github"); });
  if (tabLc) tabLc.addEventListener("click", function () { setView("leetcode"); });

  // Tooltip interaction
  if (tooltip) {
    var container = document.getElementById("activityMatrixSection");
    grid.addEventListener("pointerover", function (e) {
      var cell = e.target.closest(".activity-matrix-cell");
      if (!cell || !container) return;
      var count = parseInt(cell.dataset.count, 10);
      var date = cell.dataset.date;
      var isProblem = cell.dataset.type === "problem";

      var label = count === 0
        ? ("No " + (isProblem ? "problems solved" : "contributions") + " on " + date)
        : (count + (isProblem ? (count === 1 ? " problem solved" : " problems solved") : (count === 1 ? " contribution" : " contributions")) + " on " + date);

      tooltip.textContent = label;
      tooltip.classList.add("is-visible");

      var cRect = container.getBoundingClientRect();
      var cellRect = cell.getBoundingClientRect();
      var left = cellRect.left - cRect.left + cellRect.width / 2;
      var top = cellRect.top - cRect.top;

      tooltip.style.left = left + "px";
      tooltip.style.top = top + "px";
    });

    grid.addEventListener("pointerleave", function () {
      tooltip.classList.remove("is-visible");
    });
  }
})();

/* ── Profiles 3D Interactive Spotlight & Tilt ────────────────────── */
(function initProfiles3DTracking() {
  var cards = document.querySelectorAll(".profiles__card");
  if (!cards.length) return;

  cards.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");

      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var rotateX = ((y - centerY) / centerY) * -6.5;
      var rotateY = ((x - centerX) / centerX) * 6.5;
      card.style.transform = "perspective(1000px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg) translateY(-6px) scale3d(1.02, 1.02, 1.02)";
    });

    card.addEventListener("pointerleave", function () {
      card.style.transform = "";
    });
  });
})();
