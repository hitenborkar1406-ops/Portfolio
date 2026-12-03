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
  function bindCreepyButton(btn) {
    if (!btn || btn.dataset.creepyBound === 'true') return;
    var eyes = btn.querySelector('.creepy-btn__eyes');
    var pupils = btn.querySelectorAll('.creepy-btn__pupil');
    if (!eyes || !pupils.length) return;
    btn.dataset.creepyBound = 'true';

    function updateEyes(clientX, clientY) {
      var rect = eyes.getBoundingClientRect();
      if (!rect.width && !rect.height) return;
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

    btn.addEventListener('mousemove', function (e) { updateEyes(e.clientX, e.clientY); });
    btn.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) updateEyes(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    btn.addEventListener('mouseleave', resetEyes);
    btn.addEventListener('blur', resetEyes);

    var cachedBtnRect = null;
    function updateBtnRect() { cachedBtnRect = btn.getBoundingClientRect(); }
    window.addEventListener('resize', updateBtnRect, { passive: true });
    window.addEventListener('scroll', updateBtnRect, { passive: true });
    window.addEventListener('mousemove', function (e) {
      if (!cachedBtnRect) updateBtnRect();
      var d = Math.hypot(
        e.clientX - (cachedBtnRect.left + cachedBtnRect.width / 2),
        e.clientY - (cachedBtnRect.top + cachedBtnRect.height / 2)
      );
      if (d < 300) updateEyes(e.clientX, e.clientY);
    }, { passive: true });
  }

  function scanCreepyButtons() {
    document.querySelectorAll('.creepy-btn').forEach(bindCreepyButton);
  }
  scanCreepyButtons();

  var navMount = document.getElementById('tubelightNavMount');
  if (navMount && typeof MutationObserver !== 'undefined') {
    var mo = new MutationObserver(scanCreepyButtons);
    mo.observe(navMount, { childList: true, subtree: true });
  }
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
