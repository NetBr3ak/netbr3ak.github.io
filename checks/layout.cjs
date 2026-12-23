// Layout checks against the local docs/ server started by checks/browser.sh: section order, hero, type scale,
// images, section links and project cards, heading words and phone rows, in both languages.
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:4480';
const PAGES = { en: '/', pl: '/pl/' };
const ORDER = ['build', 'experience', 'after-hours', 'stack', 'how', 'education', 'contact'];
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
    const ids = [...document.querySelectorAll('main > section h2')].map((h) => h.id);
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

// No stock photos: the portrait and the first frames of the films are the only images. At 1280 the name of the current job
// stays beside its text while the text scrolls.
async function checkImages(page, label, width) {
  const count = await page.locator('main img').count();
  if (count !== 8) problems.push(`${label}: ${count} images, expected the portrait and seven first frames`);
  if (width < 900) return;
  const covered = await page.evaluate(() => {
    const job = document.querySelector('.roles article');
    scrollTo(0, job.getBoundingClientRect().top + scrollY + 60);
    const name = job.querySelector('div').getBoundingClientRect();
    return name.top < document.querySelector('.topbar').getBoundingClientRect().bottom || name.right > job.querySelector('ul').getBoundingClientRect().left;
  });
  if (covered) problems.push(`${label}: the job name is covered or covers its text`);
}

// Section links: still in view after 5,000 px of scroll, and a click brings Experience into view.
async function checkLinks(page, label) {
  await page.evaluate(() => scrollTo(0, 5000));
  const link = page.locator('.sections a[href="#experience"]');
  const box = await link.boundingBox();
  const { innerWidth, innerHeight } = await page.evaluate(() => ({ innerWidth, innerHeight }));
  if (!box || box.y < 0 || box.y + box.height > innerHeight || box.x < 0 || box.x + box.width > innerWidth) {
    problems.push(`${label}: Experience link out of view after 5,000 px: ${JSON.stringify(box)}`);
    return;
  }
  await link.click();
  await page.waitForFunction(() => location.hash === '#experience');
  const top = await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => resolve(document.getElementById('experience').getBoundingClientRect().top))));
  const bar = await page.evaluate(() => document.querySelector('.topbar').getBoundingClientRect().bottom);
  if (top < bar || top > innerHeight) problems.push(`${label}: Experience heading at ${Math.round(top)} px after the click, bar ends at ${Math.round(bar)}`);
}

// Every demo has one link, its localised film and a target that covers the film. At 1280 the cards fill two columns without overlaps.
function checkProjects(page, label, width) {
  return page.evaluate((width) => {
    const found = [];
    const demos = [...document.querySelectorAll('.projects > li.demo')];
    const lang = document.documentElement.lang;
    const urls = {
      'paste-shield': 'https://tenzanlogic.com/paste-shield/',
      astros: 'https://tenzanlogic.com/astros/',
      helio: `https://helio.tenzanlogic.com/helio/${lang}/`,
      millwright: 'https://tenzanlogic.com/millwright/',
      'llm-wasm': 'https://github.com/NetBr3ak/llm.wasm',
      hdfour: 'https://github.com/NetBr3ak/hdfour',
      beton: 'https://github.com/NetBr3ak/beton',
    };
    const slugs = Object.keys(urls);
    if (demos.length !== slugs.length) found.push(`${demos.length} demo cards`);
    for (const [index, card] of demos.entries()) {
      const slug = slugs[index];
      const url = urls[slug];
      if (card.querySelector('a')?.href !== url || document.querySelectorAll(`.projects a[href="${url}"]`).length !== 1) {
        found.push(`expected one linked demo for ${slug}`);
      }
      const imgs = card.querySelectorAll('img');
      const img = imgs[0];
      if (!img?.src.includes(`/media/demo-${slug}-${lang}-`)) found.push(`wrong screenshot for ${slug} in ${lang}`);
      if (imgs.length !== 1 || img.getAttribute('alt') !== '' || !img.getAttribute('width') || !img.getAttribute('height') || img.getAttribute('loading') !== 'lazy') {
        found.push(`demo card ${slug} needs one img with alt="", width, height and loading="lazy"`);
        continue;
      }
      img.scrollIntoView({ block: 'center', behavior: 'instant' });
      const { x, y, width: w, height: h } = img.getBoundingClientRect();
      if (document.elementFromPoint(x + w / 2, y + h / 2) !== card.querySelector('.film button')) {
        found.push(`a click on the film does not reach its stop target: ${slug}`);
      }
    }
    if (width >= 1280 && new Set(demos.map((c) => Math.round(c.getBoundingClientRect().left))).size !== 2) found.push('demo cards are not in two columns');
    const cells = [...document.querySelectorAll(':is(.projects, .oss) > li')].map((li) => li.getBoundingClientRect());
    cells.forEach((a, i) => cells.slice(i + 1).forEach((b) => {
      if (a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) found.push('two project cells overlap');
    }));
    return found;
  }, width).then((found) => found.forEach((p) => problems.push(`${label}: ${p}`)));
}

// Ranges of every word of a text block; a word whose rects sit on two lines broke inside itself.
function getSplitWords(page, selector) {
  return page.evaluate((selector) => {
    const split = [];
    for (const el of document.querySelectorAll(selector)) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        for (const match of node.textContent.matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) split.push(match[0]);
        }
      }
    }
    return split;
  }, selector);
}

// Section headings: no word breaks inside itself in the label column (Polish has long heading words).
async function checkHeadingWords(page, label) {
  for (const word of await getSplitWords(page, 'main h2')) problems.push(`${label}: h2 word ${word} breaks over two lines`);
}

// The section links fit their row, so no link is cut at the edge; the contact address stays on one line.
async function checkPhoneRows(page, label) {
  const nav = await page.evaluate(() => {
    const el = document.querySelector('.topbar .sections');
    return { scroll: el.scrollWidth, client: el.clientWidth };
  });
  if (nav.scroll > nav.client) problems.push(`${label}: section links need ${nav.scroll} px in a row of ${nav.client}`);
  for (const word of await getSplitWords(page, 'main > section:last-of-type .text-link[href^="mailto:"]')) problems.push(`${label}: contact address ${word} breaks over two lines`);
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
        await checkImages(page, label, width);
        await checkLinks(page, label);
      }
      await checkProjects(page, label, width);
      await context.close();
    }
    for (const width of [900, 1280, 1440]) {
      const { context, page } = await open(browser, path, width);
      await checkHeadingWords(page, `${lang}-${width}`);
      await context.close();
    }
    for (const width of [320, 375, 412, 900, 1280]) {
      const { context, page } = await open(browser, path, width);
      await checkPhoneRows(page, `${lang}-${width}`);
      await context.close();
    }
  }
  await browser.close();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} layout problems` : 'ok: layout checks clean');
  process.exit(problems.length ? 1 : 0);
})();
