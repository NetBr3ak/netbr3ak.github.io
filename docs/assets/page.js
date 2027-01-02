import { sample } from './ascii.js';
import { checkWeightAfter, checkWeightBefore, parseWeightRange } from './check-weight.js';
import { run } from './diarization-run.js';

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
  if (still()) for (const animation of document.getAnimations()) animation.finish();
  if (root.dataset.theme) {
    for (const meta of all('meta[name="theme-color"]')) meta.content = isDark() ? '#8d1a1c' : '#fa6f66';
  }
}
motion.addEventListener('click', () => {
  root.dataset.motion = still() ? 'on' : 'off';
  keep('motion', root.dataset.motion);
  showSwitches();
  followMotion();
});
theme.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  keep('theme', root.dataset.theme);
  showSwitches();
});
darkSystem.addEventListener('change', showSwitches);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => { showSwitches(); followMotion(); });
motion.hidden = theme.hidden = false;
showSwitches();

/* The first change: the border opens, and the two lines run with the values inside it */

const rift = one('#rift');
const handle = one('.handle');
const plus = one('#astro > .plus');
const fill = one('.fill', plus);
const low = one('#low');
const high = one('#high');
const from = one('#from');
const to = one('#to');
const cases = all('.cases button');
const corrected = one('[data-corrected]');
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
  const link = (found) => (found ? say('font loads earlier', 'font wczyta się wcześniej') : say('font loads later', 'font wczyta się później'));
  // The new version returns from the line above when both texts are the same.
  const same = asked === FILE;
  const early = same ? say(', this line is skipped', ', ten wiersz jest pomijany') : '';
  plus.classList.toggle('early', same);
  one('[data-link]').hidden = !after;
  one('[data-no-link]').hidden = after;
  one('[data-old]').textContent = before;
  one('[data-new]').textContent = after;
  one('#astro > .minus .result').classList.toggle('good', before);
  one('.result', plus).classList.toggle('good', after);
  one('[data-old-link]').textContent = link(before);
  one('[data-new-link]').textContent = link(after) + early;
  one('[data-verdict]').textContent =
    say(`Old version: ${before}, ${link(before)}. New version: ${after}, ${link(after)}${early}.`,
      `Stara wersja: ${before}, ${link(before)}. Nowa wersja: ${after}, ${link(after)}${early}.`);

  const bar = one('.bar-asked');
  bar.style.setProperty('--low', low.value);
  bar.style.setProperty('--high', high.value);
  bar.classList.toggle('narrow', high.value - low.value < 150);
  one('[data-asked]').textContent = asked;
  for (const [field, slider] of [[from, low], [to, high]]) if (field !== document.activeElement) field.value = slider.value;
  for (const item of cases) item.setAttribute('aria-pressed', item.textContent === asked);

  if (corrected.dataset.range !== asked) corrected.textContent = '';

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
// Opening takes the plain sentence above the code away, so the code slides instead of jumping.
const line = one('.lines', plus);
function slideLine(before) {
  const way = before - line.offsetTop;
  if (!way || still()) return;
  for (const part of [line, one('.result', plus)]) part.animate({ translate: [`0 ${way}px`, '0 0'] }, { duration: 420, easing: SMOOTH });
  if (way < 0) one('.outcome', plus).animate({ opacity: [0, 1] }, { duration: 240, easing: 'ease-out' });
}
function setLayout(open) {
  rift.hidden = !open;
  root.classList.toggle('open', open);
  for (const result of all('#astro .result')) result.hidden = !open;
  root.classList.toggle('told', open);
  handle.setAttribute('aria-expanded', open);
  one('span', handle).textContent = open ? handle.dataset.close : handle.dataset.open;
  if (open) return judge();
  for (const [token, name] of names) token.textContent = name;
  plus.classList.remove('early');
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

// The hint and the hand move the same sheet. The hand takes over where the hint has brought it.
let hint;
function stopHint() {
  const { f } = new DOMMatrix(getComputedStyle(plus).transform);
  hint?.cancel();
  return f;
}

let busy = false;
let closing = false;
async function settle(open, from, gap) {
  const parts = sheet();
  busy = true;
  closing = !open;
  // The text under the code changes as the sheet starts to move, so nothing jumps when it stops.
  const before = line.offsetTop;
  root.classList.toggle('told', open);
  if (!open) shrinkTo(null);
  slideLine(before);
  place(parts, 0);
  await glide(parts, from, open ? 0 : -gap);
  if (!open) setLayout(false);
  busy = false;
}
function toggle() {
  if (busy || pull?.moved) return;
  const offset = stopHint();
  const gap = gapHeight();
  if (isOpen()) return settle(false, 0, gap);
  const before = line.offsetTop;
  setLayout(true);
  slideLine(before);
  showBoth();
  return settle(true, offset - gap, gap);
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
    const offset = stopHint();
    pull.gap = gapHeight();
    pull.base = isOpen() ? 0 : offset - pull.gap;
    if (!isOpen()) {
      const before = line.offsetTop;
      setLayout(true);
      slideLine(before);
    }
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
// While a number is being typed only a complete one counts. Leaving the field rounds it into the bounds.
const ask = (field, value) => {
  if (field === from) low.value = Math.min(value, high.value);
  else high.value = Math.max(value, low.value);
  judge();
};
for (const field of [from, to]) {
  const slider = field === from ? low : high;
  field.addEventListener('input', () => {
    if (field.value && field.validity.valid && (field === from ? +field.value <= high.value : +field.value >= low.value)) ask(field, +field.value);
  });
  field.addEventListener('change', () => {
    const typed = field.value;
    if (typed) ask(field, +typed);
    field.value = slider.value;
    corrected.dataset.range = `${low.value} ${high.value}`;
    if (!typed) corrected.textContent = say(`Empty field: back to ${slider.value}.`, `Puste pole: z powrotem ${slider.value}.`);
    else if (+typed === +slider.value) corrected.textContent = '';
    else corrected.textContent = say(`${typed} changed to ${slider.value}.`, `${typed} zmieniono na ${slider.value}.`);
  });
}
// One pointer serves both thumbs: a press takes the nearer one, and two on one spot part in the direction of the pull.
const range = one('#range');
let grip = null;
const thumb = () => parseFloat(getComputedStyle(range).getPropertyValue('--thumb')) * parseFloat(getComputedStyle(root).fontSize);
function weightAt(event) {
  const box = range.getBoundingClientRect();
  return 100 + 900 * (event.clientX - box.left - thumb() / 2) / (box.width - thumb());
}
function pullThumb(event) {
  const weight = weightAt(event);
  grip.slider ??= weight < low.value - 25 ? low : weight > +high.value + 25 ? high : null;
  if (!grip.slider) return;
  ask(grip.slider === low ? from : to, weight - grip.offset);
}
range.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  event.preventDefault();
  range.setPointerCapture(event.pointerId);
  const weight = weightAt(event);
  const [toLow, toHigh] = [Math.abs(weight - low.value), Math.abs(weight - high.value)];
  const slider = low.value === high.value ? null : toLow <= toHigh ? low : high;
  // A press beside a thumb moves it there. A press on it only takes hold.
  const hold = Math.min(toLow, toHigh) / 900 * (range.clientWidth - thumb()) < thumb() / 2;
  grip = { slider, offset: hold && slider ? weight - slider.value : 0 };
  pullThumb(event);
  (grip.slider ?? high).focus({ preventScroll: true, focusVisible: false });
});
range.addEventListener('pointermove', (event) => { if (grip) pullThumb(event); });
for (const end of ['pointerup', 'pointercancel']) range.addEventListener(end, () => { grip = null; });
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
  hint = plus.animate({ transform: ['none', 'translateY(28px)', 'none'], easing: [SMOOTH, 'cubic-bezier(.77, 0, .175, 1)'] }, 1100);
}, 900));

/* The second change: the green field is the progress */

const SPEED = 3;
const sherpa = one('#sherpa');
const replay = one('#replay');
const progressFill = one('.fill', sherpa);
const decimals = (value, digits) => value.toLocaleString(root.lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
let playing = false;
let inView = false;
let position = run.end;
let last = 0;

// The state of the recorded run `position` milliseconds after its start.
function showRun() {
  const done = run.reports.filter((time) => time <= position).length / run.reports.length * 100;
  one('[data-progress]').textContent = done.toFixed(3);
  one('[data-clock]').textContent = decimals(position / 1000, 1);
  progressFill.style.clipPath = `inset(0 ${100 - done}% 0 0)`;
  sherpa.classList.toggle('running', position < run.end);
  one('.tape').inert = position < run.end;
  replay.textContent = playing ? replay.dataset.stop : replay.dataset.play;
}
function tick(now) {
  if (!playing || !inView) return;
  // A frame that comes late, after the tab was hidden, does not skip a part of the run.
  position = Math.min(run.end, position + Math.min(now - last, 100) * SPEED);
  last = now;
  if (position === run.end) playing = false;
  showRun();
  requestAnimationFrame(tick);
}
function resume() {
  last = performance.now();
  requestAnimationFrame(tick);
}
function play() {
  playing = true;
  position = 0;
  showRun();
  resume();
}
function finishRun() {
  playing = false;
  position = run.end;
  showRun();
}
function followMotion() {
  replay.hidden = still();
  if (still()) finishRun();
}
replay.addEventListener('click', () => (playing ? finishRun() : play()));
followMotion();
let started = false;
new IntersectionObserver(([entry]) => {
  const seen = entry.isIntersecting;
  if (seen && !inView && playing) { inView = true; resume(); }
  inView = seen;
  if (!started && entry.intersectionRatio >= 0.45) {
    started = true;
    if (!still()) play();
  }
}, { threshold: [0, 0.45] }).observe(one('.pair'));

const tape = one('.tape');
const segment = one('#segment');
const blocks = all('rect', tape);
function showSegment() {
  const [start, end, speaker] = run.segments[segment.value - 1];
  const text = `${say('Speaker', 'Mówca')} ${speaker + 1}: ${decimals(start, 1)} ${say('to', 'do')} ${decimals(end, 1)}\u00a0s`;
  one('[data-segment]').textContent = text;
  segment.setAttribute('aria-valuetext', text);
  blocks.forEach((block, index) => block.classList.toggle('chosen', index === segment.value - 1));
}
function pointSegment(event) {
  const box = tape.getBoundingClientRect();
  const time = (event.clientX - box.left) / box.width * 56.861;
  const lane = Math.floor((event.clientY - box.top) / box.height * 4);
  const away = ([start, end, speaker]) => Math.max(start - time, time - end, 0) + Math.abs(speaker - lane) * 2;
  const distances = run.segments.map(away);
  segment.value = distances.indexOf(Math.min(...distances)) + 1;
  showSegment();
}
segment.addEventListener('input', showSegment);
tape.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  pointSegment(event);
  segment.focus({ preventScroll: true, focusVisible: false });
});
tape.addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse') pointSegment(event); });
segment.hidden = false;
showSegment();

/* hdfour: the file is read by a worker and drawn as text */

const MAX_BYTES = 16 * 2 ** 20;
const MAX_WAIT = 20000;
const map = one('.map');
// The page holds one map for a wide screen and one for a phone, drawn by the same function.
const narrow = matchMedia('(max-width: 59rem)');
const picture = one(narrow.matches ? '.small' : '.wide', map);
const sets = one('.sets');
const status = one('[data-say]');
const cancel = one('#cancel');
const caption = one('[data-caption]');
const output = one('[data-value]');
const controls = () => all('#hdfour .actions button, #hdfour .actions input, .sets button');
// The names and captions of the sample. Another file brings only the names it holds.
const SAMPLE = {
  sst: [say('Temperature', 'Temperatura'), caption.textContent],
  sst_anomaly: [say('Difference from usual', 'Różnica od zwykłej'), say('Difference from the usual temperature, November 2026', 'Różnica od zwykłej temperatury, listopad 2026')],
};
const ends = all('[data-end]');
const sampleEnds = ends.map((end) => end.textContent);
const format = new Intl.NumberFormat(root.lang, { maximumFractionDigits: 4, useGrouping: false });
const number = (value) => format.format(value).replace('-', '\u2212');
const cell = Object.assign(document.createElement('span'), { className: 'cell', hidden: true });
map.append(cell);
let worker;
let pending;
let calls = 0;
let drawn;
let reading = false;
let turn = 0;
let giveUp;

const problems = [
  [/^not started/, 'the reader did not load, try again', 'czytnik się nie wczytał, spróbuj ponownie'],
  [/^cancelled/, 'cancelled', 'przerwano'],
  [/^too slow/, 'stopped after 20 seconds, the data are too large for this page', 'zatrzymano po 20 sekundach, dane są za duże dla tej strony'],
  [/^too large/, 'larger than 16 MiB, the limit of this page', 'więcej niż 16 MiB, czyli limit tej strony'],
  [/^no sample/, 'did not load, try again', 'nie udało się pobrać, spróbuj ponownie'],
  [/^no datasets/, 'no datasets that hdfour can read', 'brak zbiorów, które hdfour umie odczytać'],
  [/not an HDF4 file/, 'not an HDF4 file', 'to nie jest plik HDF4'],
  [/^malformed/, 'the file is damaged', 'plik jest uszkodzony'],
  [/^unsupported/, 'hdfour does not support this kind of storage yet', 'hdfour nie obsługuje jeszcze tego zapisu'],
  [/limit exceeded/, 'the data are larger than the limit of the reader', 'dane przekraczają limit czytnika'],
];
function explain({ message }) {
  const [, english, inPolish] = problems.find(([pattern]) => pattern.test(message))
    ?? [null, 'the file could not be read', 'nie udało się odczytać pliku'];
  return say(english, inPolish);
}

// A worker that failed, hangs or is not wanted any more goes away with the file it holds.
function stopReader(reason) {
  worker?.terminate();
  worker = undefined;
  sets.replaceChildren();
  pending?.reject(Error(reason));
}
function request(command, input, transfer = []) {
  if (!worker) {
    worker = new Worker(new URL('hdf-worker.js', import.meta.url), { type: 'module' });
    worker.onerror = () => stopReader('not started');
    worker.onmessage = ({ data }) => {
      if (data.id !== pending?.id) return;
      if (data.error) pending.reject(Error(data.error));
      else pending.resolve(data.result);
    };
  }
  const id = calls += 1;
  const timer = setTimeout(stopReader, MAX_WAIT, 'too slow');
  return new Promise((resolve, reject) => {
    pending = { id, resolve, reject };
    worker.postMessage({ id, command, ...input }, transfer);
  }).finally(() => {
    clearTimeout(timer);
    pending = undefined;
  });
}

// One file or dataset at a time. The controls keep the focus, so they are not disabled.
async function alone(name, work) {
  if (reading) return;
  reading = true;
  // Most files are read before a button could be pressed.
  const offer = setTimeout(() => { cancel.hidden = false; }, 300);
  for (const control of controls()) control.setAttribute('aria-disabled', 'true');
  status.textContent = say(`Reading ${name}`, `Wczytuję ${name}`);
  try {
    await Promise.race([work(), new Promise((_, reject) => { giveUp = reject; })]);
  } catch (error) {
    // The last picture stays, and so do its datasets while the worker still holds that file.
    status.textContent = `${name}: ${explain(error)}`;
  } finally {
    reading = false;
    clearTimeout(offer);
    if (document.activeElement === cancel) one('#sample').focus();
    cancel.hidden = true;
    for (const control of controls()) control.removeAttribute('aria-disabled');
  }
}
cancel.addEventListener('click', () => {
  turn += 1;
  stopReader('cancelled');
  giveUp(Error('cancelled'));
});

const read = (name, load, known = {}) => alone(name, async () => {
  const mine = turn;
  const bytes = await load();
  // A cancelled download may still arrive.
  if (mine !== turn) return;
  const found = await request('open', { bytes }, [bytes]);
  sets.replaceChildren(...found.map((set) => {
    const button = Object.assign(document.createElement('button'), { type: 'button', textContent: known[set.name]?.[0] ?? set.name });
    button.addEventListener('click', () => alone(set.name, () => draw(set, button, known[set.name]?.[1])));
    return button;
  }));
  await draw(found[0], sets.firstChild, known[found[0].name]?.[1]);
});

async function draw(set, button, title) {
  const columns = narrow.matches ? 60 : 120;
  const answer = await request('draw', { set, columns });
  drawn = { set, ...answer };
  for (const other of sets.children) other.setAttribute('aria-pressed', other === button);
  cell.hidden = true;
  output.textContent = '';
  one('table', map)?.remove();
  picture.textContent = drawn.text ?? '';
  picture.hidden = !drawn.text;
  picture.classList.add('own');
  map.classList.remove('read');
  void map.offsetWidth;
  map.classList.add('read');
  status.textContent = `${set.name}, ${set.dtype}, ${say('values', 'wartości')}: ${set.shape.join('\u00a0×\u00a0')}`;
  caption.textContent = title ?? describe();
  one('.ramp').hidden = !drawn.text;
  if (drawn.text) ends.forEach((end, index) => { end.textContent = title === SAMPLE.sst[1] ? sampleEnds[index] : real([drawn.min, drawn.max][index]); });
  map.tabIndex = 0;
  map.setAttribute('role', drawn.text ? 'application' : 'region');
  map.setAttribute('aria-label', drawn.text
    ? say(`Values of ${set.name}, move with the arrow keys`, `Wartości ${set.name}, ruch klawiszami strzałek`)
    : say(`Values of ${set.name}`, `Wartości ${set.name}`));
  if (drawn.table) map.append(tableOf(drawn.table, set.name));
  if (!drawn.text) return;
  const size = sample(set.shape.slice(-2), columns);
  Object.assign(drawn, { y: size.y, x: size.x, lines: drawn.text.split('\n'), row: drawn.rows >> 1, column: drawn.cols >> 1 });
  picture.style.setProperty('--cols', drawn.cols);
  picture.style.setProperty('--rows', drawn.rows);
}
function describe() {
  const { set, text, table, partial } = drawn;
  if (table) return say(`The first ${table.length} × ${table[0].length} values`, `Pierwsze ${table.length} × ${table[0].length} wartości`);
  if (!text) return say(`${set.name} holds no values.`, `${set.name} nie zawiera wartości.`);
  return partial ? say(`${set.name}, ${drawn.rows} rows shown`, `${set.name}, liczba pokazanych wierszy: ${drawn.rows}`) : set.name;
}
function tableOf(rows, name) {
  const table = document.createElement('table');
  table.createCaption().textContent = name;
  table.caption.className = 'sr';
  const header = (row, text, scope) => row.append(Object.assign(document.createElement('th'), { textContent: text, scope }));
  const top = table.createTHead().insertRow();
  header(top, say('row', 'wiersz'), 'col');
  rows[0].forEach((_, column) => header(top, column, 'col'));
  const body = table.createTBody();
  rows.forEach((values, index) => {
    const row = body.insertRow();
    header(row, index, 'row');
    for (const value of values) row.insertCell().textContent = isMissing(value) ? say('no data', 'brak') : number(value * drawn.set.scale + drawn.set.offset);
  });
  return table;
}
const isMissing = (value) => value === drawn.set.fill || !Number.isFinite(value);
const real = (value) => `${number(Number(value) * drawn.set.scale + drawn.set.offset)}\u00a0${drawn.set.units.replace(/^deg(ree)?s?_C(elsius)?$/, '°C')}`.trim();

function point(row, column) {
  if (!drawn?.text) return;
  drawn.row = Math.max(0, Math.min(drawn.rows - 1, row));
  drawn.column = Math.max(0, Math.min(drawn.cols - 1, column));
  const { set } = drawn;
  const value = drawn.cells[drawn.row][drawn.column];
  const height = picture.clientHeight / drawn.rows;
  const width = height * 0.6;
  cell.hidden = false;
  cell.style.cssText = `width:${width + 4}px;height:${height + 4}px;font-size:${height}px;transform:translate(${drawn.column * width - 2}px,${drawn.row * height - 2}px)`;
  cell.textContent = drawn.lines[drawn.row]?.[drawn.column] ?? ' ';
  const place = [...set.shape.slice(0, -2).map(() => 0), drawn.y(drawn.row), drawn.x(drawn.column)].map((index) => `[${index}]`).join('');
  output.textContent = `${set.name}${place} = ${isMissing(value) ? say('no data', 'brak danych') : real(value)}`;
}
function locate(event) {
  if (!drawn?.text) return;
  const box = picture.getBoundingClientRect();
  const height = box.height / drawn.rows;
  point(Math.floor((event.clientY - box.top) / height), Math.floor((event.clientX - box.left) / (height * 0.6)));
}
map.addEventListener('pointermove', locate);
// A tap without a move has no pointermove.
map.addEventListener('pointerup', locate);
map.addEventListener('keydown', (event) => {
  const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
  if (!step || !drawn?.text) return;
  event.preventDefault();
  point(drawn.row + step[0], drawn.column + step[1]);
});
map.addEventListener('focus', () => { if (drawn?.text && map.matches(':focus-visible')) point(drawn.row, drawn.column); });

const readFile = (file) => read(file.name, () => {
  if (file.size > MAX_BYTES) throw Error('too large');
  return file.arrayBuffer();
});
one('#sample').addEventListener('click', () => read('sea-temperature.hdf', async () => {
  const answer = await fetch('/assets/sea-temperature.hdf').catch(() => null);
  if (!answer?.ok) throw Error('no sample');
  return answer.arrayBuffer();
}, SAMPLE));
// The status already says which file is being read.
one('#file').addEventListener('click', (event) => { if (reading) event.preventDefault(); });
one('#file').addEventListener('change', ({ target }) => {
  if (target.files[0]) readFile(target.files[0]);
  target.value = '';
});
const hdf = one('#hdfour');
hdf.addEventListener('dragover', (event) => { event.preventDefault(); hdf.classList.toggle('drop', !reading); });
hdf.addEventListener('dragleave', () => hdf.classList.remove('drop'));
hdf.addEventListener('drop', (event) => {
  event.preventDefault();
  hdf.classList.remove('drop');
  if (event.dataTransfer.files[0]) readFile(event.dataTransfer.files[0]);
});
one('.actions').hidden = false;
