// Scroll checks against the local docs/ server started by checks/browser.sh: films.js is the only script and the page never
// scrolls sideways. checks/films.cjs covers the films.
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:4480';
const PAGES = { en: '/', pl: '/pl/' };
const problems = [];

// Two animation frames: a scroll-driven value follows a new scroll position on the next frame.
const settle = (page) => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));

async function checkMarkup(browser, lang, path) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const html = await (await page.request.get(BASE + path)).text();
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].map((m) => m[1]).filter((attributes) => !/type="application\/ld\+json"/.test(attributes));
  if (scripts.length !== 1 || !/src="(\.\.\/)?films\.js" defer/.test(scripts[0])) problems.push(`${lang}: scripts ${scripts.join(', ')}, expected films.js only`);
  await context.close();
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

(async () => {
  const browser = await chromium.launch();
  for (const [lang, path] of Object.entries(PAGES)) await checkMarkup(browser, lang, path);
  for (const [lang, path] of Object.entries(PAGES)) {
    for (const [width, height] of [[1280, 800], [375, 812]]) {
      const label = `${lang}-${width}`;
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.goto(BASE + path);
      await checkSideways(page, label);
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} scroll problems` : 'ok: scroll checks clean');
  process.exit(problems.length ? 1 : 0);
})();
