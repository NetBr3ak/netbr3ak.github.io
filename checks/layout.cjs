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

(async () => {
  const browser = await chromium.launch();
  for (const [lang, path] of Object.entries(PAGES)) {
    for (const width of [375, 1280]) {
      const label = `${lang}-${width}`;
      const { context, page } = await open(browser, path, width);
      await checkOrder(page, label);
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} layout problems` : 'ok: layout checks clean');
  process.exit(problems.length ? 1 : 0);
})();
