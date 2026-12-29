/* main.js — Obsidian & Gold Portfolio Motion System */

// Leave all headings and links visible when scripting is unavailable.
document.documentElement.classList.add('interactive');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js');
}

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

/* The optional ink effect and QR encoder should never hold up navigation. */
function loadPortfolioVendor(file) {
  return new Promise(function (resolve, reject) {
    var script = document.createElement('script');
    script.src = 'assets/vendor/' + file;
    script.async = true;
    script.fetchPriority = 'low';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}

(function () {
  var controls = document.querySelector('.nav__display-controls');
  var theme = document.getElementById('theme-toggle');
  if (!controls || !theme) return;
  var root = document.documentElement;
  var motion = matchMedia('(prefers-reduced-motion: reduce)');
  function sync() {
    theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  }
  function toggle() {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
    sync();
  }
  function attachInk() {
    // The effect moves its live button to body when it initializes.
    if (theme.parentElement !== controls) controls.append(theme);
    if (root.dataset.ink) theme.removeEventListener('click', toggle);
  }
  function enhance() {
    if (motion.matches || navigator.connection?.saveData) return;
    motion.removeEventListener('change', enhance);
    loadPortfolioVendor('ink-theme.js?v=6').then(attachInk, attachInk);
  }
  if (root.dataset.ink) return attachInk();
  sync();
  theme.addEventListener('click', toggle);
  motion.addEventListener('change', enhance);
  enhance();
})();

/* ── Smart Auto-Hiding Navigation ──────────────────── */
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;

  var intro = document.getElementById('intro');
  var backToTop = document.getElementById('backToTop');
  var lastY = window.pageYOffset || 0;
  var ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        // Skipping the intro should land at the start of the navigation.
        var contentY = y - (intro ? intro.offsetHeight : 0);
        nav.classList.toggle('nav--stuck', contentY > 40);
        backToTop?.classList.toggle('back-to-top--visible', contentY > 600);

        if (contentY > 180 && y > lastY + 6) {
          nav.classList.add('nav--hide');
        } else if (y < lastY - 6 || contentY <= 50) {
          nav.classList.remove('nav--hide');
        }

        lastY = y;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* Keep the rail and header in sync when the intro or a lazy section resizes. */
(function () {
  var rail = document.getElementById('rail');
  if (!rail) return;
  var dots = Array.from(rail.querySelectorAll('.rail__dot'));
  var sections = dots.map(function (dot) { return document.getElementById(dot.dataset.target); });
  var queued = false;
  function update() {
    queued = false;
    // A native marker can lag behind a section resized during the same frame.
    // Read live bounds once per frame for both highlighted controls.
    var marker = Math.min(window.innerHeight * 0.35, 240);
    var current = dots[0];
    sections.forEach(function (section, index) {
      if (section && section.getBoundingClientRect().top <= marker) current = dots[index];
    });
    if (!current || rail.dataset.section === current.dataset.target) return;
    rail.dataset.section = current.dataset.target;
    dots.forEach(function (dot) {
      dot.classList.toggle('on', dot === current);
      if (dot === current) dot.setAttribute('aria-current', 'location');
      else dot.removeAttribute('aria-current');
    });
    rail.dispatchEvent(new Event('sectionchange'));
  }
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  document.addEventListener('scrollend', schedule);
  if (window.ResizeObserver) {
    var observer = new ResizeObserver(schedule);
    sections.forEach(function (section) { if (section) observer.observe(section); });
    observer.observe(document.getElementById('intro'));
  }
  schedule();
})();

/* ── Scroll Reveal & Masked Line Typography ────────── */
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealTargets = document.querySelectorAll('[data-rv], .mask-line, .reveal');

  if (!revealTargets.length) return;

  if (prefersReduced) {
    revealTargets.forEach(function (el) {
      el.classList.add('rv-in', 'reveal--visible');
    });
    return;
  }

  var revealInView = function () {
    var vh = window.innerHeight || 900;
    revealTargets.forEach(function (el) {
      if (el.classList.contains('rv-in')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh + 140 && rect.bottom > -120) {
        el.classList.add('rv-in', 'reveal--visible');
      }
    });
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('rv-in', 'reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0,
    rootMargin: '140px 0px 140px 0px'
  });

  revealTargets.forEach(function (el) {
    observer.observe(el);
  });

  revealInView();
  window.addEventListener('scroll', revealInView, { passive: true });
  window.addEventListener('hashchange', revealInView);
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
    var heroHeadline = hero && hero.querySelector('.hero__name-container');
    var heroPortrait = document.getElementById('heroPortraitVisual');
    var heroCue = hero && hero.querySelector('.hero__cue');
    var heroH = hero ? hero.offsetHeight : 1;
    var heroS = new Sm(0);

    var heads = Array.prototype.map.call(document.querySelectorAll('.section__head'), function (el) {
      return { el: el, d: new Sm(0), last: -1 };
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
      var k = snap ? 1 : 1 - Math.exp(-dt * 18);
      sy = window.pageYOffset;
      var moving = false;

      /* ── Phase 1: Pure mathematical targets (Zero DOM layout reads!) ── */
      var maxScroll = root.scrollHeight - vh;

      /* ── Targets ── */
      heroS.t = hero ? clamp((sy - hero.offsetTop) / heroH, 0, 1) : 0;

      heads.forEach(function (h) {
        var headTop = h.el.getBoundingClientRect().top;
        h.d.t = clamp((vh * 0.96 - headTop) / (vh * 0.28), 0, 1);
      });

      scrubs.forEach(function (s) {
        if (s.done) {
          s.e.t = 1;
          return;
        }
        var rectTop = s.el.getBoundingClientRect().top;
        s.e.t = clamp((vh * 1.12 - rectTop) / (vh * 0.24) - s.stagger * 0.1, 0, 1);
        /* At the very bottom nothing can scroll further, so let it finish */
        if (maxScroll > 0 && sy >= maxScroll - 220) s.e.t = 1;
      });

      /* ── Phase 2: ease + writes ── */
      if (heroS.step(k)) moving = true;
      if (hero) {
        var hp = heroS.v;
        if (heroContent) {
          heroContent.style.opacity = '1';
        }
        if (heroHeadline) {
          heroHeadline.style.transform = 'translate3d(0,' + (-hp * 24).toFixed(2) + 'px,0)';
        }
        if (heroPortrait) {
          heroPortrait.style.transform = '';
          heroPortrait.style.opacity = '1';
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
    window.addEventListener('hashchange', function () {
      requestAnimationFrame(remeasure);
    });

    var mainEl = document.getElementById('mainContent');
    if (mainEl && window.ResizeObserver) {
      var resizeTimer = 0;
      new ResizeObserver(function () {
        if (resizeTimer) return;
        resizeTimer = requestAnimationFrame(function () {
          resizeTimer = 0;
          remeasure();
        });
      }).observe(mainEl);
    }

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
  function getShareUrl() {
    // All channels, including QR, should share the public portfolio without
    // preview URLs, tracking parameters or a temporary section selection.
    return document.querySelector('link[rel="canonical"]').href;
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

    if (root.open) {
      var next = viewName === 'copied' ? doneBtn : viewName === 'share'
        ? viewShare.querySelector('[data-channel="more"]') : backBtn;
      next.focus();
      dialog.scrollTop = 0;
    }
  }

  function showFeedback(msg) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.style.display = 'block';
  }

  function openSheet() {
    if (root.open) return;
    setView('share');
    root.showModal();
    root.classList.add('is-open');
    closeBtn.focus();
  }

  function closeSheet() {
    root.classList.remove('is-open');
    root.close();
  }

  triggers.forEach(function (btn) {
    btn.addEventListener('click', openSheet);
  });
  root.addEventListener('close', function () {
    if (!root.open) root.classList.remove('is-open');
  });
  closeBtn.addEventListener('click', closeSheet);
  doneBtn.addEventListener('click', closeSheet);
  backdrop.addEventListener('click', closeSheet);
  backBtn.addEventListener('click', function () { setView('share'); });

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
    dialog.appendChild(ta);
    ta.select();
    try {
      var ok = document.execCommand('copy');
      if (ok) {
        setView('copied');
      } else {
        showFeedback('Copy this link manually — ' + text);
      }
    } catch (err) {
      showFeedback('Copy this link manually — ' + text);
    } finally {
      ta.remove();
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
  var qrReady;
  async function generateQr() {
    if (!qrContainer) return;
    currentQrSvg = "";
    downloadQrBtn.disabled = true;
    try {
      if (typeof window.qrcode !== 'function') {
        qrContainer.textContent = 'Preparing QR code…';
        qrReady ??= loadPortfolioVendor('qrcode.min.js');
        await qrReady;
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
      currentQrSvg = '<svg role="img" aria-label="QR code for Hiten Borkar’s portfolio" xmlns="http://www.w3.org/2000/svg" width="' + (n * 10) + '" height="' + (n * 10) + '" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + n + 'v' + n + 'H0z"/><g fill="#090A0F">' + rects + '</g></svg>';
      qrContainer.innerHTML = currentQrSvg;
      downloadQrBtn.disabled = false;
    } catch (e) {
      qrReady = null;
      qrContainer.textContent = 'QR unavailable. Go back to retry or copy the link.';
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

/* Network changes must not cover work that is already on the page. */
(function () {
  var notice = document.getElementById('connectionStatus');
  if (!notice) return;
  var timer;
  function update() {
    clearTimeout(timer);
    notice.textContent = navigator.onLine ? 'Back online' : 'Offline · You can still browse loaded content';
    timer = setTimeout(function () { notice.textContent = ''; }, navigator.onLine ? 2500 : 5500);
  }
  window.addEventListener('offline', update);
  window.addEventListener('online', update);
  if (navigator.onLine === false) update();
})();

/* ── Ambient Spotlight Cursor Follower (Modern Web Guidance) ──────── */
(function initAmbientSpotlight() {
  var motion = window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)');
  var spotlight = document.getElementById('ambientSpotlight');
  var toggle = document.getElementById('ambientToggle');
  if (!spotlight) return;
  var ticking = false;
  var lastX = window.innerWidth / 2;
  var lastY = window.innerHeight * 0.3;

  window.addEventListener('pointermove', function(e) {
    if (motion.matches || toggle?.dataset.paused === 'true') return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (!ticking) {
      window.requestAnimationFrame(function() {
        spotlight.style.transform = 'translate3d(' + lastX + 'px,' + lastY + 'px,0)';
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
  var dayOutput = document.getElementById("calendarDay");
  var selectedDay = null;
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

  var activity = JSON.parse(document.getElementById("activityData").textContent);
  var github = activity.github;
  var leetcode = activity.leetcode;

  var dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
  });

  var submissions = leetcode.counts.reduce(function (sum, n) { return sum + n; }, 0);

  tabGh.querySelector(".activity-matrix-badge").textContent = github.total + " Activity";
  tabLc.querySelector(".activity-matrix-badge").textContent = leetcode.solved + " Solved";

  function renderGrid(isLeetcode, start) {
    var counts = isLeetcode ? leetcode.counts : github.counts;
    var frag = document.createDocumentFragment();
    counts.forEach(function (count, index) {
      var level = isLeetcode ? Math.min(4, Math.ceil(Math.log2(count + 1))) : github.levels[index];
      var cell = document.createElement("div");
      cell.className = "activity-matrix-cell lvl-" + level;
      cell.dataset.count = count;
      cell.dataset.date = dateFormat.format(start + index * 86400000);
      cell.dataset.type = isLeetcode ? "submission" : "contribution";
      frag.appendChild(cell);
    });

    grid.replaceChildren(frag);
  }

  var tabs = [tabGh, tabLc];
  var panel = document.getElementById("activityPanel");
  var container = document.getElementById("activityMatrixSection");

  function renderWeek(counts, unit) {
    var week = counts.slice(-7);
    var peak = Math.max(1, ...week);
    var total = week.reduce(function (a, b) { return a + b; }, 0);
    document.getElementById("activityWeekTotal").textContent =
      total + " " + unit + (total === 1 ? "" : "s") + " · Last 7 days";
    document.getElementById("activityBars").replaceChildren(...week.map(function (n) {
      var bar = document.createElement("i");
      bar.style.height = (n / peak * 100) + "%";
      if (!n) bar.style.opacity = "0.32";
      return bar;
    }));
  }

  // Tallyfold desk tabs share one panel here, with totals from the same snapshot.
  function setView(tab) {
    var isLc = tab === tabLc;
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", selected);
      item.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    container.dataset.source = tab.dataset.tab;
    renderWeek(isLc ? leetcode.counts : github.counts, isLc ? "submission" : "contribution");

    clearDay();
    var dates = isLc ? leetcode : activity;
    var start = Date.parse(dates.start);
    var range = dateFormat.format(start) + " – " + dateFormat.format(Date.parse(dates.end));
    if (isLc && leetcode.end !== leetcode.totalsDate) {
      range += " · Solved total as of " + dateFormat.format(Date.parse(leetcode.totalsDate));
      document.getElementById("activityWeekTotal").textContent =
        document.getElementById("activityWeekTotal").textContent.replace("Last 7 days", "Week ending " + dateFormat.format(Date.parse(leetcode.end)));
    }
    renderGrid(isLc, start);
    caption.textContent = (isLc ? submissions + " submissions" : github.total + " contributions") + " · " + range;
    grid.setAttribute("aria-label", (isLc ? "LeetCode " : "GitHub ") + caption.textContent);
    metricTotal.textContent = isLc ? leetcode.solved : github.total;
    metricTotalLbl.textContent = isLc ? "Problems Solved" : "Total Contributions";
    metricStreak.textContent = (isLc ? leetcode.streak : github.current) + " Days";
    metricStreakLbl.textContent = isLc ? "Longest Streak" : "Current Streak";
    metricBestStreak.textContent = (isLc ? leetcode.active : github.longest) + " Days";
    metricBestStreakLbl.textContent = isLc ? "Total Active Days" : "Longest Streak";
    metricRate.textContent = isLc
      ? leetcode.easy + "E / " + leetcode.medium + "M / " + leetcode.hard + "H"
      : github.repos + " Repos";
    metricRateLbl.textContent = isLc ? "Easy / Medium / Hard" : "Public Repositories";
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { setView(tab); });
    tab.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!step && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var next = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + step + tabs.length) % tabs.length;
      setView(tabs[next]);
      tabs[next].focus();
    });
  });
  setView(tabGh);

  // One tab stop for the calendar, regardless of how many days are shown.
  function clearDay() {
    selectedDay?.classList.remove('is-selected');
    selectedDay = null;
    if (dayOutput) dayOutput.textContent = '';
    tooltip?.classList.remove('is-visible');
  }

  if (tooltip && container) {
    var calendar = grid.parentElement;
    function showDay(cell, keyboard) {
      if (!cell) return;
      selectedDay?.classList.remove('is-selected');
      selectedDay = cell;
      if (keyboard) {
        cell.classList.add('is-selected');
        cell.scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
      }
      var count = parseInt(cell.dataset.count, 10);
      var date = cell.dataset.date;
      var label = (count || "No") + " " + cell.dataset.type + (count === 1 ? "" : "s") + " on " + date;

      if (keyboard && dayOutput) dayOutput.textContent = label;
      tooltip.textContent = label;
      tooltip.classList.add("is-visible");

      var cRect = container.getBoundingClientRect();
      var cellRect = cell.getBoundingClientRect();
      var pad = Math.min(Math.max(84, tooltip.offsetWidth / 2 + 4), cRect.width / 2);
      var rawLeft = cellRect.left - cRect.left + cellRect.width / 2;
      var left = Math.max(pad, Math.min(rawLeft, cRect.width - pad));
      var top = cellRect.top - cRect.top;

      tooltip.style.left = left + "px";
      tooltip.style.top = top + "px";
    }

    grid.addEventListener('pointerover', function (event) {
      if (event.pointerType !== 'touch') showDay(event.target.closest('.activity-matrix-cell'), false);
    });
    grid.addEventListener('click', function (event) {
      showDay(event.target.closest('.activity-matrix-cell'), false);
    });
    grid.addEventListener('pointerleave', function (event) {
      if (event.pointerType !== 'touch' && !selectedDay?.classList.contains('is-selected')) clearDay();
    });
    document.addEventListener('pointerdown', function (event) {
      if (selectedDay && !grid.contains(event.target)) clearDay();
    }, { passive: true });
    calendar.addEventListener('blur', clearDay);
    calendar.addEventListener('focus', function () {
      if (calendar.matches(':focus-visible')) showDay(grid.lastElementChild, true);
    });
    calendar.addEventListener('keydown', function (event) {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === 'Escape') return clearDay();
      var last = grid.childElementCount - 1;
      var index = selectedDay ? Array.prototype.indexOf.call(grid.children, selectedDay) : last;
      var destinations = {
        ArrowUp: index - 1, ArrowDown: index + 1,
        ArrowLeft: index - 7, ArrowRight: index + 7,
        Home: 0, End: last
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      showDay(grid.children[Math.max(0, Math.min(last, destinations[event.key]))], true);
    });
  }
})();
