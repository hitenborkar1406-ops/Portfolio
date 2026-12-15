/* main.js — Obsidian & Gold Portfolio Motion System */

// The homepage uses native anchors and the CSS scroll offset for all jumps.
(function () {
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('siteLinks');
  if (toggle && links) {
    const close = () => toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    document.addEventListener('click', event => {
      if (!toggle.contains(event.target)) close();
    });
    document.addEventListener('focusin', event => {
      if (!links.contains(event.target) && event.target !== toggle) close();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        close();
        toggle.focus();
      }
    });
  }

  const terminal = document.getElementById('terminal');
  const switcher = document.getElementById('terminalToggle');
  if (terminal && switcher) {
    switcher.hidden = false;
    switcher.addEventListener('click', () => {
      terminal.hidden = !terminal.hidden;
      terminal.previousElementSibling.hidden = !terminal.hidden;
      switcher.setAttribute('aria-expanded', String(!terminal.hidden));
      switcher.querySelector('span').textContent = terminal.hidden ? 'Terminal' : 'Portrait';
    });
  }

  const theme = document.getElementById('theme-toggle');
  if (theme) {
    function syncTheme() {
      const dark = document.documentElement.dataset.theme === 'dark';
      theme.setAttribute('aria-pressed', String(dark));
      theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
    syncTheme();
    theme.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('portfolio-theme', next); } catch {}
      syncTheme();
    });
  }
})();

/* ── Active Nav Links & Progress Rail Tracker ──────── */
(function () {
  var sections = document.querySelectorAll('section[id], header[id]');
  var navLinks = document.querySelectorAll('.site-links a');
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

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        currentId = 'contact';
      } else if (!currentId && window.pageYOffset < 300) {
        currentId = 'hero';
      }

      if (currentId) {
        navLinks.forEach(function (link) {
          var href = link.getAttribute('href');
          var isActive = href === '#' + currentId;
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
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
  var railMainEl = document.getElementById('mainContent');
  if (railMainEl && window.ResizeObserver) {
    new ResizeObserver(function () {
      measureSections();
      onScroll();
    }).observe(railMainEl);
  }
  onScroll();

  /* Rail dots smooth scroll click */
  if (railDots.length) {
    railDots.forEach(function (dot) {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = dot.getAttribute('data-target');
        var targetEl = document.getElementById(targetId);
        if (targetEl) {
          window.location.hash = targetId;
        }
      });
    });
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

/* ── ShareSheet Dialog Controller ──────────────────── */
(function () {
  var root = document.getElementById('shareSheetRoot');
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

  var triggers = document.querySelectorAll('#shareSheetTrigger');

  if (!root || !dialog) return;

  var currentQrSvg = '';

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
    if (root.classList.contains('is-open')) {
      const target = viewName === 'copied' ? doneBtn : viewName === 'share' ? closeBtn : backBtn;
      target.focus();
    }
  }

  function showFeedback(msg) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.style.display = 'block';
  }

  function openSheet() {
    setView('share');
    root.showModal();
    root.classList.add('is-open');
    closeBtn.focus();
  }

  function closeSheet() {
    root.classList.remove('is-open');
    root.close();
  }

  triggers.forEach(btn => btn.addEventListener('click', openSheet));
  closeBtn.addEventListener('click', closeSheet);
  doneBtn.addEventListener('click', closeSheet);
  root.addEventListener('cancel', closeSheet);
  root.addEventListener('click', event => {
    if (event.target === root) closeSheet();
  });
  backBtn.addEventListener('click', () => setView('share'));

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
    if (!root.open) return;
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
      cell.dataset.type = isLeetcode ? "submission" : "contribution";
      frag.appendChild(cell);
    });

    grid.appendChild(frag);
    // Keep the latest weeks visible when the chart overflows on phones.
    grid.parentElement.scrollLeft = grid.parentElement.scrollWidth;
  }

  function setView(tab) {
    var isLc = tab === "leetcode";

    if (tabGh && tabLc) {
      tabGh.classList.toggle("is-active", !isLc);
      tabGh.setAttribute("aria-pressed", !isLc);
      tabLc.classList.toggle("is-active", isLc);
      tabLc.setAttribute("aria-pressed", isLc);
    }

    if (!isLc) {
      renderGrid(GITHUB_DATA, false);
      if (caption) caption.textContent = "492 contributions · Nov 23, 2025 – Nov 23, 2026";
      if (metricTotal) metricTotal.textContent = "492";
      if (metricTotalLbl) metricTotalLbl.textContent = "Total Contributions";
      if (metricStreak) metricStreak.textContent = "48 Days";
      if (metricStreakLbl) metricStreakLbl.textContent = "Streak at snapshot";
      if (metricBestStreak) metricBestStreak.textContent = "52 Days";
      if (metricBestStreakLbl) metricBestStreakLbl.textContent = "Longest Streak";
      if (metricRate) metricRate.textContent = "11 Repos";
      if (metricRateLbl) metricRateLbl.textContent = "Public Repositories";
    } else {
      renderGrid(LEETCODE_DATA, true);
      if (caption) caption.textContent = "Submission activity · Nov 23, 2025 – Nov 23, 2026";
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
      var isProblem = cell.dataset.type === "submission";

      var label = count === 0
        ? ("No " + (isProblem ? "submissions" : "contributions") + " on " + date)
        : (count + (isProblem ? (count === 1 ? " submission" : " submissions") : (count === 1 ? " contribution" : " contributions")) + " on " + date);

      tooltip.textContent = label;
      tooltip.classList.add("is-visible");

      var cRect = container.getBoundingClientRect();
      var cellRect = cell.getBoundingClientRect();
      var pad = Math.min(Math.max(84, tooltip.offsetWidth / 2 + 8), cRect.width / 2);
      var rawLeft = cellRect.left - cRect.left + cellRect.width / 2;
      var left = Math.max(pad, Math.min(rawLeft, cRect.width - pad));
      var top = cellRect.top - cRect.top;

      tooltip.style.left = left + "px";
      tooltip.style.top = top + "px";
    });

    grid.addEventListener("pointerleave", function () {
      tooltip.classList.remove("is-visible");
    });
  }
})();
