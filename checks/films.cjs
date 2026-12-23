// Film checks in Chromium and WebKit: node checks/films.cjs, from the repository root, with Playwright on NODE_PATH.
// WebKit plays a video only from a server that answers byte ranges, so this file serves docs/ by itself.
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.mp4': 'video/mp4' };
const PAGES = { en: '/', pl: '/pl/' };
const SCREENS = [[1280, 800], [375, 812]];
const FILMS = 7;
const problems = [];

function serve(request, response) {
  const file = path.join('docs', new URL(request.url, 'http://local').pathname.replace(/\/$/, '/index.html'));
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  const { size } = fs.statSync(file);
  const type = { 'Content-Type': TYPES[path.extname(file)] || 'text/plain', 'Accept-Ranges': 'bytes' };
  const range = /bytes=(\d+)-(\d*)/.exec(request.headers.range || '');
  if (!range) {
    response.writeHead(200, { ...type, 'Content-Length': size });
    return fs.createReadStream(file).pipe(response);
  }
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  response.writeHead(206, { ...type, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
  return fs.createReadStream(file, { start, end }).pipe(response);
}

// Reads every film twice, 200 ms apart. A film moves when its time changes; a loop makes the time smaller, never equal.
function readFilms(page) {
  return page.evaluate(async () => {
    const videos = [...document.querySelectorAll('video')];
    const before = videos.map((video) => video.currentTime);
    await new Promise((resolve) => setTimeout(resolve, 200));
    return videos.map((video, i) => {
      const { top, bottom } = video.getBoundingClientRect();
      return {
        name: video.currentSrc.split('/').pop() || `film ${i}`,
        visible: Math.min(bottom, innerHeight) - Math.max(top, 0) >= 1,
        far: top > innerHeight * 1.5 || bottom < innerHeight * -0.5,
        moves: !video.paused && video.currentTime !== before[i],
      };
    });
  });
}

// A film may need a moment for its first bytes; after that, every visible film must move in the same reading.
async function checkVisibleFilmsMove(page, label) {
  let still = [];
  for (let attempt = 0; attempt < 10; attempt++) {
    const films = await readFilms(page);
    still = films.filter((film) => film.visible && !film.moves).map((film) => film.name);
    if (!still.length) return films;
  }
  problems.push(`${label}: visible but still: ${still.join(', ')}`);
  return [];
}

const scrollTo = (page, y) => page.evaluate((y) => window.scrollTo(0, y), y);

// Small steps down and up again: whatever shows at least one pixel plays, whatever is far away rests.
async function checkScroll(page, label) {
  const { height, total } = await page.evaluate(() => ({ height: innerHeight, total: document.documentElement.scrollHeight }));
  const { first, last } = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.film')].map((film) => film.getBoundingClientRect());
    return { first: boxes[0].top + scrollY, last: boxes.at(-1).bottom + scrollY };
  });
  const stops = [];
  for (let y = Math.max(0, first - height - 100); y <= Math.min(last + 100, total - height); y += Math.round(height / 6)) stops.push(y);
  let together = 0;
  for (const y of [...stops, ...stops.toReversed()]) {
    await scrollTo(page, y);
    const films = await checkVisibleFilmsMove(page, `${label} at ${Math.round(y)}`);
    films.filter((film) => film.far && film.moves).forEach((film) => problems.push(`${label} at ${Math.round(y)}: ${film.name} plays far from the screen`));
    together = Math.max(together, films.filter((film) => film.visible && film.moves).length);
  }
  if (together < 2) problems.push(`${label}: never two films at the same time`);
}

// Exactly one row of pixels at the bottom and at the top of the screen.
async function checkOnePixel(page, label) {
  for (let i = 0; i < FILMS; i++) {
    const edges = await page.evaluate((i) => {
      const { top, bottom } = document.querySelectorAll('.film')[i].getBoundingClientRect();
      return { bottom: Math.ceil(top + scrollY - innerHeight) + 1, top: Math.floor(bottom + scrollY) - 1 };
    }, i);
    for (const [edge, y] of Object.entries(edges)) {
      await scrollTo(page, y);
      await checkVisibleFilmsMove(page, `${label}: film ${i} with one pixel at the ${edge}`);
    }
  }
}

async function checkLoop(page, label) {
  for (let i = 0; i < FILMS; i++) {
    const result = await page.evaluate(async (i) => {
      const video = document.querySelectorAll('video')[i];
      video.scrollIntoView({ block: 'center' });
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      for (let n = 0; n < 40 && (video.paused || video.readyState < 3); n++) await wait(100);
      video.currentTime = video.duration - 0.3;
      for (let n = 0; n < 40 && video.currentTime > 1; n++) await wait(100);
      const start = video.currentTime;
      await wait(300);
      return { film: i, start, moved: video.currentTime > start, paused: video.paused };
    }, i);
    if (result.start > 1 || !result.moved || result.paused) problems.push(`${label}: does not loop: ${JSON.stringify(result)}`);
  }
}

// Enter and Space stop one film. It plays again after a second press, and after it leaves the screen and returns.
async function checkStop(page, label) {
  const film = page.locator('.film').first();
  const other = page.locator('.film').nth(1);
  const isPaused = (target) => target.locator('video').evaluate((video) => video.paused);
  const press = { Enter: () => film.locator('button').press('Enter'), Space: () => film.locator('button').press('Space') };
  const show = () => film.evaluate((el) => el.scrollIntoView({ block: 'end' }));
  for (const [name, stop] of Object.entries(press)) {
    await show();
    await checkVisibleFilmsMove(page, `${label} before ${name}`);
    await stop();
    if (!(await isPaused(film))) problems.push(`${label}: ${name} does not stop the film`);
    if (await other.evaluate((el) => el.getBoundingClientRect().top < innerHeight) && await isPaused(other)) problems.push(`${label}: ${name} stops another film`);
    await stop();
    await checkVisibleFilmsMove(page, `${label} after a second ${name}`);
    await stop();
    await scrollTo(page, 0);
    await page.waitForTimeout(100);
    await show();
    await checkVisibleFilmsMove(page, `${label} back on the screen after ${name}`);
  }
  if (await page.evaluate(() => localStorage.length + sessionStorage.length)) problems.push(`${label}: a stop is stored`);
}

// A click on a film opens the address of the link beside it. Nothing under the film shows its position.
async function checkLinks(page, label) {
  await page.route((url) => url.hostname !== '127.0.0.1', (route) => route.fulfill({ body: 'opened' }));
  const home = page.url();
  for (let i = 0; i < FILMS; i++) {
    // A fresh page for each film: WebKit can wait forever for a page brought back by goBack().
    await page.goto(home);
    const card = page.locator('.demo').nth(i);
    const address = await card.locator('.row-head a').getAttribute('href');
    const film = card.locator('.film');
    const { width, height } = await film.boundingBox();
    await film.click({ position: { x: width / 2, y: height - 2 } });
    await page.waitForURL(address, { timeout: 5000 }).catch(() => problems.push(`${label}: a click on film ${i} does not open ${address}`));
  }
}

async function withPage(browser, base, options, check) {
  const { url, prepare, ...contextOptions } = options;
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  page.on('pageerror', (error) => problems.push(`${options.url}: page error ${error.message}`));
  await prepare?.(page);
  await page.goto(base + url);
  await check(page);
  await context.close();
}

async function checkBrowser(type, base) {
  const browser = await type.launch();
  for (const [lang, url] of Object.entries(PAGES)) {
    for (const [width, height] of SCREENS) {
      const label = `${type.name()} ${lang} ${width}`;
      const viewport = { width, height };
      await withPage(browser, base, { url, viewport, reducedMotion: 'reduce', colorScheme: 'dark' }, async (page) => {
        const ground = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
        if (ground !== 'rgb(255, 255, 255)') problems.push(`${label}: the ground is ${ground} on a dark system`);
        await checkScroll(page, label);
        await checkOnePixel(page, label);
        await checkLoop(page, label);
        await checkStop(page, label);
        await checkLinks(page, label);
      });
      // The markup alone, as in a browser that blocks scripts. The WebKit build of Playwright ignores the autoplay attribute,
      // also on a page with one bare video, so only Chromium can show this.
      if (type === chromium) await withPage(browser, base, { url, viewport, reducedMotion: 'reduce', prepare: (page) => page.route('**/films.js', (route) => route.abort()) }, async (page) => {
        for (let i = 0; i < FILMS; i++) {
          await page.locator('.film').nth(i).evaluate((el) => el.scrollIntoView({ block: 'center' }));
          await checkVisibleFilmsMove(page, `${label} without the script`);
        }
      });
      // An iPhone in Low Power Mode refuses play(); every visible film then shows its animated image.
      const refuse = (page) => page.addInitScript(() => {
        HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('refused', 'NotAllowedError'));
      });
      await withPage(browser, base, { url, viewport, prepare: refuse }, async (page) => {
        for (let i = 0; i < FILMS; i++) {
          const film = page.locator('.film').nth(i);
          await film.evaluate((el) => el.scrollIntoView({ block: 'center' }));
          const shown = await film.locator('> img').evaluate((image) => image.decode().then(() => image.naturalWidth > 0 && !image.hidden)).catch(() => false);
          if (!shown) problems.push(`${label}: film ${i} has no animated image after a refusal`);
        }
      });
    }
  }
  await browser.close();
}

(async () => {
  const server = http.createServer(serve).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const type of [chromium, webkit]) await checkBrowser(type, base);
  server.close();
  server.closeAllConnections();
  console.log(problems.join('\n'));
  console.log(problems.length ? `fail: ${problems.length} film problems` : 'ok: every visible film plays, loops, stops alone and opens its application');
  process.exit(problems.length ? 1 : 0);
})();
