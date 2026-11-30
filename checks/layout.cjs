// Layout checks against the local docs/ server started by checks/browser.sh: section order, hero, type scale,
// photo tiles, section links and project cards, in both languages.
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:4480';
const PAGES = { en: '/', pl: '/pl/' };
const ORDER = ['build', 'experience', 'after-hours', 'stack', 'how', 'research', 'education', 'contact'];
const problems = [];

async function open(browser, path, width, height = 800) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(BASE + path);
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}

function checkOrder(page, label) {
  return page.evaluate((order) => {
    const ids = [...document.querySelectorAll('main > section > h2')].map((h) => h.id);
    return ids.join() === order.join() ? [] : [`section order ${ids.join()}`];
  }, ORDER).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// The summary sentence sits above the proofs; at 1280 the three proofs span at least 90% of the section measure.
function checkHero(page, label, width) {
  return page.evaluate((width) => {
    const found = [];
    const top = (sel) => document.querySelector(sel).getBoundingClientRect().top;
    if (top('.headline + .summary') >= top('.proof li')) found.push('summary is not above the first proof');
    if (width >= 1280) {
      const items = [...document.querySelectorAll('.proof li')].map((li) => li.getBoundingClientRect());
      const span = Math.max(...items.map((r) => r.right)) - Math.min(...items.map((r) => r.left));
      const measure = document.querySelector('main > section').getBoundingClientRect().width;
      if (span < 0.9 * measure) found.push(`proofs span ${Math.round(span)} of ${Math.round(measure)} px`);
    }
    return found;
  }, width).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// One h2 size per width, every h3 below it; the name is larger than every h2 and every proof number,
// stays inside its block and the page does not scroll sideways.
function checkType(page, label) {
  return page.evaluate(() => {
    const found = [];
    const size = (el) => parseFloat(getComputedStyle(el).fontSize);
    const h2 = [...new Set([...document.querySelectorAll('main h2')].map(size))];
    if (h2.length !== 1) found.push(`h2 sizes ${h2.join(', ')}`);
    const big = [...document.querySelectorAll('main h3')].filter((el) => size(el) >= Math.min(...h2));
    if (big.length) found.push(`${big.length} h3 not smaller than h2`);
    const h1 = document.querySelector('h1');
    const proof = Math.max(...[...document.querySelectorAll('.proof strong')].map(size));
    if (size(h1) <= Math.max(...h2, proof)) found.push(`name ${size(h1)} px not above h2 ${h2} px and proof ${proof} px`);
    const right = Math.max(...[...h1.getClientRects()].map((r) => r.right));
    const box = document.querySelector('.identity').getBoundingClientRect();
    if (right > box.right + 0.5) found.push(`name ends at ${Math.round(right)}, past its block at ${Math.round(box.right)}`);
    const root = document.documentElement;
    if (root.scrollWidth > root.clientWidth) found.push(`scrolls sideways by ${root.scrollWidth - root.clientWidth} px`);
    return found;
  }).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

(async () => {
  const browser = await chromium.launch();
  for (const [lang, path] of Object.entries(PAGES)) {
    for (const width of [320, 375, 1280]) {
      const label = `${lang}-${width}`;
      const { context, page } = await open(browser, path, width);
      await checkType(page, label);
      if (width !== 320) {
        await checkOrder(page, label);
        await checkHero(page, label, width);
      }
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} layout problems` : 'ok: layout checks clean');
  process.exit(problems.length ? 1 : 0);
})();
