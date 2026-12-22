// Scroll checks against the local docs/ server started by checks/browser.sh: no script, the photo scan follows the scroll, the page
// never scrolls sideways, one crop of edge maps per view and the scroll warp of o3.
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:4480';
const PAGES = { en: '/', pl: '/pl/' };
const problems = [];

// Two animation frames: a scroll-driven value follows a new scroll position on the next frame.
const settle = (page) => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const getScan = (page, i) => page.evaluate((i) => parseFloat(getComputedStyle(document.querySelectorAll('.tile')[i]).getPropertyValue('--scan')), i);

async function checkMarkup(browser, lang, path) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const html = await (await page.request.get(BASE + path)).text();
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].filter((m) => !/type="application\/ld\+json"/.test(m[1]));
  if (scripts.length) problems.push(`${lang}: ${scripts.length} script elements besides JSON-LD`);
  await page.goto(BASE + path);
  const found = await page.evaluate(() => {
    return document.querySelectorAll('.orbits text').length ? ['text inside the hero drawing'] : [];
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
      if (width === 1280) await checkWarp(page, label);
      await checkScan(page, label, width);
      await checkSideways(page, label);
      const want = width >= 896 ? '4x5' : '3x2';
      if ([...edges].join() !== want) problems.push(`${label}: edge maps loaded for ${[...edges].join(', ') || 'no crop'}, expected ${want} only`);
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} scroll problems` : 'ok: scroll checks clean');
  process.exit(problems.length ? 1 : 0);
})();
