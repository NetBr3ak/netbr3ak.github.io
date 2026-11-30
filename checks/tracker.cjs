// Tracker checks against the local docs/ server started by checks/browser.sh: no script, tracker data in range, the scan follows
// the scroll, the hero boxes move and keep off the text, the portrait lock and the target corners settle, the page never scrolls
// sideways, one crop of edge maps per view, the control lock on hover and focus.
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:4480';
const PAGES = { en: '/', pl: '/pl/' };
const TARGETS = ['#stack', '#research', '.build .fig', 'main > section:last-of-type .text-link[href^="mailto:"]'];
const problems = [];

// Two animation frames: a scroll-driven value follows a new scroll position on the next frame.
const settle = (page) => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const getScan = (page, i) => page.evaluate((i) => parseFloat(getComputedStyle(document.querySelectorAll('.tile')[i]).getPropertyValue('--scan')), i);
const overlaps = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

// Line boxes of every text node in the hero copy, the way a reader sees them.
function getHeroLines(page) {
  return page.evaluate(() => {
    const lines = [];
    const walker = document.createTreeWalker(document.querySelector('.hero-copy'), NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) lines.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
    }
    return lines;
  });
}

async function checkMarkup(browser, lang, path) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const html = await (await page.request.get(BASE + path)).text();
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].filter((m) => !/type="application\/ld\+json"/.test(m[1]));
  if (scripts.length) problems.push(`${lang}: ${scripts.length} script elements besides JSON-LD`);
  await page.goto(BASE + path);
  const found = await page.evaluate(() => {
    const out = [];
    for (const frame of document.querySelectorAll('.trk-frame')) {
      const boxes = frame.querySelectorAll('.trk');
      if (boxes.length > 12) out.push(`frame ${frame.dataset.crop} has ${boxes.length} boxes`);
      for (const box of boxes) {
        for (const name of ['x', 'y', 'w', 'h', 'cx', 'cy']) {
          const v = parseFloat(box.style.getPropertyValue(`--${name}`));
          if (!(v >= 0 && v <= 1)) out.push(`box ${box.dataset.id} --${name} is ${v}`);
        }
      }
    }
    if (document.querySelectorAll('.trk-links text, .orbits text').length) out.push('text inside a tracker svg');
    for (const layer of document.querySelectorAll('.trk-layer, .lock')) {
      if (layer.getAttribute('aria-hidden') !== 'true') out.push(`${layer.className} is not aria-hidden`);
    }
    return out;
  });
  found.forEach((p) => problems.push(`${lang}: ${p}`));
  await context.close();
}

// The scan of a centred tile lies strictly between 0 and 1 and moves with the scroll. From 56rem a tile is stuck beside its section
// (Experience is tall enough to hold it), and its scan grows while it stays put.
async function checkScan(page, label, width) {
  const tiles = await page.locator('.tile').count();
  for (let i = 0; i < tiles; i++) {
    await page.evaluate(([i, stuck]) => {
      const tile = document.querySelectorAll('.tile')[i];
      if (!stuck) return tile.scrollIntoView({ block: 'center' });
      const section = tile.closest('section');
      scrollTo(0, section.getBoundingClientRect().top + scrollY + 0.3 * (section.offsetHeight - tile.closest('.lead').offsetHeight));
    }, [i, width >= 896 && i === 0]);
    await settle(page);
    const first = await getScan(page, i);
    const top = await page.evaluate((i) => document.querySelectorAll('.tile')[i].getBoundingClientRect().top, i);
    await page.mouse.wheel(0, 80);
    await page.waitForTimeout(150);
    await settle(page);
    const second = await getScan(page, i);
    const moved = Math.abs(top - (await page.evaluate((i) => document.querySelectorAll('.tile')[i].getBoundingClientRect().top, i)));
    if (!(first > 0 && first < 1)) problems.push(`${label}: tile ${i} centred has --scan ${first}`);
    if (second === first) problems.push(`${label}: tile ${i} --scan stays at ${first} while scrolling`);
    if (width >= 896 && i === 0 && !(second > first && moved <= 2)) problems.push(`${label}: stuck tile ${i} scan ${first} -> ${second}, top moved ${moved.toFixed(1)} px`);
  }
}

// Hero boxes from 56rem: one moves within 500 ms, none meets a text line over 12 samples 250 ms apart. Below 56rem none is drawn.
async function checkHeroBoxes(page, label, width) {
  const getBoxes = () => page.evaluate(() => [...document.querySelectorAll('.orbits .hb > g')].map((g) => {
    const r = g.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, opacity: parseFloat(getComputedStyle(g).opacity) };
  }));
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(3000);
  const before = await getBoxes();
  if (width < 896) {
    if (before.some((b) => b.width > 0)) problems.push(`${label}: hero boxes drawn below 56rem`);
    return;
  }
  await page.waitForTimeout(500);
  const after = await getBoxes();
  if (!before.some((b, i) => b.opacity > 0 && Math.hypot(b.left - after[i].left, b.top - after[i].top) > 1)) problems.push(`${label}: no hero box moved within 500 ms`);
  const lines = await getHeroLines(page);
  let seen = 0;
  for (let n = 0; n < 12; n++) {
    for (const box of await getBoxes()) {
      if (box.opacity <= 0 || !box.width) continue;
      seen++;
      if (lines.some((line) => overlaps(box, line))) problems.push(`${label}: a hero box meets a text line at sample ${n}`);
    }
    await page.waitForTimeout(250);
  }
  if (!seen) problems.push(`${label}: no hero box visible over 12 samples`);
}

// The four lock corners end within 2 px of the corners of the lock frame, 6 px outside the portrait.
async function checkLock(page, label) {
  const off = await page.evaluate(() => {
    const portrait = document.querySelector('.portrait').getBoundingClientRect();
    const want = [[portrait.left - 6, portrait.top - 6], [portrait.right + 6, portrait.top - 6], [portrait.left - 6, portrait.bottom + 6], [portrait.right + 6, portrait.bottom + 6]];
    return [...document.querySelectorAll('.lock > span')].map((span, i) => {
      const r = span.getBoundingClientRect();
      const corner = [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]][i];
      return Math.hypot(corner[0] - want[i][0], corner[1] - want[i][1]);
    });
  });
  if (off.length !== 4 || off.some((d) => d > 2)) problems.push(`${label}: lock corners off by ${off.map((d) => d.toFixed(1)).join(', ')} px after 1.5 s`);
}

// Each target, centred, has its corners 6 px out (within 2 px); the largest box of each visible tile crop too.
async function checkTargets(page, label) {
  for (const selector of TARGETS) {
    const count = await page.locator(selector).count();
    for (let i = 0; i < count; i++) {
      // A figure sits in a sticky pin: its track at the top of the screen holds it in the middle, as a reader sees it.
      await page.evaluate(([selector, i]) => {
        const target = document.querySelectorAll(selector)[i];
        const track = target.closest('.build > div');
        if (track) track.scrollIntoView({ block: 'start' });
        else target.scrollIntoView({ block: 'center' });
      }, [selector, i]);
      await settle(page);
      const { spread, clippedBy } = await page.evaluate(([selector, i]) => {
        const target = document.querySelectorAll(selector)[i];
        const spread = parseFloat(getComputedStyle(target, '::before').getPropertyValue('--spread'));
        // A settled corner sits spread px outside the target; an ancestor that clips sideways must leave it whole.
        const box = target.getBoundingClientRect();
        let clippedBy = '';
        for (let el = target.parentElement; el && !clippedBy; el = el.parentElement) {
          if (getComputedStyle(el).overflowX === 'visible') continue;
          const edge = el.getBoundingClientRect();
          if (box.left - spread < edge.left || box.right + spread > edge.right) clippedBy = el.tagName.toLowerCase() + (el.className ? `.${el.className}` : '');
        }
        return { spread, clippedBy };
      }, [selector, i]);
      if (Math.abs(spread - 6) > 2) problems.push(`${label}: ${selector} ${i} corners ${spread} px out when centred`);
      if (clippedBy) problems.push(`${label}: ${selector} ${i} settled corners cut by ${clippedBy}`);
    }
  }
  const tiles = await page.locator('.tile').count();
  for (let i = 0; i < tiles; i++) {
    await page.evaluate((i) => document.querySelectorAll('.tile')[i].scrollIntoView({ block: 'center' }), i);
    await settle(page);
    const spread = await page.evaluate((i) => {
      const frame = [...document.querySelectorAll('.tile')[i].querySelectorAll('.trk-frame')].find((f) => getComputedStyle(f).display !== 'none');
      return parseFloat(getComputedStyle(frame, '::before').getPropertyValue('--spread'));
    }, i);
    if (Math.abs(spread - 6) > 2) problems.push(`${label}: tile ${i} primary corners ${spread} px out when centred`);
  }
}

async function checkSideways(page, label) {
  const steps = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / (innerHeight / 2)));
  for (let i = 0; i <= steps; i++) {
    await page.evaluate((i) => scrollTo(0, (i * innerHeight) / 2), i);
    await settle(page);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (extra > 0) {
      problems.push(`${label}: scrolls sideways by ${extra} px at step ${i}`);
      return;
    }
  }
}

// Hover and Tab focus on the first hero button each show its corners; the focus outline stays.
async function checkControlLock(page, label) {
  await page.evaluate(() => scrollTo(0, 0));
  const button = page.locator('.hero .actions a').first();
  const getOpacity = () => button.evaluate((el) => parseFloat(getComputedStyle(el, '::after').opacity));
  await button.hover();
  await page.waitForTimeout(300);
  if ((await getOpacity()) !== 1) problems.push(`${label}: hovered hero button shows no corners`);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(300);
  // The language link is the last link before the hero buttons.
  await page.locator('.topbar a').last().focus();
  await page.keyboard.press('Tab');
  const state = await page.evaluate(() => ({ focused: document.activeElement === document.querySelector('.hero .actions a'), outline: getComputedStyle(document.activeElement).outlineStyle }));
  await page.waitForTimeout(300);
  if (!state.focused) problems.push(`${label}: Tab did not reach the first hero button`);
  else if ((await getOpacity()) !== 1 || state.outline === 'none') problems.push(`${label}: focused hero button: corners ${await getOpacity()}, outline ${state.outline}`);
  // The button fill takes the ink colour on hover and for the first button, so corners in currentColor would vanish on the band.
  const colours = await button.evaluate((el) => [getComputedStyle(el, '::after').color, getComputedStyle(el).outlineColor]);
  if (colours[0] !== colours[1]) problems.push(`${label}: hero button corners ${colours[0]}, focus ring ${colours[1]}`);
}

(async () => {
  const browser = await chromium.launch();
  for (const [lang, path] of Object.entries(PAGES)) await checkMarkup(browser, lang, path);
  for (const [lang, path] of Object.entries(PAGES)) {
    for (const [width, height] of [[1280, 800], [375, 812]]) {
      const label = `${lang}-${width}`;
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const edges = new Set();
      page.on('request', (r) => r.url().includes('-edges-') && edges.add(r.url().match(/-(4x5|3x2)-edges-/)[1]));
      await page.goto(BASE + path);
      // Sideways scroll while the lock corners fly in from the screen edges.
      for (let t = 0; t < 1200; t += 100) {
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (extra > 0) problems.push(`${label}: scrolls sideways by ${extra} px at ${t} ms`);
        await page.waitForTimeout(100);
      }
      await page.waitForTimeout(300);
      await checkLock(page, label);
      await checkHeroBoxes(page, label, width);
      await checkScan(page, label, width);
      await checkTargets(page, label);
      await checkSideways(page, label);
      const want = width >= 896 ? '4x5' : '3x2';
      if ([...edges].join() !== want) problems.push(`${label}: edge maps loaded for ${[...edges].join(', ') || 'no crop'}, expected ${want} only`);
      if (width === 1280) await checkControlLock(page, label);
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} tracker problems` : 'ok: tracker checks clean');
  process.exit(problems.length ? 1 : 0);
})();
