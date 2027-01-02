// Run: node --test test/
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { drawText } from '../docs/assets/ascii.js';
import { run } from '../docs/assets/diarization-run.js';
import init, { File } from '../docs/assets/hdfour/hdfour_wasm.js';

const docs = new URL('../docs/', import.meta.url);
const pages = { en: readFileSync(new URL('index.html', docs), 'utf8'), pl: readFileSync(new URL('pl/index.html', docs), 'utf8') };

test('a preview never has more than 120 × 60 characters', () => {
  const tall = drawText(new Int16Array(10000 * 24), [10000, 24], undefined, 120);
  assert.deepEqual([tall.rows, tall.cols, tall.cells.length], [60, 24, 60]);
  const wide = drawText(new Int16Array(300 * 900), [300, 900], undefined, 500);
  assert.deepEqual([wide.rows, wide.cols], [24, 120]);
});

test('a dataset without values has no picture and no infinite extrema', () => {
  for (const [values, fill] of [[new Int16Array(900).fill(-9999), -9999], [new Float32Array(900).fill(NaN), undefined]]) {
    const { text, min, max } = drawText(values, [30, 30], fill, 120);
    assert.deepEqual([text, min, max], ['', undefined, undefined]);
  }
});

test('the map for a phone is drawn by the same function', async () => {
  await init({ module_or_path: readFileSync(new URL('assets/hdfour/hdfour_wasm_bg.wasm', docs)) });
  const file = File.fromBytes(new Uint8Array(readFileSync(new URL('assets/sea-temperature.hdf', docs))));
  const { text } = drawText(file.read(0), file.datasets()[0].shape, -32768, 60);
  for (const html of Object.values(pages)) assert.ok(html.includes(`<pre class="small" aria-hidden="true" translate="no">${text}</pre>`));
});

test('the page shows the recorded run', () => {
  assert.equal(run.reports.length, 77);
  assert.deepEqual(run.reports, run.reports.toSorted((a, b) => a - b));
  assert.ok(run.reports.at(-1) <= run.end);
  for (const [language, html] of Object.entries(pages)) {
    const inLanguage = (value, digits) => value.toLocaleString(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    assert.ok(html.includes(`<span data-clock>${inLanguage(run.end / 1000, 1)}</span>`));
    assert.ok(html.includes(`Number of segments: ${run.segments.length}<`));
    assert.ok(html.includes(`id="segment" min="1" max="${run.segments.length}"`));
    const blocks = [...html.matchAll(/<rect x="([\d.]+)" y="(\d+)" width="([\d.]+)"/g)]
      .map(([, x, y, width]) => [Number(x), Number((Number(x) + Number(width)).toFixed(3)), (y - 1) / 9]);
    assert.deepEqual(blocks, run.segments);
    for (const [start, end, speaker] of run.segments) {
      assert.ok(html.includes(`<tr><th scope="row">${language === 'pl' ? 'Mówca' : 'Speaker'} ${speaker + 1}</th><td>${inLanguage(start, 1)}</td><td>${inLanguage(end, 1)}</td></tr>`));
    }
  }
});
