// Run: node --test test/
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { drawText } from '../docs/assets/ascii.js';
import { checkWeightAfter, checkWeightBefore } from '../docs/assets/check-weight.js';
import init, { File } from '../docs/assets/hdfour/hdfour_wasm.js';

const docs = new URL('../docs/', import.meta.url);
const text = (path) => readFileSync(new URL(path, docs), 'utf8');
const pages = { en: text('index.html'), pl: text('pl/index.html') };
const decode = (html) => html.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');

test('the new line answers every case of the pull request', () => {
  const found = (weight, file = '400 900') => checkWeightAfter(weight, file);
  for (const weight of ['400 700', '500 600', '500\t600', '400 900', '700', '400.5']) assert.equal(found(weight), true, weight);
  for (const weight of ['300 700', '100 300', '300']) assert.equal(found(weight), false, weight);
  assert.equal(found('400.9', '400.1'), false);
  assert.equal(found('500\t600', '500'), false);
});

test('the old line accepts a range only when the text is the same', () => {
  assert.equal(checkWeightBefore('400 700', '400 900'), false);
  assert.equal(checkWeightBefore('400 900', '400 900'), true);
});

test('the headline shows the lines that run', () => {
  const inSource = (code) => code.toString().replace(/\s+/g, ' ');
  for (const html of Object.values(pages)) {
    const [before, after] = [...html.matchAll(/<p class="code big" translate="no">(.*?)<\/p>/g)]
      .map(([, line]) => decode(line).slice(1).trim());
    assert.ok(inSource(checkWeightBefore).includes(before), before);
    assert.ok(inSource(checkWeightAfter).includes(after), after);
  }
});

test('the map in the page is the sample as hdfour reads it', async () => {
  await init({ module_or_path: readFileSync(new URL('assets/hdfour/hdfour_wasm_bg.wasm', docs)) });
  const file = File.fromBytes(new Uint8Array(readFileSync(new URL('assets/sea-temperature.hdf', docs))));
  const [set] = file.datasets();
  const { text: map, min, max } = drawText(file.read(0), set.shape, -32768, 120);
  assert.deepEqual([set.name, min, max], ['sst', -180, 3191]);
  for (const html of Object.values(pages)) assert.ok(html.includes(`>${map}</pre>`));
});

test('both languages have the same structure', () => {
  const shape = (html) => [...html.matchAll(/<(\/?[a-z][a-z0-9]*)(?:[^>]*? id="([^"]+)")?/g)].map(([, tag, id]) => `${tag}#${id ?? ''}`);
  assert.deepEqual(shape(pages.pl), shape(pages.en));
});

test('every local address leads to a file, every fragment to an element', () => {
  for (const [name, html] of [...Object.entries(pages), ['404', text('404.html')]]) {
    for (const [, address] of html.matchAll(/(?:href|src)="(\/[^"?]*)/g)) {
      const path = address.slice(1);
      assert.ok(existsSync(new URL(path.endsWith('/') || !path ? `${path}index.html` : path, docs)), `${name}: ${address}`);
    }
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(` id="${id}"`), `${name}: #${id}`);
  }
});

test('the ownership files of the search engines are in place', () => {
  const files = readdirSync(docs);
  for (const file of ['google6fb784815f11aa0c.html', 'BingSiteAuth.xml', '3d53a8cc08d3abffad6d6ceef8a53419.txt', '.nojekyll', 'robots.txt']) {
    assert.ok(files.includes(file), file);
  }
});
