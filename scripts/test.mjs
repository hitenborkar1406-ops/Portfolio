import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const EXPECTED_BUNDLES = ["portfolio", "portfolio-intro", "sunset-velocity"];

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

  // JSDOM has dialog elements but lacks the browser top layer.
  window.HTMLDialogElement.prototype.showModal ??= function () { this.open = true; };
  window.HTMLDialogElement.prototype.close ??= function () { this.open = false; };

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
    ["scene.html", readText("scene.html")],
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
    assert.ok(
      indexDom.window.document.getElementById(target),
      `Rail dot data-target="${target}" does not match any ID in index.html`
    );
  }
  assert.ok(
    indexDom.window.document.querySelector('#rail .rail__dot[data-target="my-stack"]'),
    'Rail dot for stack section should target "my-stack"'
  );
  const doc = indexDom.window.document;
  assert.equal(doc.querySelector("h1").textContent.trim(), "Hiten Borkar");
  assert.equal(doc.querySelectorAll("script[src*='assets/bundles/']").length, 1);
  assert.equal(doc.querySelectorAll("#projects article a[href*='github.com/hitenborkar1406-ops/']").length, 2);
  assert.equal(doc.querySelector(".portrait img").getAttribute("fetchpriority"), "high");
  for (const link of doc.querySelectorAll('a[href^="#"]')) {
    assert.ok(doc.getElementById(link.hash.slice(1)), "Missing anchor " + link.hash);
  }
  for (const file of fs.readdirSync(path.join(ROOT, "styles"))) {
    const css = readText("styles/" + file);
    for (const [, url] of css.matchAll(/url\(['"]?(\.\.\/[^'")]+)/g)) {
      assert.ok(fs.existsSync(path.resolve(ROOT, "styles", url)), "Missing CSS asset " + url);
    }
  }
  indexDom.window.close();
}

async function runMainAndVendorDomChecks() {
  const html = readText("index.html");
  const dom = createDomWithPolyfills(html, "http://localhost/index.html");
  const errors = [];
  dom.window.addEventListener("error", (ev) => errors.push(ev.message));

  runScript(dom, "assets/vendor/qrcode.min.js", errors);
  runScript(dom, "scripts/main.js", errors);

  const { document } = dom.window;

  // Verify Activity Matrix rendered cells & tooltip clamping.
  const cells = document.querySelectorAll("#activityMatrixGrid .activity-matrix-cell");
  assert.ok(cells.length > 50, `Expected matrix cells to render, got ${cells.length}`);

  const matrixContainer = document.getElementById("activityMatrixSection");
  const matrixTooltip = document.getElementById("activityTooltip");
  matrixContainer.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 220, right: 400, bottom: 220 });
  const firstCell = cells[0];
  firstCell.getBoundingClientRect = () => ({ left: 2, top: 20, width: 10, height: 10, right: 12, bottom: 30 });
  firstCell.dispatchEvent(new dom.window.MouseEvent("pointerover", { bubbles: true }));
  assert.ok(matrixTooltip.classList.contains("is-visible"), "Activity tooltip should appear on hover");
  assert.ok(parseFloat(matrixTooltip.style.left) >= 84, `Tooltip left (${matrixTooltip.style.left}) should stay clamped inside left bound`);

  const phoneMenu = document.getElementById("menuToggle");
  phoneMenu.click();
  assert.equal(phoneMenu.getAttribute("aria-expanded"), "true");
  document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape" }));
  assert.equal(phoneMenu.getAttribute("aria-expanded"), "false");
  const terminal = document.getElementById("terminalToggle");
  terminal.click();
  assert.equal(document.getElementById("terminal").hidden, false);
  terminal.click();
  assert.equal(document.getElementById("terminal").hidden, true);
  document.getElementById("theme-toggle").click();
  assert.equal(dom.window.localStorage.getItem("portfolio-theme"), "light");
  document.getElementById("tabLeetcode").click();
  assert.equal(document.getElementById("tabLeetcode").getAttribute("aria-pressed"), "true");
  assert.match(document.getElementById("activityMatrixCaption").textContent, /2026/);

  // Verify Share Sheet opens and closes.
  const shareTrigger = document.getElementById("shareSheetTrigger");
  const shareSheet = document.getElementById("shareSheetRoot");
  const shareClose = document.getElementById("shareSheetClose");
  shareTrigger.click();
  assert.equal(shareSheet.classList.contains("is-open"), true, "Share sheet should open on click");
  assert.ok(shareSheet.open);
  document.querySelector('[data-channel="more"]').click();
  document.querySelector('[data-action="qr"]').click();
  assert.ok(document.querySelector("#shareSheetQrContainer svg"));
  shareClose.click();
  assert.equal(shareSheet.open, false);
  assert.equal(shareSheet.classList.contains("is-open"), false, "Share sheet should close on close button");

  assert.deepEqual(errors, [], `Unexpected errors in main.js DOM check: ${errors.join("; ")}`);
  dom.window.close();
}

async function runReactComponentChecks() {
  const html = readText("index.html");
  const dom = createDomWithPolyfills(html, "http://localhost/index.html");
  const errors = [];
  dom.window.addEventListener("error", (ev) => errors.push(ev.message));

  runScript(dom, "assets/bundles/portfolio.bundle.js", errors);

  await flushMicrotasks(60);
  const { document } = dom.window;

  // Command search should execute the filtered action, even on a fast Enter.
  document.querySelector(".command-trigger").click();
  await flushMicrotasks();
  const search = document.querySelector(".cmd-input");
  Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, "value").set.call(search, "stack");
  search.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  await flushMicrotasks();
  search.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await flushMicrotasks();
  assert.equal(dom.window.location.hash, "#my-stack");
  assert.equal(document.querySelector(".cmd-backdrop"), null);

  // The stack is a single animated spiral, without category panels.
  assert.deepEqual(
    Array.from(document.querySelectorAll('.section__head h2, .contact__text h2'), h => h.textContent.trim()),
    ["Featured Projects & Systems", "My Stack", "Profiles", "Achievements", "About", "Let's Talk"]
  );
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

  // 2. ContactFormCard validation + clipboard fallback
  const form = document.querySelector(".contact-form-card");
  assert.ok(form, "ContactFormCard form should mount");
  form.dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
  await flushMicrotasks(20);
  assert.ok(document.querySelector(".contact-form-error"), "Submitting empty contact form should show validation error");

  const copyBtn = document.querySelector(".contact-form-copy");
  assert.ok(copyBtn, "Copy Draft button should exist");
  copyBtn.click();
  await flushMicrotasks(30);
  assert.match(copyBtn.textContent, /Copied to Clipboard/i, "Copy Draft should confirm clipboard copy");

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
  const lightbox = document.querySelector('.ach-lightbox[role="dialog"]');
  assert.ok(lightbox, "Fullscreen lightbox should open");
  assert.ok(lightbox.getAttribute("aria-labelledby"), "Lightbox should use aria-labelledby");
  document.querySelector(".ach-lightbox__close").click();
  await flushMicrotasks(20);
  assert.equal(document.querySelector('.ach-lightbox[role="dialog"]'), null, "Lightbox should close cleanly");

  // 4. SwipeStack next, prev, and dot selection
  const countEl = () => document.querySelector(".swipe-stack-card.is-top .swipe-stack-card__count")?.textContent?.trim();
  const initialCount = countEl();
  const dots = document.querySelectorAll("button.swipe-stack-dot");
  assert.ok(dots.length >= 4, `Expected clickable dot indicators, got ${dots.length}`);
  const padTotal = String(dots.length).padStart(2, "0");
  assert.equal(initialCount, `01 / ${padTotal}`, `SwipeStack should start on card 01 / ${padTotal}`);
  document.querySelector('button[aria-label="Next credential card"]').click();
  await flushMicrotasks(20);
  assert.equal(countEl(), `02 / ${padTotal}`, "Next button should advance SwipeStack to card 02");
  document.querySelector('button[aria-label="Previous credential card"]').click();
  await flushMicrotasks(20);
  assert.equal(countEl(), `01 / ${padTotal}`, "Prev button should cycle back to card 01");
  dots[2].click();
  await flushMicrotasks(20);
  assert.equal(countEl(), `03 / ${padTotal}`, "Clicking dot 3 should select card 03");

  assert.deepEqual(errors, [], `Unexpected React runtime errors: ${errors.join("; ")}`);
  dom.window.close();
}

async function runNotFoundCheck() {
  const html = readText("404.html");
  const dom = createDomWithPolyfills(html, "http://localhost/missing-page");
  const errors = [];
  dom.window.addEventListener("error", (ev) => errors.push(ev.message));

  runScript(dom, "scripts/main.js", errors);

  const { document } = dom.window;
  const links = Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
  assert.ok(links.some((h) => h === "index.html#projects"), "404 page should link Projects CTA to index.html#projects");
  assert.ok(links.some((h) => h === "index.html#my-stack"), "404 dock should link Stack to index.html#my-stack");
  assert.deepEqual(errors, [], `Unexpected errors on 404 page: ${errors.join("; ")}`);
  dom.window.close();
}

async function main() {
  const tests = [
    ["Static HTML & asset integrity", runStaticChecks],
    ["Core scripts & DOM behaviors (index.html)", runMainAndVendorDomChecks],
    ["Interactive React components (JSDOM)", runReactComponentChecks],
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
