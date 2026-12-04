// Tracker checks against the local docs/ server started by checks/browser.sh: no script, tracker data in range, the scan follows
// the scroll, the hero boxes move and keep off the text, the portrait lock and the target corners settle, the page never scrolls
// sideways, one crop of edge maps per view, the control lock on hover and focus, hero boxes on their dots and axis-aligned,
// the lock readout on a loop, heading corners that hug their text, two labels per desktop crop, the scroll warp of o3, the face box
// in the portrait, a lock-on still in flight at 0.6 s a primary hero box of at least 56 px and on screen from 900 to 1440 px.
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
    // A desktop crop labels at most two boxes, the primary and the largest other one: more chips stack into a tag list.
    for (const frame of document.querySelectorAll('.trk-frame[data-crop="4x5"]')) {
      const labelled = [...frame.querySelectorAll('.trk:not([data-quiet])')].map((box) => box.dataset.id);
      if (labelled.length > 2) out.push(`4x5 frame labels ${labelled.length} boxes (${labelled.join(', ')})`);
    }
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

// The primary hero box stays on screen: over 14 samples 300 ms apart its right edge is at most 8 px short of the viewport edge.
async function checkMainBoxEdge(page, label) {
  let worst = -Infinity;
  for (let n = 0; n < 14; n++) {
    const box = await page.evaluate(() => {
      const g = document.querySelector('.orbits .hb-main > g');
      return { right: g.getBoundingClientRect().right, opacity: parseFloat(getComputedStyle(g).opacity), innerWidth };
    });
    if (box.opacity > 0) worst = Math.max(worst, box.right - (box.innerWidth - 8));
    await page.waitForTimeout(300);
  }
  if (worst > 0) problems.push(`${label}: primary hero box ${worst.toFixed(0)} px past the 8 px margin of the right edge`);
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

// Each visible hero box sits on a dot of its orbit (within 3 px), at the top and after 200 px of scroll: the dots are dashes of
// length 0 at k * gap - dashoffset along the ellipse, which getPointAtLength places on the screen.
async function checkHeroDots(page, label) {
  for (const y of [0, 200]) {
    await page.evaluate((y) => scrollTo(0, y), y);
    for (let n = 0; n < 3; n++) {
      await settle(page);
      const misses = await page.evaluate(() => [...document.querySelectorAll('.orbits .hb')].flatMap((hb, i) => {
        const box = hb.querySelector(':scope > g');
        if (!(parseFloat(getComputedStyle(box).opacity) > 0)) return [];
        const ring = [...document.querySelectorAll('.orbits ellipse')].find((e) => e.getAttribute('transform') === hb.getAttribute('transform'));
        const gap = parseFloat(getComputedStyle(ring).strokeDasharray.split(/[ ,]+/)[1]);
        const offset = parseFloat(getComputedStyle(ring).strokeDashoffset);
        const total = ring.getTotalLength();
        const ctm = ring.getScreenCTM();
        const centre = box.getScreenCTM();
        let best = Infinity;
        for (let k = 0; k * gap < total + gap; k++) {
          const s = (((k * gap - offset) % total) + total) % total;
          const p = new DOMPoint(ring.getPointAtLength(s).x, ring.getPointAtLength(s).y).matrixTransform(ctm);
          best = Math.min(best, Math.hypot(p.x - centre.e, p.y - centre.f));
        }
        return best > 3 ? [`box ${i} on ${ring.getAttribute('class')} is ${best.toFixed(1)} px from a dot`] : [];
      }));
      misses.forEach((m) => problems.push(`${label}: scroll ${y}, sample ${n}: ${m}`));
      await page.waitForTimeout(300);
    }
  }
  await page.evaluate(() => scrollTo(0, 0));
}

// Hero boxes are axis-aligned, like a detector's, and each marks its tracked object with a dot at its centre.
function checkHeroBoxShape(page, label) {
  return page.evaluate(() => [...document.querySelectorAll('.orbits .hb')].flatMap((hb, i) => {
    const out = [];
    for (const path of hb.querySelectorAll('path')) {
      const m = path.getScreenCTM();
      if (Math.abs(m.b) > 1e-3 || Math.abs(m.c) > 1e-3) out.push(`box ${i} bracket is rotated (b ${m.b.toFixed(3)}, c ${m.c.toFixed(3)})`);
    }
    if (!hb.querySelector('circle')) out.push(`box ${i} has no centre dot`);
    return out;
  })).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// The portrait lock keeps reading: its readout shows the ID only, no centre digits, and the lock runs on a loop.
function checkLockLoop(page, label) {
  return page.evaluate(() => {
    const out = [];
    const lock = document.querySelector('.lock');
    const readout = getComputedStyle(lock, '::after').content;
    if (!readout.includes('#') || readout.includes('counter(')) out.push(`lock readout is not the ID alone: ${readout}`);
    const loops = document.getAnimations().filter((a) => a.effect?.target === lock && a.effect.getComputedTiming().iterations === Infinity);
    if (!loops.length) out.push('lock does not loop');
    return out;
  }).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// The lock corners of a heading hug its text: the heading box is no taller than its lines (8 px for line leading), and a
// one-line heading is no wider than its words (a wrapped line box keeps the column width; CSS cannot shrink it to the longest line).
function checkTargetHug(page, label) {
  return page.evaluate(() => ['#stack', '#research'].flatMap((selector) => {
    const h2 = document.querySelector(selector);
    const range = document.createRange();
    range.selectNodeContents(h2);
    const text = range.getBoundingClientRect();
    const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
    const box = h2.getBoundingClientRect();
    const out = [];
    if (box.height > text.height + 8) out.push(`${selector} box ${Math.round(box.height)} px tall around ${Math.round(text.height)} px of text`);
    if (lines === 1 && box.width > text.width + 1) out.push(`${selector} box ${Math.round(box.width)} px wide around ${Math.round(text.width)} px of text`);
    return out;
  })).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// Scrolling warps the o3 ring: its dash offset, less the part its own clock explains, moves more than 20 units over 400 px.
async function checkWarp(page, label) {
  const getWarp = () => page.evaluate(() => {
    const ring = document.querySelector('.orbits .o3');
    const clock = ring.getAnimations().find((a) => a.animationName === 'orbit');
    const shift = parseFloat(getComputedStyle(ring).getPropertyValue('--shift'));
    return parseFloat(getComputedStyle(ring).strokeDashoffset) - shift * clock.effect.getComputedTiming().progress;
  });
  await page.evaluate(() => scrollTo(0, 0));
  await settle(page);
  const still = await getWarp();
  await page.evaluate(() => scrollTo(0, 400));
  await settle(page);
  const scrolled = await getWarp();
  await page.evaluate(() => scrollTo(0, 0));
  if (!(Math.abs(scrolled - still) > 20)) problems.push(`${label}: o3 warp ${still.toFixed(1)} at scroll 0, ${scrolled.toFixed(1)} at 400`);
}

// The portrait shows a face detection that loops with the lock read, at every width.
function checkFace(page, label) {
  return page.evaluate(() => {
    const portrait = document.querySelector('.portrait');
    if (getComputedStyle(portrait, '::before').content === 'none') return ['portrait has no face box'];
    const loops = document.getAnimations().filter((a) => a.effect?.target === portrait && a.effect.pseudoElement === '::before' && a.effect.getComputedTiming().iterations === Infinity);
    return loops.length ? [] : ['face box does not loop'];
  }).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// The lock-on is still in flight at 0.6 s: the corners are on average more than 100 px from their place, so the eye sees them
// close in. The flight is frozen at 600 ms of its clock, then finished.
async function checkLockFlight(page, label) {
  const mean = await page.evaluate(() => {
    const portrait = document.querySelector('.portrait').getBoundingClientRect();
    const want = [[portrait.left - 6, portrait.top - 6], [portrait.right + 6, portrait.top - 6], [portrait.left - 6, portrait.bottom + 6], [portrait.right + 6, portrait.bottom + 6]];
    const spans = [...document.querySelectorAll('.lock > span')];
    const flights = spans.map((span) => span.getAnimations().find((a) => a.animationName === 'lock-fly'));
    flights.forEach((a) => { a.pause(); a.currentTime = 600; });
    const off = spans.map((span, i) => {
      const r = span.getBoundingClientRect();
      const corner = [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]][i];
      return Math.hypot(corner[0] - want[i][0], corner[1] - want[i][1]);
    });
    flights.forEach((a) => a.finish());
    return off.reduce((a, b) => a + b, 0) / off.length;
  });
  if (!(mean > 100)) problems.push(`${label}: lock corners ${mean.toFixed(0)} px from their place at 0.6 s, the lock-on is over too soon`);
}

// The primary hero box reads at a glance: its brackets span at least 56 px at 1280.
function checkMainBoxSize(page, label) {
  return page.evaluate(() => document.querySelector('.orbits .hb-main path').getBoundingClientRect().width).then((width) => {
    if (!(width >= 56)) problems.push(`${label}: primary hero box ${width.toFixed(0)} px wide`);
  });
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
      if (width === 1280) {
        await checkHeroDots(page, label);
        await checkHeroBoxShape(page, label);
      }
      if (width === 1280) {
        await checkLockFlight(page, label);
        await checkMainBoxSize(page, label);
        await checkWarp(page, label);
      }
      await checkFace(page, label);
      await checkLockLoop(page, label);
      await checkTargetHug(page, label);
      await checkScan(page, label, width);
      await checkTargets(page, label);
      await checkSideways(page, label);
      const want = width >= 896 ? '4x5' : '3x2';
      if ([...edges].join() !== want) problems.push(`${label}: edge maps loaded for ${[...edges].join(', ') || 'no crop'}, expected ${want} only`);
      if (width === 1280) await checkControlLock(page, label);
      await context.close();
    }
  }
  // Desktop widths between the two above, where the box rides closest to the edge and to the text.
  for (const [lang, path] of Object.entries(PAGES)) {
    for (const width of [900, 1024, 1280, 1440]) {
      const label = `${lang}-${width}-edge`;
      const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.goto(BASE + path);
      await checkHeroBoxes(page, label, width);
      await checkMainBoxEdge(page, label);
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} tracker problems` : 'ok: tracker checks clean');
  process.exit(problems.length ? 1 : 0);
})();
