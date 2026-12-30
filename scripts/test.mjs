import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { refreshCalendar } from "./leetcode-calendar.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const EXPECTED_BUNDLES = [
  "runtime",
  "portfolio-intro",
  "projects-bookshelf",
  "stack-spiral",
  "activity-reveal",
  "traffic-wave",
  "profiles-grid",
  "hero-showcase",
  "formula-stream",
  "about-interactive",
  "contact-fx",
  "achievements-fx",
  "navigation-ui",
  "sunset-velocity",
];

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function stripQueryHash(ref) {
  return ref.split("?")[0].split("#")[0];
}

function collectLocalRefs(html) {
  const refs = [];
  const attrRegex = /\b(?:href|src)\s*=\s*"([^"]+)"/gi;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const raw = match[1].trim();
    if (
      !raw ||
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:") ||
      raw.startsWith("data:") ||
      raw.startsWith("#")
    ) {
      continue;
    }
    refs.push(stripQueryHash(raw));
  }
  return refs;
}

function createDomWithPolyfills(html, url = "http://localhost/index.html") {
  const dom = new JSDOM(html, {
    url,
    pretendToBeVisual: true,
    runScripts: "outside-only",
  });
  const { window } = dom;

  window.matchMedia =
    window.matchMedia ||
    ((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return false;
      },
    }));

  window.IntersectionObserver = class IntersectionObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  window.ResizeObserver = class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  // JSDOM does not implement native modal methods or method="dialog" submission.
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  window.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new window.Event("close"));
  };
  window.document.addEventListener("submit", event => {
    if (event.target.getAttribute("method") === "dialog") {
      event.preventDefault();
      event.target.closest("dialog").close();
    }
  });

  window.HTMLElement.prototype.scrollIntoView = function () {};
  window.HTMLElement.prototype.animate = function () {
    return { cancel() {}, finished: Promise.resolve() };
  };

  window.HTMLCanvasElement.prototype.getContext = function (kind) {
    if (kind !== "2d") return null;
    return new Proxy(
      {
        canvas: this,
        createLinearGradient: () => ({ addColorStop() {} }),
        createRadialGradient: () => ({ addColorStop() {} }),
        measureText: (txt = "") => ({ width: String(txt).length * 7 }),
      },
      {
        get(target, prop) {
          if (prop in target) return target[prop];
          return () => {};
        },
      }
    );
  };

  // Run one synchronous animation frame callback if needed, avoid infinite loops.
  let rafId = 0;
  window.requestAnimationFrame = () => ++rafId;
  window.cancelAnimationFrame = () => {};

  if (!window.navigator.clipboard) {
    let copiedBuffer = "";
    Object.defineProperty(window.navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (txt) => {
          copiedBuffer = String(txt);
        },
        readText: async () => copiedBuffer,
      },
    });
  }

  return dom;
}

function runScript(dom, relPath, runtimeErrors) {
  const code = readText(relPath);
  const context = dom.getInternalVMContext();
  try {
    vm.runInContext(code, context, { filename: relPath });
  } catch (err) {
    runtimeErrors.push(`${relPath}: ${err?.message || err}`);
  }
}

async function flushMicrotasks(ms = 30) {
  await new Promise((r) => setTimeout(r, ms));
}

function runStaticChecks() {
  const indexHtml = readText("index.html");
  const notFoundHtml = readText("404.html");

  for (const [pageName, html] of [
    ["index.html", indexHtml],
    ["404.html", notFoundHtml],
  ]) {
    const refs = collectLocalRefs(html);
    assert.ok(refs.length > 0, `${pageName} should contain local asset references`);
    for (const ref of refs) {
      const resolved = path.join(ROOT, ref);
      assert.ok(fs.existsSync(resolved), `${pageName} broken local reference: ${ref}`);
    }

    assert.equal(html.includes("projects.html"), false, `${pageName} must not link to deleted projects.html`);
    assert.equal(html.includes("spring-text"), false, `${pageName} must not reference removed spring-text`);
    assert.equal(/\bsrc\s*=\s*"main\.js/i.test(html), false, `${pageName} must load scripts/main.js instead of root main.js`);
    assert.equal(/\bhref\s*=\s*"(?:style|base|tokens)\.css/i.test(html), false, `${pageName} must load styles/*.css instead of root CSS`);
  }

  for (const name of EXPECTED_BUNDLES) {
    assert.ok(
      fs.existsSync(path.join(ROOT, `assets/bundles/${name}.bundle.js`)),
      `Missing bundle: assets/bundles/${name}.bundle.js`
    );
  }
  assert.ok(
    fs.existsSync(path.join(ROOT, "assets/bundles/portfolio-intro.bundle.css")),
    "Missing CSS bundle: assets/bundles/portfolio-intro.bundle.css"
  );

  // Verify every #rail dot points to a real element ID in index.html.
  const indexDom = new JSDOM(indexHtml);
  const railDots = indexDom.window.document.querySelectorAll("#rail .rail__dot");
  assert.ok(railDots.length >= 6, "Expected section rail dots in index.html");
  for (const dot of railDots) {
    const target = dot.getAttribute("data-target");
    assert.ok(target, "Rail dot missing data-target");
    assert.equal(dot.getAttribute("href"), "#" + target);
    assert.ok(
      indexDom.window.document.getElementById(target),
      `Rail dot data-target="${target}" does not match any ID in index.html`
    );
  }
  assert.ok(
    indexDom.window.document.querySelector('#rail .rail__dot[data-target="my-stack"]'),
    'Rail dot for stack section should target "my-stack"'
  );
  indexDom.window.close();
}

async function runMainAndVendorDomChecks() {
  const html = readText("index.html");
  const dom = createDomWithPolyfills(html, "http://localhost/index.html");
  const errors = [];
  dom.window.addEventListener("error", (ev) => errors.push(ev.message));

  runScript(dom, "scripts/main.js", errors);

  const { document } = dom.window;
  const theme = document.getElementById("theme-toggle");
  theme.click();
  assert.equal(document.documentElement.dataset.theme, "light", "Theme should work before the ink script loads");
  assert.equal(dom.window.localStorage.getItem("portfolio-theme"), "light");
  const ink = document.querySelector('script[src*="ink-theme.js"]');
  assert.ok(ink?.async);
  runScript(dom, "assets/vendor/ink-theme.js", errors);
  ink.dispatchEvent(new dom.window.Event("load"));
  await flushMicrotasks();
  theme.click();
  assert.equal(document.documentElement.dataset.theme, "dark", "The enhanced theme control must toggle only once");
  assert.ok(document.querySelector(".nav__display-controls #theme-toggle"),
    "The ink theme script must leave the working theme control in the navigation");

  // Verify Activity Matrix rendered cells & tooltip clamping.
  const cells = document.querySelectorAll("#activityMatrixGrid .activity-matrix-cell");
  const { start, end, github, leetcode } = JSON.parse(document.getElementById("activityData").textContent);
  const days = (Date.parse(end) - Date.parse(start)) / 86400000 + 1;
  const lastDate = new Date(end).toLocaleDateString("en-US", {
    timeZone: "UTC", year: "numeric", month: "short", day: "numeric",
  });
  assert.equal(new Date(start).getUTCDay(), 0, "Calendar should start on a Sunday");
  assert.ok(days >= 365 && days <= 372);
  assert.equal(cells.length, days);
  assert.equal(cells[days - 1].dataset.date, lastDate);
  assert.deepEqual(Array.from(cells, cell => Number(cell.dataset.count)), github.counts);
  assert.equal(github.counts.reduce((a, b) => a + b, 0), github.total);
  assert.equal(document.getElementById("metricTotal").textContent, String(github.total));
  assert.ok(document.getElementById("activityMatrixCaption").textContent.includes(lastDate));

  const matrixContainer = document.getElementById("activityMatrixSection");
  assert.equal(matrixContainer.dataset.source, "github");
  cells.forEach((cell, i) => assert.ok(cell.classList.contains("lvl-" + github.levels[i])));
  const matrixTooltip = document.getElementById("activityTooltip");
  const calendar = document.querySelector(".activity-matrix-scroll");
  const explore = key => calendar.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key }));
  explore("End");
  assert.match(document.getElementById("calendarDay").textContent, /contribution/);
  assert.ok(matrixTooltip.textContent.endsWith(lastDate));
  explore("ArrowLeft");
  assert.ok(matrixTooltip.textContent.endsWith(cells[days - 8].dataset.date));
  explore("Home");
  assert.ok(matrixTooltip.textContent.endsWith(cells[0].dataset.date));
  explore("Escape");
  assert.equal(document.getElementById("calendarDay").textContent, "");
  matrixContainer.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 220, right: 400, bottom: 220 });
  const firstCell = cells[0];
  firstCell.getBoundingClientRect = () => ({ left: 2, top: 20, width: 10, height: 10, right: 12, bottom: 30 });
  firstCell.dispatchEvent(new dom.window.MouseEvent("pointerover", { bubbles: true }));
  assert.ok(matrixTooltip.classList.contains("is-visible"), "Activity tooltip should appear on hover");
  assert.ok(parseFloat(matrixTooltip.style.left) >= 84, `Tooltip left (${matrixTooltip.style.left}) should stay clamped inside left bound`);

  const tabGithub = document.getElementById("tabGithub");
  const tabLeetcode = document.getElementById("tabLeetcode");
  const weekly = counts => counts.slice(-7).reduce((sum, n) => sum + n, 0);
  assert.equal(document.querySelectorAll("#activityBars i").length, 7);
  assert.ok(document.getElementById("activityWeekTotal").textContent.startsWith(weekly(github.counts) + " "));
  tabGithub.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "ArrowRight" }));
  assert.equal(document.activeElement, tabLeetcode);
  assert.equal(tabGithub.tabIndex, -1);
  assert.equal(document.getElementById("activityPanel").getAttribute("aria-labelledby"), "tabLeetcode");
  assert.ok(document.getElementById("activityWeekTotal").textContent.startsWith(weekly(leetcode.counts) + " "));
  const submissions = document.querySelectorAll("#activityMatrixGrid .activity-matrix-cell");
  assert.equal(matrixContainer.dataset.source, "leetcode");
  submissions.forEach((cell, i) => {
    const count = leetcode.counts[i];
    const level = [1, 2, 4, 8].filter(min => count >= min).length;
    assert.ok(cell.classList.contains("lvl-" + level));
  });
  assert.equal(submissions.length, (Date.parse(leetcode.end) - Date.parse(leetcode.start)) / 86400000 + 1);
  assert.deepEqual(Array.from(submissions, cell => Number(cell.dataset.count)), leetcode.counts);
  assert.equal(document.getElementById("metricTotal").textContent, String(leetcode.solved));
  assert.equal(leetcode.solved, leetcode.easy + leetcode.medium + leetcode.hard);
  assert.equal(leetcode.active, leetcode.counts.filter(Boolean).length);
  const latest = submissions[submissions.length - 1];
  latest.dispatchEvent(new dom.window.MouseEvent("pointerover", { bubbles: true }));
  assert.ok(matrixTooltip.textContent.includes("submission"));
  assert.ok(matrixTooltip.textContent.endsWith(new Date(leetcode.end).toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric", timeZone: "UTC"})));
  document.getElementById("tabGithub").click();
  assert.equal(document.getElementById("metricTotal").textContent, String(github.total));

  // Verify Share Sheet opens and closes.
  const shareTrigger = document.getElementById("shareSheetTrigger");
  const shareSheet = document.getElementById("shareSheetRoot");
  const shareClose = document.getElementById("shareSheetClose");
  shareTrigger.click();
  assert.equal(shareSheet.classList.contains("is-open"), true, "Share sheet should open on click");
  assert.ok(shareSheet.open);
  assert.equal(document.activeElement, shareClose);
  assert.equal(document.querySelector('script[src*="qrcode.min.js"]'), null);
  shareSheet.querySelector('[data-channel="more"]').click();
  shareSheet.querySelector('[data-action="qr"]').click();
  const firstQr = document.querySelector('script[src*="qrcode.min.js"]');
  assert.ok(firstQr?.async);
  firstQr.dispatchEvent(new dom.window.Event("error"));
  await flushMicrotasks();
  assert.match(document.getElementById("shareSheetQrContainer").textContent, /unavailable/);
  assert.ok(document.getElementById("shareSheetDownloadQr").disabled);
  document.getElementById("shareSheetBack").click();
  shareSheet.querySelector('[data-channel="more"]').click();
  shareSheet.querySelector('[data-action="qr"]').click();
  const secondQr = Array.from(document.querySelectorAll('script[src*="qrcode.min.js"]')).at(-1);
  assert.notEqual(firstQr, secondQr);
  runScript(dom, "assets/vendor/qrcode.min.js", errors);
  secondQr.dispatchEvent(new dom.window.Event("load"));
  await flushMicrotasks();
  assert.ok(shareSheet.querySelector("#shareSheetQrContainer svg"));
  assert.equal(document.getElementById("shareSheetDownloadQr").disabled, false);
  assert.equal(document.activeElement.id, "shareSheetBack");
  document.getElementById("shareSheetBack").click();
  shareSheet.querySelector('[data-channel="link"]').click();
  await flushMicrotasks();
  assert.equal(await dom.window.navigator.clipboard.readText(), "https://hitenborkar1406-ops.github.io/Portfolio/");
  assert.equal(document.activeElement.id, "shareSheetDone");
  shareClose.click();
  assert.equal(shareSheet.open, false);
  assert.equal(shareSheet.classList.contains("is-open"), false, "Share sheet should close on close button");

  assert.deepEqual(errors, [], `Unexpected errors in main.js DOM check: ${errors.join("; ")}`);
  dom.window.close();
}

function runIntroChecks() {
  const html = readText('index.html');
  // Observe the lazy imports without starting a WebGL renderer in JSDOM.
  const loader = readText('scripts/features.js').replace('import(', 'window.loadBundle(');
  for (const { hash = '', reduced = false, saveData = false, starts, reload = false, portrait = false } of [
    { starts: true },
    { starts: true, portrait: true },
    { starts: true, reload: true },
    { hash: '#achievements', starts: false },
    { reduced: true, starts: false },
    { saveData: true, starts: false },
    { hash: '#intro', reduced: true, saveData: true, starts: true },
  ]) {
    const dom = createDomWithPolyfills(html, 'https://example.org/Portfolio/' + hash);
    const { window } = dom;
    const { document } = window;
    const intro = document.getElementById('portfolioIntroMount');
    const replay = document.getElementById('replayIntro');
    const imports = [];
    Object.defineProperty(document, 'currentScript', { value: document.querySelector('script[src^="scripts/features.js"]') });
    Object.defineProperty(window.navigator, 'connection', { value: { saveData } });
    Object.defineProperty(window.navigator, 'hardwareConcurrency', { value: 4 });
    window.matchMedia = query => ({ matches: query.includes('reduced-motion') ? reduced : portrait });
    window.performance.getEntriesByType = () => [{ type: reload ? 'reload' : 'navigate' }];
    window.localStorage.setItem('hb.introSeen', '1');
    window.loadBundle = async path => imports.push(path);
    window.scrollTo = ({ top }) => { window.scrollY = top; };
    window.requestAnimationFrame = fn => fn();
    vm.runInContext(document.getElementById("introStartup").textContent, dom.getInternalVMContext());
    const preload = document.querySelector('link[rel="modulepreload"]');
    const still = document.querySelector('link[rel="preload"][as="image"]');
    assert.equal(!!preload, starts, "Only auto-starting visits should fetch the scene");
    assert.equal(!!still, starts, "Bypassing the intro must skip its preview download too");
    if (starts) {
      for (const link of [preload, still]) {
        assert.ok(fs.existsSync(path.join(ROOT, stripQueryHash(link.getAttribute("href")))));
      }
      assert.ok(still.href.endsWith(portrait ? 'intro-portrait.webp' : 'intro-wide.webp'));
    }
    assert.equal(document.querySelector(".intro-preview").hidden, !starts);
    vm.runInContext(loader, dom.getInternalVMContext());

    const count = () => imports.filter(path => path.includes('/portfolio-intro.bundle.js')).length;
    assert.equal(count(), Number(starts), 'Unexpected startup at ' + window.location.href);
    if (starts) assert.equal(imports[0], preload.href, "The live scene should reuse the preloaded URL");
    assert.equal(replay.hidden, false);
    if (reload) {
      window.scrollY = 1400;
      window.dispatchEvent(new window.Event('pageshow'));
      assert.equal(window.scrollY, 0, 'A home reload should reveal the intro after a previous skip');
    }
    if (hash === '#achievements') {
      window.history.replaceState(null, '', '#intro');
      window.dispatchEvent(new window.Event('hashchange'));
      assert.equal(count(), 1, 'The intro link should also open within the same tab');
    }
    replay.click();
    assert.equal(count(), 1, 'Replay should load the intro at most once');
    intro.dispatchEvent(new window.Event('intro-unavailable'));
    assert.ok(document.querySelector('.intro-preview:not([hidden])[href="#mainContent"]'));
    dom.window.close();
  }
}

async function runRecoveryChecks() {
  const html = readText("index.html");
  const dom = createDomWithPolyfills(html, "https://example.org/Portfolio/#projects");
  const { window } = dom;
  const { document } = window;
  const basicLinks = document.querySelectorAll("#projects a");
  assert.equal(basicLinks.length, 4, "Demos and source code must be linked before JavaScript runs");
  assert.equal(document.querySelectorAll('#achievements a[href$=".pdf"]').length, 2);
  assert.ok(document.querySelector('#contactFormMount a[href^="mailto:"]'));
  assert.ok(document.querySelector('.basic-name').textContent.includes("Borkar"));
  const urls = [];
  Object.defineProperty(document, "currentScript", { value: document.querySelector('script[src^="scripts/features.js"]') });
  const loader = readText("scripts/features.js").replace("import(", "window.loadBundle(");
  let release;
  const delayedDownload = new Promise(resolve => { release = resolve; });
  window.loadBundle = async url => {
    urls.push(url);
    if (urls.length === 1) await delayedDownload;
    if (urls.length < 3) throw new Error("Simulated interruption");
    document.getElementById("projectsBookshelfMount").textContent = "Loaded";
  };
  vm.runInContext(loader, dom.getInternalVMContext());
  await flushMicrotasks(550);
  assert.equal(document.querySelectorAll("#projects a").length, 4, "Keep project links usable during a slow download");
  assert.equal(document.querySelector("#projects .basic-content button"), null);
  release();
  await flushMicrotasks();
  const retry = document.querySelector("#projects .basic-content button");
  assert.ok(retry, "A failed section should offer a retry");
  assert.equal(document.querySelectorAll("#projects a").length, 4);
  retry.click();
  await flushMicrotasks();
  assert.equal(retry.disabled, false);
  window.dispatchEvent(new window.Event("online"));
  await flushMicrotasks();
  assert.equal(new Set(urls).size, 3, "Retries must not reuse a failed module URL");
  assert.equal(document.getElementById("projectsBookshelfMount").textContent, "Loaded");
  window.dispatchEvent(new window.Event("online"));
  assert.equal(urls.length, 3, "A recovered feature must not remount on reconnect");
  dom.window.close();
}

function runBackgroundChecks() {
  const dom = createDomWithPolyfills(readText("index.html"));
  const { window } = dom;
  const { document } = window;
  const canvas = document.getElementById("ambientCurrent");
  const toggle = document.getElementById("ambientToggle");
  const errors = [];
  assert.ok(document.querySelector('script[src^="scripts/background.js"]'));
  assert.ok(canvas.closest('[aria-hidden="true"]'));
  assert.ok(!toggle.closest('[aria-hidden="true"]'));

  const getContext = canvas.getContext;
  canvas.getContext = () => null;
  runScript(dom, "scripts/background.js", errors);
  assert.ok(toggle.hidden, "No playback control when canvas is unavailable");
  assert.ok(!document.documentElement.classList.contains("has-current"));
  canvas.getContext = getContext;

  // Drive visibility and frames explicitly so the test needs no real clock.
  const intersections = new Map();
  window.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; }
    observe(node) { intersections.set(node.id, this.callback); }
  };
  let nextFrame = null;
  window.requestAnimationFrame = (callback) => { nextFrame = callback; return 1; };
  window.cancelAnimationFrame = () => { nextFrame = null; };
  window.matchMedia = (query) => ({
    matches: query.includes("prefers-reduced-motion"), addEventListener() {}
  });
  Object.defineProperty(canvas, "clientWidth", { value: 390 });
  Object.defineProperty(canvas, "clientHeight", { value: 844 });
  runScript(dom, "scripts/background.js", errors);
  assert.deepEqual(errors, []);
  assert.equal(nextFrame, null, "Do not draw during the intro");
  const mainVisible = intersections.get("mainContent");
  const heroVisible = intersections.get("hero");
  mainVisible([{ isIntersecting: true }]);
  heroVisible([{ intersectionRatio: 0.8 }]);
  assert.ok(canvas.classList.contains("is-hero"));
  assert.equal(toggle.hidden, false);
  assert.equal(toggle.getAttribute("aria-label"), "Play background animation");
  nextFrame(100);
  assert.equal(canvas.width, 390);
  assert.equal(nextFrame, null, "Reduced motion should render one still frame");
  toggle.click();
  assert.equal(toggle.getAttribute("aria-label"), "Pause background animation");
  nextFrame(150);
  assert.ok(nextFrame, "Playing should keep drawing");
  toggle.click();
  assert.equal(nextFrame, null);
  toggle.click();
  heroVisible([{ intersectionRatio: 0 }]);
  assert.ok(!canvas.classList.contains("is-hero"));
  mainVisible([{ isIntersecting: false }]);
  assert.equal(nextFrame, null);
  dom.window.close();
}

async function runStudyLinks() {
  for (const slug of ["smart-traffic", "iv-monitor", "unknown"]) {
    const dom = createDomWithPolyfills(readText("index.html"),
      `https://example.org/Portfolio/?ref=cv&study=${slug}#projects`);
    const { document, location, navigator } = dom.window;
    const errors = [];
    runScript(dom, "assets/bundles/runtime.bundle.js", errors);
    runScript(dom, "assets/bundles/projects-bookshelf.bundle.js", errors);
    const deadline = Date.now() + 3000;
    while (!document.querySelector(".study") && Date.now() < deadline) await flushMicrotasks(20);
    assert.deepEqual(errors, []);
    const dialog = document.querySelector(".study");
    assert.equal(dialog.open, slug !== "unknown");
    if (dialog.open) {
      const active = document.querySelector('.projects-bookshelf-tab[aria-selected="true"]');
      assert.equal(active.id, slug === "smart-traffic" ? "project-tab-0" : "project-tab-1");
      assert.ok(active.textContent.includes(dialog.querySelector("h2").textContent));
      const copy = dialog.querySelector(".dialog-actions button");
      const expected = `https://hitenborkar1406-ops.github.io/Portfolio/?study=${slug}#projects`;
      copy.click();
      await flushMicrotasks();
      assert.equal(await navigator.clipboard.readText(), expected);
      navigator.clipboard.writeText = async () => { throw new Error("Clipboard denied"); };
      copy.click();
      await flushMicrotasks();
      assert.equal(dialog.querySelector("input").value, expected);
      dialog.close();
      assert.equal(location.href, "https://example.org/Portfolio/?ref=cv#projects");
    }
    dom.window.close();
  }
}

async function runReactComponentChecks() {
  const html = readText("index.html");
  const dom = createDomWithPolyfills(html, "http://localhost/index.html");
  const errors = [];
  dom.window.addEventListener("error", (ev) => errors.push(ev.message));

  for (const relBundle of [
    "assets/bundles/runtime.bundle.js",
    "assets/bundles/navigation-ui.bundle.js",
    "assets/bundles/activity-reveal.bundle.js",
    "assets/bundles/stack-spiral.bundle.js",
    "assets/bundles/projects-bookshelf.bundle.js",
    "assets/bundles/hero-showcase.bundle.js",
    "assets/bundles/achievements-fx.bundle.js",
    "assets/bundles/about-interactive.bundle.js",
    "assets/bundles/contact-fx.bundle.js",
    "assets/bundles/profiles-grid.bundle.js",
  ]) {
    runScript(dom, relBundle, errors);
  }

  const { document } = dom.window;
  // The independent React roots may commit in separate tasks on a busy runner.
  const mounted = [
    ".tubelight-nav__item", ".stack-spiral-stage canvas", ".study-links button",
    ".hero-auth-card", ".ach-honor-tab", ".course-row", ".contact-form-card",
    "#profilesStaggeredMount .profile-spotlight-card__chips",
  ];
  const deadline = Date.now() + 5000;
  while (mounted.some(selector => !document.querySelector(selector)) && Date.now() < deadline) {
    await flushMicrotasks(20);
  }
  assert.deepEqual(errors, []);
  for (const selector of mounted) {
    assert.ok(document.querySelector(selector), `Missing React content: ${selector}`);
  }

  assert.equal(document.querySelector('.tubelight-nav__item[aria-current]'), null,
    "Landing on the hero must not mark Projects as the active section");
  const { github, leetcode } = JSON.parse(document.getElementById("activityData").textContent);
  const profiles = document.getElementById("profilesStaggeredMount").textContent;
  assert.ok(profiles.includes(`${github.total} Contribs`));
  assert.ok(profiles.includes(`${leetcode.solved} Solved`));

  // 1. My Stack contains only the animated cards and their playback control.
  const stack = document.querySelector('#stackSpiralMount');
  assert.ok(stack.querySelector('.stack-spiral-stage canvas'));
  assert.equal(stack.textContent.trim(), "");
  const toggle = stack.querySelector('button[aria-label="Pause stack animation"]');
  toggle.click();
  await flushMicrotasks();
  assert.equal(toggle.getAttribute("aria-label"), "Play stack animation");
  toggle.click();
  await flushMicrotasks();
  assert.equal(toggle.getAttribute("aria-label"), "Pause stack animation");

  const spiral = stack.querySelector("canvas");
  const press = key => spiral.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key, bubbles: true }));
  press("Home");
  await flushMicrotasks();
  assert.match(stack.textContent, /C\+\+/);
  press("ArrowRight");
  await flushMicrotasks();
  assert.match(stack.textContent, /Python/);
  press("Escape");
  await flushMicrotasks();
  assert.equal(stack.textContent.trim(), "");

  // 2. ContactFormCard validation + clipboard fallback
  const form = document.querySelector(".contact-form-card");
  assert.ok(form, "ContactFormCard form should mount");
  form.dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
  await flushMicrotasks(20);
  assert.ok(document.querySelector(".contact-form-error"), "Submitting empty contact form should show validation error");
  assert.equal(document.activeElement, form.elements.namedItem("name"));
  assert.equal(document.activeElement.getAttribute("aria-describedby"), "contact-error");
  assert.equal(document.activeElement.getAttribute("aria-invalid"), "true");

  const copyBtn = document.querySelector(".contact-form-copy");
  assert.ok(copyBtn, "Copy Draft button should exist");
  copyBtn.click();
  await flushMicrotasks(30);
  assert.match(copyBtn.textContent, /Copied to Clipboard/i, "Copy Draft should confirm clipboard copy");

  // Intercept the transport. No network or real mail is required in CI.
  let sent = 0;
  dom.window.fetch = async (url, options) => {
    assert.match(url, /^https:\/\/formsubmit\.co\/ajax\//);
    assert.equal(options.body.get("message"), "test draft");
    sent++;
    return { ok: true, json: async () => ({ success: "true", message: sent === 1 ? "Activate your form" : "Accepted" }) };
  };
  for (const [name, value] of [["name", "Visitor"], ["email", "test@example.com"], ["message", "test draft"]]) {
    const input = form.elements.namedItem(name);
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value").set.call(input, value);
    input.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  }
  await flushMicrotasks();
  const submit = form.querySelector('[type="submit"]');
  submit.click();
  await flushMicrotasks();
  assert.match(form.querySelector(".contact-form-error").textContent, /confirm delivery/);
  assert.equal(form.elements.namedItem("message").value, "test draft");
  submit.click();
  await flushMicrotasks();
  assert.match(form.querySelector(".contact-form-status").textContent, /accepted/);
  assert.equal(sent, 2);
  assert.equal(submit.disabled, true);

  const studies = document.querySelectorAll(".study-links button");
  assert.equal(studies.length, 2);
  for (const button of studies) {
    const thumbnail = button.querySelector("img").getAttribute("src");
    assert.ok(fs.statSync(path.join(ROOT, thumbnail)).size < 40 * 1024, "Keep the case study preview small");
    button.click();
    await flushMicrotasks();
    const study = document.querySelector(".study[open]");
    assert.ok(study);
    assert.notEqual(study.querySelector("figure img").getAttribute("src"), thumbnail);
    assert.ok(fs.existsSync(path.join(ROOT, study.querySelector("figure img").getAttribute("src"))));
    assert.ok(study.querySelector('a[href^="https://github.com/hitenborkar1406-ops/"]'));
    const steps = study.querySelectorAll(".flow-steps button");
    assert.equal(steps.length, 3);
    steps[1].click();
    await flushMicrotasks();
    assert.equal(steps[1].getAttribute("aria-pressed"), "true");
    study.close();
    await flushMicrotasks();
  }
  const listings = document.querySelectorAll(".repo-list a");
  assert.ok(listings.length > 1);
  document.querySelectorAll(".repo-filters button")[1].click();
  await flushMicrotasks();
  assert.ok(document.querySelectorAll(".repo-list a").length < listings.length);

  // 3. AchievementsShowcase tabs, contributions, keyboard navigation + lightbox
  const tabs = document.querySelectorAll('.ach-honor-tab[role="tab"]');
  assert.equal(tabs.length, 2, "Expected 2 achievement honor tabs");
  assert.equal(tabs[0].getAttribute("tabindex"), "0", "Selected honor tab should have tabindex=0");
  assert.equal(tabs[1].getAttribute("tabindex"), "-1", "Inactive honor tab should have tabindex=-1");
  const panel = document.querySelector('.ach-honor-panel[role="tabpanel"]');
  assert.ok(panel, "Expected role=tabpanel in Achievements");
  assert.equal(panel.getAttribute("aria-labelledby"), tabs[0].id, "Tabpanel should be labeled by active tab");
  assert.ok(
    document.querySelectorAll(".ach-contrib__list li").length >= 2,
    "Achievements should list scannable engineering contributions"
  );

  tabs[0].dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
  await flushMicrotasks(20);
  assert.equal(tabs[1].getAttribute("aria-selected"), "true", "ArrowRight should switch to second honor tab");
  assert.equal(panel.getAttribute("aria-labelledby"), tabs[1].id, "Tabpanel aria-labelledby should follow active tab");
  assert.match(
    document.querySelector(".ach-rank-title")?.textContent || "",
    /Ideathon RCOEM TBI/i,
    "Switching tab should update active honor title"
  );

  tabs[0].click();
  await flushMicrotasks(20);
  tabs[1].click();
  await flushMicrotasks(20);
  assert.equal(tabs[1].getAttribute("aria-selected"), "true", "Second honor tab should remain selectable on click");

  const inspectBtn = document.querySelector(".ach-gallery-cta");
  assert.ok(inspectBtn, "Inspect fullscreen button should render");
  inspectBtn.click();
  await flushMicrotasks(20);
  const lightbox = document.querySelector('dialog.ach-lightbox[open]');
  assert.ok(lightbox, "Fullscreen lightbox should open");
  assert.ok(lightbox.getAttribute("aria-labelledby"), "Lightbox should use aria-labelledby");
  document.querySelector(".ach-lightbox__close").click();
  await flushMicrotasks(20);
  assert.equal(document.querySelector('dialog.ach-lightbox[open]'), null, "Lightbox should close cleanly");

  for (const [i, title] of ["HACKSAGON", "IDEATHON"].entries()) {
    tabs[i].click();
    await flushMicrotasks();
    document.querySelector(".ach-plinth-footer .ach-certificate").click();
    await flushMicrotasks();
    const preview = document.querySelector("dialog.ach-lightbox[open]");
    assert.ok(preview);
    const href = preview.querySelector("a").getAttribute("href");
    assert.equal(href, `assets/downloads/${title}-2026.pdf`);
    assert.ok(fs.readFileSync(path.join(ROOT, href)).subarray(0, 5).equals(Buffer.from("%PDF-")));
    assert.ok(fs.existsSync(path.join(ROOT, preview.querySelector("img").getAttribute("src"))));
    preview.close();
    await flushMicrotasks();
  }

  // 4. The certification list supports touch/click and keyboard focus.
  const courses = document.querySelectorAll(".course-row");
  assert.equal(courses.length, 4);
  const visible = () => document.querySelector('.course-slide[aria-hidden="false"]')?.textContent;
  assert.match(visible(), /NVIDIA/);
  courses[2].click();
  await flushMicrotasks(20);
  assert.match(visible(), /Kaggle/);
  courses[1].focus();
  await flushMicrotasks(20);
  assert.match(visible(), /Google Cloud/);
  assert.equal(document.querySelectorAll('.course-row[aria-pressed="true"]').length, 1);
  assert.ok(document.querySelector("#aboutTimelineMount").textContent.includes("8.57"));
  assert.ok(document.querySelector("#aboutTimelineMount").textContent.includes("Blockchain Students Chapter"));

  // 5. The network remains interactive and the hero stays free of terrain.
  assert.ok(document.querySelector("#research #plexusMount canvas"));
  const network = document.querySelector("#research [data-motion-toggle]");
  assert.equal(network.dataset.paused, "false");
  network.click();
  assert.equal(network.dataset.paused, "true");
  network.click();
  assert.equal(network.dataset.paused, "false");
  assert.equal(document.querySelector("#hero #wireTerrainMount, #hero [data-motion-toggle]"), null);
  assert.equal(document.querySelector('script[src*="traffic-wave.bundle"]'), null);
  assert.equal(document.querySelector("#contact .tm-word:first-child")?.textContent, "Let's Talk");
  for (const id of ["projects", "my-stack", "profiles", "achievements", "about", "contact"]) {
    const heading = document.querySelector("#" + id + " h2");
    assert.ok(heading?.textContent.trim(), id + " needs a section heading");
  }
  assert.ok(document.querySelector('.activity-tap-reveal[data-state="revealed"] #activityMatrixSection'));

  // 6. The glass key and Ctrl+K operate the same command palette.
  for (const selector of [".hero-auth-tab", ".projects-bookshelf-tab"]) {
    const [first, second] = document.querySelectorAll(selector);
    first.dispatchEvent(new dom.window.KeyboardEvent("keydown", { bubbles: true, key: "ArrowRight" }));
    await flushMicrotasks();
    assert.equal(document.activeElement, second);
    assert.equal(second.tabIndex, 0);
    const controlled = document.getElementById(second.getAttribute("aria-controls"));
    assert.equal(controlled.getAttribute("aria-labelledby"), second.id);
  }
  document.querySelector(".tubelight-nav__cmd").click();
  await flushMicrotasks(30);
  assert.match(document.querySelector(".cmd-card").textContent, /6G Network Security/);
  assert.ok(document.querySelector("dialog.cmd-backdrop[open]"));
  const search = document.querySelector(".cmd-input");
  assert.equal(document.activeElement, search);
  search.dispatchEvent(new dom.window.KeyboardEvent("keydown", { bubbles: true, key: "ArrowDown" }));
  await flushMicrotasks();
  assert.equal(search.getAttribute("aria-activedescendant"), "command-intro");
  assert.equal(document.querySelector(".cmd-item.is-selected").id, "command-intro");
  dom.window.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "k", ctrlKey: true }));
  await flushMicrotasks(30);
  assert.equal(document.querySelector(".cmd-card"), null);

  assert.deepEqual(errors, [], `Unexpected React runtime errors: ${errors.join("; ")}`);
  dom.window.close();
}

async function runNotFoundCheck() {
  const html = readText("404.html");
  const dom = createDomWithPolyfills(html, "http://localhost/missing-page");
  const errors = [];
  dom.window.addEventListener("error", (ev) => errors.push(ev.message));

  runScript(dom, "assets/vendor/ink-theme.js", errors);
  runScript(dom, "scripts/main.js", errors);

  const { document } = dom.window;
  const links = Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
  assert.ok(links.some((h) => h === "index.html#projects"), "404 page should link Projects CTA to index.html#projects");
  assert.ok(links.some((h) => h === "index.html#my-stack"), "404 dock should link Stack to index.html#my-stack");
  assert.deepEqual(errors, [], `Unexpected errors on 404 page: ${errors.join("; ")}`);
  dom.window.close();
}

async function testCalendarRefresh() {
  const today = "2027-01-01";
  const day = Date.parse(today) / 1000;
  const payload = {
    streak: 2, totalActiveDays: 2,
    submissionCalendar: JSON.stringify({ [day - 86400]: 5, [day]: 2 })
  };
  const delays = [];
  let calls = 0;
  const updated = await refreshCalendar(async () => {
    if (++calls === 1) throw new Error("Temporary network error");
    if (calls === 2) return { ...payload, submissionCalendar: "{}" };
    return payload;
  }, today, ms => delays.push(ms));
  assert.deepEqual(delays, [3000, 10000]);
  assert.deepEqual(updated.counts.slice(-3), [0, 5, 2]);
  assert.equal(updated.end, today);
  assert.equal(new Date(updated.start).getUTCDay(), 0);
  await assert.rejects(refreshCalendar(async () => {
    throw new Error("no permission to check the calendar");
  }, today, () => assert.fail("Do not retry permission errors")), /permission/);
  await assert.rejects(refreshCalendar(async () => ({
    totalActiveDays: 0, streak: 0, submissionCalendar: "{}"
  }), today, () => {}), /Empty LeetCode calendar/);
}

async function main() {
  const tests = [
    ["Static HTML & asset integrity", runStaticChecks],
    ["LeetCode refresh, year boundary, retries and unavailable data", testCalendarRefresh],
    ["Core scripts & DOM behaviors (index.html)", runMainAndVendorDomChecks],
    ["Intro startup, direct links, replay and fallback", runIntroChecks],
    ["Static content, failed downloads, retry and reconnect", runRecoveryChecks],
    ["Live background visibility, reduced motion and playback", runBackgroundChecks],
    ["Interactive React components (JSDOM)", runReactComponentChecks],
    ["Case study links, clipboard fallback and close behavior", runStudyLinks],
    ["404 page links & script safety", runNotFoundCheck],
  ];

  for (const [name, fn] of tests) {
    await fn();
    console.log(`PASS: ${name}`);
  }
  console.log(`\nAll ${tests.length} portfolio test suites passed.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
