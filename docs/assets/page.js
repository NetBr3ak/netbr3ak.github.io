import { checkWeightAfter, checkWeightBefore, parseWeightRange } from './check-weight.js';

const root = document.documentElement;
const one = (selector, from = document) => from.querySelector(selector);
const all = (selector, from = document) => [...from.querySelectorAll(selector)];
const polish = root.lang === 'pl';
const say = (english, inPolish) => (polish ? inPolish : english);
const still = () => getComputedStyle(root).getPropertyValue('--m').trim() === '0';
const keep = (key, value) => { try { localStorage.setItem(key, value); } catch { /* It holds for this page. */ } };
const SMOOTH = 'cubic-bezier(.22, 1, .36, 1)';

/* Switches */

const motion = one('#motion');
const theme = one('#theme');
const darkSystem = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkSystem.matches);

function label(button, text) {
  button.setAttribute('aria-label', text);
  button.title = text;
}
function showSwitches() {
  root.dataset.moving = still() ? 'off' : 'on';
  label(motion, still() ? motion.dataset.play : motion.dataset.stop);
  label(theme, isDark() ? theme.dataset.light : theme.dataset.dark);
  if (root.dataset.theme) {
    for (const meta of all('meta[name="theme-color"]')) meta.content = isDark() ? '#8d1a1c' : '#fa6f66';
  }
}
motion.addEventListener('click', () => {
  root.dataset.motion = still() ? 'on' : 'off';
  keep('motion', root.dataset.motion);
  for (const animation of still() ? document.getAnimations() : []) animation.finish();
  showSwitches();
});
theme.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  keep('theme', root.dataset.theme);
  showSwitches();
});
darkSystem.addEventListener('change', showSwitches);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', showSwitches);
motion.hidden = theme.hidden = false;
showSwitches();

/* The first change: the border opens, and the two lines run with the values inside it */

const rift = one('#rift');
const handle = one('.handle');
const plus = one('#astro > .plus');
const fill = one('.fill', plus);
const low = one('#low');
const high = one('#high');
const cases = all('.cases button');
const FILE = '400 900';
const names = new Map(all('#astro [data-token]').map((token) => [token, token.textContent]));

one('[data-source="before"]').textContent = String(checkWeightBefore);
one('[data-source="after"]').textContent = `${checkWeightAfter}\n\n${parseWeightRange}`;

function judge() {
  const asked = `${low.value} ${high.value}`;
  const [inputMin, inputMax] = parseWeightRange(asked);
  const [targetMin, targetMax] = parseWeightRange(FILE);
  const values = { input: `"${asked}"`, target: `"${FILE}"`, inputMin, inputMax, targetMin, targetMax };
  for (const token of names.keys()) token.textContent = values[token.dataset.token];

  const before = checkWeightBefore(asked, FILE);
  const after = checkWeightAfter(asked, FILE);
  const link = (found) => (found ? say('preload link', 'jest link preload') : say('no preload link', 'brak linku preload'));
  one('[data-old]').textContent = before;
  one('[data-new]').textContent = after;
  one('[data-old-link]').textContent = link(before);
  one('[data-new-link]').textContent = link(after);
  one('[data-verdict]').textContent =
    say(`Old line: ${before}, ${link(before)}. New line: ${after}, ${link(after)}.`,
      `Stara linia: ${before}, ${link(before)}. Nowa linia: ${after}, ${link(after)}.`);

  const bar = one('.bar-asked');
  bar.style.setProperty('--low', low.value);
  bar.style.setProperty('--high', high.value);
  bar.classList.toggle('narrow', high.value - low.value < 150);
  one('[data-asked]').textContent = asked;
  low.setAttribute('aria-valuetext', low.value);
  for (const item of cases) item.setAttribute('aria-pressed', item.textContent === asked);

  // && stops at the first comparison that is false, and so does the green.
  shrinkTo(after ? null : inputMin >= targetMin ? 'max' : 'min');
}

function shrinkTo(part) {
  if (!part) return fill.style.removeProperty('clip-path');
  const field = plus.getBoundingClientRect();
  const boxes = [];
  const words = document.createTreeWalker(one(`[data-part="${part}"]`), NodeFilter.SHOW_TEXT);
  while (words.nextNode()) {
    if (!words.currentNode.data.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(words.currentNode);
    boxes.push(range.getBoundingClientRect());
  }
  // The comparison stands on one line, or on two when the screen is narrow.
  const first = boxes.filter((box) => box.top < boxes[0].top + 5);
  const last = boxes.filter((box) => box.top > boxes.at(-1).top - 5);
  const left = (row) => Math.min(...row.map((box) => box.left)) - field.left - 8;
  const right = (row) => Math.max(...row.map((box) => box.right)) - field.left + 8;
  const top = first[0].top - field.top;
  const bottom = last[0].bottom - field.top;
  const middle = (top + bottom) / 2;
  const corners = [
    [left(first), top], [right(first), top], [right(first), middle], [right(last), middle],
    [right(last), bottom], [left(last), bottom], [left(last), middle], [left(first), middle],
  ];
  fill.style.clipPath = `polygon(${corners.map(([x, y]) => `${x}px ${y}px`).join(', ')})`;
}

const isOpen = () => !rift.hidden;
function setLayout(open) {
  rift.hidden = !open;
  root.classList.toggle('open', open);
  for (const result of all('#astro .result')) result.hidden = !open;
  handle.setAttribute('aria-expanded', open);
  one('span', handle).textContent = open ? handle.dataset.close : handle.dataset.open;
  if (open) return judge();
  for (const [token, name] of names) token.textContent = name;
  shrinkTo(null);
}

// Everything below the border moves as one sheet, by transform. The rift lies still underneath.
const sheet = () => [plus, ...all('#astro ~ section, footer')].filter((part) => part.getBoundingClientRect().top < innerHeight * 2);
function place(parts, offset) {
  for (const part of parts) part.style.transform = offset ? `translateY(${offset}px)` : '';
}
async function glide(parts, from, to, duration = 420) {
  if (still()) return;
  await Promise.all(parts.map((part) =>
    part.animate({ transform: [`translateY(${from}px)`, `translateY(${to}px)`] }, { duration, easing: SMOOTH, fill: 'forwards' })
      .finished.then((animation) => animation)))
    .then((animations) => animations.forEach((animation) => animation.cancel()));
}
function gapHeight() {
  const top = plus.offsetTop;
  setLayout(!isOpen());
  const other = plus.offsetTop;
  setLayout(!isOpen());
  return Math.abs(top - other);
}

let busy = false;
let closing = false;
async function settle(open, from, gap) {
  const parts = sheet();
  busy = true;
  closing = !open;
  place(parts, 0);
  await glide(parts, from, open ? 0 : -gap);
  if (!open) setLayout(false);
  busy = false;
}
function toggle() {
  if (busy || pull?.moved) return;
  const gap = gapHeight();
  if (isOpen()) return settle(false, 0, gap);
  setLayout(true);
  showBoth();
  return settle(true, -gap, gap);
}
// On a small screen both lines and the controls fit only when the bar leaves.
function showBoth() {
  const missing = one('.result', plus).getBoundingClientRect().bottom + 24 - innerHeight;
  const room = one('#astro .code').getBoundingClientRect().top - 16;
  if (missing > 0 && room > 0) scrollBy({ top: Math.min(missing, room) });
}

let pull = null;
handle.addEventListener('pointerdown', (event) => {
  if (busy || event.button !== 0) return;
  handle.setPointerCapture(event.pointerId);
  pull = { y: event.clientY, at: event.timeStamp, speed: 0, last: event.clientY, moved: false };
});
handle.addEventListener('pointermove', (event) => {
  if (!pull) return;
  const way = event.clientY - pull.y;
  if (!pull.moved) {
    if (Math.abs(way) < 5) return;
    pull.moved = true;
    pull.gap = gapHeight();
    pull.base = isOpen() ? 0 : -pull.gap;
    if (!isOpen()) setLayout(true);
    pull.parts = sheet();
  }
  const span = Math.max(1, event.timeStamp - pull.at);
  pull.speed = (event.clientY - pull.last) / span;
  pull.at = event.timeStamp;
  pull.last = event.clientY;
  const wanted = pull.base + way;
  // Past the end the sheet follows less and less.
  pull.offset = wanted > 0 ? 64 * wanted / (wanted + 150) : Math.max(-pull.gap, wanted);
  place(pull.parts, pull.offset);
});
function release() {
  if (!pull?.moved) { pull = null; return; }
  const { offset, gap, speed, base } = pull;
  const opened = offset + gap > (base ? 64 : gap - 64);
  const open = Math.abs(speed) > 0.4 ? speed > 0 : opened;
  if (open) showBoth();
  settle(open, offset, gap);
  // The click that ends a drag is not a second command.
  setTimeout(() => { pull = null; });
}
handle.addEventListener('pointerup', release);
handle.addEventListener('pointercancel', release);
handle.addEventListener('click', (event) => {
  toggle();
  // The controls stand before the handle, so the keyboard would leave them behind.
  if (event.detail === 0 && !closing) low.focus({ preventScroll: true });
});

low.addEventListener('input', () => { low.value = Math.min(low.value, high.value); judge(); });
high.addEventListener('input', () => { high.value = Math.max(low.value, high.value); judge(); });
for (const item of cases) {
  item.addEventListener('click', () => {
    [low.value, high.value] = item.textContent.split(' ');
    judge();
  });
}
new ResizeObserver(() => { if (isOpen() && !busy) judge(); }).observe(plus);
handle.hidden = false;

// Once per visit the border parts a little, to show that it is not one surface.
document.fonts.ready.then(() => setTimeout(async () => {
  let seen = true;
  try { seen = sessionStorage.getItem('parted'); sessionStorage.setItem('parted', 1); } catch { /* No storage, no hint. */ }
  if (seen || still() || isOpen() || pull || scrollY > 80 || document.hidden) return;
  plus.animate({ transform: ['none', 'translateY(28px)', 'none'], easing: [SMOOTH, 'cubic-bezier(.77, 0, .175, 1)'] }, 1100);
}, 900));

/* The second change: the green field is the progress */

const CHUNKS = 77;
const sherpa = one('#sherpa');
const talk = one('.talk');
const replay = one('#replay');
const progressFill = one('.fill', sherpa);
const wait = (time) => new Promise((resolve) => { setTimeout(resolve, time); });

async function processWithCallback(total, callback) {
  await wait(450);
  for (let done = 1; done <= total; done += 1) {
    await wait(48);
    callback(done, total);
  }
  await wait(350);
}
function showProgress(done, total) {
  one('[data-progress]').textContent = (done / total * 100).toFixed(3);
  progressFill.style.clipPath = `inset(0 ${100 - done / total * 100}% 0 0)`;
}
async function run() {
  replay.disabled = true;
  sherpa.classList.add('running');
  talk.classList.remove('told');
  showProgress(0, CHUNKS);
  await processWithCallback(CHUNKS, showProgress);
  sherpa.classList.remove('running');
  if (!still()) talk.classList.add('told');
  replay.disabled = false;
}
replay.addEventListener('click', run);
replay.hidden = false;
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  if (!still()) run();
}, { threshold: 0.45 }).observe(one('.pair'));

/* hdfour: the file is read by a worker and drawn as text */

const map = one('.map');
const picture = one('pre', map);
const sets = one('.sets');
const status = one('[data-say]');
const caption = one('[data-caption]');
const output = one('[data-value]');
const sampleCaption = caption.textContent;
const number = new Intl.NumberFormat(root.lang, { maximumFractionDigits: 4, useGrouping: false });
const cell = Object.assign(document.createElement('span'), { className: 'cell', hidden: true });
map.append(cell);
// On a phone every second sign of every second line stays, large enough to read.
const narrow = matchMedia('(max-width: 56.25rem)');
if (narrow.matches) {
  const thin = (items) => items.filter((_, index) => index % 2 === 0);
  picture.textContent = thin(picture.textContent.split('\n')).map((line) => thin([...line]).join('')).join('\n');
}
let worker;
let calls = 0;
let drawn;

function ask(command, input, transfer = []) {
  worker ??= new Worker(new URL('hdf-worker.js', import.meta.url), { type: 'module' });
  const id = calls += 1;
  return new Promise((resolve, reject) => {
    const answer = ({ data }) => {
      if (data.id !== id) return;
      worker.removeEventListener('message', answer);
      if (data.empty) reject(Error(say('no datasets that hdfour can read', 'brak zbiorów, które hdfour umie odczytać')));
      else if (data.error) reject(Error(data.error));
      else resolve(data.result);
    };
    worker.addEventListener('message', answer);
    worker.onerror = () => {
      worker = undefined;
      reject(Error(say('the reader did not start', 'czytnik się nie uruchomił')));
    };
    worker.postMessage({ id, command, ...input }, transfer);
  });
}

async function read(name, load) {
  const controls = all('#hdfour .actions button, #hdfour .actions input');
  for (const control of controls) control.disabled = true;
  status.textContent = say(`Reading ${name}`, `Wczytuję ${name}`);
  try {
    const bytes = await load();
    const found = await ask('open', { bytes }, [bytes]);
    sets.replaceChildren(...found.map((set) => {
      const button = Object.assign(document.createElement('button'), { type: 'button', textContent: set.name });
      button.addEventListener('click', () => draw(set, button, name));
      return button;
    }));
    await draw(found[0], sets.firstChild, name);
  } catch (error) {
    // The last picture and its datasets stay: the worker still holds that file.
    status.textContent = `${name}: ${error.message}`;
  } finally {
    for (const control of controls) control.disabled = false;
  }
}

async function draw(set, button, name) {
  for (const other of sets.children) other.setAttribute('aria-pressed', other === button);
  try {
    drawn = { set, ...await ask('draw', { set, columns: narrow.matches ? 60 : 120 }) };
  } catch (error) {
    drawn = null;
    cell.hidden = true;
    picture.textContent = caption.textContent = output.textContent = '';
    status.textContent = `${set.name}: ${error.message}`;
    return;
  }
  cell.hidden = true;
  output.textContent = '';
  picture.textContent = drawn.text ?? drawn.numbers;
  map.classList.toggle('numbers', !drawn.text);
  map.classList.remove('read');
  void map.offsetWidth;
  map.classList.add('read');
  status.textContent = `${set.name}, ${set.dtype}, ${set.shape.join(' × ')}`;
  const isSample = name === 'sea-temperature.hdf' && set.name === 'sst';
  caption.textContent = isSample ? sampleCaption : drawn.text
    ? say(`${set.name}: from ${real(drawn.min)} to ${real(drawn.max)}`, `${set.name}: od ${real(drawn.min)} do ${real(drawn.max)}`)
    : '';
  if (drawn.text) {
    picture.style.setProperty('--cols', drawn.cols);
    picture.style.setProperty('--rows', drawn.rows);
    map.tabIndex = 0;
    map.setAttribute('role', 'application');
    map.setAttribute('aria-label', say(`Values of ${set.name}, move with the arrow keys`, `Wartości ${set.name}, ruch klawiszami strzałek`));
    drawn.row = drawn.rows >> 1;
    drawn.column = drawn.cols >> 1;
  } else {
    map.removeAttribute('tabindex');
    map.removeAttribute('role');
    map.removeAttribute('aria-label');
  }
}
const real = (value) => `${number.format(Number(value) * drawn.set.scale + drawn.set.offset)} ${drawn.set.units.replace(/^deg(ree)?s?_C(elsius)?$/, '°C')}`.trim();

function point(row, column) {
  if (!drawn?.text) return;
  drawn.row = Math.max(0, Math.min(drawn.rows - 1, row));
  drawn.column = Math.max(0, Math.min(drawn.cols - 1, column));
  const [y, x, value] = drawn.cells[drawn.row][drawn.column];
  const width = map.clientWidth / drawn.cols;
  const height = picture.clientHeight / drawn.rows;
  cell.hidden = false;
  cell.style.cssText = `width:${width + 4}px;height:${height + 4}px;font-size:${height}px;transform:translate(${drawn.column * width - 2}px,${drawn.row * height - 2}px)`;
  cell.textContent = drawn.text.split('\n')[drawn.row][drawn.column] ?? ' ';
  const { set } = drawn;
  const missing = value === set.fill || !Number.isFinite(Number(value));
  output.textContent = `${set.name}[${y}][${x}] = ${missing ? say('no data', 'brak danych') : real(value)}`;
}
map.addEventListener('pointermove', (event) => {
  if (!drawn?.text) return;
  const box = picture.getBoundingClientRect();
  point(Math.floor((event.clientY - box.top) / box.height * drawn.rows), Math.floor((event.clientX - box.left) / box.width * drawn.cols));
});
map.addEventListener('keydown', (event) => {
  const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
  if (!step || !drawn?.text) return;
  event.preventDefault();
  point(drawn.row + step[0], drawn.column + step[1]);
});
map.addEventListener('focus', () => { if (drawn?.text && map.matches(':focus-visible')) point(drawn.row, drawn.column); });

const readFile = (file) => read(file.name, () => file.arrayBuffer());
one('#sample').addEventListener('click', () => read('sea-temperature.hdf', async () => {
  const answer = await fetch('/assets/sea-temperature.hdf');
  if (!answer.ok) throw Error(say('The sample did not load. Try again.', 'Przykład się nie wczytał. Spróbuj ponownie.'));
  return answer.arrayBuffer();
}));
one('#file').addEventListener('change', ({ target }) => {
  if (target.files[0]) readFile(target.files[0]);
  target.value = '';
});
const hdf = one('#hdfour');
hdf.addEventListener('dragover', (event) => { event.preventDefault(); hdf.classList.add('drop'); });
hdf.addEventListener('dragleave', () => hdf.classList.remove('drop'));
hdf.addEventListener('drop', (event) => {
  event.preventDefault();
  hdf.classList.remove('drop');
  if (event.dataTransfer.files[0]) readFile(event.dataTransfer.files[0]);
});
one('.actions').hidden = false;
